"""Read-only git facts for a project folder.

Nothing here commits, pushes, merges or checks out. `fetch` is the only network call and is limited by the caller.
Branches of Task Runner (`kirocrew/task/*`) are skipped: they are machine-made, not feature branches.
"""

from __future__ import annotations

import os
import re
import subprocess
from pathlib import Path
from typing import Any

GIT_TIMEOUT_S = 30
SKIP_PREFIXES = ("kirocrew/task/",)


def _git(repo: str | Path, *args: str, timeout: float = GIT_TIMEOUT_S) -> subprocess.CompletedProcess:
    return subprocess.run(["git", "-C", str(repo), *args], capture_output=True, text=True, timeout=timeout,
                          env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})


def is_repo(path: str | Path) -> bool:
    """True only if the folder itself is a repository root (not a subfolder of another repo)."""
    p = Path(path)
    if not p.is_dir():
        return False
    out = _git(p, "rev-parse", "--show-toplevel")
    return out.returncode == 0 and Path(out.stdout.strip()).resolve() == p.resolve()


def project_repos(project: str) -> list[Path]:
    """The project folder if it is a repo, otherwise its direct subfolders that are repos. Empty if none."""
    if not project:
        return []
    root = Path(project).expanduser()
    if not root.is_dir():
        return []
    if is_repo(root):
        return [root]
    return sorted(c for c in root.iterdir() if c.is_dir() and not c.name.startswith(".") and is_repo(c))


def key_in_name(name: str, key: str) -> bool:
    """`TASK-5062` matches `feature/TASK-5062` and `TASK-5062-fix`, not `TASK-50621`."""
    return re.search(rf"(^|[^A-Za-z0-9]){re.escape(key)}($|[^0-9])", name, re.IGNORECASE) is not None


def _has_ref(repo: Path, ref: str) -> bool:
    return _git(repo, "rev-parse", "--verify", "--quiet", ref).returncode == 0


def _is_ancestor(repo: Path, branch: str, target: str) -> bool | None:
    """True if `branch` is already contained in `origin/<target>`. None when the target does not exist locally."""
    ref = f"origin/{target}"
    if not _has_ref(repo, f"refs/remotes/{ref}"):
        return None
    out = _git(repo, "merge-base", "--is-ancestor", branch, ref)
    if out.returncode == 0:
        return True
    return False if out.returncode == 1 else None


def _dirty_branches(repo: Path) -> dict[str, bool]:
    """Branch name -> has uncommitted or untracked changes in the worktree where it is checked out."""
    listing = _git(repo, "worktree", "list", "--porcelain")
    result: dict[str, bool] = {}
    if listing.returncode != 0:
        return result
    path: str | None = None
    for line in listing.stdout.splitlines():
        if line.startswith("worktree "):
            path = line[len("worktree "):]
        elif line.startswith("branch refs/heads/") and path:
            branch = line[len("branch refs/heads/"):]
            status = _git(path, "status", "--porcelain")
            result[branch] = status.returncode == 0 and bool(status.stdout.strip())
    return result


_COMMIT_ENTRIES = ("commit", "merge", "pull", "rebase", "cherry-pick", "reset: moving")


def has_own_commits(repo: Path, branch: str) -> bool:
    """True if the branch ever got a commit of its own. A branch cut from develop and never touched is an ancestor
    of develop too, so ancestry alone would call it delivered. The branch reflog tells them apart. Without a
    reflog (for example a fresh clone) we assume the branch has commits."""
    entries = _git(repo, "reflog", "show", "--format=%gs", f"refs/heads/{branch}").stdout.splitlines()
    if not entries:
        return True
    return any(entry.startswith(_COMMIT_ENTRIES) for entry in entries)


def branch_states(repo: Path, key: str) -> list[dict[str, Any]]:
    """Local branches that carry the Jira key, with delivery facts. Read-only and local, so no cache.

    An empty branch (no own commits, clean worktree) is skipped: there is nothing to deliver yet."""
    names = _git(repo, "for-each-ref", "--format=%(refname:short)", "refs/heads").stdout.split()
    dirty = _dirty_branches(repo)
    states: list[dict[str, Any]] = []
    for name in names:
        if not key_in_name(name, key) or name.startswith(SKIP_PREFIXES):
            continue
        own = has_own_commits(repo, name)
        is_dirty = bool(dirty.get(name, False))
        if not own and not is_dirty:
            continue
        pushed = _has_ref(repo, f"refs/remotes/origin/{name}")
        unpushed: int | None = None
        if pushed:
            count = _git(repo, "rev-list", "--count", f"origin/{name}..{name}").stdout.strip()
            unpushed = int(count) if count.isdigit() else None
        last = _git(repo, "log", "-1", "--format=%ct", name).stdout.strip()
        states.append({
            "branch": name,
            "dirty": is_dirty,
            "own_commits": own,
            "pushed": pushed,
            "unpushed": unpushed,
            "in_develop": _is_ancestor(repo, name, "develop") if own else False,
            "in_main": _is_ancestor(repo, name, "main") if own else False,
            "last_commit_at": int(last) if last.isdigit() else None,
        })
    return states


def fetch(repo: Path) -> str:
    """Network. Returns an empty string on success or the first line of the error."""
    out = _git(repo, "fetch", "--quiet", "--prune", "origin", timeout=120)
    if out.returncode == 0:
        return ""
    return (out.stderr.strip().splitlines() or ["git fetch failed"])[0][:200]
