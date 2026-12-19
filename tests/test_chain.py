import pytest

from backend import launcher, settings
from backend.prompts import launch_message
from backend.scheduler import due_now
from backend.store import StoreError, TodoStore
from tests.test_launcher import FakeGateway


@pytest.fixture
def store(tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "DATA_DIR", tmp_path)
    monkeypatch.setattr(settings, "FILE", tmp_path / "settings.json")
    return TodoStore(tmp_path)


def chain(store, first_status="open"):
    a = store.add(title="Audit", description="d", project="/p")
    if first_status != "open":
        store.set_status(a["id"], a["version"], first_status, blocked_reason="x" if first_status == "blocked" else "")
    b = store.add(title="Refactor", description="d", project="/p", after=a["id"])
    return a, b


def tick_ids(store, now=1000.0):
    todos = store.list()
    return [t["id"] for t in due_now(todos, {t["id"]: t for t in todos}, now)]


def test_dependent_waits_until_predecessor_is_done(store):
    a, b = chain(store)
    assert b["id"] not in tick_ids(store)
    store.set_status(a["id"], store.get(a["id"])["version"], "done", summary="ok")
    assert b["id"] in tick_ids(store)


def test_dependent_with_future_schedule_waits_for_its_time(store):
    a, b = chain(store)
    store.set_status(a["id"], store.get(a["id"])["version"], "done", summary="ok")
    store.update(b["id"], store.get(b["id"])["version"], scheduled_at=5000.0)
    assert b["id"] not in tick_ids(store, now=1000.0)
    assert b["id"] in tick_ids(store, now=6000.0)


def test_failed_predecessor_does_not_start_dependent(store):
    a, b = chain(store, first_status="blocked")
    assert b["id"] not in tick_ids(store)


def test_running_dependent_is_not_started_again(store):
    a, b = chain(store)
    store.set_status(a["id"], store.get(a["id"])["version"], "done", summary="ok")
    store.mark_launched(b["id"], store.get(b["id"])["version"], "slot-b")
    assert b["id"] not in tick_ids(store)


def test_a_task_cannot_follow_itself_or_a_missing_task(store):
    t = store.add(title="x", project="/p")
    with pytest.raises(StoreError):
        store.update(t["id"], t["version"], after=t["id"])
    with pytest.raises(StoreError):
        store.update(t["id"], t["version"], after="td_missing")


@pytest.mark.asyncio
async def test_chained_launch_passes_previous_summary_into_message(tmp_path):
    gw = FakeGateway()
    prev = {"id": "td_a", "title": "Audit", "status": "done", "summary": "found 3 issues"}
    todo = {"id": "td_b", "title": "Refactor", "description": "d", "project": str(tmp_path), "after": "td_a"}
    await launcher.launch(gw, todo, previous=prev)
    _, message, _ = gw.sent[-1]
    assert "found 3 issues" in message and "Audit" in message


def test_launch_message_without_previous_has_no_chain_text():
    msg = launch_message({"id": "td_1", "title": "T", "description": "D", "project": "/p", "jira_key": ""}, lang="ru")
    assert "выполнена" not in msg


def test_reply_resumes_blocked_task(store):
    a = store.add(title="q", description="d", project="/p")
    store.mark_launched(a["id"], a["version"], "slot-q")
    cur = store.get(a["id"])
    store.set_status(a["id"], cur["version"], "blocked", blocked_reason="Ждём от пользователя: что?")
    cur = store.get(a["id"])
    resumed = store.resume(a["id"], cur["version"])
    assert resumed["status"] == "running" and resumed["blocked_reason"] == ""


def test_resume_refused_for_task_that_is_not_blocked(store):
    a = store.add(title="q", description="d", project="/p")
    with pytest.raises(StoreError):
        store.resume(a["id"], a["version"])


def test_a_loop_of_three_is_refused(store):
    a = store.add(title="a", description="d", project="/p")
    b = store.add(title="b", description="d", project="/p", after=a["id"])
    c = store.add(title="c", description="d", project="/p", after=b["id"])
    with pytest.raises(StoreError):
        store.update(a["id"], store.get(a["id"])["version"], after=c["id"])


def test_moving_a_task_to_another_project_drops_its_predecessor(store, tmp_path):
    a = store.add(title="a", description="d", project="/p")
    b = store.add(title="b", description="d", project="/p", after=a["id"])
    store.update(b["id"], store.get(b["id"])["version"], project="/other")
    assert store.get(b["id"])["after"] == ""


def test_chained_todo_without_approved_description_is_not_launched_and_not_touched(store):
    a = store.add(title="a", description="d", project="/p")
    b = store.add(title="b", description="", project="/p", after=a["id"])
    store.set_status(a["id"], store.get(a["id"])["version"], "done", summary="ok")
    assert b["id"] not in tick_ids(store)
    assert store.get(b["id"])["version"] == b["version"]  # nothing written for it
