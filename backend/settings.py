"""App settings kept next to the data: <data dir>/settings.json.

language    -- "en" (default), "uk" or "ru": the UI language and the language of the prompts sent to sessions.
summary_dir -- where a session writes its end-of-session summary file. Default: <data dir>/summaries.
"""

from __future__ import annotations

import json
import os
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


def summary_dir() -> Path:
    configured = load().get("summary_dir")
    return Path(configured).expanduser() if isinstance(configured, str) and configured else DATA_DIR / "summaries"


def save(patch: dict[str, Any]) -> dict[str, Any]:
    """Merge the given keys into settings.json. Only known keys with valid values are accepted."""
    current = load()
    if "language" in patch:
        if patch["language"] not in LANGUAGES:
            raise ValueError(f"language must be one of {', '.join(LANGUAGES)}")
        current["language"] = patch["language"]
    if "summary_dir" in patch:
        value = patch["summary_dir"]
        if not isinstance(value, str) or not value.strip():
            raise ValueError("summary_dir must be a path")
        current["summary_dir"] = value.strip()
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp = FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(current, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, FILE)
    return current
