"""Session watchdog: state changes, one notification per change, gateway outages, and no stop or restart."""

from __future__ import annotations

import asyncio
import logging
from types import SimpleNamespace

import pytest

from backend import live, notify, settings, watchdog
from backend.gateway import GatewayError
from backend.scheduler import Scheduler


def _slot(key: str = "k1", *, running: bool = True, pending: bool = False, queue: int = 0) -> dict:
    return {"key": key, "running": running, "pending_approval": pending, "queue_depth": queue}


def _watch(stall: float = 900, approval: float = 300) -> watchdog.Watch:
    return watchdog.Watch(stall_s=stall, approval_s=approval)


# -- state machine ---------------------------------------------------------------------------------------------

def test_running_session_with_new_output_stays_active():
    w = _watch()
    assert w.observe([_slot()], {"k1": "a"}, now=0) == []
    assert w.observe([_slot()], {"k1": "b"}, now=800) == []
    assert w.observe([_slot()], {"k1": "c"}, now=1500) == []
    assert w.state("k1") == watchdog.ACTIVE


def test_no_new_output_for_stall_seconds_is_stalled_once():
    w = _watch(stall=900)
    w.observe([_slot()], {"k1": "a"}, now=0)
    assert w.observe([_slot()], {"k1": "a"}, now=600) == []
    events = w.observe([_slot()], {"k1": "a"}, now=900)
    assert events == [watchdog.Event("k1", watchdog.STALLED)]
    # Still stalled on later polls: no repeat.
    assert w.observe([_slot()], {"k1": "a"}, now=1200) == []
    assert w.observe([_slot()], {"k1": "a"}, now=2000) == []
    assert w.stalled() == frozenset({"k1"})


def test_new_output_after_a_stall_clears_it_and_a_second_stall_notifies_again():
    w = _watch(stall=900)
    w.observe([_slot()], {"k1": "a"}, now=0)
    assert w.observe([_slot()], {"k1": "a"}, now=900) == [watchdog.Event("k1", watchdog.STALLED)]
    assert w.observe([_slot()], {"k1": "b"}, now=1000) == []
    assert w.state("k1") == watchdog.ACTIVE and w.stalled() == frozenset()
    assert w.observe([_slot()], {"k1": "b"}, now=1900) == [watchdog.Event("k1", watchdog.STALLED)]


def test_missing_activity_keeps_the_last_state_instead_of_guessing():
    w = _watch(stall=900)
    w.observe([_slot()], {"k1": "a"}, now=0)
    # The messages read failed for this poll: no evidence either way, so the state stays active.
    assert w.observe([_slot()], {}, now=1000) == []
    assert w.state("k1") == watchdog.ACTIVE
    # The next read shows the same messages: 1000 s without a change is a stall.
    assert w.observe([_slot()], {"k1": "a"}, now=1000) == [watchdog.Event("k1", watchdog.STALLED)]


def test_pending_approval_waits_for_the_threshold_then_notifies_once():
    w = _watch(approval=300)
    assert w.observe([_slot(pending=True)], {}, now=0) == []
    assert w.observe([_slot(pending=True)], {}, now=299) == []
    assert w.observe([_slot(pending=True)], {}, now=300) == [watchdog.Event("k1", watchdog.WAITING)]
    assert w.observe([_slot(pending=True)], {}, now=600) == []


def test_idle_session_resets_the_timers():
    w = _watch(stall=900)
    w.observe([_slot()], {"k1": "a"}, now=0)
    w.observe([_slot(running=False)], {}, now=800)  # the turn ended
    # A new turn starts at 1000: the clock starts again, so 900 s later is 1900, not 900.
    assert w.observe([_slot()], {"k1": "x"}, now=1000) == []
    assert w.observe([_slot()], {"k1": "x"}, now=1800) == []
    assert w.observe([_slot()], {"k1": "x"}, now=1900) == [watchdog.Event("k1", watchdog.STALLED)]


