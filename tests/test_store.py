import json
import threading

import pytest

from backend.store import StoreError, TodoStore, VersionConflict


@pytest.fixture
def store(tmp_path):
    return TodoStore(tmp_path / "data")


def test_add_and_get(store):
    t = store.add(title="Fix login", description="details", project="/p/a", jira_key="TASK-1234", created_by="user")
    assert t["status"] == "open" and t["version"] == 1
    assert store.get(t["id"])["title"] == "Fix login"


def test_title_required_and_limits(store):
    with pytest.raises(StoreError):
        store.add(title="   ")
    with pytest.raises(StoreError):
        store.add(title="x" * 201)


def test_bad_created_by_and_status_and_jira(store):
    with pytest.raises(StoreError):
        store.add(title="a", created_by="bot")
    with pytest.raises(StoreError):
        store.add(title="a", status="started")
    with pytest.raises(StoreError):
        store.add(title="a", jira_key="not-a-key")
    assert store.add(title="a", created_by="agent:sess-1")["created_by"] == "agent:sess-1"


def test_update_bumps_version_and_cas_rejects_stale(store):
    t = store.add(title="one")
    u = store.update(t["id"], 1, title="two")
    assert u["version"] == 2 and u["title"] == "two"
    with pytest.raises(VersionConflict):
        store.update(t["id"], 1, title="three")
    assert store.get(t["id"])["title"] == "two"


def test_update_rejects_fields_outside_whitelist(store):
    t = store.add(title="one")
    with pytest.raises(StoreError):
        store.update(t["id"], 1, status="done")
    with pytest.raises(StoreError):
        store.update(t["id"], 1, created_by="user")


def test_status_transitions(store):
    t = store.add(title="one")
    r = store.set_status(t["id"], 1, "running", launched_session_id="s-9")
    assert r["status"] == "running" and r["launched_session_id"] == "s-9" and r["version"] == 2
    b = store.set_status(r["id"], 2, "blocked", blocked_reason="waiting for PR review")
    assert b["blocked_reason"] == "waiting for PR review"
    with pytest.raises(StoreError):
        store.set_status(b["id"], 3, "blocked", blocked_reason="")
    d = store.set_status(b["id"], 3, "done", summary="merged, tests green")
    assert d["blocked_reason"] == "" and d["summary"] == "merged, tests green"


def test_list_filters_by_project_and_status(store):
    store.add(title="a", project="/p/a")
    store.add(title="b", project="/p/b", status="done")
    assert [t["title"] for t in store.list(project="/p/a")] == ["a"]
    assert [t["title"] for t in store.list(status="done")] == ["b"]
    assert store.projects() == ["/p/a", "/p/b"]


def test_find_similar_for_dedup(store):
    store.add(title="Upgrade Spring Boot to 3.4 in payments service", project="/p/a")
    store.add(title="Write docs for CLI", project="/p/a")
    store.add(title="Upgrade Spring Boot to 3.4", project="/p/b")  # other project: not a hit
    hits = store.find_similar("upgrade spring boot payments", project="/p/a")
    assert [h["title"] for h in hits] == ["Upgrade Spring Boot to 3.4 in payments service"]
    assert store.find_similar("", project="/p/a") == []


def test_delete(store):
    t = store.add(title="one")
    store.delete(t["id"])
    with pytest.raises(StoreError):
        store.get(t["id"])


def test_corrupt_file_is_reported_not_overwritten(store):
    store.data_dir.mkdir(parents=True)
    store.path.write_text("{not json", encoding="utf-8")
    with pytest.raises(StoreError):
        store.list()
    assert store.path.read_text(encoding="utf-8") == "{not json"


def test_concurrent_adds_lose_nothing(store):
    def worker(n):
        s = TodoStore(store.data_dir)
        for i in range(20):
            s.add(title=f"t{n}-{i}")

    threads = [threading.Thread(target=worker, args=(n,)) for n in range(5)]
    for th in threads:
        th.start()
    for th in threads:
        th.join()
    assert len(store.list()) == 100
    json.loads(store.path.read_text(encoding="utf-8"))  # still valid JSON


def test_mark_launched_sets_running_and_clears_schedule(store):
    t = store.add(title="one", description="d", project="/p")
    store.update(t["id"], 1, scheduled_at=1234.0)
    r = store.mark_launched(t["id"], 2, "slot-7")
    assert r["status"] == "running" and r["launched_session_id"] == "slot-7"
    assert r["scheduled_at"] is None and r["version"] == 3
    with pytest.raises(VersionConflict):
        store.mark_launched(t["id"], 2, "slot-8")


def test_projects_add_list_and_delete_guard(store):
    store.add_project("/p/a", "Alpha")
    store.add(title="x", project="/p/b")
    idx = {p["path"]: p["name"] for p in store.project_index()}
    assert idx == {"/p/a": "Alpha", "/p/b": "b"}
    with pytest.raises(StoreError):
        store.add_project("/p/a")
    with pytest.raises(StoreError):
        store.delete_project("/p/b")  # has a task
    store.delete_project("/p/a")
    assert [p["path"] for p in store.project_index()] == ["/p/b"]


