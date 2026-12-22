"""Plan settings kept next to the data: <data dir>/plan-settings.json. Every value has a safe default and a range.

max_parallel     -- steps running at the same time (each step is its own Kiro session in the project folder)
retries          -- extra attempts for a failed step (each attempt is a new session, the error is passed on)
step_timeout_s  -- how long to wait for one step's answer
obsidian_path    -- the knowledge base the planner reads when a plan has "use Obsidian" on
temporary_sessions -- run planner and steps in temporary sessions, deleted after their answer (credits are
                      kept in the usage journal, which is not pruned). Off: sessions stay in the sidebar.
planner_trust    -- the planner session runs trusted (no approval prompts), as before.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any

DEFAULTS: dict[str, Any] = {
    "max_parallel": 3,
    "retries": 1,
    "step_timeout_s": 1800,
    "obsidian_path": "~/Notes",
    "temporary_sessions": True,
    "planner_trust": True,
}
BOOL_KEYS = ("temporary_sessions", "planner_trust")
RANGES = {"max_parallel": (1, 8), "retries": (0, 3), "step_timeout_s": (60, 7200)}


def _file(data_dir: Path) -> Path:
    return Path(data_dir) / "plan-settings.json"


def load(data_dir: Path | str) -> dict[str, Any]:
    try:
        raw = json.loads(_file(Path(data_dir)).read_text(encoding="utf-8"))
    except (FileNotFoundError, ValueError):
        raw = {}
    out = dict(DEFAULTS)
    for key, default in DEFAULTS.items():
        value = raw.get(key, default) if isinstance(raw, dict) else default
        if key in RANGES:
            lo, hi = RANGES[key]
            try:
                value = min(max(int(value), lo), hi)
            except (TypeError, ValueError):
                value = default
        elif key in BOOL_KEYS:
            value = bool(value) if isinstance(value, bool) else default
        elif not isinstance(value, str) or not value.strip():
            value = default
        out[key] = value
    return out


def save(data_dir: Path | str, patch: dict[str, Any]) -> dict[str, Any]:
    current = load(data_dir)
    for key, value in patch.items():
        if key in DEFAULTS:
            current[key] = value
    merged = {k: current[k] for k in DEFAULTS}
    path = _file(Path(data_dir))
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(merged, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, path)
    return load(data_dir)
