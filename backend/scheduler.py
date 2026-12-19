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
from typing import Any, Callable

from .gateway import Gateway, GatewayError
from .launcher import launch
from .store import StoreError, TodoStore

INTERVAL_S = 30.0


_SCHEDULE_FAILED = {
    "en": "scheduled launch failed: {error}",
    "uk": "запуск за розкладом не вдався: {error}",
    "ru": "запуск по расписанию не удался: {error}",
}


def _lang() -> str:
    from . import settings
    return settings.language()

class Scheduler:
    def __init__(self, ctx: Any, *, now: Callable[[], float] = time.time, interval: float = INTERVAL_S,
                 make_gateway: Callable[[Any], Gateway] | None = None) -> None:
        self.ctx = ctx
        self.now = now
        self.interval = interval
        self._make_gateway = make_gateway or self._default_gateway
        self._task: asyncio.Task | None = None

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

    async def tick(self) -> list[str]:
        """Launch every due todo once. Returns the ids launched in this tick."""
        store = TodoStore(self.ctx.data_dir)
        due_at = self.now()
        todos = await asyncio.to_thread(store.list)
        due = [t for t in todos if t.get("scheduled_at") and t["scheduled_at"] <= due_at and t["status"] != "running"]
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
                key = await launch(gw, todo, names.get(todo["project"], ""))
                await asyncio.to_thread(store.mark_launched, todo["id"], todo["version"], key)
                launched.append(todo["id"])
            except (GatewayError, StoreError) as exc:
                reason = _SCHEDULE_FAILED[_lang()].format(error=exc)[:500]
                fresh = await asyncio.to_thread(store.get, todo["id"])
                await asyncio.to_thread(store.set_status, todo["id"], fresh["version"], "blocked", blocked_reason=reason)
                fresh = await asyncio.to_thread(store.get, todo["id"])
                await asyncio.to_thread(store.update, todo["id"], fresh["version"], scheduled_at=None)
                self.ctx.logger.info("task-dashboard: scheduled launch of %s failed: %s", todo["id"], exc.__class__.__name__)
        return launched
