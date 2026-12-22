"""HTTP routes under /api/apps/task-dashboard/* (registered by the gateway through backend.hooks.routes)."""

from __future__ import annotations

import asyncio
import json
from datetime import datetime
from pathlib import Path
import os
from typing import Any

from kiro_crew.apps.route_registry import AppRoute  # host module, always present in the gateway
from aiohttp import web

from .gateway import Gateway, GatewayError
from . import live, prompts, settings, summaries, usage, verification, watchdog, worktree
from .slots_cache import SlotsCache
from .facts.service import FactsService, is_stale, shared
from .plans.routes import plan_routes
from .verifier import criteria_list, split_criteria
from .launcher import generate_draft, launch
from .store import PLAYBOOK_LIST_MAX, StoreError, TodoStore, VersionConflict


def _json(data: Any, status: int = 200) -> web.Response:
    return web.json_response(data, status=status)


def _err(status: int, message: str, code: str) -> web.Response:
    return _json({"error": message, "code": code}, status)


async def _body(request: web.Request) -> dict[str, Any]:
    raw = await request.read()
    if len(raw) > 64 * 1024:
        raise StoreError("request body is too large")
    try:
        data = json.loads(raw.decode("utf-8") or "{}")
    except ValueError:
        raise StoreError("request body is not JSON") from None
    if not isinstance(data, dict):
        raise StoreError("request body must be a JSON object")
    return data


def _vault_check(paths: list[str]) -> dict[str, Any]:
    """Which playbook standards paths exist in the Obsidian vault. A missing path is a warning, not an error."""
    vault = settings.vault_path()
    return {"vault": str(vault), "vault_ok": vault.is_dir(),
            "paths": [{"path": p, "exists": (vault / p).is_file()} for p in paths]}


def _sync_playbook_file(project: str, playbook: dict[str, Any] | None) -> None:
    """Keep the output format in its file: a first message that is too long refers to it (prompts.playbook_block)."""
    target = prompts.playbook_file(project)
    if playbook and playbook.get("output_template"):
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(playbook["output_template"], encoding="utf-8")
    else:
        target.unlink(missing_ok=True)


async def _playbook_warnings(playbook: dict[str, Any] | None) -> list[dict[str, Any]]:
    warnings: list[dict[str, Any]] = []
    if playbook and playbook.get("standards"):
        check = await asyncio.to_thread(_vault_check, playbook["standards"])
        if not check["vault_ok"]:
            warnings.append({"code": "no_vault", "path": check["vault"]})
        warnings += [{"code": "missing_path", "path": row["path"]} for row in check["paths"] if not row["exists"]]
    if playbook and prompts.playbook_too_long(playbook):
        warnings.append({"code": "format_in_file"})
    return warnings


async def _project_name(ctx: Any, project: str) -> str:
    for p in await asyncio.to_thread(_store(ctx).project_index):
        if p["path"] == project:
            return str(p["name"])
    return ""


_slots_cache: SlotsCache | None = None


def _slots(c: Any) -> SlotsCache:
    """One cache per process: the list must not wait for KiroCrew's slot list on every poll."""
    global _slots_cache
    if _slots_cache is None:
        _slots_cache = SlotsCache(lambda: _gateway(c).slots())
    return _slots_cache


async def _attach_live(rows: list[dict[str, Any]], c: Any) -> None:
    """Add `live` to running tasks whose session KiroCrew knows. A slow, busy or unreachable gateway leaves the list
    as it is, and the list does not wait for it longer than SlotsCache's wait."""
    if not any(r.get("status") == "running" and r.get("launched_session_id") for r in rows):
        return
    try:
        slots = await _slots(c).get()
    except Exception as exc:  # the list must still load
        logger = getattr(c, "logger", None)
        if logger:
            logger.info("task-dashboard: live session state unavailable: %s", exc)
        return
    if slots is not None:
        live.apply(rows, slots, watchdog.shared(c.data_dir).stalled())


def _facts(c: Any) -> FactsService:
    return shared(c.data_dir)