def test_blocked_needs_reason_and_done_clears_it(store):
    t = store.add(title="one")
    b = store.set_status(t["id"], 1, "blocked", blocked_reason="нет доступа")
    assert b["blocked_reason"] == "нет доступа"
    d = store.set_status(t["id"], 2, "done")
    assert d["status"] == "done" and d["blocked_reason"] == ""


def test_cancelled_status_is_valid_and_filterable(store):
    t = store.add(title="one")
    c = store.set_status(t["id"], 1, "cancelled")
    assert c["status"] == "cancelled"
    assert [x["id"] for x in store.list(status="cancelled")] == [t["id"]]


def test_project_paths_expand_home_and_normalise(store, monkeypatch):
    import os
    from backend.store import norm_project
    home = os.path.expanduser("~")
    assert norm_project("~/") == home
    assert norm_project("~/code/x/") == os.path.join(home, "code", "x")
    store.add_project("~/", "Тест проект")
    t = store.add(title="x", project="~")
    assert t["project"] == home
    assert [(p["path"], p["name"]) for p in store.project_index()] == [(home, "Тест проект")]


def test_notes_append_without_bumping_version(store):
    t = store.add(title="one")
    store.add_note(t["id"], "этап 1 готов")
    store.add_note(t["id"], "этап 2 готов")
    got = store.get(t["id"])
    assert [n["text"] for n in got["notes"]] == ["этап 1 готов", "этап 2 готов"]
    assert got["version"] == 1
    with pytest.raises(StoreError):
        store.add_note(t["id"], "   ")


def test_project_colour_and_icon(store):
    store.add_project("/p/a", "Alpha", color="#6fcf97", icon="🚀")
    assert store.project_index() == [{"path": "/p/a", "name": "Alpha", "color": "#6fcf97", "icon": "🚀", "playbook": None}]
    store.update_project("/p/a", color="#ec6f6f", icon="📦")
    assert store.project_index()[0]["color"] == "#ec6f6f"
    with pytest.raises(StoreError):
        store.update_project("/p/a", color="#123456")


def test_project_order_follows_drag_and_survives_new_projects(store):
    store.add_project("/p/a", "Alpha")
    store.add_project("/p/b", "Beta")
    store.add_project("/p/c", "Gamma")
    store.set_project_order(["/p/c", "/p/a", "/p/b"])
    assert [p["path"] for p in store.project_index()] == ["/p/c", "/p/a", "/p/b"]
    store.add_project("/p/d", "Delta")  # not ordered yet: goes after the ordered ones
    assert [p["path"] for p in store.project_index()][-1] == "/p/d"
    store.set_project_order(["/p/b", "/p/a", "/p/c", "/p/d"])
    assert [p["path"] for p in store.project_index()] == ["/p/b", "/p/a", "/p/c", "/p/d"]


def test_move_project_moves_its_tasks_and_refuses_duplicates(store, tmp_path):
    import pytest as _pt
    from backend.store import StoreError as _SE
    a = tmp_path / "a"; a.mkdir(); b = tmp_path / "b"; b.mkdir(); c = tmp_path / "c"; c.mkdir()
    store.add_project(str(a), "Alpha")
    store.add_project(str(b), "Beta")
    t = store.add(title="x", project=str(a))
    store.move_project(str(a), str(c))
    assert store.get(t["id"])["project"] == str(c)
    assert str(c) in [p["path"] for p in store.project_index()]
    with _pt.raises(_SE):
        store.move_project(str(c), str(b))  # b is already a project
    with _pt.raises(_SE):
        store.move_project(str(c), str(tmp_path / "missing"))


def test_each_launch_is_kept_in_the_session_history(store):
    t = store.add(title="x", description="d")
    t2 = store.mark_launched(t["id"], t["version"], "todo-a-1")
    t3 = store.mark_launched(t2["id"], t2["version"], "todo-a-2")
    assert t3["launched_session_id"] == "todo-a-2"
    assert [s["key"] for s in t3["sessions"]] == ["todo-a-1", "todo-a-2"]


def test_mark_seen_sets_seen_at_without_bumping_version(store):
    a = store.add(title="A", project="/tmp/p1")
    b = store.add(title="B", project="/tmp/p1")
    store.set_status(a["id"], a["version"], "done")
    before = store.get(a["id"])
    assert before.get("seen_at") is None
    assert store.mark_seen(a["id"]) == 1
    after = store.get(a["id"])
    assert after["seen_at"] >= after["updated_at"]
    assert after["version"] == before["version"]
    assert store.get(b["id"]).get("seen_at") is None
    assert store.mark_seen(None) == 2
    with pytest.raises(StoreError):
        store.mark_seen("missing")


def test_trust_is_inherited_by_default_and_can_be_switched_off(tmp_path):
    from backend.store import TodoStore
    store = TodoStore(tmp_path)
    todo = store.add(title="t")
    assert todo["trust"] is None  # not set on the task: the project's playbook default, else on
    off = store.update(todo["id"], todo["version"], trust=False)
    assert off["trust"] is False


def test_done_at_set_on_done_only(store):
    t = store.add(title="t")
    assert "done_at" not in t
    r = store.set_status(t["id"], 1, "running")
    assert "done_at" not in r
    d = store.set_status(r["id"], 2, "done", summary="ok")
    assert d["done_at"] > 0
    assert store.get(t["id"])["done_at"] == d["done_at"]
