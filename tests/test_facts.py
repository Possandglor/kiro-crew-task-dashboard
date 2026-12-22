import os
import subprocess
import threading
import time

import pytest

from backend import facts
from backend.facts import git as gitfacts
from backend.facts import service as facts_service
from backend.facts.cache import FactsCache
from backend.facts.service import FactsService, is_stale


def git(cwd, *args):
    return subprocess.run(["git", "-C", str(cwd), *args], check=True, capture_output=True, text=True).stdout


def _cache(tmp_path):
    return FactsCache(tmp_path / "facts-cache.json")


def _todo(seed, key):
    return {"id": "td_x", "project": str(seed), "jira_key": key, "worktree_branch": ""}


def test_merged_into_develop_is_in_develop(world, tmp_path):
    f = facts.todo_facts(_todo(world, "TASK-1"), cache=_cache(tmp_path), network=False)
    branch = f["repos"][0]["branches"][0]
    assert branch["branch"] == "feature/TASK-1"
    assert branch["in_develop"] is True and branch["in_main"] is False
    assert f["delivery"]["stage"] == "in_develop"
    assert "jira_done_not_delivered" not in f["delivery"]["warnings"]


def test_local_only_commit_is_unpushed_and_done_in_jira_is_a_warning(world, tmp_path):
    f = facts.todo_facts(_todo(world, "TASK-2"), cache=_cache(tmp_path), network=True)
    branch = f["repos"][0]["branches"][0]
    assert branch["pushed"] is False and branch["in_develop"] is False
    assert f["delivery"]["stage"] == "unpushed"
    assert "jira_done_not_delivered" in f["delivery"]["warnings"]


def test_open_merge_request_is_mr_open_when_network_allowed(world, tmp_path):
    f = facts.todo_facts(_todo(world, "TASK-3"), cache=_cache(tmp_path), network=True)
    branch = f["repos"][0]["branches"][0]
    assert branch["mr"]["state"] == "open"
    assert branch["mr"]["target"] == "develop"
    assert f["delivery"]["stage"] == "mr_open"


def test_uncommitted_work_is_dirty(world, tmp_path):
    f = facts.todo_facts(_todo(world, "TASK-4"), cache=_cache(tmp_path), network=False)
    assert f["repos"][0]["branches"][0]["dirty"] is True
    assert f["delivery"]["stage"] == "dirty"
    assert "dirty" in f["delivery"]["warnings"]


def test_empty_clean_branch_is_not_delivered(world, tmp_path):
    git(world, "checkout", "-q", "develop")
    git(world, "branch", "feature/TASK-5", "develop")  # cut from develop, never changed
    f = facts.todo_facts(_todo(world, "TASK-5"), cache=_cache(tmp_path), network=False)
    assert f["repos"][0]["branches"] == []
    assert f["delivery"]["stage"] == "no_branch"


def test_task_runner_branches_are_skipped(world, tmp_path):
    f = facts.todo_facts(_todo(world, "TASK-1"), cache=_cache(tmp_path), network=False)
    names = [b["branch"] for b in f["repos"][0]["branches"]]
    assert "kirocrew/task/TASK-1-plan" not in names


def test_task_without_key_has_no_branches(world, tmp_path):
    f = facts.todo_facts(_todo(world, ""), cache=_cache(tmp_path), network=False)
    assert f["repos"][0]["branches"] == []
    assert f["delivery"]["stage"] == "no_branch"


def test_plain_folder_is_not_a_repo(tmp_path):
    folder = tmp_path / "notes"
    folder.mkdir()
    f = facts.todo_facts({"project": str(folder), "jira_key": "TASK-9"}, cache=_cache(tmp_path), network=False)
    assert f["repos"] == []
    assert f["not_repo"] is True
    assert "not_a_repo" in f["delivery"]["warnings"]


def test_network_is_not_touched_without_permission(world, tmp_path, monkeypatch):
    def boom(*_args, **_kwargs):
        raise AssertionError("network must not run")
    monkeypatch.setattr(gitfacts, "fetch", boom)
    monkeypatch.setattr(facts.remote, "mr_state", boom)
    monkeypatch.setattr(facts.remote, "jira_status", boom)
    f = facts.todo_facts(_todo(world, "TASK-3"), cache=_cache(tmp_path), network=False)
    mr = f["repos"][0]["branches"][0]["mr"]
    assert mr["state"] == "unknown" and mr["error"] == "ще не оновлено"


