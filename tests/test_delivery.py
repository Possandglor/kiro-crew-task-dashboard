"""Delivery stage classification, the delivery snapshot, and the task list / refresh routes (with stubbed facts)."""

import asyncio
import json
import logging
import sys
import time
import types
from collections import namedtuple
from types import SimpleNamespace

import pytest

from backend import facts, settings
from backend.facts import service as facts_service
from backend.facts.service import FactsService, is_stale
from backend.store import TodoStore


def _branch(**fields):
    base = {"branch": "feature/TASK-1", "dirty": False, "own_commits": True, "pushed": False, "unpushed": None,
            "in_develop": False, "in_main": False, "last_commit_at": 0, "mr": {"state": "none"}}
    return {**base, **fields}


def _facts(*branches, jira: str | None = "В работе", not_repo: bool = False):
    repos = [{"path": "/x", "name": "x", "branches": list(branches)}] if branches else []
    return {"repos": repos, "not_repo": not_repo, "jira": {"status": jira} if jira is not None else None}


@pytest.mark.parametrize("facts_in, stage, warnings", [
    (_facts(_branch(dirty=True)), "dirty", ["dirty", "unpushed"]),  # never pushed too
    (_facts(_branch(dirty=True, own_commits=False)), "dirty", ["dirty"]),  # cut from develop, nothing committed
    (_facts(_branch(unpushed=2)), "unpushed", ["unpushed"]),
    (_facts(_branch()), "unpushed", ["unpushed"]),  # own commits, never pushed: no upstream
    (_facts(_branch(in_develop=True)), "in_develop", []),  # delivered; origin copy may be gone
    (_facts(_branch(pushed=True, unpushed=1)), "unpushed", ["unpushed"]),
    (_facts(_branch(pushed=True, unpushed=0)), "pushed_no_mr", []),
    (_facts(_branch(pushed=True, mr={"state": "open"})), "mr_open", []),
    (_facts(_branch(pushed=True, in_develop=True)), "in_develop", []),
    (_facts(_branch(pushed=True, mr={"state": "merged"})), "in_develop", []),
    (_facts(_branch(pushed=True, in_develop=True, in_main=True)), "in_main", []),
    (_facts(_branch(pushed=True, mr={"state": "open"}), jira="Готово"), "mr_open", ["jira_done_not_delivered"]),
    (_facts(jira="Готово"), "no_branch", ["jira_done_not_delivered"]),
    (_facts(_branch(pushed=True, in_develop=True), _branch(branch="feature/TASK-1-b", dirty=True), jira="Готово"),
     "in_develop", ["dirty", "unpushed"]),
    (_facts(_branch(pushed=True, in_develop=True), jira="Готово"), "in_develop", []),
    (_facts(not_repo=True, jira=None), "no_branch", ["not_a_repo"]),
])
def test_delivery_stage_table(facts_in, stage, warnings):
    result = facts.delivery_summary(facts_in)
    assert result["stage"] == stage
    assert result["warnings"] == warnings


# ---------------------------------------------------------------- snapshot (real git, stubbed network)

def _stub_network(monkeypatch):
    """Jira and merge request calls are not made: the snapshot tests check the local git part and the file."""
    monkeypatch.setattr(facts.remote, "mr_state", lambda repo, branch: {"state": "none", "error": ""})
    monkeypatch.setattr(facts.remote, "jira_status", lambda key: {"status": "Готово", "error": ""})
    monkeypatch.setattr(facts.git, "fetch", lambda repo: "")


def test_snapshot_covers_project_tasks_and_flags_non_repo_projects(world, tmp_path, monkeypatch):
    _stub_network(monkeypatch)
    plain = tmp_path / "plain-folder"
    plain.mkdir()
    todos = [
        {"id": "td_1", "project": str(world), "jira_key": "TASK-1", "status": "done", "worktree_branch": ""},
        {"id": "td_2", "project": str(world), "jira_key": "TASK-2", "status": "open", "worktree_branch": ""},
        {"id": "td_3", "project": str(world), "jira_key": "TASK-3", "status": "cancelled", "worktree_branch": ""},
        {"id": "td_4", "project": "", "jira_key": "TASK-1", "status": "open", "worktree_branch": ""},
    ]
    service = FactsService(tmp_path / "data")
    snap = service.collect_snapshot(todos, [str(world), str(plain)], now=1000.0)
    assert set(snap["todos"]) == {"td_1", "td_2"}
    assert snap["todos"]["td_1"]["stage"] == "in_develop"
    assert snap["todos"]["td_2"]["stage"] == "unpushed"
    assert snap["todos"]["td_1"]["jira_status"] == "Готово"
    assert snap["projects"] == {str(world): {"not_repo": False}, str(plain): {"not_repo": True}}


def test_snapshot_is_written_atomically_and_read_back(tmp_path):
    service = FactsService(tmp_path)
    assert service.read_snapshot() == {"updated_at": None, "todos": {}, "projects": {}}
    service.write_snapshot({"updated_at": 5.0, "todos": {"td_1": {"stage": "pushed_no_mr"}}, "projects": {}})
    assert service.read_snapshot()["todos"]["td_1"]["stage"] == "pushed_no_mr"
    assert not (tmp_path / "delivery.json.tmp").exists()


def test_snapshot_is_due_when_missing_or_a_day_old(tmp_path):
    service = FactsService(tmp_path)
    assert service.snapshot_due(now=1e9) is True
    service.write_snapshot({"updated_at": 1e9, "todos": {}, "projects": {}})
    assert service.snapshot_due(now=1e9 + 3600) is False
    assert service.snapshot_due(now=1e9 + 25 * 3600) is True


