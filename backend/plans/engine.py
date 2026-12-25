"""Plan engine: builds a plan with a planner session, then runs its steps.

Planning: one session in the project folder gets the planner prompt (goal, sources, rules) and answers with a
JSON plan. The answer is validated (ids, references, cycles) before it is saved.

Running: a step starts when all its dependencies are done. Up to ``max_parallel`` steps run at once; each one
is its own Kiro session in the project folder (temporary by default). A step's prompt carries the results of
the steps it depends on. A failed step is retried ``retries`` times, each retry in a new session with the
previous error in the prompt. Steps that depend on a failed step are skipped.

A step whose check the reviewer cannot decide (unknown, or the reviewer did not answer) is not a failure: it waits
for a person ("review"). The person confirms it, or asks the reviewer to check the saved result again; the step
itself never runs again by itself, and the steps after it wait, so the plan can always be finished.

Stop: cancelling a plan first sends the Stop command to every session that is still working, then cancels the
local tasks. That includes the reviewer sessions of the checks.

Credits: every step, its check's reviewer sessions and the planner record the session keys they used; credits come
from the usage journal, read in a thread every few seconds while the work runs. A reviewer session is not the
step's chat, so it is not in the step's slot keys; its credits are still the step's, and so count toward the plan's
total and its credit limit.
"""

from __future__ import annotations

import asyncio
import json
import logging
import re
import secrets
import shutil
import time
from datetime import datetime
from pathlib import Path
from typing import Any, Awaitable, Callable

from .. import notify
from ..gateway import Gateway, GatewayError
from ..launcher import ask_session
from ..verifier import decide, verify
from . import credits as credits_mod
from ..settings import language as app_language
from . import graph, prompts, settings, texts
from .store import PlanStore, StoreError

log = logging.getLogger(__name__)
POLL_S = 2.0            # how often a waiting step looks at its session
SLOTS_TTL_S = 1.0       # the slot list is shared by all waits and refreshed at most this often
MESSAGES_LIMIT = 30     # the answer is almost always among the last messages
MESSAGES_FALLBACK = 200
CREDITS_TICK_S = 10.0   # live credits while a step or the planner runs
USAGE_FLUSH_S = 1.5     # the journal is written a moment after the answer
RESULT_MAX = 8000
FOLDER_PREFIX = "План · "
APPROVAL_NOTIFY_S = 300.0  # a session waiting for approval longer than this notifies once
VERIFY_TIMEOUT_S = 300.0   # the reviewer of a step's check


STATUS_RU = {
    "pending": "ждёт", "running": "выполняется", "done": "готово", "failed": "ошибка",
    "skipped": "пропущен", "cancelled": "остановлен", "draft": "черновик", "ready": "готов",
    "interrupted": "прервано", "planning": "составляется", "review": "ждёт проверки",
}


def _when(ts: float) -> str:
    return datetime.fromtimestamp(ts).strftime("%Y-%m-%d %H:%M")


def step_filename(step: dict[str, Any]) -> str:
    slug = re.sub(r"[^\w\-]+", "-", step["title"], flags=re.UNICODE).strip("-")[:50] or "step"
    return f"{step['id']}-{slug}.md"


class PlanParseError(ValueError):
    pass


class _CheckFailed(Exception):
    """The step's check did not pass. The message is the reason; it is passed to the retry."""


def _step_in(plan: dict[str, Any], sid: str) -> dict[str, Any]:
    for s in plan["steps"]:
        if s["id"] == sid:
            return s
    raise StoreError(f"no step {sid}")


def _nothing_waits(steps: list[dict[str, Any]]) -> bool:
    """True when no step waits for a person's check and none failed: the plan can go on by itself."""
    return not any(s["status"] in (graph.REVIEW, *graph.TERMINAL_BAD) for s in steps)


# What a step carried before the review status existed: the reviewer's "could not decide" text as a failed step's error,
# and the steps after it skipped with the usual text. recover() reopens such plans for a person.
OLD_CHECK_BLOCK = "Потрібна перевірка людиною"
OLD_SKIP = "skipped: a step it depends on did not finish"


def _old_block(step: dict[str, Any]) -> bool:
    return step["status"] == graph.FAILED and str(step.get("error") or "").startswith(OLD_CHECK_BLOCK)


def _review_reason(verdict: Any) -> str:
    """Why a step waits for a person: the criteria the reviewer could not decide, or why it did not answer."""
    lang = app_language()
    if verdict.result == "error":
        return texts.text("review_error", lang, error=verdict.error)
    items = "; ".join(f"{i['id']}. {i['text']} ({i['evidence']})" for i in verdict.items if i["verdict"] != "pass")
    return texts.text("review_unknown", lang, items=items or "-")


def spent(plan: dict[str, Any]) -> float:
    return float(plan.get("planning_credits") or 0.0) + sum(float(s.get("credits") or 0.0) for s in plan["steps"])


