"""Network facts: merge request state (glpb/glab) and Jira issue status (jt). Both are read-only calls."""

from __future__ import annotations

import json
import os
import shutil
import subprocess
from pathlib import Path
from typing import Any

MR_TIMEOUT_S = 60
JIRA_TIMEOUT_S = 60
_STATES = {"opened": "open", "merged": "merged", "closed": "closed", "locked": "open"}


def _run(argv: list[str], cwd: str | Path | None, timeout: float) -> subprocess.CompletedProcess:
    return subprocess.run(argv, cwd=cwd, capture_output=True, text=True, timeout=timeout,
                          env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})


def mr_state(repo: Path, branch: str) -> dict[str, Any]:
    """{state: open|merged|closed|none|unknown, url, target, error}. Prefers an MR into develop or main."""
    cli = shutil.which("glpb") or shutil.which("glab")
    if not cli:
        return {"state": "unknown", "error": "glab не установлен"}
    try:
        out = _run([cli, "mr", "list", "--source-branch", branch, "--all", "-F", "json"], repo, MR_TIMEOUT_S)
    except subprocess.TimeoutExpired:
        return {"state": "unknown", "error": "GitLab не відповів вчасно"}
    if out.returncode != 0:
        return {"state": "unknown", "error": (out.stderr.strip().splitlines() or ["glab failed"])[0][:200]}
    try:
        items = json.loads(out.stdout or "[]")
    except ValueError:
        return {"state": "unknown", "error": "не вдалося прочитати відповідь GitLab"}
    if not isinstance(items, list) or not items:
        return {"state": "none", "url": "", "target": "", "error": ""}
    items.sort(key=lambda mr: mr.get("target_branch") not in ("develop", "main"))
    mr = items[0]
    return {"state": _STATES.get(str(mr.get("state")), "unknown"), "url": str(mr.get("web_url") or ""),
            "target": str(mr.get("target_branch") or ""), "error": ""}


def jira_status(key: str) -> dict[str, Any]:
    """{status, error}. Uses `jt --json issue view KEY` (read-only)."""
    cli = shutil.which("jt")
    if not cli:
        return {"status": None, "error": "jt не установлен"}
    try:
        out = _run([cli, "--json", "issue", "view", key], None, JIRA_TIMEOUT_S)
    except subprocess.TimeoutExpired:
        return {"status": None, "error": "Jira не відповіла вчасно"}
    if out.returncode != 0:
        return {"status": None, "error": (out.stderr.strip().splitlines() or ["jt failed"])[0][:200]}
    try:
        name = json.loads(out.stdout)["data"]["fields"]["status"]["name"]
    except (ValueError, KeyError, TypeError):
        return {"status": None, "error": "не вдалося прочитати статус з Jira"}
    return {"status": str(name), "error": ""}