def _store(ctx: Any) -> TodoStore:
    return TodoStore(ctx.data_dir)


def _gateway(ctx: Any) -> Gateway:
    async def token() -> str:
        return await ctx.app_token()
    return Gateway(token)


def _wrap(ctx: Any, fn):  # noqa: ANN001, ANN201
    """Turn store and gateway errors into JSON answers; store calls run off the event loop."""
    async def handler(request: web.Request, route_ctx: Any) -> web.Response:
        # The gateway calls every route handler as (request, ctx); use the ctx it passes.
        try:
            return await fn(request, route_ctx)
        except VersionConflict as exc:
            return _err(409, str(exc), "version_conflict")
        except StoreError as exc:
            return _err(404 if str(exc).startswith("no todo") else 400, str(exc), "invalid")
        except GatewayError as exc:
            ctx.logger.info("task-dashboard: gateway call failed: %s", exc.code)
            return _err(502, str(exc), exc.code or "gateway")
    return handler


def register_routes(ctx):  # noqa: ANN001, ANN201 - host contract
    base = "/todos"
    settings.bind(ctx.data_dir)

    async def health(request: web.Request, _ctx: Any) -> web.Response:
        return _json({"ok": True})

    async def list_todos(request: web.Request, c: Any) -> web.Response:
        rows = await asyncio.to_thread(_store(c).list, project=request.query.get("project"),
                                       status=request.query.get("status"))
        await _attach_live(rows, c)
        snapshot = await asyncio.to_thread(_facts(c).read_snapshot)
        for row in rows:
            row["delivery"] = snapshot["todos"].get(row["id"])
        return _json({"todos": rows, "projects": await asyncio.to_thread(_store(c).project_index),
                      "home": str(Path.home()), "language": settings.language(),
                      "gateway": watchdog.shared(c.data_dir).gateway,
                      "delivery": {"updated_at": snapshot["updated_at"], "running": _facts(c).snapshot_running(),
                                   "projects": snapshot["projects"]}})

    async def project_usage(request: web.Request, c: Any) -> web.Response:
        path = str(request.query.get("path") or "")
        # An empty path is the standalone group ("Точечные задачи"): its tasks total the same way as a project's.
        todos = await asyncio.to_thread(_store(c).list, project=path)
        keys = sorted({k for t in todos for k in ([x.get("key") for x in t.get("sessions", [])] or [t.get("launched_session_id")]) if k})
        total = {"credits": 0.0, "turns": 0, "sessions": 0}
        for key in keys:
            data = await asyncio.to_thread(usage.cached_for_session, key)
            if data is None:
                continue
            total["credits"] += data["credits"]; total["turns"] += data["turns"]; total["sessions"] += 1
        total["credits"] = round(total["credits"], 3)
        return _json(total)

    async def task_session(request: web.Request, c: Any) -> web.Response:
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        key = todo.get("launched_session_id") or ""
        turns = await asyncio.to_thread(usage.turns_for_session, key) if key else None
        return _json({"available": turns is not None, "session": key, "turns": turns or []})

    async def task_usage(request: web.Request, c: Any) -> web.Response:
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        key = todo.get("launched_session_id") or ""
        data = await asyncio.to_thread(usage.for_session, key) if key else None
        return _json({"available": data is not None, **(data or {})})

    async def delivery_refresh(request: web.Request, c: Any) -> web.Response:
        """Start a background refresh of the delivery snapshot for every project task. Returns at once."""
        store = _store(c)
        todos = await asyncio.to_thread(store.list)
        projects = [p["path"] for p in await asyncio.to_thread(store.project_index)]
        started = _facts(c).refresh_snapshot_in_background(todos, projects)
        return _json({"started": started, "running": _facts(c).snapshot_running()}, 202 if started else 200)

    async def task_facts(request: web.Request, c: Any) -> web.Response:
        """Git, merge request and Jira facts for debugging. Answers from the cache at once; a network refresh
        runs in the background when something is stale or refresh=true is given."""
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        service = _facts(c)
        facts = await asyncio.to_thread(service.view, todo)
        stale = is_stale(facts)
        if stale or request.query.get("refresh") == "true":
            service.refresh_in_background(todo)
        return _json({**facts, "stale": stale, "refreshing": service.is_running(str(todo.get("id") or ""))})

    def settings_view() -> dict[str, Any]:
        return {
            "language": settings.language(),
            "summary_dir": str(settings.summary_dir()),
            "summary_dir_default": str(settings.default_summary_dir()),
            "summary_dir_is_default": not settings.load().get("summary_dir"),
            "vault_path": str(settings.vault_path()),
            "data_dir": str(settings.DATA_DIR),
        }

    async def get_settings(request: web.Request, c: Any) -> web.Response:
        return _json(settings_view())

    async def put_settings(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        try:
            saved = await asyncio.to_thread(settings.save,
                                            {k: data[k] for k in ("language", "summary_dir", "vault_path") if k in data})
        except ValueError as exc:
            return _err(400, str(exc), "invalid")
        return _json({**settings_view(), "saved": sorted(saved)})

    def prompt_view(kind: str, lang: str) -> dict[str, Any]:
        return {
            "kind": kind, "lang": lang,
            "text": prompts.template(kind, lang),
            "default": prompts.DEFAULTS[kind][lang],
            "custom": prompts.is_custom(kind, lang),
            "placeholders": prompts.PLACEHOLDERS[kind],
            "required": prompts.REQUIRED[kind],
        }

    def prompt_args(request: web.Request) -> tuple[str, str]:
        kind, lang = request.match_info["kind"], request.match_info["lang"]
        if kind not in prompts.KINDS or lang not in prompts.DEFAULTS[kind]:
            raise ValueError("unknown prompt or language")
        return kind, lang

    async def get_prompt(request: web.Request, c: Any) -> web.Response:
        try:
            kind, lang = prompt_args(request)
        except ValueError as exc:
            return _err(404, str(exc), "not_found")
        return _json(prompt_view(kind, lang))

    async def put_prompt(request: web.Request, c: Any) -> web.Response:
        try:
            kind, lang = prompt_args(request)
        except ValueError as exc:
            return _err(404, str(exc), "not_found")
        data = await _body(request)
        try:
            await asyncio.to_thread(prompts.save_template, kind, lang, str(data.get("text") or ""))
        except ValueError as exc:
            return _err(400, str(exc), "invalid")
        return _json(prompt_view(kind, lang))

    async def create(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        todo = await asyncio.to_thread(
            _store(c).add, title=str(data.get("title") or ""), description=str(data.get("description") or ""),
            project=str(data.get("project") or ""), jira_key=str(data.get("jira_key") or ""),
            created_by="user", worktree=bool(data.get("worktree")), trust=data.get("trust"))
        return _json(todo, 201)

    async def get_one(request: web.Request, c: Any) -> web.Response:
        return _json(await asyncio.to_thread(_store(c).get, request.match_info["todo_id"]))

    async def patch(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        expected = data.pop("version", None)
        if not isinstance(expected, int):
            raise StoreError("version is required")
        fields = {k: v for k, v in data.items()
                  if k in ("title", "description", "draft_description", "project", "jira_key", "worktree", "after", "trust",
                           "acceptance", "draft_acceptance")}
        todo = await asyncio.to_thread(_store(c).update, request.match_info["todo_id"], expected, **fields)
        return _json(todo)

    async def delete(request: web.Request, c: Any) -> web.Response:
        await asyncio.to_thread(_store(c).delete, request.match_info["todo_id"])
        return _json({"ok": True})

    async def generate(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        draft = await generate_draft(_gateway(c), todo, str(data.get("source_summary") or ""))
        description, criteria = split_criteria(draft)
        saved = await asyncio.to_thread(_store(c).update, todo["id"], todo["version"],
                                        draft_description=description or draft, draft_acceptance=criteria)
        return _json(saved)

    async def launch_route(request: web.Request, c: Any) -> web.Response:
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        if todo["status"] == "running" and todo.get("launched_session_id"):
            raise StoreError("this todo is already running; its session is open")
        previous = None
        if todo.get("after"):
            try:
                prev = await asyncio.to_thread(store.get, todo["after"])
            except StoreError:  # the task it followed was deleted: start without its summary
                prev = None
            previous = prev if prev and prev["status"] == "done" else None
        made: dict = {}
        playbook = await asyncio.to_thread(store.playbook, todo["project"])
        key = await launch(_gateway(c), todo, await _project_name(c, todo["project"]), previous=previous, record=made,
                           playbook=playbook)
        saved = await asyncio.to_thread(store.mark_launched, todo["id"], todo["version"], key)
        if made:
            saved = await asyncio.to_thread(store.set_worktree, todo["id"], made["worktree_path"],
                                            made["worktree_branch"], made["worktree_base"])
        return _json(saved)

    async def reply_route(request: web.Request, c: Any) -> web.Response:
        """Body: {"version", "text"}. The answer to a blocked task's question goes into its session; the task runs again."""
        data = await _body(request)
        expected = data.get("version")
        if not isinstance(expected, int):
            raise StoreError("version is required")
        text = str(data.get("text") or "").strip()
        if not text:
            raise StoreError("reply text is required")
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        if todo["status"] != "blocked" or not todo.get("launched_session_id"):
            raise StoreError("only a blocked task with an open session can be answered")
        if todo["version"] != expected:
            raise VersionConflict(f"{todo['id']} is at version {todo['version']}, not {expected}")
        send_id = f"reply-{todo['id']}-{os.urandom(3).hex()}"
        await _gateway(c).send(todo["launched_session_id"], text, send_id)
        saved = await asyncio.to_thread(store.resume, todo["id"], expected)
        return _json(saved)

    async def worktree_get(request: web.Request, c: Any) -> web.Response:
        """The task's worktree as the card shows it: branch, base, whether the folder exists, dirty, commits ahead."""
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        if not todo.get("worktree_path"):
            return _json({"path": "", "exists": False})
        st = await asyncio.to_thread(worktree.status, todo["worktree_path"], todo.get("worktree_base", ""))
        return _json({"path": todo["worktree_path"], "branch": todo["worktree_branch"], **st})

    async def worktree_mr(request: web.Request, c: Any) -> web.Response:
        """Open a merge request from a done task's clean worktree. The MR link goes into the task's notes."""
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        if not todo.get("worktree_path"):
            raise StoreError("this task has no worktree")
        if todo["status"] != "done":
            raise StoreError("a merge request is opened for a done task")
        jira = todo.get("jira_key") or ""
        title = f"[{jira}] {todo['title']}" if jira else todo["title"]
        try:
            link = await asyncio.to_thread(worktree.merge_request, todo["worktree_path"], todo["worktree_branch"],
                                           title, todo.get("summary") or "")
        except worktree.WorktreeError as exc:
            return _err(400, str(exc), "worktree")
        saved = await asyncio.to_thread(store.add_note, todo["id"], f"Merge request: {link}")
        return _json({"link": link, "todo": saved})

    async def worktree_remove(request: web.Request, c: Any) -> web.Response:
        """Delete the worktree folder. Refused while it has uncommitted changes or while the task is running."""
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        if not todo.get("worktree_path"):
            raise StoreError("this task has no worktree")
        if todo["status"] == "running":
            raise StoreError("the task is running: its session is using the worktree")
        try:
            await asyncio.to_thread(worktree.remove, todo["project"], todo["worktree_path"])
        except worktree.WorktreeError as exc:
            return _err(400, str(exc), "worktree")
        return _json(await asyncio.to_thread(store.clear_worktree, todo["id"]))

    async def set_status_route(request: web.Request, c: Any) -> web.Response:
        """Body: {"version", "status", "reason"?, "summary"?, "by_hand"?}. Blocked needs a reason. Done goes through
        the check unless by_hand is true (the person closes the task in the app)."""
        data = await _body(request)
        expected = data.get("version")
        if not isinstance(expected, int):
            raise StoreError("version is required")
        status = str(data.get("status") or "")
        store = _store(c)
        if status == "done" and data.get("by_hand") is True:
            # The person closes it in the app: no reviewer. Agents and the CLI still go through the check below.
            saved = await asyncio.to_thread(verification.manual_done, store, request.match_info["todo_id"], expected)
            return _json(saved)
        if status == "done":
            # Done goes through the check: a task with criteria is verified first, one without is refused.
            saved = await asyncio.to_thread(verification.request_done, store, request.match_info["todo_id"], expected,
                                            summary=str(data.get("summary") or ""))
            verification.schedule(c.data_dir, lambda: _gateway(c), saved["id"])
            return _json(saved)
        saved = await asyncio.to_thread(
            store.set_status, request.match_info["todo_id"], expected, status,
            summary=str(data.get("summary") or ""), blocked_reason=str(data.get("reason") or ""))
        return _json(saved)

    async def force_done_route(request: web.Request, c: Any) -> web.Response:
        """Body: {"version", "reason"}. Closes the task without the check; the reason is required and kept."""
        data = await _body(request)
        expected = data.get("version")
        if not isinstance(expected, int):
            raise StoreError("version is required")
        saved = await asyncio.to_thread(verification.force_done, _store(c), request.match_info["todo_id"], expected,
                                        str(data.get("reason") or ""))
        return _json(saved)

    async def stop_route(request: web.Request, c: Any) -> web.Response:
        """Stop the turn that runs in the task's session (the Stop button of the chat). The task keeps its status:
        the person decides what to do next. Only the person calls this: the watchdog never stops a session."""
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        key = todo.get("launched_session_id")
        if todo.get("status") != "running" or not key:
            raise StoreError("the task has no running session to stop")
        await _gateway(c).stop(str(key))
        return _json({"stopped": True})

    async def confirm_route(request: web.Request, c: Any) -> web.Response:
        """The person confirms the criteria the reviewer could not check (see verification.confirm)."""
        data = await _body(request)
        expected = data.get("version")
        if not isinstance(expected, int):
            raise StoreError("version is required")
        saved = await asyncio.to_thread(verification.confirm, _store(c), request.match_info["todo_id"], expected)
        return _json(saved)

    async def recheck_route(request: web.Request, c: Any) -> web.Response:
        """Check the task again, e.g. after a fix. Goes back to verifying and the reviewer runs once more."""
        data = await _body(request)
        expected = data.get("version")
        if not isinstance(expected, int):
            raise StoreError("version is required")
        saved = await asyncio.to_thread(verification.request_done, _store(c), request.match_info["todo_id"], expected)
        verification.schedule(c.data_dir, lambda: _gateway(c), saved["id"])
        return _json(saved)

    async def add_note_route(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        saved = await asyncio.to_thread(_store(c).add_note, request.match_info["todo_id"], str(data.get("text") or ""))
        return _json(saved)

    async def seen_route(request: web.Request, c: Any) -> web.Response:
        count = await asyncio.to_thread(_store(c).mark_seen, request.match_info["todo_id"])
        return _json({"marked": count})

    async def seen_all_route(request: web.Request, c: Any) -> web.Response:
        count = await asyncio.to_thread(_store(c).mark_seen, None)
        return _json({"marked": count})

    async def list_dirs(request: web.Request, c: Any) -> web.Response:
        """Folders inside the home folder, for the folder picker. Only names are listed; nothing is read or written."""
        home = Path.home().resolve()
        target = Path(os.path.expanduser(request.query.get("path") or str(home))).resolve()
        try:
            target.relative_to(home)
        except ValueError:
            raise StoreError("the folder must be inside your home folder") from None
        if not target.is_dir():
            raise StoreError("not a folder")
        try:
            dirs = sorted(d.name for d in target.iterdir() if d.is_dir() and not d.name.startswith("."))
        except PermissionError:
            raise StoreError("no access to this folder") from None
        return _json({"path": str(target), "home": str(home),
                      "parent": str(target.parent) if target != home else None, "dirs": dirs})

    async def create_project(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        proj = await asyncio.to_thread(_store(c).add_project, str(data.get("path") or ""), str(data.get("name") or ""),
                                       str(data.get("color") or ""), str(data.get("icon") or ""))
        return _json(proj, 201)

    async def update_project_route(request: web.Request, c: Any) -> web.Response:
        path = str(request.query.get("path") or "")
        data = await _body(request)
        store = _store(c)
        moved = bool(data.get("path")) and str(data["path"]) != path
        if moved:
            path = await asyncio.to_thread(store.move_project, path, str(data["path"]))
        fields = {k: str(data[k]) for k in ("name", "color", "icon") if k in data and data[k] is not None}
        if "playbook" in data:
            fields["playbook"] = data["playbook"]
        proj = await asyncio.to_thread(store.update_project, path, **fields) if fields else {"path": path}
        if moved or "playbook" in data:  # the output-format file follows the playbook and the project folder
            playbook = await asyncio.to_thread(store.playbook, path)
            await asyncio.to_thread(_sync_playbook_file, path, playbook)
            return _json({**proj, "warnings": await _playbook_warnings(playbook)})
        return _json(proj)

    async def check_playbook(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        paths = data.get("standards")
        if not isinstance(paths, list):
            raise StoreError("standards must be a list")
        clean = [str(p).strip() for p in paths if str(p).strip()][:PLAYBOOK_LIST_MAX]
        return _json(await asyncio.to_thread(_vault_check, clean))

    async def reorder_projects(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        paths = data.get("paths")
        if not isinstance(paths, list):
            raise StoreError("paths must be a list")
        await asyncio.to_thread(_store(c).set_project_order, paths)
        return _json({"ok": True})

    async def delete_project(request: web.Request, c: Any) -> web.Response:
        path = str(request.query.get("path") or "")
        await asyncio.to_thread(_store(c).delete_project, path)
        return _json({"ok": True})

    async def schedule(request: web.Request, c: Any) -> web.Response:
        """Body: {"at": "2026-12-18T12:00"} (local time) to set, or {"at": null} to clear."""
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        data = await _body(request)
        at = data.get("at")
        if at is None:
            stamp = None
        else:
            try:
                stamp = datetime.fromisoformat(str(at)).timestamp()
            except ValueError:
                raise StoreError("at must be a local time like 2026-12-18T12:00") from None
        saved = await asyncio.to_thread(store.update, todo["id"], todo["version"], scheduled_at=stamp)
        return _json(saved)

    async def approve(request: web.Request, c: Any) -> web.Response:
        """The person approves the draft: it becomes the description."""
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        data = await _body(request)
        # The text the person sends (typed or generated) becomes the approved description.
        text = str(data.get("description") or "").strip() or str(todo.get("draft_description") or "").strip()
        if not text:
            raise StoreError("there is no text to approve")
        # The criteria the person sends (edited), else the draft's, else the ones already on the task.
        if isinstance(data.get("acceptance"), (list, str)):
            criteria = criteria_list(data["acceptance"])
        else:
            criteria = criteria_list(todo.get("draft_acceptance") or []) or criteria_list(todo.get("acceptance") or [])
        if not criteria:
            # Criteria written inside the text (a criteria heading and a list) move to the acceptance field, out of the text.
            rest, found = split_criteria(text)
            if found:
                criteria, text = found, (rest or text)
        saved = await asyncio.to_thread(store.update, todo["id"], todo["version"], description=text,
                                        draft_description="", draft_acceptance=[], acceptance=criteria)
        return _json(saved)

    async def summary_files(request: web.Request, c: Any) -> web.Response:
        folder = settings.summary_dir()
        rows = await asyncio.to_thread(summaries.list_files, folder)
        return _json({"dir": str(folder), "files": rows})

    async def markdown_file(request: web.Request, c: Any) -> web.Response:
        try:
            data = await asyncio.to_thread(summaries.read_markdown, request.query.get("path", ""))
        except ValueError as exc:
            return _err(400, str(exc), "invalid")
        except FileNotFoundError:
            return _err(404, "no such file", "not_found")
        return _json(data)

    routes = [
        AppRoute("GET", "/health", health),
        AppRoute("GET", "/settings", _wrap(ctx, get_settings)),
        AppRoute("GET", "/prompts/{kind}/{lang}", _wrap(ctx, get_prompt)),
        AppRoute("PUT", "/prompts/{kind}/{lang}", _wrap(ctx, put_prompt)),
        AppRoute("GET", base + "/{todo_id}/usage", _wrap(ctx, task_usage)),
        AppRoute("GET", base + "/{todo_id}/session", _wrap(ctx, task_session)),
        AppRoute("GET", base + "/{todo_id}/facts", _wrap(ctx, task_facts)),
        AppRoute("GET", base + "/{todo_id}/delivery", _wrap(ctx, task_facts)),
        AppRoute("POST", "/delivery/refresh", _wrap(ctx, delivery_refresh)),
        AppRoute("GET", "/projects/usage", _wrap(ctx, project_usage)),
        AppRoute("GET", "/summaries", _wrap(ctx, summary_files)),
        AppRoute("GET", "/file", _wrap(ctx, markdown_file)),
        AppRoute("PUT", "/settings", _wrap(ctx, put_settings)),
        AppRoute("GET", base, _wrap(ctx, list_todos)),
        AppRoute("POST", base, _wrap(ctx, create)),
        AppRoute("GET", base + "/{todo_id}", _wrap(ctx, get_one)),
        AppRoute("PATCH", base + "/{todo_id}", _wrap(ctx, patch)),
        AppRoute("DELETE", base + "/{todo_id}", _wrap(ctx, delete)),
        AppRoute("POST", base + "/{todo_id}/generate", _wrap(ctx, generate)),
        AppRoute("POST", base + "/{todo_id}/approve", _wrap(ctx, approve)),
        AppRoute("POST", base + "/{todo_id}/launch", _wrap(ctx, launch_route)),
        AppRoute("POST", base + "/{todo_id}/schedule", _wrap(ctx, schedule)),
        AppRoute("POST", base + "/{todo_id}/status", _wrap(ctx, set_status_route)),
        AppRoute("POST", base + "/{todo_id}/force-done", _wrap(ctx, force_done_route)),
        AppRoute("POST", base + "/{todo_id}/confirm", _wrap(ctx, confirm_route)),
        AppRoute("POST", base + "/{todo_id}/recheck", _wrap(ctx, recheck_route)),
        AppRoute("POST", base + "/{todo_id}/stop", _wrap(ctx, stop_route)),
        AppRoute("POST", base + "/{todo_id}/reply", _wrap(ctx, reply_route)),
        AppRoute("GET", base + "/{todo_id}/worktree", _wrap(ctx, worktree_get)),
        AppRoute("POST", base + "/{todo_id}/worktree/merge-request", _wrap(ctx, worktree_mr)),
        AppRoute("POST", base + "/{todo_id}/worktree/remove", _wrap(ctx, worktree_remove)),
        AppRoute("POST", base + "/{todo_id}/notes", _wrap(ctx, add_note_route)),
        AppRoute("POST", base + "/{todo_id}/seen", _wrap(ctx, seen_route)),
        AppRoute("POST", base + "/seen-all", _wrap(ctx, seen_all_route)),
        AppRoute("GET", "/dirs", _wrap(ctx, list_dirs)),
        AppRoute("POST", "/projects", _wrap(ctx, create_project)),
        AppRoute("DELETE", "/projects", _wrap(ctx, delete_project)),
        AppRoute("PATCH", "/projects", _wrap(ctx, update_project_route)),
        AppRoute("PUT", "/projects/order", _wrap(ctx, reorder_projects)),
        AppRoute("POST", "/projects/playbook/check", _wrap(ctx, check_playbook)),
    ]
    routes += plan_routes(ctx)  # the "План" tab: /plan/*
    ctx.logger.info("task-dashboard: %d routes registered", len(routes))
    return routes