def over_limit(plan: dict[str, Any]) -> bool:
    """A plan with a credit limit (max_credits > 0) starts no new step once it has spent that much."""
    limit = float(plan.get("max_credits") or 0.0)
    return limit > 0 and spent(plan) >= limit


def limit_text(plan: dict[str, Any]) -> str:
    return texts.text("limit_reached", app_language(), spent=round(spent(plan), 2), limit=plan.get("max_credits"))


_FENCE = re.compile(r"```[a-zA-Z]*\s*(.*?)```", re.S)


def _steps_in(text: str, decoder: json.JSONDecoder) -> list[Any] | None:
    """The ``steps`` list of the first JSON object in ``text`` that has one, or None."""
    for i, ch in enumerate(text):
        if ch != "{":
            continue
        try:
            data, _ = decoder.raw_decode(text, i)
        except ValueError:
            continue
        if isinstance(data, dict) and isinstance(data.get("steps"), list):
            return data["steps"]
    return None


def parse_plan_json(text: str) -> list[dict[str, Any]]:
    """Find the plan in a planner answer. Fenced blocks are tried from the last one (the planner's final answer
    comes last), then the whole text. Non-greedy matching keeps one block from swallowing the next."""
    decoder = json.JSONDecoder()
    for block in reversed([m.group(1) for m in _FENCE.finditer(text)]):
        steps = _steps_in(block, decoder)
        if steps is not None:
            return steps
    steps = _steps_in(text, decoder)
    if steps is None:
        raise PlanParseError("the planner answer has no JSON plan with a steps list")
    return steps


def _find_send(msgs: list[dict[str, Any]], send_id: str) -> int | None:
    return next((i for i in range(len(msgs) - 1, -1, -1)
                 if msgs[i].get("role") == "user" and (msgs[i].get("meta") or {}).get("sendId") == send_id), None)


async def wait_reply(gw: Gateway, key: str, send_id: str, timeout: float,
                     row_of: Callable[[str], Awaitable[dict[str, Any] | None]] | None = None,
                     on_state: Callable[[str], None] | None = None,
                     on_long_approval: Callable[[], None] | None = None,
                     approval_notify_s: float = APPROVAL_NOTIFY_S) -> str:
    """Wait until the session is idle and has answered the message with ``send_id``.

    ``row_of`` gives the session's row from the slot list (cached by the engine). ``on_state("approval")`` is
    called when the session waits for a permission and ``on_state("")`` when it no longer does. If the wait for a
    permission lasts ``approval_notify_s``, ``on_long_approval`` is called once."""
    loop = asyncio.get_running_loop()
    deadline = loop.time() + timeout
    approval_since: float | None = None
    long_fired = False

    async def lookup(k: str) -> dict[str, Any] | None:
        if row_of is not None:
            return await row_of(k)
        return next((r for r in await gw.slots() if str(r.get("key") or "") == k), None)

    state = ""
    while True:
        row = await lookup(key)
        approval = bool(row and row.get("pending_approval"))
        busy = row is None or bool(row.get("running") or approval or int(row.get("queue_depth") or 0))
        now_state = "approval" if approval else ""
        if now_state != state:
            state = now_state
            approval_since = loop.time() if approval else None
            long_fired = False
            if on_state is not None:
                on_state(state)
        if approval_since is not None and not long_fired and on_long_approval is not None \
                and loop.time() - approval_since >= approval_notify_s:
            long_fired = True
            on_long_approval()
        msgs = await gw.messages(key, MESSAGES_LIMIT)
        idx = _find_send(msgs, send_id)
        if idx is None and len(msgs) >= MESSAGES_LIMIT:
            msgs = await gw.messages(key, MESSAGES_FALLBACK)
            idx = _find_send(msgs, send_id)
        after = msgs[idx + 1:] if idx is not None else []
        errors = [m for m in after if m.get("role") == "error"]
        replies = [m for m in after if m.get("role") == "assistant" and str(m.get("content") or "").strip()]
        if not busy and replies:
            return str(replies[-1].get("content") or "").strip()
        if not busy and errors and not replies:
            detail = str(errors[-1].get("content") or "").strip()[:300]
            raise GatewayError(0, f"the session reported an error: {detail}" if detail else
                               "the session reported an error", "session_error")
        if row is None and not msgs:
            raise GatewayError(0, "the session disappeared", "session_gone")
        if loop.time() > deadline:
            raise GatewayError(0, "the session did not answer in time", "timeout")
        await asyncio.sleep(POLL_S)