def test_session_that_disappears_is_forgotten():
    w = _watch(stall=900)
    w.observe([_slot()], {"k1": "a"}, now=0)
    w.observe([], {}, now=100)
    assert w.state("k1") == watchdog.IDLE


# -- gateway -------------------------------------------------------------------------------------------------

def test_gateway_is_unresponsive_after_three_failures_in_a_row_once():
    w = _watch()
    assert w.gateway_failed() == []
    assert w.gateway_failed() == []
    assert w.gateway_failed() == [watchdog.Event("", watchdog.GATEWAY_DOWN)]
    assert w.gateway_failed() == []
    assert w.gateway == watchdog.GATEWAY_DOWN


def test_a_good_poll_resets_the_failure_count():
    w = _watch()
    w.gateway_failed()
    w.gateway_failed()
    w.gateway_ok()
    w.gateway_failed()
    w.gateway_failed()
    assert w.gateway == watchdog.GATEWAY_OK
    assert w.gateway_failed() == [watchdog.Event("", watchdog.GATEWAY_DOWN)]


# -- fingerprint and texts ------------------------------------------------------------------------------------

def test_fingerprint_changes_with_a_new_message_and_with_the_queue():
    msgs = [{"role": "user", "content": "hi"}]
    base = watchdog.fingerprint(msgs, 0)
    assert watchdog.fingerprint(msgs, 0) == base
    assert watchdog.fingerprint(msgs + [{"role": "assistant", "content": "…"}], 0) != base
    assert watchdog.fingerprint(msgs, 2) != base


@pytest.mark.parametrize("lang", ["en", "uk", "ru", "xx"])
def test_alert_text_fills_in_task_and_minutes(lang):
    ev = watchdog.Event("k1", watchdog.STALLED)
    title, body = watchdog.alert_text(ev, task="TASK-1 fix", minutes=15, lang=lang)
    assert title and "TASK-1 fix" in body and "15" in body


def test_live_shows_stalled_only_for_a_working_session():
    rows = [{"status": "running", "launched_session_id": "k1"}, {"status": "running", "launched_session_id": "k2"}]
    slots = [_slot("k1"), _slot("k2", pending=True)]
    live.apply(rows, slots, frozenset({"k1", "k2"}))
    assert rows[0]["live"] == "stalled"
    assert rows[1]["live"] == "approval"  # the approval state is never hidden by the stall


# -- settings ----------------------------------------------------------------------------------------------

def test_watch_thresholds_default_and_reject_out_of_range(tmp_path):
    settings.bind(tmp_path)
    assert settings.watch_minutes("stall_minutes") == 15
    assert settings.watch_minutes("approval_minutes") == 5
    settings.save({"stall_minutes": 30})
    assert settings.watch_minutes("stall_minutes") == 30
    for bad in (0, 721, True, "10", 2.5):
        with pytest.raises(ValueError):
            settings.save({"stall_minutes": bad})
    assert settings.watch_minutes("stall_minutes") == 30


# -- scheduler: a simulated stall ----------------------------------------------------------------------------

class FakeGateway:
    """Records every method it is called with, so a test can see that the watchdog only reads."""

    def __init__(self, slots: list[dict], messages: dict[str, list[dict]] | None = None) -> None:
        self.calls: list[str] = []
        self.slots_rows = slots
        self.messages_by_key = messages or {}
        self.failing = False

    async def slots(self) -> list[dict]:
        self.calls.append("slots")
        if self.failing:
            raise GatewayError(0, "gateway unreachable", "unreachable")
        return self.slots_rows

    async def messages(self, key: str, limit: int = 200) -> list[dict]:
        self.calls.append("messages")
        return self.messages_by_key.get(key, [])


@pytest.fixture
def notified(monkeypatch):
    sent: list[tuple[str, str]] = []
    monkeypatch.setattr(notify, "send", lambda title, body="": sent.append((title, body)) or True)
    return sent


def _scheduler(tmp_path, gw: FakeGateway, clock: list[float]) -> Scheduler:
    settings.bind(tmp_path)
    ctx = SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("test-watchdog"))
    return Scheduler(ctx, now=lambda: clock[0], make_gateway=lambda _ctx: gw)


