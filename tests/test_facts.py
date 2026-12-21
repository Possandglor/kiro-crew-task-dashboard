import os
import stat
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


def _fake(path, body):
    path.write_text("#!/usr/bin/env bash\n" + body + "\n", encoding="utf-8")
    path.chmod(path.stat().st_mode | stat.S_IEXEC)


@pytest.fixture
def world(tmp_path, monkeypatch):
    """A project repo with an origin (bare), and branches covering every delivery stage."""
    origin = tmp_path / "origin.git"
    subprocess.run(["git", "init", "-q", "--bare", "-b", "main", str(origin)], check=True)
    seed = tmp_path / "proj"
    subprocess.run(["git", "init", "-q", "-b", "main", str(seed)], check=True)
    git(seed, "config", "user.email", "t@t")
    git(seed, "config", "user.name", "t")
    git(seed, "remote", "add", "origin", str(origin))

    def commit(name):
        (seed / name).write_text(name)
        git(seed, "add", ".")
        git(seed, "commit", "-qm", name)

    commit("README")
    git(seed, "push", "-q", "origin", "main")
    git(seed, "checkout", "-qb", "develop")
    git(seed, "push", "-q", "origin", "develop")
    # IDA-1: pushed and merged into develop
    git(seed, "checkout", "-qb", "feature/IDA-1", "develop")
    commit("a")
    git(seed, "push", "-q", "origin", "feature/IDA-1")
    git(seed, "checkout", "-q", "develop")
    git(seed, "merge", "-q", "--no-ff", "-m", "merge IDA-1", "feature/IDA-1")
    git(seed, "push", "-q", "origin", "develop")
    # IDA-2: committed only locally
    git(seed, "checkout", "-qb", "feature/IDA-2", "develop")
    commit("b")
    # IDA-3: pushed, not merged (MR is faked below)
    git(seed, "checkout", "-q", "develop")
    git(seed, "checkout", "-qb", "feature/IDA-3", "develop")
    commit("c")
    git(seed, "push", "-q", "origin", "feature/IDA-3")
    # Task Runner branch for IDA-1 must be ignored
    git(seed, "checkout", "-q", "develop")
    git(seed, "branch", "kirocrew/task/IDA-1-plan", "develop")
    # IDA-4: checked out with an untracked file (dirty)
    git(seed, "checkout", "-qb", "feature/IDA-4", "develop")
    (seed / "untracked.txt").write_text("u")

    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    _fake(bin_dir / "glpb", (
        'if [ -f "$FAKE_DIR/glpb-fail" ]; then echo "GitLab down" >&2; exit 1; fi\n'
        'case "$*" in\n'
        '  *IDA-3*) echo \'[{"state":"opened","web_url":"https://gl/mr/3","target_branch":"develop"}]\' ;;\n'
        '  *) echo "[]" ;;\n'
        'esac'))
    _fake(bin_dir / "jt", "echo '{\"ok\":true,\"data\":{\"key\":\"X\",\"fields\":{\"status\":{\"name\":\"Готово\"}}}}'")
    monkeypatch.setenv("FAKE_DIR", str(tmp_path))
    monkeypatch.setenv("PATH", f"{bin_dir}{os.pathsep}{os.environ['PATH']}")
    return seed


def _cache(tmp_path):
    return FactsCache(tmp_path / "facts-cache.json")


def _todo(seed, key):
    return {"id": "td_x", "project": str(seed), "jira_key": key, "worktree_branch": ""}


def test_merged_into_develop_is_in_develop(world, tmp_path):
    f = facts.todo_facts(_todo(world, "IDA-1"), cache=_cache(tmp_path), network=False)
    branch = f["repos"][0]["branches"][0]
    assert branch["branch"] == "feature/IDA-1"
    assert branch["in_develop"] is True and branch["in_main"] is False
    assert f["delivery"]["stage"] == "in_develop"
    assert "jira_done_not_delivered" not in f["delivery"]["warnings"]


def test_local_only_commit_is_unpushed_and_done_in_jira_is_a_warning(world, tmp_path):
    f = facts.todo_facts(_todo(world, "IDA-2"), cache=_cache(tmp_path), network=True)
    branch = f["repos"][0]["branches"][0]
    assert branch["pushed"] is False and branch["in_develop"] is False
    assert f["delivery"]["stage"] == "unpushed"
    assert "jira_done_not_delivered" in f["delivery"]["warnings"]


def test_open_merge_request_is_mr_open_when_network_allowed(world, tmp_path):
    f = facts.todo_facts(_todo(world, "IDA-3"), cache=_cache(tmp_path), network=True)
    branch = f["repos"][0]["branches"][0]
    assert branch["mr"]["state"] == "open"
    assert branch["mr"]["target"] == "develop"
    assert f["delivery"]["stage"] == "mr_open"


def test_uncommitted_work_is_dirty(world, tmp_path):
    f = facts.todo_facts(_todo(world, "IDA-4"), cache=_cache(tmp_path), network=False)
    assert f["repos"][0]["branches"][0]["dirty"] is True
    assert f["delivery"]["stage"] == "dirty"
    assert "dirty" in f["delivery"]["warnings"]