class Engine:
    def __init__(self, data_dir: Path | str, gateway: Gateway, home: Path | None = None) -> None:
        self.data_dir = Path(data_dir).expanduser()
        self.store = PlanStore(self.data_dir)
        self.gw = gateway
        self.home = home
        self.tasks: dict[str, asyncio.Task] = {}
        self._live: dict[str, set[str]] = {}        # plan id -> session keys that may still be working
        self._folder_lock = asyncio.Lock()          # one folder created per project, even with parallel steps
        self._slots: dict[str, dict[str, Any]] = {}
        self._slots_at = -1e9

    # -- public API used by the routes ----------------------------------------------------------

    def results_dir(self, pid: str) -> Path:
        return self.data_dir / "results" / pid

    def busy(self, pid: str) -> bool:
        task = self.tasks.get(pid)
        return task is not None and not task.done()

    def start_planning(self, pid: str) -> None:
        plan = self.store.get(pid)
        if self.busy(pid):
            raise StoreError("the plan is busy")
        if plan["status"] not in ("draft", "ready"):
            raise StoreError(f"cannot plan a plan in status {plan['status']}")
        # Results of an older plan do not match the new steps.
        shutil.rmtree(self.results_dir(pid), ignore_errors=True)
        self.store.mutate(pid, lambda p: p.update(status="planning", error=""))
        self.tasks[pid] = asyncio.create_task(self._plan(pid))

    def start_run(self, pid: str) -> None:
        plan = self.store.get(pid)
        if self.busy(pid):
            raise StoreError("the plan is busy")
        if plan["status"] in ("planning", "running"):
            raise StoreError(f"the plan is {plan['status']}")
        steps = plan["steps"]
        if not steps:
            raise StoreError("the plan has no steps yet")
        if all(s["status"] == graph.DONE for s in steps):
            raise StoreError("every step is already done")

        def reset(p: dict[str, Any]) -> None:
            for s in p["steps"]:
                # A step waiting for a person's check keeps its result: it is confirmed or checked again, not run again.
                if s["status"] not in (graph.DONE, graph.REVIEW):
                    s["status"] = graph.PENDING
                    s["error"] = ""
            p["status"] = "running"
            p["error"] = ""

        self.store.mutate(pid, reset)
        self.tasks[pid] = asyncio.create_task(self._run(pid))

    def confirm_step(self, pid: str, sid: str) -> None:
        """The person accepts a step the reviewer could not check: it counts as done. When nothing else waits for a
        person and nothing failed, the plan goes on by itself."""
        if self.busy(pid):
            raise StoreError("the plan is busy")
        plan = self.store.get(pid)
        if _step_in(plan, sid)["status"] != graph.REVIEW:
            raise StoreError("only a step waiting for a check can be confirmed")
        self._set_step(pid, sid, status=graph.DONE, error="", note="")
        current = self.store.get(pid)
        if _nothing_waits(current["steps"]) and not all(s["status"] == graph.DONE for s in current["steps"]):
            self.start_run(pid)
            return
        self.store.mutate(pid, lambda p: p.update(status=graph.plan_status(p["steps"]), error=""))
        finished = self.store.get(pid)
        self._write_step_file(finished, sid)
        self._write_report(finished)

    def start_recheck(self, pid: str, sid: str) -> None:
        """The reviewer looks at the step's saved result once more. The step's own session does not run again."""
        if self.busy(pid):
            raise StoreError("the plan is busy")
        plan = self.store.get(pid)
        if _step_in(plan, sid)["status"] != graph.REVIEW:
            raise StoreError("only a step waiting for a check can be checked again")
        # The step keeps its REVIEW status while the reviewer works, so a restart never turns it into a re-run.
        self.store.mutate(pid, lambda p: p.update(status="running", error=""))
        self.tasks[pid] = asyncio.create_task(self._recheck(pid, sid))

    def start_retry(self, pid: str, sid: str) -> None:
        """Run one step again, with every step that depends on it. The steps it depends on must be done."""
        plan = self.store.get(pid)
        if self.busy(pid):
            raise StoreError("the plan is busy")
        if plan["status"] in ("planning", "running"):
            raise StoreError(f"the plan is {plan['status']}")
        by_id = {s["id"]: s for s in plan["steps"]}
        if sid not in by_id:
            raise StoreError(f"no step {sid}")
        if any(by_id[d]["status"] != graph.DONE for d in by_id[sid]["depends_on"]):
            raise StoreError("first finish the steps this one depends on")
        affected = _downstream(plan["steps"], sid) | {sid}

        def reset(p: dict[str, Any]) -> None:
            for s in p["steps"]:
                if s["id"] in affected:
                    s.update(status=graph.PENDING, error="", result="", note="")
            p["status"] = "running"
            p["error"] = ""

        self.store.mutate(pid, reset)
        self.tasks[pid] = asyncio.create_task(self._run(pid))

    async def cancel(self, pid: str) -> None:
        task = self.tasks.get(pid)
        if task is not None and not task.done():
            await self._stop_live(pid)
            task.cancel()
            return
        plan = self.store.get(pid)
        if plan["status"] not in ("running", "planning"):
            raise StoreError("nothing to cancel")
        self._mark_cancelled(pid)

    def forget(self, pid: str) -> None:
        """Called after a plan is deleted: its result files go too."""
        shutil.rmtree(self.results_dir(pid), ignore_errors=True)
        self._live.pop(pid, None)

    def recover(self) -> None:
        """After a restart nothing runs. Interrupted work becomes resumable instead of hanging forever."""
        for plan in self.store.list():
            if plan["status"] == "planning":
                self.store.mutate(plan["id"], lambda p: p.update(status="draft", error="interrupted by a restart"))
            elif plan["status"] == "running":
                def fix(p: dict[str, Any]) -> None:
                    for s in p["steps"]:
                        if s["status"] == graph.RUNNING:
                            s["status"] = graph.PENDING
                    p["status"] = "interrupted"
                    p["error"] = "interrupted by a restart; press Resume"
                self.store.mutate(plan["id"], fix)
        self._reopen_old_check_blocks()

    def _reopen_old_check_blocks(self) -> None:
        """Plans blocked before the review status existed: the unclear check failed a step, the steps after it were
        skipped. The step now waits for a person, and the skipped steps wait with it. Nothing runs."""
        for plan in self.store.list():
            steps = plan["steps"]
            if plan["status"] in ("planning", "running") or not any(_old_block(s) for s in steps):
                continue
            for s in steps:
                if _old_block(s):
                    s.update(status=graph.REVIEW, note="")
                elif s["status"] == graph.SKIPPED and s["error"] == OLD_SKIP:
                    s.update(status=graph.PENDING, error="")
            self.store.mutate(plan["id"], lambda p, st=steps: p.update(steps=st, status=graph.plan_status(st)))

    async def shutdown(self) -> None:
        for task in list(self.tasks.values()):
            if not task.done():
                task.cancel()
        if self.tasks:
            await asyncio.gather(*self.tasks.values(), return_exceptions=True)

    # -- sessions and folders -------------------------------------------------------------------

    def _track(self, pid: str, key: str) -> None:
        self._live.setdefault(pid, set()).add(key)

    def _untrack(self, pid: str, keys: list[str]) -> None:
        self._live.get(pid, set()).difference_update(keys)

    async def _stop_live(self, pid: str) -> None:
        keys = sorted(self._live.get(pid, set()))
        results = await asyncio.gather(*(self.gw.stop(k) for k in keys), return_exceptions=True)
        for key, res in zip(keys, results):
            if isinstance(res, GatewayError):
                log.info("plans: could not stop session %s: %s", key, res.code)

    async def _slot_row(self, key: str) -> dict[str, Any] | None:
        """The session's row from the slot list. Waits of parallel steps share one list request."""
        now = time.monotonic()
        if now - self._slots_at > SLOTS_TTL_S:
            self._slots = {str(r.get("key") or ""): r for r in await self.gw.slots()}
            self._slots_at = now
        return self._slots.get(key)

    def _root_map_path(self) -> Path:
        return self.data_dir / "folders.json"

    def _root_map(self) -> dict[str, str]:
        try:
            data = json.loads(self._root_map_path().read_text(encoding="utf-8"))
            return {str(k): str(v) for k, v in data.items()} if isinstance(data, dict) else {}
        except (FileNotFoundError, ValueError):
            return {}

    def _save_root_map(self, data: dict[str, str]) -> None:
        self.data_dir.mkdir(parents=True, exist_ok=True)
        tmp = self._root_map_path().with_suffix(".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(self._root_map_path())

    async def _folder(self, project: str) -> str:
        """The folder the app keeps for the project (created on first use).

        Kiro Crew lets an app nest only under folders it created, and the person's own folder for the project is
        not one of them, so the app has its own folder per project. Its id is kept in folders.json; the folder
        list is not used, because it did not show the folders the app had just created.
        """
        async with self._folder_lock:
            known = self._root_map()
            root = known.get(project, "")
            if not root:
                created = await self.gw.create_folder(f"{FOLDER_PREFIX}{Path(project).name or 'home'}"[:80],
                                                      project_dir=project)
                root = str(created.get("id") or "")
                if not root:
                    raise GatewayError(0, "could not create a folder", "no_folder")
                known[project] = root
                self._save_root_map(known)
            return root

    async def _forget_root(self, project: str) -> None:
        async with self._folder_lock:
            known = self._root_map()
            if known.pop(project, None) is not None:
                self._save_root_map(known)

    async def _open_session(self, project: str, name: str, title: str, memory_mode: str, trust: bool = True) -> str:
        """Create a session in the project's folder and return its key. If the gateway no longer has the
        folder (the person deleted it), the stored id is dropped and a new folder is made, once."""
        if not Path(project).is_dir():
            raise GatewayError(0, f"the project folder does not exist: {project}", "no_project")
        for attempt in (1, 2):
            folder = await self._folder(project)
            try:
                row = await self.gw.create_slot(name=name, title=title[:80], folder_id=folder, memory_mode=memory_mode)
            except GatewayError as exc:
                if attempt == 2 or exc.status not in (400, 404):
                    raise
                log.info("plans: the project folder is gone, a new one is made")
                await self._forget_root(project)
                continue
            key = str(row.get("key") or row.get("name") or "")
            if not key:
                raise GatewayError(0, "creating the session returned no key", "no_key")
            await self.gw.set_project(key, project)
            if trust:  # a step with trust off waits for approvals in its own session, as the person decides
                await self.gw.trust(key)
            return key
        raise GatewayError(0, "could not create a session", "no_session")  # not reached

    def _credits(self, keys: list[str]) -> float:
        return credits_mod.credits_for_slots(keys, self.home)

    async def _credits_loop(self, sessions: Callable[[], list[str]], apply: Callable[[float], None]) -> None:
        """Show credits while the work runs: the journal is read in a thread every CREDITS_TICK_S. ``sessions``
        gives the session keys to count at each read, so sessions that start later are included."""
        while True:
            await asyncio.sleep(CREDITS_TICK_S)
            apply(await asyncio.to_thread(self._credits, sessions()))

    # -- planning -------------------------------------------------------------------------------

    async def _plan(self, pid: str) -> None:
        cfg = settings.load(self.data_dir)
        plan = self.store.get(pid)
        keys: list[str] = []
        base = float(plan.get("planning_credits") or 0.0)
        ticker = asyncio.create_task(self._credits_loop(
            lambda: keys, lambda t: self.store.mutate(pid, lambda p: p.update(planning_credits=round(base + t, 4)))))
        try:
            if plan["use_obsidian"]:
                sources = (f"База знаний Obsidian: {cfg['obsidian_path']}. Найди релевантные заметки "
                           "(rg -il по ключевым словам), прочитай их и учти. В описании шагов укажи названия "
                           "использованных заметок. Если доступны MCP-инструменты базы знаний (obsidian, "
                           "department-knowledge), используй и их.")
            else:
                sources = "Внешние заметки не используй, опирайся на цель и рабочую папку."
            text_prompt = prompts.render(prompts.get(self.data_dir, prompts.PLANNER), {
                "request": plan["request"] or plan["title"],
                "project": plan["project"] or str(Path.home()),
                "sources": sources,
            })
            project = plan["project"] or str(Path.home())
            key = await self._open_session(project, f"flow-plan-{secrets.token_hex(3)}", texts.text("session_plan", app_language(), title=plan["title"]),
                                           "temporary" if cfg["temporary_sessions"] else "persistent",
                                           trust=bool(cfg["planner_trust"]))
            keys.append(key)
            self._track(pid, key)
            self.store.mutate(pid, lambda p: p.update(planning_slot_keys=list(keys)))
            send_id = f"plan-{secrets.token_hex(4)}"
            await self.gw.send(key, text_prompt, send_id)
            answer = await wait_reply(self.gw, key, send_id, cfg["step_timeout_s"], row_of=self._slot_row)
            steps = graph.normalize(parse_plan_json(answer))
            graph.validate(steps)

            def apply(p: dict[str, Any]) -> None:
                p["steps"] = steps
                p["goal"] = p["request"] or p["title"]
                p["status"] = "ready"
                p["error"] = ""
            planned = self.store.mutate(pid, apply)
            self._write_plan_file(planned)
        except (GatewayError, PlanParseError, graph.PlanError) as exc:
            self.store.mutate(pid, lambda p: p.update(status="draft", error=str(exc)[:500]))
        except asyncio.CancelledError:
            self.store.mutate(pid, lambda p: p.update(status="draft", error="planning cancelled"))
            raise
        except Exception as exc:  # never leave a plan stuck in "planning"
            log.exception("plans: planning %s crashed", pid)
            self.store.mutate(pid, lambda p: p.update(status="draft", error=f"internal error: {exc}"[:500]))
        finally:
            ticker.cancel()
            await asyncio.sleep(USAGE_FLUSH_S)
            total = round(base + await asyncio.to_thread(self._credits, list(keys)), 4)
            self.store.mutate(pid, lambda p: p.update(planning_credits=total))
            self._untrack(pid, keys)
            if cfg["temporary_sessions"]:
                await self._discard(keys)

    # -- running --------------------------------------------------------------------------------

    async def _run(self, pid: str) -> None:
        cfg = settings.load(self.data_dir)
        inflight: dict[asyncio.Task, str] = {}
        limit_hit = False
        try:
            while True:
                plan = self.store.get(pid)
                steps = plan["steps"]
                if graph.mark_blocked(steps):
                    self.store.mutate(pid, lambda p, st=steps: p.update(steps=st))
                free = max(0, cfg["max_parallel"] - len(inflight))
                if over_limit(plan):
                    # Checked before each step starts, never in the middle of one: running steps finish.
                    limit_hit = True
                    free = 0
                    if not inflight:
                        break
                for s in graph.ready(steps)[:free]:
                    self._set_step(pid, s["id"], status=graph.RUNNING, error="")
                    task = asyncio.create_task(self._step(pid, s["id"], cfg))
                    inflight[task] = s["id"]
                if not inflight:
                    break
                done, _ = await asyncio.wait(list(inflight), return_when=asyncio.FIRST_COMPLETED)
                for t in done:
                    inflight.pop(t, None)
            self._finish(pid, limit_hit)
        except asyncio.CancelledError:
            for t in inflight:
                t.cancel()
            await asyncio.gather(*inflight, return_exceptions=True)
            self._mark_cancelled(pid)
            self._write_report(self.store.get(pid))
            raise
        except Exception as exc:  # the run must end in a visible state, never silently
            log.exception("plans: run %s crashed", pid)
            self.store.mutate(pid, lambda p: p.update(status="failed", error=f"internal error: {exc}"[:500]))

    def _finish(self, pid: str, limit_hit: bool = False) -> None:
        """The plan's state when a run ends: the status is derived from the steps, the report is written, the person told."""
        current = self.store.get(pid)
        final = graph.plan_status(current["steps"])
        failed = [s["id"] for s in current["steps"] if s["status"] in graph.TERMINAL_BAD]
        error = f"not finished: {', '.join(failed)}" if failed else ""
        if limit_hit and final != "done":
            error = limit_text(current)
        finished = self.store.mutate(pid, lambda p: p.update(status=final, error=error))
        self._write_report(finished)
        lang = app_language()
        notify.send(texts.text("notify_plan", lang, status=texts.status(final, lang)), finished["title"])

    async def _step(self, pid: str, sid: str, cfg: dict[str, Any]) -> None:
        plan = self.store.get(pid)
        step = next(s for s in plan["steps"] if s["id"] == sid)
        by_id = {s["id"]: s for s in plan["steps"]}
        deps_text = "\n".join(
            f"### {d}. {by_id[d]['title']}\n{(by_id[d]['result'] or texts.text('no_result', app_language()))[:3000]}"
            for d in step["depends_on"]
        ) or "(нет зависимостей)"
        template = prompts.get(self.data_dir, prompts.STEP)
        base = float(step.get("credits") or 0.0)  # credits of earlier runs of this step stay counted
        keys: list[str] = []      # the step's own sessions: its slot keys, shown as its chat
        reviews: list[str] = []   # the reviewer sessions of its check: not a chat, but their credits are the step's
        error = ""
        ok = False
        attempts = 1 + max(0, int(cfg["retries"]))
        ticker = asyncio.create_task(self._credits_loop(
            lambda: keys + reviews, lambda t: self._set_step(pid, sid, credits=round(base + t, 4))))
        try:
            for attempt in range(1, attempts + 1):
                note = "" if attempt == 1 else (
                    f"\nПредыдущая попытка не удалась: {error}. Исправь это и доведи шаг до конца.\n")
                try:
                    key = await self._open_session(
                        plan["project"] or str(Path.home()), f"flow-{sid}-{secrets.token_hex(3)}",
                        texts.text("session_step", app_language(), sid=sid, title=step["title"]), "temporary" if cfg["temporary_sessions"] else "persistent",
                        trust=bool(step.get("trust", True)))
                    keys.append(key)
                    self._track(pid, key)
                    self._set_step(pid, sid, attempts=attempt, slot_keys=list(keys))
                    text = prompts.render(template, {
                        "goal": plan["goal"] or plan["request"] or plan["title"],
                        "project": plan["project"] or str(Path.home()),
                        "step_id": sid,
                        "step_title": step["title"],
                        "step_description": step["description"] or step["title"],
                        "step_check": step.get("check") or "не задан: оцени по заданию, что считать готовым",
                        "dependencies": deps_text,
                        "retry_note": note,
                    })
                    send_id = f"step-{sid}-{secrets.token_hex(3)}"
                    await self.gw.send(key, text, send_id)
                    answer = await wait_reply(
                        self.gw, key, send_id, cfg["step_timeout_s"], row_of=self._slot_row,
                        on_state=lambda st: self._set_step(pid, sid, note=texts.text("note_approval", app_language()) if st == "approval" else ""),
                        on_long_approval=lambda n=attempt: notify.once(
                            f"{pid}:{sid}:approval:{n}", texts.text("notify_approval", app_language()),
                            texts.text("notify_approval_body", app_language(), plan=plan["title"], sid=sid, step=step["title"])))
                    status, reason = ("done", "")
                    if step.get("check"):
                        status, reason = await self._judge(pid, plan, step, answer, reviews)
                    if status == "fail":
                        raise _CheckFailed(reason)  # the step is run again, with the reason in its prompt
                    if status == "review":
                        # The reviewer could not decide: the step keeps its result and waits for a person.
                        self._set_step(pid, sid, status=graph.REVIEW, result=answer[:RESULT_MAX], error=reason, note="")
                        lang = app_language()
                        notify.once(f"{pid}:{sid}:review", texts.text("notify_review", lang),
                                    texts.text("notify_review_body", lang, plan=plan["title"], sid=sid, step=step["title"]))
                    else:
                        self._set_step(pid, sid, status=graph.DONE, result=answer[:RESULT_MAX], error="", note="")
                    ok = True  # not a failure either way: no FAILED status below
                    break
                except (GatewayError, _CheckFailed) as exc:
                    error = str(exc) or getattr(exc, "code", "") or "gateway error"
            if not ok:
                self._set_step(pid, sid, status=graph.FAILED, error=error[:2000], note="")
                notify.once(f"{pid}:{sid}:failed", texts.text("notify_failed", app_language()),
                            f"{plan['title']} · №{sid} {step['title']}: {error[:150]}")
        finally:
            ticker.cancel()
            await asyncio.sleep(USAGE_FLUSH_S)
            total = await asyncio.to_thread(self._credits, keys + reviews)
            self._set_step(pid, sid, credits=round(base + total, 4), note="")
            self._untrack(pid, keys + reviews)
            self._write_step_file(self.store.get(pid), sid)
            if cfg["temporary_sessions"]:
                await self._discard(keys)  # the reviewer sessions are deleted by the reviewer call itself

    async def _judge(self, pid: str, plan: dict[str, Any], step: dict[str, Any], answer: str,
                     reviews: list[str]) -> tuple[str, str]:
        """The step's own check, judged by a reviewer session: read-only, trust off. Returns (status, reason):
        done, fail (the step runs again with the reason) or review (the reviewer could not decide: a person checks).
        Each reviewer session goes into ``reviews`` and is tracked as live, so its credits count and Stop reaches it."""
        gw = self.gw

        def record(key: str) -> None:
            reviews.append(key)
            self._track(pid, key)

        async def ask(prompt: str) -> str:
            return await ask_session(gw, project=plan["project"] or "", title=texts.text("session_check", app_language(), title=step["title"]),
                                     message=prompt, timeout=VERIFY_TIMEOUT_S, name_prefix="check", on_key=record)

        context = {"title": f"№{step['id']} {step['title']}", "description": step["description"],
                   "summary": answer[:RESULT_MAX]}
        verdict = await verify([step["check"]], {}, context, launch=ask)
        if verdict.result == "pass":
            return "done", ""
        if verdict.result == "fail":
            return "fail", decide(verdict)[1]
        return "review", _review_reason(verdict)

    async def _judge_again(self, pid: str, sid: str, plan: dict[str, Any], step: dict[str, Any]) -> tuple[str, str]:
        """_judge for a step that already has its result: the credits of its reviewer sessions are added to the step's
        credits, as they are in a run, and the total is saved when the check ends, even if the plan was stopped."""
        reviews: list[str] = []
        base = float(step.get("credits") or 0.0)  # credits of earlier runs stay counted
        ticker = asyncio.create_task(self._credits_loop(
            lambda: reviews, lambda t: self._set_step(pid, sid, credits=round(base + t, 4))))
        try:
            return await self._judge(pid, plan, step, step["result"], reviews)
        finally:
            ticker.cancel()
            await asyncio.sleep(USAGE_FLUSH_S)
            total = await asyncio.to_thread(self._credits, list(reviews))
            self._set_step(pid, sid, credits=round(base + total, 4))
            self._untrack(pid, reviews)

    async def _recheck(self, pid: str, sid: str) -> None:
        """A person asked for a new check of a waiting step. Only the reviewer runs; the step is not run again."""
        try:
            plan = self.store.get(pid)
            step = _step_in(plan, sid)
            status, reason = await self._judge_again(pid, sid, plan, step)
        except asyncio.CancelledError:
            self._finish(pid)  # the plan was stopped: the step stays waiting for a person
            raise
        except Exception as exc:  # a broken check must not leave the plan running forever
            log.exception("plans: recheck of %s/%s crashed", pid, sid)
            status, reason = "review", texts.text("review_error", app_language(), error=str(exc)[:300] or type(exc).__name__)
        if status == "done":
            self._set_step(pid, sid, status=graph.DONE, error="", note="")
        elif status == "fail":
            self._set_step(pid, sid, status=graph.FAILED, error=reason[:2000], note="")
        else:
            self._set_step(pid, sid, status=graph.REVIEW, error=reason[:2000], note="")
        current = self.store.get(pid)
        if status == "done" and _nothing_waits(current["steps"]) and not all(s["status"] == graph.DONE for s in current["steps"]):
            await self._run(pid)  # the steps that waited for this one go on
        else:
            self._finish(pid)

    def _set_step(self, pid: str, sid: str, **patch: Any) -> None:
        def apply(p: dict[str, Any]) -> None:
            for s in p["steps"]:
                if s["id"] == sid:
                    s.update(patch)
        self.store.mutate(pid, apply)

    def _mark_cancelled(self, pid: str) -> None:
        def fix(p: dict[str, Any]) -> None:
            for s in p["steps"]:
                if s["status"] in (graph.RUNNING, graph.PENDING):
                    s["status"] = graph.CANCELLED if s["status"] == graph.RUNNING else graph.PENDING
                s["note"] = ""
            p["status"] = "cancelled"
            p["error"] = "cancelled by the user"
        self.store.mutate(pid, fix)

    # -- result files -------------------------------------------------------------------------

    def _write_plan_file(self, plan: dict[str, Any]) -> None:
        d = self.results_dir(plan["id"])
        d.mkdir(parents=True, exist_ok=True)
        lines = [f"# {plan['title']}", "", f"Цель: {plan.get('goal') or plan['request']}",
                 f"Папка: {plan['project'] or 'домашняя'}", f"Создан план: {_when(plan['created_at'])}", "", "## Шаги", ""]
        for s in plan["steps"]:
            deps = ", ".join(f"№{d_}" for d_ in s["depends_on"]) or "нет"
            lines.append(f"- **№{s['id']}. {s['title']}** — зависит от: {deps}")
            if s["description"]:
                lines.append(f"  {s['description']}")
        (d / "plan.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    def _write_step_file(self, plan: dict[str, Any], sid: str) -> None:
        step = next((s for s in plan["steps"] if s["id"] == sid), None)
        if step is None:
            return
        d = self.results_dir(plan["id"])
        d.mkdir(parents=True, exist_ok=True)
        by_id = {s["id"]: s for s in plan["steps"]}
        deps = ", ".join(f"№{x} {by_id[x]['title']}" for x in step["depends_on"]) or "нет"
        body = [
            f"# №{step['id']}. {step['title']}", "",
            f"План: {plan['title']}",
            f"Статус: {STATUS_RU.get(step['status'], step['status'])}",
            f"Попыток: {step['attempts']} · кредитов: {round(step['credits'], 4)}",
            f"Зависит от: {deps}", "",
            "## Задание", "", step["description"] or step["title"], "",
            "## Критерий проверки", "", step.get("check") or "не задан", "",
            "## Результат", "", step["result"] or "(пусто)", "",
        ]
        if step["error"]:
            body += ["## Ошибка", "", step["error"], ""]
        (d / step_filename(step)).write_text("\n".join(body), encoding="utf-8")

    def _write_report(self, plan: dict[str, Any]) -> None:
        d = self.results_dir(plan["id"])
        d.mkdir(parents=True, exist_ok=True)
        steps = plan["steps"]
        total = plan.get("planning_credits", 0.0) + sum(s["credits"] for s in steps)
        lines = [f"# Отчёт: {plan['title']}", "",
                 f"Статус плана: {STATUS_RU.get(plan['status'], plan['status'])}",
                 f"Цель: {plan.get('goal') or plan['request']}",
                 f"Кредитов всего: {round(total, 4)} (планировщик {round(plan.get('planning_credits', 0.0), 4)})",
                 f"Обновлено: {_when(plan['updated_at'])}", "", "## Шаги", ""]
        for s in steps:
            lines.append(f"- [{STATUS_RU.get(s['status'], s['status'])}] **№{s['id']} {s['title']}** — "
                         f"{round(s['credits'], 4)} кр. — [{step_filename(s)}]({step_filename(s)})")
        lines += ["", "Все файлы этой папки можно передать в чат: достаточно указать путь к папке."]
        (d / "report.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    async def open_analysis(self, pid: str) -> str:
        """A persistent session in the plan's folder, opened with the analysis prompt. The user keeps talking to it."""
        plan = self.store.get(pid)
        if self.busy(pid):
            raise StoreError("the plan is busy")
        if not plan["steps"]:
            raise StoreError("the plan has no steps yet")
        project = plan["project"] or str(Path.home())
        key = await self._open_session(project, f"flow-analysis-{secrets.token_hex(3)}",
                                       texts.text("session_analysis", app_language(), title=plan["title"]), "persistent")
        checks = "\n".join(
            f"- №{s['id']} {s['title']}: {s.get('check') or 'критерий не задан'} (статус: {STATUS_RU.get(s['status'], s['status'])})"
            for s in plan["steps"])
        text = prompts.render(prompts.get(self.data_dir, prompts.ANALYSIS), {
            "title": plan["title"], "goal": plan.get("goal") or plan["request"] or plan["title"],
            "results_dir": str(self.results_dir(pid)), "checks": checks,
        })
        send_id = f"analysis-{secrets.token_hex(4)}"
        await self.gw.send(key, text, send_id)
        self.store.mutate(pid, lambda p: p.update(analysis_sessions=list(p.get("analysis_sessions") or []) + [key]))
        return key

    async def _discard(self, keys: list[str]) -> None:
        """Delete temporary sessions after their credits are read. A failed delete only leaves a session behind."""
        for key in keys:
            try:
                await self.gw.delete_slot(key)
            except GatewayError as exc:
                log.info("plans: could not delete temporary session %s: %s", key, exc.code)


def _downstream(steps: list[dict[str, Any]], sid: str) -> set[str]:
    """Ids of the steps that depend on ``sid``, directly or through other steps."""
    children: dict[str, list[str]] = {}
    for s in steps:
        for d in s["depends_on"]:
            children.setdefault(d, []).append(s["id"])
    out: set[str] = set()
    stack = [sid]
    while stack:
        for c in children.get(stack.pop(), []):
            if c not in out:
                out.add(c)
                stack.append(c)
    return out