def test_fetch_runs_at_most_once_an_hour(world, tmp_path, monkeypatch):
    calls = []
    real = gitfacts.fetch
    monkeypatch.setattr(gitfacts, "fetch", lambda repo: (calls.append(1), real(repo))[1])
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "TASK-1"), cache=cache, network=True, now=1000.0)
    facts.todo_facts(_todo(world, "TASK-1"), cache=cache, network=True, now=1000.0 + 600)
    assert len(calls) == 1
    facts.todo_facts(_todo(world, "TASK-1"), cache=cache, network=True, now=1000.0 + 3601)
    assert len(calls) == 2


def test_cached_mr_becomes_stale_after_ttl(world, tmp_path):
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "TASK-3"), cache=cache, network=True, now=1000.0)
    fresh = facts.todo_facts(_todo(world, "TASK-3"), cache=cache, network=False, now=1000.0 + 10)
    old = facts.todo_facts(_todo(world, "TASK-3"), cache=cache, network=False,
                           now=1000.0 + facts.MR_TTL_S + 1)
    assert fresh["repos"][0]["branches"][0]["mr"]["stale"] is False
    mr_old = old["repos"][0]["branches"][0]["mr"]
    assert mr_old["stale"] is True and mr_old["state"] == "open"


def test_gitlab_outage_keeps_last_known_value(world, tmp_path):
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "TASK-3"), cache=cache, network=True, now=1000.0)
    (world.parent / "glpb-fail").write_text("1")
    later = facts.todo_facts(_todo(world, "TASK-3"), cache=cache, network=True,
                             now=1000.0 + facts.MR_TTL_S + 5)
    mr = later["repos"][0]["branches"][0]["mr"]
    assert mr["state"] == "open"  # the failed call did not overwrite the good value
    assert mr["stale"] is True


def test_jira_status_is_read_from_jt_json(world, tmp_path):
    f = facts.todo_facts(_todo(world, "TASK-1"), cache=_cache(tmp_path), network=True)
    assert f["jira"]["status"] == "Готово"


def test_jira_key_from_worktree_branch(world, tmp_path):
    todo = {"project": str(world), "jira_key": "", "worktree_branch": "feature/TASK-4"}
    assert facts.jira_key_of(todo) == "TASK-4"
    assert facts.todo_facts(todo, cache=_cache(tmp_path), network=False)["key"] == "TASK-4"


def test_missing_jt_and_glab_leave_no_error_and_no_stale_flag(world, tmp_path, monkeypatch):
    # No jt and no glab on the machine (another user's PC): no error text, and nothing stays "stale" for good.
    monkeypatch.setattr(facts.remote.shutil, "which", lambda _name: None)
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "TASK-1"), cache=cache, network=True, now=1000.0)
    later = facts.todo_facts(_todo(world, "TASK-1"), cache=cache, network=False,
                             now=1000.0 + facts.MR_TTL_S + 5)
    mr = later["repos"][0]["branches"][0]["mr"]
    assert mr["unavailable"] is True and mr["stale"] is False and mr["error"] == ""
    assert later["jira"]["status"] is None and later["jira"]["stale"] is False and later["jira"]["error"] == ""
    assert not is_stale(later)


def test_key_match_is_exact():
    assert gitfacts.key_in_name("feature/TASK-5062", "TASK-5062")
    assert gitfacts.key_in_name("TASK-5062-fix", "TASK-5062")
    assert not gitfacts.key_in_name("feature/TASK-50621", "TASK-5062")


def test_view_never_touches_network_and_background_refresh_fills_cache(world, tmp_path):
    service = FactsService(tmp_path)
    todo = _todo(world, "TASK-3")
    first = service.view(todo)
    assert is_stale(first)
    assert first["repos"][0]["branches"][0]["mr"]["state"] == "unknown"
    assert service.refresh_in_background(todo) is True
    _wait(service, todo["id"])
    second = service.view(todo)
    assert not is_stale(second)
    assert second["repos"][0]["branches"][0]["mr"]["state"] == "open"


def test_one_refresh_per_task_at_a_time(world, tmp_path, monkeypatch):
    gate = threading.Event()

    def slow(todo, **kwargs):
        gate.wait(5)
        return {}

    monkeypatch.setattr(facts_service, "todo_facts", slow)
    service = FactsService(tmp_path)
    todo = _todo(world, "TASK-3")
    assert service.refresh_in_background(todo) is True
    assert service.refresh_in_background(todo) is False
    assert service.is_running(todo["id"]) is True
    gate.set()
    _wait(service, todo["id"])
    assert service.is_running(todo["id"]) is False


def _wait(service, todo_id, seconds=10.0):
    deadline = time.time() + seconds
    while service.is_running(todo_id) and time.time() < deadline:
        time.sleep(0.02)
    assert not service.is_running(todo_id)
