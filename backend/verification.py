"""The gate in front of `done`: a task with acceptance criteria is verified before it is marked done.

`request_done` moves a task to `verifying` (or refuses it when it has no criteria). `schedule` runs the reviewer
for it in the background; the outcome is written back as done or blocked, with the verdict kept on the task.
`pending` finds verifying tasks that have no run yet, so a restart or a CLI call is picked up by the scheduler.
`force_done` is the explicit way out, with a reason that is kept in the notes.
"""

from __future__ import annotations

import asyncio
import logging
import time
from typing import Any, Callable

from . import facts
from .facts.service import shared
from .gateway import Gateway
from .launcher import ask_session, effective_trust
from .store import StoreError, TodoStore, VersionConflict
from .verifier import NO_CRITERIA, criteria_list, decide, record, verify

VERIFY_TIMEOUT_S = 300.0
log = logging.getLogger(__name__)
_active: set[str] = set()


def criteria_of(todo: dict[str, Any]) -> list[str]:
    return criteria_list(todo.get("acceptance") or [])


def request_done(store: TodoStore, todo_id: str, expected_version: int, *, summary: str = "") -> dict[str, Any]:
    """The gate: a task with criteria goes to verifying; a task without criteria is refused."""
    todo = store.get(todo_id)
    if not criteria_of(todo):
        raise StoreError(NO_CRITERIA)
    if todo["status"] == "verifying":
        return todo
    return store.set_status(todo_id, expected_version, "verifying", summary=summary)


def force_done(store: TodoStore, todo_id: str, expected_version: int, reason: str) -> dict[str, Any]:
    """Close without the check. The reason is required; it is kept in the notes and in the task's verdict."""
    reason = (reason or "").strip()
    if not reason:
        raise StoreError("a reason is required to close a task without the check")
    verdict = {"at": time.time(), "result": "forced", "status": "done", "reason": reason, "error": "", "items": [],
               "mode": "forced"}
    return store.force_done(todo_id, expected_version, reason, verdict)


def confirm(store: TodoStore, todo_id: str, expected_version: int) -> dict[str, Any]:
    """The person confirms the criteria the reviewer could not check. Allowed only for a blocked task whose check
    found nothing failed (an unknown criterion); a failed criterion must be fixed, then checked again."""
    todo = store.get(todo_id)
    if todo["status"] != "blocked" or (todo.get("verdict") or {}).get("mode") != "verifier":
        raise StoreError("there is no check result to confirm: the task is not blocked by the check")
    items = list((todo.get("verdict") or {}).get("items") or [])
    if any(i.get("verdict") == "fail" for i in items):
        raise StoreError("the check found a criterion not done: fix it and check again, or close by force")
    open_items = [i for i in items if i.get("verdict") != "pass"]
    if not open_items:
        raise StoreError("nothing to confirm")
    confirmed = [dict(i, verdict="pass", evidence="Підтверджено людиною. " + str(i.get("evidence") or "")) if i.get("verdict") != "pass"
                 else i for i in items]
    verdict = {"at": time.time(), "result": "human", "status": "done", "reason": "", "error": "", "items": confirmed,
               "mode": "human"}
    note = "Підтверджено людиною: " + "; ".join(str(i.get("text") or "") for i in open_items)
    return store.close_by_hand(todo_id, expected_version, verdict, note=note)


def manual_done(store: TodoStore, todo_id: str, expected_version: int) -> dict[str, Any]:
    """The person closes the task in the app: they are the check. The verdict says so; no reviewer runs."""
    verdict = {"at": time.time(), "result": "manual", "status": "done", "reason": "", "error": "", "items": [],
               "mode": "manual"}
    return store.close_by_hand(todo_id, expected_version, verdict)


def pending(store: TodoStore) -> list[str]:
    return [t["id"] for t in store.list(status="verifying")]


def schedule(data_dir: Any, make_gateway: Callable[[], Gateway], todo_id: str) -> bool:
    """Start the check of one verifying task in the background. False if it is already running."""
    if todo_id in _active:
        return False
    _active.add(todo_id)
    asyncio.get_running_loop().create_task(_guarded(data_dir, make_gateway, todo_id))
    return True


async def _guarded(data_dir: Any, make_gateway: Callable[[], Gateway], todo_id: str) -> None:
    try:
        await run(data_dir, make_gateway, todo_id)
    except VersionConflict:
        log.info("task-dashboard: verification of %s met a newer edit; the scheduler will look again", todo_id)
    except Exception as exc:  # an unexpected failure must not leave the task verifying forever
        log.exception("task-dashboard: verification of %s failed", todo_id)
        await _block(data_dir, todo_id, f"внутрішня помилка перевірки: {type(exc).__name__}")
    finally:
        _active.discard(todo_id)


async def _block(data_dir: Any, todo_id: str, reason: str) -> None:
    store = TodoStore(data_dir)
    try:
        todo = await asyncio.to_thread(store.get, todo_id)
        if todo["status"] == "verifying":
            await asyncio.to_thread(store.set_status, todo_id, todo["version"], "blocked", blocked_reason=reason)
    except (StoreError, VersionConflict):
        pass  # gone, or changed by the person meanwhile: their state wins


def note_text(verdict: Any, status: str) -> str:
    if verdict.result == "error":
        return f"Перевірка: помилка - {verdict.error}"
    head = "Перевірка: пройдено" if status == "done" else "Перевірка: не пройдено"
    lines = [head]
    for item in verdict.items:
        lines.append(f"{item['id']}. [{item['verdict']}] {item.get('text', '')} - {item['evidence']}")
    return "\n".join(lines)


async def run(data_dir: Any, make_gateway: Callable[[], Gateway], todo_id: str) -> None:
    store = TodoStore(data_dir)
    todo = await asyncio.to_thread(store.get, todo_id)
    if todo["status"] != "verifying":
        return
    criteria = criteria_of(todo)
    if not criteria:
        await _block(data_dir, todo_id, NO_CRITERIA)
        return
    index = await asyncio.to_thread(store.project_index)
    names = {p["path"]: p["name"] for p in index}
    playbook = next((p.get("playbook") for p in index if p["path"] == todo.get("project")), None)
    gw = make_gateway()
    cache = shared(data_dir).cache
    facts_now = await asyncio.to_thread(facts.todo_facts, todo, cache=cache, network=True)
    context = {"title": todo["title"], "description": todo.get("description") or "", "summary": todo.get("summary") or ""}
    project_name = names.get(todo.get("project") or "", "")

    async def ask(prompt: str) -> str:
        return await ask_session(gw, project=todo.get("project") or "", title=f"Перевірка: {todo['title']}",
                                 message=prompt, timeout=VERIFY_TIMEOUT_S, project_name=project_name,
                                 by_name=not todo.get("project"), all_replies=True,
                                 trust=effective_trust(todo, playbook))

    verdict = await verify(criteria, facts_now, context, launch=ask)
    status, reason = decide(verdict)
    current = await asyncio.to_thread(store.get, todo_id)
    if current["status"] != "verifying":
        return  # closed or changed by the person while the reviewer worked: keep their outcome
    await asyncio.to_thread(store.set_verdict, todo_id, current["version"], record(verdict, status, reason, time.time()))
    await asyncio.to_thread(store.add_note, todo_id, note_text(verdict, status))
    current = await asyncio.to_thread(store.get, todo_id)
    await asyncio.to_thread(store.set_status, todo_id, current["version"], status, blocked_reason=reason)
