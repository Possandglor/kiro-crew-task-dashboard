import subprocess

import pytest

from backend import launcher, worktree
from backend.gateway import GatewayError
from backend.prompts import launch_message, safe_title
from tests.test_launcher import FakeGateway


def _pb(made):
    return made["path"], made["branch"]


def git(cwd, *args):
    return subprocess.run(["git", "-C", str(cwd), *args], check=True, capture_output=True, text=True).stdout


@pytest.fixture
def repo(tmp_path, monkeypatch):
    """A real git repo with one commit, and the worktree folder redirected into tmp_path."""
    monkeypatch.setattr(worktree, "WORKTREES_DIR", tmp_path / "wt")
    project = tmp_path / "proj"
    project.mkdir()
    git(project, "init", "-q", "-b", "main")
    git(project, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "--allow-empty", "-m", "init")
    return project


def todo(jira="TASK-1234", tid="td_1"):
    return {"id": tid, "jira_key": jira, "title": "T", "description": "d", "project": ""}


def test_creates_worktree_on_jira_branch(repo):
    path, branch = _pb(worktree.create(str(repo), todo()))
    assert branch == "TASK-1234"
    assert "TASK-1234" in git(path, "rev-parse", "--abbrev-ref", "HEAD")
    assert "worktree " + path in git(repo, "worktree", "list", "--porcelain")


def test_two_tasks_run_in_separate_worktrees(repo):
    a, _ = _pb(worktree.create(str(repo), todo("TASK-1", "td_a")))
    b, _ = _pb(worktree.create(str(repo), todo("TASK-2", "td_b")))
    assert a != b
    (repo.parent / "x").touch()
    assert "TASK-1" in git(a, "rev-parse", "--abbrev-ref", "HEAD")
    assert "TASK-2" in git(b, "rev-parse", "--abbrev-ref", "HEAD")


def test_relaunch_reuses_existing_worktree(repo):
    first, _ = _pb(worktree.create(str(repo), todo()))
    again, _ = _pb(worktree.create(str(repo), todo()))
    assert first == again


def test_existing_branch_is_reused_not_recreated(repo):
    git(repo, "branch", "TASK-9")
    path, branch = _pb(worktree.create(str(repo), todo("TASK-9")))
    assert branch == "TASK-9" and "TASK-9" in git(path, "rev-parse", "--abbrev-ref", "HEAD")


def test_branch_already_checked_out_elsewhere_is_refused(repo):
    worktree.create(str(repo), todo("TASK-5", "td_1"))
    with pytest.raises(worktree.WorktreeError):
        worktree.create(str(repo), todo("TASK-5", "td_2"))  # same branch in a second worktree


def test_not_a_git_repo_is_refused(tmp_path, monkeypatch):
    monkeypatch.setattr(worktree, "WORKTREES_DIR", tmp_path / "wt")
    plain = tmp_path / "plain"
    plain.mkdir()
    with pytest.raises(worktree.WorktreeError, match="not a git repository"):
        worktree.create(str(plain), todo())


def test_branch_name_without_jira_uses_todo_id(repo):
    _, branch = _pb(worktree.create(str(repo), todo(jira="", tid="td_77")))
    assert branch == "todo/td_77"


@pytest.mark.asyncio
async def test_launch_with_worktree_sets_session_cwd_to_worktree(repo):
    gw = FakeGateway()
    t = {"id": "td_3", "title": "T", "description": "approved", "project": str(repo), "jira_key": "TASK-3", "worktree": True}
    await launcher.launch(gw, t)
    cwd = next(c[1] for c in gw.calls if c[0] == "set_project")
    assert cwd != str(repo) and cwd.endswith("TASK-3/td_3")
    _, message, _ = gw.sent[-1]
    assert "worktree" in message and "TASK-3" in message and str(repo) in message


@pytest.mark.asyncio
async def test_worktree_failure_becomes_gateway_error_and_creates_no_session(tmp_path, monkeypatch):
    monkeypatch.setattr(worktree, "WORKTREES_DIR", tmp_path / "wt")
    gw = FakeGateway()
    plain = tmp_path / "plain"
    plain.mkdir()
    t = {"id": "td_4", "title": "T", "description": "d", "project": str(plain), "worktree": True}
    with pytest.raises(GatewayError) as err:
        await launcher.launch(gw, t)
    assert err.value.code == "worktree"
    assert not any(c[0] == "create_slot" for c in gw.calls)


@pytest.mark.asyncio
async def test_standalone_task_cannot_use_worktree():
    gw = FakeGateway()
    with pytest.raises(GatewayError) as err:
        await launcher.launch(gw, {"id": "td_5", "title": "T", "description": "d", "project": "", "worktree": True})
    assert err.value.code == "no_repo"


def test_launch_message_without_worktree_has_no_worktree_line():
    assert "worktree" not in launch_message({"id": "td_6", "title": "T", "description": "D", "project": "/p", "jira_key": ""})


def test_safe_title_strips_path_separators_and_shell_breakers():
    assert "/" not in safe_title("TASK-4009 - [API/Contract-Testing]")
    assert safe_title("a/b\\c:d*?\"<>|e") == "a b c d e"
    assert safe_title("   ...   ") == "task"


def test_status_reports_clean_dirty_and_commits_ahead(repo):
    made = worktree.create(str(repo), todo("TASK-7", "td_s"))
    path, base = made["path"], made["base"]
    assert worktree.status(path, base) == {"exists": True, "dirty": False, "ahead": 0}
    (repo / "x.txt").write_text("x")  # untracked file in the main folder does not touch the worktree
    (__import__("pathlib").Path(path) / "f.txt").write_text("hi")
    assert worktree.status(path, base)["dirty"] is True
    git(path, "add", "f.txt")
    git(path, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "-m", "work")
    st = worktree.status(path, base)
    assert st["dirty"] is False and st["ahead"] == 1


def test_remove_refuses_dirty_worktree(repo):
    made = worktree.create(str(repo), todo("TASK-8", "td_r"))
    (__import__("pathlib").Path(made["path"]) / "g.txt").write_text("dirty")
    with pytest.raises(worktree.WorktreeError, match="uncommitted"):
        worktree.remove(str(repo), made["path"])
    assert __import__("pathlib").Path(made["path"]).is_dir()


def test_remove_clean_worktree_keeps_branch_and_commits(repo):
    made = worktree.create(str(repo), todo("TASK-9", "td_c"))
    worktree.remove(str(repo), made["path"])
    assert not __import__("pathlib").Path(made["path"]).exists()
    assert "TASK-9" in git(repo, "branch", "--list", "TASK-9")


def test_merge_request_refused_for_dirty_worktree(repo):
    made = worktree.create(str(repo), todo("TASK-10", "td_m"))
    (__import__("pathlib").Path(made["path"]) / "h.txt").write_text("dirty")
    with pytest.raises(worktree.WorktreeError, match="commit all changes"):
        worktree.merge_request(made["path"], "TASK-10", "t", "s")


def test_store_records_and_clears_worktree(tmp_path):
    from backend.store import TodoStore
    store = TodoStore(tmp_path)
    t = store.add(title="w", project="/p", worktree=True)
    store.set_worktree(t["id"], "/wt/x", "TASK-1", "abc123")
    got = store.get(t["id"])
    assert got["worktree_path"] == "/wt/x" and got["worktree_branch"] == "TASK-1" and got["worktree_base"] == "abc123"
    store.clear_worktree(t["id"])
    got = store.get(t["id"])
    assert got["worktree_path"] == "" and got["worktree_branch"] == "TASK-1"
