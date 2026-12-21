"""Slot list for the task list, fetched without making the list wait for KiroCrew.

KiroCrew's /api/chat/slots builds a row for every open session and can be slow while the gateway is busy.
The task list only needs it for the live badge, so: a fresh answer is reused for TTL_S seconds, concurrent
list requests share one fetch, and a list request waits at most WAIT_S. A slower fetch keeps running in the
background and the next poll picks it up. An answer older than MAX_STALE_S is not used.
"""

from __future__ import annotations

import asyncio
import time
from collections.abc import Awaitable, Callable
from typing import Any

WAIT_S = 1.0
TTL_S = 3.0
MAX_STALE_S = 15.0


class SlotsCache:
    def __init__(self, fetch: Callable[[], Awaitable[list[Any]]], *,
                 wait_s: float = WAIT_S, ttl_s: float = TTL_S, max_stale_s: float = MAX_STALE_S,
                 clock: Callable[[], float] = time.monotonic) -> None:
        self._fetch = fetch
        self._wait_s = wait_s
        self._ttl_s = ttl_s
        self._max_stale_s = max_stale_s
        self._clock = clock
        self._slots: list[Any] | None = None
        self._at = 0.0
        self._task: asyncio.Task[list[Any]] | None = None

    async def _run(self) -> list[Any]:
        slots = await self._fetch()
        self._slots, self._at = slots, self._clock()
        return slots

    async def get(self) -> list[Any] | None:
        """The slot list, or None when no answer is fresh enough within WAIT_S. Never raises."""
        now = self._clock()
        if self._slots is not None and now - self._at < self._ttl_s:
            return self._slots
        if self._task is None or self._task.done():
            self._task = asyncio.ensure_future(self._run())
        task = self._task
        await asyncio.wait({task}, timeout=self._wait_s)
        if task.done() and not task.cancelled():
            if task.exception() is None:
                return task.result()
        if self._slots is not None and self._clock() - self._at < self._max_stale_s:
            return self._slots
        return None
