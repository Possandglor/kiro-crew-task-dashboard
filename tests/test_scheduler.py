import pytest

from backend import settings
from backend.gateway import GatewayError
from backend.scheduler import Scheduler
from backend.store import TodoStore
from types import SimpleNamespace


class Log:
    def __init__(self):
        self.lines = []

    def info(self, *a):
        self.lines.append(a)


class FakeGw:
    fail = False

    def __init__(self, *a, **k):
        pass


@pytest.fixture
def ctx(tmp_path, monkeypatch):
    # Settings live in the test's own data dir and the language is fixed: the assertions below read Russian text.
    data = tmp_path / "data"
    monkeypatch.setattr(settings, "DATA_DIR", data)
    monkeypatch.setattr(settings, "FILE", data / "settings.json")
    settings.save({"language": "ru"})
    return SimpleNamespace(data_dir=data, logger=Log())


def make(ctx, now, monkeypatch, fail=False):
    async def fake_launch(gw, todo, project_name="", previous=None, record=None, playbook=None):
        if fail:
            raise GatewayError(502, "gateway unreachable", "unreachable")
        return "slot-" + todo["id"]

    monkeypatch.setattr("backend.scheduler.launch", fake_launch)
    return Scheduler(ctx, now=lambda: now, make_gateway=lambda c: FakeGw())


@pytest.mark.asyncio
async def test_due_todo_is_launched_and_schedule_cleared(ctx, monkeypatch):
    store = TodoStore(ctx.data_dir)
    t = store.add(title="a", description="approved", project="/p")
    store.update(t["id"], 1, scheduled_at=100.0)
    s = make(ctx, now=200.0, monkeypatch=monkeypatch)
    assert await s.tick() == [t["id"]]
    r = store.get(t["id"])
    assert r["status"] == "running" and r["scheduled_at"] is None and r["launched_session_id"] == "slot-" + t["id"]


@pytest.mark.asyncio
async def test_future_todo_is_not_touched(ctx, monkeypatch):
    store = TodoStore(ctx.data_dir)
    t = store.add(title="a", description="approved", project="/p")
    store.update(t["id"], 1, scheduled_at=500.0)
    s = make(ctx, now=200.0, monkeypatch=monkeypatch)
    assert await s.tick() == []
    assert store.get(t["id"])["scheduled_at"] == 500.0


@pytest.mark.asyncio
async def test_due_todo_without_description_is_not_launched(ctx, monkeypatch):
    store = TodoStore(ctx.data_dir)
    t = store.add(title="a", description="", draft_description="draft only", project="/p")
    store.update(t["id"], 1, scheduled_at=100.0)
    s = make(ctx, now=200.0, monkeypatch=monkeypatch)
    assert await s.tick() == []
    r = store.get(t["id"])
    assert r["status"] == "open" and r["scheduled_at"] is None


@pytest.mark.asyncio
async def test_failed_launch_becomes_blocked_with_reason(ctx, monkeypatch):
    store = TodoStore(ctx.data_dir)
    t = store.add(title="a", description="approved", project="/p")
    store.update(t["id"], 1, scheduled_at=100.0)
    s = make(ctx, now=200.0, monkeypatch=monkeypatch, fail=True)
    assert await s.tick() == []
    r = store.get(t["id"])
    assert r["status"] == "blocked" and "расписанию" in r["blocked_reason"] and r["scheduled_at"] is None
