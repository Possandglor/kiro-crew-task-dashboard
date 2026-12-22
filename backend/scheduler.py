"""Scheduled launches: a loop inside the gateway process starts todos whose time has come.

Why not a KiroCrew cron: a script job cannot get the app token, so it could not call the launch route.
The loop runs while the gateway runs, so a todo set for 12:00 starts at 12:00 if the gateway is up,
or at the first tick after it comes back up.

A todo is launched only if it has an approved description. Without one, the schedule is cleared and
nothing is launched (the person asked for exactly that).
"""

from __future__ import annotations

import asyncio
import time
from datetime import datetime
from typing import Any, Callable

from .gateway import Gateway, GatewayError
from . import notify, settings, timesheet, verification, watchdog
from .launcher import launch
from .store import StoreError, TodoStore

INTERVAL_S = 30.0
WATCH_EVERY_S = 60.0  # the session watchdog polls once a minute, whatever the tick interval
POLL_TIMEOUT_S = watchdog.POLL_TIMEOUT_S


_SCHEDULE_FAILED = {
    "en": "scheduled launch failed: {error}",
    "uk": "запуск за розкладом не вдався: {error}",
    "ru": "запуск по расписанию не удался: {error}",
}


def _lang() -> str:
    from . import settings
    return settings.language()

def due_now(todos: list[dict[str, Any]], by_id: dict[str, dict[str, Any]], now: float) -> list[dict[str, Any]]:
    """Todos to launch this tick.

    A plain scheduled todo launches at its time. A chained todo (``after`` another task) launches once that task is
    done, not before its own time if it has one. A chained todo whose predecessor is not done yet is left alone, so
    its schedule is kept for when it can run.
    """
    out = []
    for t in todos:
        if t["status"] == "running":
            continue
        if t.get("after"):
            prev = by_id.get(t["after"])
            ready_at = t.get("scheduled_at")
            # No approved description: wait quietly for the person to approve it (no schedule change, no version churn).
            approved = bool(t.get("description"))
            if approved and t["status"] == "open" and prev and prev["status"] == "done" and (ready_at is None or ready_at <= now):
                out.append(t)
        elif t.get("scheduled_at") and t["scheduled_at"] <= now:
            out.append(t)
    return out


