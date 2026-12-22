"""Git worktrees for launched tasks: tasks of one repository run in parallel, each in its own folder and branch.

A task with the "isolate in worktree" flag gets a worktree under WORKTREES_DIR/<project>/<branch>/<todo id>, on the
branch named after its Jira key (or todo/<id> without one). The task stores the path, the branch and the base commit
(the project's HEAD when the worktree was made), so the card can show how far the branch went.

Removal refuses a worktree with uncommitted or untracked changes. A merge request is opened only from a clean one.
"""

from __future__ import annotations

import os
import re
import shutil
import subprocess
from pathlib import Path
from typing import Any

WORKTREES_DIR = Path(os.environ.get("TODO_WORKTREES_DIR") or "~/.kiro/crew/apps/task-dashboard/worktrees").expanduser()
_GIT_TIMEOUT_S = 60
_MR_TIMEOUT_S = 180


class WorktreeError(RuntimeError):
    """The worktree cannot be used or changed. The message is safe to show the person."""


def _slug(value: str) -> str:
    return re.sub(r"[^A-Za-z0-9._-]+", "-", value).strip("-.") or "task"


def branch_for(todo: dict[str, Any]) -> str:
    """The Jira key is the branch name (TASK-1234); a task without one gets todo/<id>."""
    jira = str(todo.get("jira_key") or "").strip()
    return jira if jira else f"todo/{todo['id']}"


def path_for(project: str, todo: dict[str, Any]) -> Path:
    # The task id is part of the path: a second task with the same Jira key gets its own folder, and git refuses the
    # branch there ("already checked out") instead of two tasks sharing one folder.
    return WORKTREES_DIR / _slug(Path(project).name) / _slug(branch_for(todo)) / _slug(str(todo["id"]))


def _git(cwd: str | Path, *args: str) -> subprocess.CompletedProcess:
    env = {**os.environ, "GIT_TERMINAL_PROMPT": "0"}
    return subprocess.run(["git", "-C", str(cwd), *args], capture_output=True, text=True,
                          timeout=_GIT_TIMEOUT_S, env=env)


def _first_line(text: str) -> str:
    return (text.strip().splitlines() or ["git failed"])[0][:200]


def _registered(project: str, path: Path) -> bool:
    out = _git(project, "worktree", "list", "--porcelain")
    return out.returncode == 0 and any(line == f"worktree {path}" for line in out.stdout.splitlines())


def create(project: str, todo: dict[str, Any]) -> dict[str, str]:
    """Make (or reuse) the task's worktree. Returns path, branch and base. Blocking: call it in a thread."""
    if not Path(project).is_dir():
        raise WorktreeError("the project folder does not exist on this machine")
    inside = _git(project, "rev-parse", "--is-inside-work-tree")
    if inside.returncode != 0 or inside.stdout.strip() != "true":
        raise WorktreeError("the project is not a git repository, so the task cannot run in a worktree")
    branch = branch_for(todo)
    if _git(project, "check-ref-format", "--branch", branch).returncode != 0:
        raise WorktreeError(f"{branch!r} is not a valid branch name")
    path = path_for(project, todo)
    base = str(todo.get("worktree_base") or "")
    if path.exists():
        if _registered(project, path):
            return {"path": str(path), "branch": branch, "base": base}  # launched before: the same worktree
        raise WorktreeError(f"{path} exists and is not a worktree of this project")
    if not base:
        head = _git(project, "rev-parse", "HEAD")
        if head.returncode != 0:
            raise WorktreeError("the repository has no commits yet")
        base = head.stdout.strip()
    path.parent.mkdir(parents=True, exist_ok=True)
    branch_exists = _git(project, "show-ref", "--verify", "--quiet", f"refs/heads/{branch}").returncode == 0
    args = ["worktree", "add", str(path), branch] if branch_exists else ["worktree", "add", "-b", branch, str(path), base]
    made = _git(project, *args)
    if made.returncode != 0:
        raise WorktreeError(f"git worktree failed: {_first_line(made.stderr or made.stdout)}")
    return {"path": str(path), "branch": branch, "base": base}


def status(path: str, base: str) -> dict[str, Any]:
    """What the card shows: does the folder exist, is it clean, how many commits the branch has past the base."""
    folder = Path(path)
    if not folder.is_dir():
        return {"exists": False, "dirty": False, "ahead": 0}
    dirty = bool(_git(folder, "status", "--porcelain", "--untracked-files=all").stdout.strip())
    ahead = 0
    if base:
        counted = _git(folder, "rev-list", "--count", f"{base}..HEAD")
        if counted.returncode == 0:
            ahead = int(counted.stdout.strip() or 0)
    return {"exists": True, "dirty": dirty, "ahead": ahead}


def remove(project: str, path: str) -> None:
    """Remove the worktree folder. The branch and its commits stay in the repository. Refused when the folder has
    uncommitted or untracked changes."""
    folder = Path(path)
    if not folder.is_dir():
        raise WorktreeError("the worktree folder is already gone")
    if status(path, "")["dirty"]:
        raise WorktreeError("the worktree has uncommitted or untracked changes: commit or remove them first")
    out = _git(project, "worktree", "remove", str(folder))
    if out.returncode != 0:
        raise WorktreeError(f"git worktree remove failed: {_first_line(out.stderr or out.stdout)}")


def merge_request(path: str, branch: str, title: str, description: str) -> str:
    """Push the branch and open a merge request from the worktree. Returns glab's output (the MR link).
    Refused when the worktree has uncommitted or untracked changes, so the request holds only what was committed."""
    if not Path(path).is_dir():
        raise WorktreeError("the worktree folder is gone")
    if status(path, "")["dirty"]:
        raise WorktreeError("commit all changes before opening a merge request")
    cli = shutil.which("glpb") or shutil.which("glab")
    if not cli:
        raise WorktreeError("merge requests are not available on this machine")
    cmd = [cli, "mr", "create", "--source-branch", branch, "--title", title[:250],
           "--description", description[:4000] or "-", "--push", "--yes"]
    try:
        out = subprocess.run(cmd, cwd=path, capture_output=True, text=True, timeout=_MR_TIMEOUT_S,
                             env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})
    except subprocess.TimeoutExpired:
        raise WorktreeError("the merge request took too long; check GitLab") from None
    if out.returncode != 0:
        raise WorktreeError(f"merge request failed: {_first_line(out.stderr or out.stdout)}")
    links = re.findall(r"https?://\S+", out.stdout + out.stderr)
    return links[-1] if links else _first_line(out.stdout)
