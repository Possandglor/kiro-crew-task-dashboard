"""Network facts: merge request state (glpb/glab) and Jira issue status (jt). Both are read-only calls.

A tool that is missing or fails gives no text to the page: the value is left out and the reason goes to the log.
A missing tool is marked `unavailable`, so the facts layer does not call it stale.
"""

from __future__ import annotations

import json
import logging
import os
import shutil
import subprocess
from pathlib import Path
from typing import Any

MR_TIMEOUT_S = 60
JIRA_TIMEOUT_S = 60
_STATES = {"opened": "open", "merged": "merged", "closed": "closed", "locked": "open"}
log = logging.getLogger(__name__)


def _run(argv: list[str], cwd: str | Path | None, timeout: float) -> subprocess.CompletedProcess:
    return subprocess.run(argv, cwd=cwd, capture_output=True, text=True, timeout=timeout,
                          env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})


def _mr_failed(branch: str, reason: str) -> dict[str, Any]:
    log.info("task-dashboard: merge request check for %s failed: %s", branch, reason)
    return {"state": "unknown", "url": "", "target": "", "error": reason}


def mr_state(repo: Path, branch: str) -> dict[str, Any]:
    """{state: open|merged|closed|none|unknown, url, target, error, unavailable}. Prefers an MR into develop or main."""
    cli = shutil.which("glpb") or shutil.which("glab")
    if not cli:
        return {"state": "unknown", "url": "", "target": "", "error": "", "unavailable": True}
    try:
        out = _run([cli, "mr", "list", "--source-branch", branch, "--all", "-F", "json"], repo, MR_TIMEOUT_S)
    except subprocess.TimeoutExpired:
        return _mr_failed(branch, "GitLab timed out")
    if out.returncode != 0:
        return _mr_failed(branch, (out.stderr.strip().splitlines() or ["glab failed"])[0][:200])
    try:
        items = json.loads(out.stdout or "[]")
    except ValueError:
        return _mr_failed(branch, "unreadable GitLab response")
    if not isinstance(items, list) or not items:
        return {"state": "none", "url": "", "target": "", "error": ""}
    items.sort(key=lambda mr: mr.get("target_branch") not in ("develop", "main"))
    mr = items[0]
    return {"state": _STATES.get(str(mr.get("state")), "unknown"), "url": str(mr.get("web_url") or ""),
            "target": str(mr.get("target_branch") or ""), "error": ""}


def _jira_failed(key: str, reason: str) -> dict[str, Any]:
    log.info("task-dashboard: Jira check for %s failed: %s", key, reason)
    return {"status": None, "error": reason}


def jira_status(key: str) -> dict[str, Any]:
    """{status, error, unavailable}. Uses `jt --json issue view KEY` (read-only)."""
    cli = shutil.which("jt")
    if not cli:
        return {"status": None, "error": "", "unavailable": True}
    try:
        out = _run([cli, "--json", "issue", "view", key], None, JIRA_TIMEOUT_S)
    except subprocess.TimeoutExpired:
        return _jira_failed(key, "Jira timed out")
    if out.returncode != 0:
        return _jira_failed(key, (out.stderr.strip().splitlines() or ["jt failed"])[0][:200])
    try:
        name = json.loads(out.stdout)["data"]["fields"]["status"]["name"]
    except (ValueError, KeyError, TypeError):
        return _jira_failed(key, "unreadable Jira status")
    return {"status": str(name), "error": ""}