class Scheduler:
    def __init__(self, ctx: Any, *, now: Callable[[], float] = time.time, interval: float = INTERVAL_S,
                 make_gateway: Callable[[Any], Gateway] | None = None, delivery: Any = None) -> None:
        self.ctx = ctx
        self.now = now
        self.interval = interval
        self._make_gateway = make_gateway or self._default_gateway
        # The delivery snapshot service (facts.service.FactsService). None: no daily refresh.
        self.delivery = delivery
        self._task: asyncio.Task | None = None
        self._watch_at = float("-inf")  # when the session watchdog last polled

    @staticmethod
    def _default_gateway(ctx: Any) -> Gateway:
        async def token() -> str:
            return await ctx.app_token()
        return Gateway(token)

    def start(self) -> None:
        if self._task is None:
            self._task = asyncio.get_running_loop().create_task(self._run())

    async def stop(self) -> None:
        if self._task is not None:
            self._task.cancel()
            try:
                await self._task
            except (asyncio.CancelledError, Exception):  # noqa: BLE001
                pass
            self._task = None

    async def _run(self) -> None:
        while True:
            try:
                await self.tick()
            except asyncio.CancelledError:
                raise
            except Exception as exc:  # noqa: BLE001 - the loop must survive any one bad tick
                self.ctx.logger.info("task-dashboard: scheduler tick failed: %s", type(exc).__name__)
            await asyncio.sleep(self.interval)

    async def _watch_sessions(self, todos: list[dict[str, Any]], now: float) -> None:
        """Poll the running sessions once a minute (watchdog.py). Reads from the gateway only: a state change
        notifies once, and nothing is stopped or restarted here."""
        if now - self._watch_at < WATCH_EVERY_S:
            return
        self._watch_at = now
        watch = watchdog.shared(self.ctx.data_dir)
        watch.stall_s = settings.watch_minutes("stall_minutes") * 60.0
        watch.approval_s = settings.watch_minutes("approval_minutes") * 60.0
        gw = self._make_gateway(self.ctx)
        try:
            slots = await asyncio.wait_for(gw.slots(), POLL_TIMEOUT_S)
        except Exception:  # noqa: BLE001 - a failed poll is counted, never raised: the tick must go on
            events = watch.gateway_failed()
        else:
            watch.gateway_ok()
            events = watch.observe(slots, await self._activity(gw, slots), now)
        if not events:
            return
        titles = {str(t["launched_session_id"]): str(t.get("title") or "")
                  for t in todos if t.get("launched_session_id")}
        lang = settings.language()
        for ev in events:
            minutes = (watch.stall_s if ev.state == watchdog.STALLED else watch.approval_s) // 60
            title, body = watchdog.alert_text(ev, task=titles.get(ev.key, ""), minutes=int(minutes), lang=lang)
            notify.send(title, body)
            self.ctx.logger.info("task-dashboard: session watch: %s", ev.state)

    def _remind_timesheet(self, now: float) -> None:
        """Friday from 15:00 local: one desktop reminder per ISO week to log the week. Never sent to a chat."""
        week = timesheet.reminder_due(self.ctx.data_dir, datetime.fromtimestamp(now))
        if week is None:
            return
        title, body = timesheet.REMIND_TEXT.get(settings.language(), timesheet.REMIND_TEXT["en"])
        notify.send(title, body)
        timesheet.mark_reminded(self.ctx.data_dir, week)

    @staticmethod
    async def _activity(gw: Gateway, slots: list[Any]) -> dict[str, str]:
        """The fingerprint of each running session's newest messages. A session whose read fails keeps its last state."""
        out: dict[str, str] = {}
        for slot in slots:
            if not isinstance(slot, dict) or slot.get("running") is not True or not slot.get("key"):
                continue
            try:
                msgs = await asyncio.wait_for(gw.messages(str(slot["key"])), POLL_TIMEOUT_S)
            except Exception:  # noqa: BLE001 - one unreadable session must not stop the others
                continue
            out[str(slot["key"])] = watchdog.fingerprint(msgs, slot.get("queue_depth"))
        return out

    async def tick(self) -> list[str]:
        """Launch every due todo once. Returns the ids launched in this tick."""
        store = TodoStore(self.ctx.data_dir)
        due_at = self.now()
        todos = await asyncio.to_thread(store.list)
        await self._watch_sessions(todos, due_at)
        self._remind_timesheet(due_at)
        if self.delivery is not None and self.delivery.snapshot_due(due_at):
            # Once a day the delivery snapshot is refreshed in the background, so the task list has fresh badges.
            projects = [p["path"] for p in await asyncio.to_thread(store.project_index)]
            self.delivery.refresh_snapshot_in_background(todos, projects)
        # Tasks waiting for their check (a restart, or a finish from the CLI) are verified here, once each.
        for todo_id in verification.pending(store):
            verification.schedule(self.ctx.data_dir, lambda: self._make_gateway(self.ctx), todo_id)
        by_id = {t["id"]: t for t in todos}
        due = due_now(todos, by_id, due_at)
        launched: list[str] = []
        if not due:
            return launched
        gw = self._make_gateway(self.ctx)
        for todo in due:
            try:
                if not todo.get("description"):
                    await asyncio.to_thread(store.update, todo["id"], todo["version"], scheduled_at=None)
                    self.ctx.logger.info("task-dashboard: %s is due but has no approved description; not launched", todo["id"])
                    continue
                names = {p["path"]: p["name"] for p in await asyncio.to_thread(store.project_index)}
                previous = by_id.get(todo.get("after") or "")
                made: dict = {}
                playbook = await asyncio.to_thread(store.playbook, todo["project"])
                key = await launch(gw, todo, names.get(todo["project"], ""), previous=previous, record=made,
                                   playbook=playbook)
                await asyncio.to_thread(store.mark_launched, todo["id"], todo["version"], key)
                if made:
                    await asyncio.to_thread(store.set_worktree, todo["id"], made["worktree_path"],
                                            made["worktree_branch"], made["worktree_base"])
                launched.append(todo["id"])
            except (GatewayError, StoreError) as exc:
                reason = _SCHEDULE_FAILED[_lang()].format(error=exc)[:500]
                fresh = await asyncio.to_thread(store.get, todo["id"])
                await asyncio.to_thread(store.set_status, todo["id"], fresh["version"], "blocked", blocked_reason=reason)
                fresh = await asyncio.to_thread(store.get, todo["id"])
                await asyncio.to_thread(store.update, todo["id"], fresh["version"], scheduled_at=None)
                self.ctx.logger.info("task-dashboard: scheduled launch of %s failed: %s", todo["id"], exc.__class__.__name__)
        return launched
