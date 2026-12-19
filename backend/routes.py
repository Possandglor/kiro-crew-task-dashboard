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
from . import live, settings, usage
from .launcher import generate_draft, launch
from .store import StoreError, TodoStore, VersionConflict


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


async def _project_name(ctx: Any, project: str) -> str:
    for p in await asyncio.to_thread(_store(ctx).project_index):
        if p["path"] == project:
            return str(p["name"])
    return ""


async def _attach_live(rows: list[dict[str, Any]], c: Any) -> None:
    """Add `live` to running tasks whose session KiroCrew knows. A busy or unreachable gateway leaves the list as it is."""
    if not any(r.get("status") == "running" and r.get("launched_session_id") for r in rows):
        return
    try:
        slots = await _gateway(c).slots()
    except Exception as exc:  # the list must still load
        logger = getattr(c, "logger", None)
        if logger:
            logger.info("task-dashboard: live session state unavailable: %s", exc)
        return
    live.apply(rows, slots)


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

    async def health(request: web.Request, _ctx: Any) -> web.Response:
        return _json({"ok": True})

    async def list_todos(request: web.Request, c: Any) -> web.Response:
        rows = await asyncio.to_thread(_store(c).list, project=request.query.get("project"),
                                       status=request.query.get("status"))
        await _attach_live(rows, c)
        return _json({"todos": rows, "projects": await asyncio.to_thread(_store(c).project_index),
                      "home": str(Path.home()), "language": settings.language()})

    async def project_usage(request: web.Request, c: Any) -> web.Response:
        path = str(request.query.get("path") or "")
        if not path:  # the standalone group has no folder of its own; nothing to total
            return _json({"credits": 0.0, "turns": 0, "sessions": 0})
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

    async def get_settings(request: web.Request, c: Any) -> web.Response:
        return _json({"language": settings.language(), "summary_dir": str(settings.summary_dir())})

    async def put_settings(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        try:
            saved = await asyncio.to_thread(settings.save, {k: data[k] for k in ("language", "summary_dir") if k in data})
        except ValueError as exc:
            return _err(400, str(exc), "invalid")
        return _json({"language": settings.language(), "summary_dir": str(settings.summary_dir()), "saved": sorted(saved)})

    async def create(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        todo = await asyncio.to_thread(
            _store(c).add, title=str(data.get("title") or ""), description=str(data.get("description") or ""),
            project=str(data.get("project") or ""), jira_key=str(data.get("jira_key") or ""),
            created_by="user")
        return _json(todo, 201)

    async def get_one(request: web.Request, c: Any) -> web.Response:
        return _json(await asyncio.to_thread(_store(c).get, request.match_info["todo_id"]))

    async def patch(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        expected = data.pop("version", None)
        if not isinstance(expected, int):
            raise StoreError("version is required")
        fields = {k: v for k, v in data.items() if k in ("title", "description", "draft_description", "project", "jira_key")}
        todo = await asyncio.to_thread(_store(c).update, request.match_info["todo_id"], expected, **fields)
        return _json(todo)

    async def delete(request: web.Request, c: Any) -> web.Response:
        await asyncio.to_thread(_store(c).delete, request.match_info["todo_id"])
        return _json({"ok": True})

    async def generate(request: web.Request, c: Any) -> web.Response:
        data = await _body(request)
        todo = await asyncio.to_thread(_store(c).get, request.match_info["todo_id"])
        draft = await generate_draft(_gateway(c), todo, str(data.get("source_summary") or ""))
        saved = await asyncio.to_thread(_store(c).update, todo["id"], todo["version"], draft_description=draft)
        return _json(saved)

    async def launch_route(request: web.Request, c: Any) -> web.Response:
        store = _store(c)
        todo = await asyncio.to_thread(store.get, request.match_info["todo_id"])
        if todo["status"] == "running" and todo.get("launched_session_id"):
            raise StoreError("this todo is already running; its session is open")
        key = await launch(_gateway(c), todo, await _project_name(c, todo["project"]))
        saved = await asyncio.to_thread(store.mark_launched, todo["id"], todo["version"], key)
        return _json(saved)

    async def set_status_route(request: web.Request, c: Any) -> web.Response:
        """Body: {"version", "status", "reason"?, "summary"?}. Blocked needs a reason."""
        data = await _body(request)
        expected = data.get("version")
        if not isinstance(expected, int):
            raise StoreError("version is required")
        status = str(data.get("status") or "")
        saved = await asyncio.to_thread(
            _store(c).set_status, request.match_info["todo_id"], expected, status,
            summary=str(data.get("summary") or ""), blocked_reason=str(data.get("reason") or ""))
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
        if data.get("path") and str(data["path"]) != path:
            path = await asyncio.to_thread(store.move_project, path, str(data["path"]))
        fields = {k: str(data[k]) for k in ("name", "color", "icon") if k in data and data[k] is not None}
        if fields:
            return _json(await asyncio.to_thread(store.update_project, path, **fields))
        return _json({"path": path})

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
        saved = await asyncio.to_thread(store.update, todo["id"], todo["version"], description=text,
                                        draft_description="")
        return _json(saved)

    routes = [
        AppRoute("GET", "/health", health),
        AppRoute("GET", "/settings", get_settings),
        AppRoute("GET", base + "/{todo_id}/usage", _wrap(ctx, task_usage)),
        AppRoute("GET", base + "/{todo_id}/session", _wrap(ctx, task_session)),
        AppRoute("GET", "/projects/usage", _wrap(ctx, project_usage)),
        AppRoute("PUT", "/settings", put_settings),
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
        AppRoute("POST", base + "/{todo_id}/notes", _wrap(ctx, add_note_route)),
        AppRoute("POST", base + "/{todo_id}/seen", _wrap(ctx, seen_route)),
        AppRoute("POST", base + "/seen-all", _wrap(ctx, seen_all_route)),
        AppRoute("GET", "/dirs", _wrap(ctx, list_dirs)),
        AppRoute("POST", "/projects", _wrap(ctx, create_project)),
        AppRoute("DELETE", "/projects", _wrap(ctx, delete_project)),
        AppRoute("PATCH", "/projects", _wrap(ctx, update_project_route)),
        AppRoute("PUT", "/projects/order", _wrap(ctx, reorder_projects)),
    ]
    ctx.logger.info("task-dashboard: %d routes registered", len(routes))
    return routes