def test_simulated_stall_gives_one_notification_and_no_stop_or_restart(tmp_path, notified):
    gw = FakeGateway([_slot("k1")], {"k1": [{"role": "assistant", "content": "working"}]})
    clock = [0.0]
    sched = _scheduler(tmp_path, gw, clock)
    todos = [{"id": "t1", "title": "TASK-1 fix", "launched_session_id": "k1"}]
    watchdog._watches.clear()
    watch = watchdog.shared(tmp_path, stall_s=900, approval_s=300)

    async def run(seconds_list):
        for t in seconds_list:
            clock[0] = t
            await sched._watch_sessions(todos, t)

    # The first poll starts the clock; the session never changes after that.
    asyncio.run(run([0, 60, 120, 900, 960, 1020, 1800]))

    assert watch.state("k1") == watchdog.STALLED
    assert len(notified) == 1
    assert "TASK-1 fix" in notified[0][1]
    assert set(gw.calls) <= {"slots", "messages"}  # the watchdog only reads


def test_stall_of_a_busy_session_with_new_output_is_not_reported(tmp_path, notified):
    gw = FakeGateway([_slot("k1")])
    clock = [0.0]
    sched = _scheduler(tmp_path, gw, clock)
    watchdog._watches.clear()
    watchdog.shared(tmp_path, stall_s=900, approval_s=300)
    todos = [{"id": "t1", "title": "TASK-2", "launched_session_id": "k1"}]

    async def run():
        for n, t in enumerate(range(0, 2400, 60)):
            clock[0] = float(t)
            gw.messages_by_key["k1"] = [{"role": "assistant", "content": f"step {n}"}]
            await sched._watch_sessions(todos, float(t))

    asyncio.run(run())
    assert notified == []


def test_gateway_outage_notifies_once_after_three_failed_polls(tmp_path, notified):
    gw = FakeGateway([])
    gw.failing = True
    clock = [0.0]
    sched = _scheduler(tmp_path, gw, clock)
    watchdog._watches.clear()
    watch = watchdog.shared(tmp_path, stall_s=900, approval_s=300)

    async def run():
        for t in (0, 60, 120, 180, 240):
            clock[0] = float(t)
            await sched._watch_sessions([], float(t))

    asyncio.run(run())
    assert watch.gateway == watchdog.GATEWAY_DOWN
    assert len(notified) == 1
    assert "KiroCrew" in notified[0][0]


# -- the Stop button: only the person calls it ------------------------------------------------------------------

class StopGateway:
    def __init__(self) -> None:
        self.stopped: list[str] = []

    async def stop(self, key: str) -> None:
        self.stopped.append(key)


def _stop_handler(ctx):
    from test_delivery import _routes_module
    registered = _routes_module().register_routes(ctx)
    return next(r.handler for r in registered if r.method == "POST" and r.path.endswith("/{todo_id}/stop"))


def test_stop_route_stops_only_the_running_task_session(tmp_path, monkeypatch):
    from test_delivery import _routes_module
    from backend.store import TodoStore
    routes_mod = _routes_module()
    settings.bind(tmp_path)
    store = TodoStore(tmp_path)
    running = store.add(title="Running", project=str(tmp_path))
    store.mark_launched(running["id"], store.get(running["id"])["version"], "k1")
    idle = store.add(title="Idle", project=str(tmp_path))
    gw = StopGateway()
    monkeypatch.setattr(routes_mod, "_gateway", lambda c: gw)
    ctx = SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("test"), app_token=None)
    handler = _stop_handler(ctx)

    def call(todo_id: str):
        request = SimpleNamespace(match_info={"todo_id": todo_id}, query={}, read=lambda: asyncio.sleep(0, b""))
        response = asyncio.run(handler(request, ctx))
        return response.status

    assert call(idle["id"]) >= 400  # no running session: nothing is sent to the gateway
    assert gw.stopped == []
    assert call(running["id"]) == 200
    assert gw.stopped == ["k1"]