def test_is_stale_reads_jira_and_mr_flags():
    assert is_stale({"repos": [], "jira": {"stale": True}}) is True
    fresh = {"repos": [{"branches": [_branch(mr={"state": "open", "stale": False})]}], "jira": None}
    assert is_stale(fresh) is False


# ---------------------------------------------------------------- routes

def _routes_module():
    """backend.routes imports the gateway host module; outside the gateway a stand-in is used."""
    try:
        import kiro_crew.apps.route_registry  # noqa: F401
    except ImportError:
        registry = types.ModuleType("kiro_crew.apps.route_registry")
        registry.AppRoute = namedtuple("AppRoute", "method path handler")
        sys.modules.setdefault("kiro_crew", types.ModuleType("kiro_crew"))
        sys.modules.setdefault("kiro_crew.apps", types.ModuleType("kiro_crew.apps"))
        sys.modules.setdefault("kiro_crew.apps.route_registry", registry)
    from backend import routes
    return routes


def _route(app_routes, method, path):
    return next(r for r in app_routes if r.method == method and r.path == path)


@pytest.fixture
def app(tmp_path):
    routes = _routes_module()
    old_dir = settings.DATA_DIR
    settings.bind(tmp_path)
    ctx = SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("test"), app_token=None)
    registered = routes.register_routes(ctx)
    yield SimpleNamespace(ctx=ctx, routes=registered, dir=tmp_path)
    settings.bind(old_dir)


def _call(app, method, path, query=None, body=None, **match):
    handler = _route(app.routes, method, path).handler
    raw = json.dumps(body).encode() if body is not None else b""

    async def read():
        return raw
    request = SimpleNamespace(query=query or {}, match_info=match, read=read)
    response = asyncio.run(handler(request, app.ctx))
    return response.status, json.loads(response.body)


def test_list_route_attaches_snapshot_and_refresh_writes_it(app, monkeypatch):
    store = TodoStore(app.dir)
    project = app.dir / "proj"
    project.mkdir()
    todo = store.add(title="One", project=str(project), jira_key="TASK-7")
    FactsService(app.dir).write_snapshot({"updated_at": 42.0, "projects": {str(project): {"not_repo": True}},
                                          "todos": {todo["id"]: {"stage": "unpushed", "warnings": ["unpushed"]}}})
    status, body = _call(app, "GET", "/todos")
    assert status == 200
    row = next(t for t in body["todos"] if t["id"] == todo["id"])
    assert row["delivery"] == {"stage": "unpushed", "warnings": ["unpushed"]}
    assert body["delivery"]["updated_at"] == 42.0
    assert body["delivery"]["projects"] == {str(project): {"not_repo": True}}

    # The refresh runs with a stub in place of the git/network facts and returns at once.
    monkeypatch.setattr(facts_service, "todo_facts", lambda t, **kw: {
        "delivery": {"stage": "in_develop", "warnings": []}, "key": "TASK-7", "jira": {"status": "Готово"}})
    monkeypatch.setattr(facts.git, "project_repos", lambda path: [])
    status, body = _call(app, "POST", "/delivery/refresh")
    assert status == 202 and body["started"] is True
    service = FactsService(app.dir)
    deadline = time.time() + 10
    while service.snapshot_running() and time.time() < deadline:
        time.sleep(0.02)
    snap = service.read_snapshot()
    assert snap["todos"][todo["id"]]["stage"] == "in_develop"
    assert snap["projects"][str(project)] == {"not_repo": True}
    assert len(store.list()) == 1  # refresh changes no task data


def test_facts_route_answers_from_cache_and_serves_delivery_alias(app, monkeypatch):
    store = TodoStore(app.dir)
    todo = store.add(title="Two", project="", jira_key="")
    status, body = _call(app, "GET", "/todos/{todo_id}/delivery", todo_id=todo["id"])
    assert status == 200
    assert body["delivery"]["stage"] == "no_branch"
    assert body["stale"] is False and body["refreshing"] is False  # nothing to fetch: no key, no repo


# ---------------------------------------------------------------- the done gate through the routes

def test_done_route_refuses_without_criteria_and_verifies_with_them(app, monkeypatch):
    from backend import verification
    scheduled = []
    monkeypatch.setattr(verification, "schedule", lambda data_dir, make_gw, todo_id: scheduled.append(todo_id) or True)
    store = TodoStore(app.dir)
    plain = store.add(title="No criteria", project="")
    status, body = _call(app, "POST", "/todos/{todo_id}/status", body={"version": plain["version"], "status": "done"},
                         todo_id=plain["id"])
    assert status == 400
    assert body["error"] == "Немає критеріїв готовності. Додайте їх або закрийте примусово."
    assert scheduled == []

    checked = store.add(title="With criteria", project="")
    store.update(checked["id"], checked["version"], acceptance=["тест є"])
    checked = store.get(checked["id"])
    status, body = _call(app, "POST", "/todos/{todo_id}/status", body={"version": checked["version"], "status": "done"},
                         todo_id=checked["id"])
    assert status == 200 and body["status"] == "verifying"
    assert scheduled == [checked["id"]]


def test_force_done_route_needs_a_reason(app):
    store = TodoStore(app.dir)
    todo = store.add(title="Force me", project="")
    status, body = _call(app, "POST", "/todos/{todo_id}/force-done", body={"version": todo["version"], "reason": " "},
                         todo_id=todo["id"])
    assert status == 400
    status, body = _call(app, "POST", "/todos/{todo_id}/force-done",
                         body={"version": todo["version"], "reason": "вже є в релізі"}, todo_id=todo["id"])
    assert status == 200 and body["status"] == "done"
    assert body["verdict"]["mode"] == "forced"