def test_empty_clean_branch_is_not_delivered(world, tmp_path):
    git(world, "checkout", "-q", "develop")
    git(world, "branch", "feature/IDA-5", "develop")  # cut from develop, never changed
    f = facts.todo_facts(_todo(world, "IDA-5"), cache=_cache(tmp_path), network=False)
    assert f["repos"][0]["branches"] == []
    assert f["delivery"]["stage"] == "no_branch"


def test_task_runner_branches_are_skipped(world, tmp_path):
    f = facts.todo_facts(_todo(world, "IDA-1"), cache=_cache(tmp_path), network=False)
    names = [b["branch"] for b in f["repos"][0]["branches"]]
    assert "kirocrew/task/IDA-1-plan" not in names


def test_task_without_key_has_no_branches(world, tmp_path):
    f = facts.todo_facts(_todo(world, ""), cache=_cache(tmp_path), network=False)
    assert f["repos"][0]["branches"] == []
    assert f["delivery"]["stage"] == "no_branch"


def test_plain_folder_is_not_a_repo(tmp_path):
    folder = tmp_path / "notes"
    folder.mkdir()
    f = facts.todo_facts({"project": str(folder), "jira_key": "IDA-9"}, cache=_cache(tmp_path), network=False)
    assert f["repos"] == []
    assert f["not_repo"] is True
    assert "not_a_repo" in f["delivery"]["warnings"]


def test_network_is_not_touched_without_permission(world, tmp_path, monkeypatch):
    def boom(*_args, **_kwargs):
        raise AssertionError("network must not run")
    monkeypatch.setattr(gitfacts, "fetch", boom)
    monkeypatch.setattr(facts.remote, "mr_state", boom)
    monkeypatch.setattr(facts.remote, "jira_status", boom)
    f = facts.todo_facts(_todo(world, "IDA-3"), cache=_cache(tmp_path), network=False)
    mr = f["repos"][0]["branches"][0]["mr"]
    assert mr["state"] == "unknown" and mr["error"] == "ще не оновлено"


def test_fetch_runs_at_most_once_an_hour(world, tmp_path, monkeypatch):
    calls = []
    real = gitfacts.fetch
    monkeypatch.setattr(gitfacts, "fetch", lambda repo: (calls.append(1), real(repo))[1])
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "IDA-1"), cache=cache, network=True, now=1000.0)
    facts.todo_facts(_todo(world, "IDA-1"), cache=cache, network=True, now=1000.0 + 600)
    assert len(calls) == 1
    facts.todo_facts(_todo(world, "IDA-1"), cache=cache, network=True, now=1000.0 + 3601)
    assert len(calls) == 2


def test_cached_mr_becomes_stale_after_ttl(world, tmp_path):
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "IDA-3"), cache=cache, network=True, now=1000.0)
    fresh = facts.todo_facts(_todo(world, "IDA-3"), cache=cache, network=False, now=1000.0 + 10)
    old = facts.todo_facts(_todo(world, "IDA-3"), cache=cache, network=False,
                           now=1000.0 + facts.MR_TTL_S + 1)
    assert fresh["repos"][0]["branches"][0]["mr"]["stale"] is False
    mr_old = old["repos"][0]["branches"][0]["mr"]
    assert mr_old["stale"] is True and mr_old["state"] == "open"


def test_gitlab_outage_keeps_last_known_value(world, tmp_path):
    cache = _cache(tmp_path)
    facts.todo_facts(_todo(world, "IDA-3"), cache=cache, network=True, now=1000.0)
    (world.parent / "glpb-fail").write_text("1")
    later = facts.todo_facts(_todo(world, "IDA-3"), cache=cache, network=True,
                             now=1000.0 + facts.MR_TTL_S + 5)
    mr = later["repos"][0]["branches"][0]["mr"]
    assert mr["state"] == "open"  # the failed call did not overwrite the good value
    assert mr["stale"] is True


def test_jira_status_is_read_from_jt_json(world, tmp_path):
    f = facts.todo_facts(_todo(world, "IDA-1"), cache=_cache(tmp_path), network=True)
    assert f["jira"]["status"] == "Готово"


def test_jira_key_from_worktree_branch(world, tmp_path):
    todo = {"project": str(world), "jira_key": "", "worktree_branch": "feature/IDA-4"}
    assert facts.jira_key_of(todo) == "IDA-4"
    assert facts.todo_facts(todo, cache=_cache(tmp_path), network=False)["key"] == "IDA-4"


def test_key_match_is_exact():
    assert gitfacts.key_in_name("feature/IDA-5062", "IDA-5062")
    assert gitfacts.key_in_name("IDA-5062-fix", "IDA-5062")
    assert not gitfacts.key_in_name("feature/IDA-50621", "IDA-5062")


def test_view_never_touches_network_and_background_refresh_fills_cache(world, tmp_path):
    service = FactsService(tmp_path)
    todo = _todo(world, "IDA-3")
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
    todo = _todo(world, "IDA-3")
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
