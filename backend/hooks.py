"""Lifecycle hooks: start and stop the scheduled-launch loop with the gateway."""

from __future__ import annotations

from . import settings
from .gateway import close_shared_session
from .facts.service import shared
from .scheduler import Scheduler

_scheduler: Scheduler | None = None


async def on_startup(ctx) -> None:  # noqa: ANN001 - host contract
    global _scheduler
    settings.bind(ctx.data_dir)
    if _scheduler is not None:
        await _scheduler.stop()
    _scheduler = Scheduler(ctx, delivery=shared(ctx.data_dir))
    _scheduler.start()


async def on_shutdown(ctx) -> None:  # noqa: ANN001 - host contract
    global _scheduler
    if _scheduler is not None:
        await _scheduler.stop()
        _scheduler = None
    await close_shared_session()
