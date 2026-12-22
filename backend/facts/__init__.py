"""Shared facts about a task: git branches, merge request state and Jira status. Read-only.

Used by the delivery view (delivery check), the done gate (verifier) and the weekly time draft.

Local git is read on every call (it is fast). The network sources - fetch, merge request, Jira - run only when
`network=True`, and their results are cached. Without `network` the cached values are returned and marked stale,
so a page load never waits for GitLab or Jira.
"""

from __future__ import annotations

import re
import time
from pathlib import Path
from typing import Any

from . import git as gitfacts
from . import remote
from .cache import FactsCache

FETCH_EVERY_S = 3600
MR_TTL_S = 900
JIRA_TTL_S = 900
DONE_NAMES = {"готово", "done", "closed", "resolved", "выполнено", "закрито", "закрыто"}
STAGES = ("no_branch", "dirty", "unpushed", "pushed_no_mr", "mr_open", "in_develop", "in_main")
_KEY_RE = re.compile(r"[A-Z][A-Z0-9]+-\d+", re.IGNORECASE)


def jira_key_of(todo: dict[str, Any]) -> str:
    """The task's Jira key, or the one in its worktree branch name (TASK-1234 in feature/TASK-1234)."""
    key = str(todo.get("jira_key") or "").strip()
    if not key:
        match = _KEY_RE.search(str(todo.get("worktree_branch") or ""))
        key = match.group(0) if match else ""
    return key.upper()


def _fresh(entry: tuple[Any, float] | None, ttl: float, now: float) -> bool:
    return entry is not None and now - entry[1] < ttl


def _mr_for(repo: Path, branch: str, cache: FactsCache, network: bool, now: float) -> dict[str, Any]:
    key = f"mr:{repo}:{branch}"
    entry = cache.get(key)
    if network and not _fresh(entry, MR_TTL_S, now):
        value = remote.mr_state(repo, branch)
        if value.get("state") != "unknown" or entry is None:
            cache.put(key, value, now)
        entry = cache.get(key)
    if entry is None:
        return {"state": "unknown", "url": "", "target": "", "error": "ще не оновлено", "stale": True, "at": None}
    value, at = entry
    # A missing tool is not stale: there is nothing to refresh until it is installed.
    return {**value, "stale": not _fresh(entry, MR_TTL_S, now) and not value.get("unavailable"), "at": at}


def _jira_for(key: str, cache: FactsCache, network: bool, now: float) -> dict[str, Any] | None:
    if not key:
        return None
    cache_key = f"jira:{key}"
    entry = cache.get(cache_key)
    if network and not _fresh(entry, JIRA_TTL_S, now):
        value = remote.jira_status(key)
        if value.get("status") or entry is None:
            cache.put(cache_key, value, now)
        entry = cache.get(cache_key)
    if entry is None:
        return {"status": None, "error": "ще не оновлено", "stale": True, "at": None}
    value, at = entry
    return {**value, "stale": not _fresh(entry, JIRA_TTL_S, now) and not value.get("unavailable"), "at": at}


def _maybe_fetch(repo: Path, cache: FactsCache, network: bool, now: float) -> str:
    """Fetch origin at most once an hour, and only when the caller allows network. Returns an error or ''."""
    key = f"fetch:{repo}"
    entry = cache.get(key)
    if not network or _fresh(entry, FETCH_EVERY_S, now):
        return ""
    error = gitfacts.fetch(repo)
    cache.put(key, error, now)
    return error


def _stage(branches: list[dict[str, Any]]) -> str:
    """The most advanced stage over all branches of the task."""
    if not branches:
        return "no_branch"
    best = 0
    for b in branches:
        mr = b.get("mr") or {}
        if b.get("in_main"):
            reached = STAGES.index("in_main")
        elif b.get("in_develop") or mr.get("state") == "merged":
            reached = STAGES.index("in_develop")
        elif mr.get("state") == "open":
            reached = STAGES.index("mr_open")
        elif b.get("unpushed"):
            # Commits that are not on origin yet count as not pushed, even if an older part of the branch is.
            reached = STAGES.index("unpushed")
        elif b.get("pushed"):
            reached = STAGES.index("pushed_no_mr")
        else:
            reached = STAGES.index("dirty") if b.get("dirty") else STAGES.index("unpushed")
        best = max(best, reached)
    return STAGES[best]


def delivery_summary(facts: dict[str, Any]) -> dict[str, Any]:
    """Stage for the badge, plus warnings: uncommitted work, and Jira says Done but the code is not in develop."""
    branches = [b for repo in facts["repos"] for b in repo["branches"]]
    stage = _stage(branches)
    warnings: list[str] = []
    if any(b.get("dirty") for b in branches):
        warnings.append("dirty")
    # A branch with no upstream (never pushed) or with commits ahead of origin: its work is not on origin.
    # Branches already in develop or main are delivered, whatever origin holds.
    if any(not (b.get("in_develop") or b.get("in_main"))
           and ((not b.get("pushed") and b.get("own_commits", True)) or (b.get("unpushed") or 0) > 0)
           for b in branches):
        warnings.append("unpushed")
    jira = facts.get("jira") or {}
    status = str(jira.get("status") or "").strip().lower()
    if status in DONE_NAMES and stage not in ("in_develop", "in_main"):
        warnings.append("jira_done_not_delivered")
    if facts.get("not_repo"):
        warnings.append("not_a_repo")
    return {"stage": stage, "warnings": warnings}


def todo_facts(todo: dict[str, Any], *, cache: FactsCache, network: bool = False,
               now: float | None = None) -> dict[str, Any]:
    """All facts for one task. Blocking (git subprocesses, and network when `network=True`): run in a thread."""
    now = time.time() if now is None else now
    project = str(todo.get("project") or "")
    key = jira_key_of(todo)
    facts: dict[str, Any] = {"key": key, "project": project, "repos": [], "not_repo": False,
                             "jira": None, "collected_at": now, "errors": []}
    repos = gitfacts.project_repos(project)
    if project and not repos:
        facts["not_repo"] = True
    for repo in repos:
        fetch_error = _maybe_fetch(repo, cache, network, now)
        if fetch_error:
            facts["errors"].append(f"{repo.name}: fetch: {fetch_error}")
        branches: list[dict[str, Any]] = []
        if key:
            for state in gitfacts.branch_states(repo, key):
                state["mr"] = _mr_for(repo, state["branch"], cache, network, now) if state["pushed"] else {
                    "state": "none", "url": "", "target": "", "error": "", "stale": False, "at": now}
                branches.append(state)
        facts["repos"].append({"path": str(repo), "name": repo.name, "branches": branches})
    facts["jira"] = _jira_for(key, cache, network, now)
    facts["delivery"] = delivery_summary(facts)
    return facts
