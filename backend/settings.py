"""App settings kept next to the data: <data dir>/settings.json.

language    -- "en" (default), "uk" or "ru": the UI language and the language of the prompts sent to sessions.
summary_dir -- where a session writes its end-of-session summary file. Default: <data dir>/summaries.
stall_minutes    -- a running session with no new output for this long is "stalled" (default 15, 1..720).
approval_minutes -- a tool call waiting for approval for this long is "waiting approval" (default 5, 1..240).
vault_path -- the Obsidian vault that the playbook standards paths are relative to (default ~/Notes).
routine    -- weekly time draft: routine buckets [{title, activity, per_day_min, key}], see check_routine.
routine_activity -- Tempo activity for task rows and the fallback "Рутина" bucket (default "Development").
"""

from __future__ import annotations

import json
import os
import re
from pathlib import Path
from typing import Any

LANGUAGES = ("en", "uk", "ru")
DEFAULT_LANGUAGE = "en"
_DEFAULT_DATA = "~/.kiro/crew/apps/task-dashboard/data"
DATA_DIR = Path(os.environ.get("TODO_DATA_DIR") or _DEFAULT_DATA).expanduser()
FILE = DATA_DIR / "settings.json"


def bind(data_dir: Path | str) -> None:
    """Point settings at the app's data dir (the one the gateway hands the app). Called once at startup and by tests."""
    global DATA_DIR, FILE
    DATA_DIR = Path(data_dir).expanduser()
    FILE = DATA_DIR / "settings.json"


def load() -> dict[str, Any]:
    try:
        data = json.loads(FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


def language() -> str:
    lang = load().get("language")
    return lang if lang in LANGUAGES else DEFAULT_LANGUAGE


def default_summary_dir() -> Path:
    return DATA_DIR / "summaries"


def summary_dir() -> Path:
    configured = load().get("summary_dir")
    return Path(configured).expanduser() if isinstance(configured, str) and configured else default_summary_dir()


WATCH_LIMITS = {"stall_minutes": (15, 1, 720), "approval_minutes": (5, 1, 240)}


def watch_minutes(name: str) -> int:
    """A watchdog threshold in minutes, or its default when the value in settings.json is missing or out of range."""
    default, low, high = WATCH_LIMITS[name]
    value = load().get(name)
    return value if isinstance(value, int) and not isinstance(value, bool) and low <= value <= high else default


DEFAULT_VAULT = "~/Notes"
WORKDAY_MIN = 480  # the norm: 8 h per workday
DEFAULT_ROUTINE_ACTIVITY = "Development"
_KEY_RE = re.compile(r"[A-Z][A-Z0-9]+-\d+")


def check_routine(value: Any) -> list[dict[str, Any]]:
    """Routine buckets for the weekly time draft. Raises ValueError with a message the person can act on.

    A bucket: title (1..100 chars), activity (Tempo activity name), per_day_min (whole minutes, 0..480),
    key (optional Jira key, needed to write the bucket to Tempo). The buckets of one day may not add up to more than 480.
    """
    if value is None:
        return []
    if not isinstance(value, list):
        raise ValueError("routine must be a list")
    out = []
    for item in value:
        if not isinstance(item, dict):
            raise ValueError("each routine bucket must be an object")
        title, activity, per, key = item.get("title"), item.get("activity"), item.get("per_day_min"), item.get("key", "")
        if not isinstance(title, str) or not 0 < len(title.strip()) <= 100:
            raise ValueError("routine title must be 1 to 100 characters")
        if not isinstance(activity, str) or not activity.strip():
            raise ValueError("routine activity is required")
        if not isinstance(per, int) or isinstance(per, bool) or not 0 <= per <= WORKDAY_MIN:
            raise ValueError(f"routine per_day_min must be a whole number from 0 to {WORKDAY_MIN}")
        if not isinstance(key, str) or (key.strip() and not _KEY_RE.fullmatch(key.strip())):
            raise ValueError("routine key must be empty or a Jira key like IDA-123")
        out.append({"title": title.strip(), "activity": activity.strip(), "per_day_min": per, "key": key.strip()})
    if sum(b["per_day_min"] for b in out) > WORKDAY_MIN:
        raise ValueError(f"routine per day must not exceed {WORKDAY_MIN} minutes")
    return out


def routine() -> list[dict[str, Any]]:
    """The routine buckets from settings.json; an invalid value counts as none (save() refuses it up front)."""
    try:
        return check_routine(load().get("routine"))
    except ValueError:
        return []


def routine_activity() -> str:
    value = load().get("routine_activity")
    return value.strip() if isinstance(value, str) and value.strip() else DEFAULT_ROUTINE_ACTIVITY


def vault_path() -> Path:
    configured = load().get("vault_path")
    return Path(configured if isinstance(configured, str) and configured.strip() else DEFAULT_VAULT).expanduser()


def save(patch: dict[str, Any]) -> dict[str, Any]:
    """Merge the given keys into settings.json. Only known keys with valid values are accepted.

    An empty summary_dir (or null) removes the key, so the default folder is used again.
    """
    current = load()
    if "language" in patch:
        if patch["language"] not in LANGUAGES:
            raise ValueError(f"language must be one of {', '.join(LANGUAGES)}")
        current["language"] = patch["language"]
    if "summary_dir" in patch:
        value = patch["summary_dir"]
        if value is None or (isinstance(value, str) and not value.strip()):
            current.pop("summary_dir", None)
        elif not isinstance(value, str):
            raise ValueError("summary_dir must be a path")
        else:
            path = Path(value.strip()).expanduser()
            if path.exists() and not path.is_dir():
                raise ValueError("summary_dir points to a file, not a folder")
            current["summary_dir"] = value.strip()
    if "vault_path" in patch:
        value = patch["vault_path"]
        if value is None or (isinstance(value, str) and not value.strip()):
            current.pop("vault_path", None)
        elif not isinstance(value, str):
            raise ValueError("vault_path must be a path")
        elif not Path(value.strip()).expanduser().is_dir():
            raise ValueError("vault_path must be an existing folder")
        else:
            current["vault_path"] = value.strip()
    if "routine" in patch:
        buckets = check_routine(patch["routine"])
        if buckets:
            current["routine"] = buckets
        else:
            current.pop("routine", None)
    for name, (_, low, high) in WATCH_LIMITS.items():
        if name in patch:
            value = patch[name]
            if not isinstance(value, int) or isinstance(value, bool) or not low <= value <= high:
                raise ValueError(f"{name} must be a whole number from {low} to {high}")
            current[name] = value
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp = FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(current, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, FILE)
    return current
