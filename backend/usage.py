"""Credits and turns spent by a launched session, read from KiroCrew's own records.

KiroCrew keeps <crew dir>/session_map.json (dashboard key -> session id) and
<crew dir>/crew-log/sessions/<session id>-<hash>/projections/usage.json per session.
That layout is internal to KiroCrew: every read is defensive and returns None when anything is missing.
"""

from __future__ import annotations

import glob
import json
import os
from pathlib import Path
from typing import Any

CREW_DIR = Path(os.environ.get("KIROCREW_HOME") or "~/.kiro/crew").expanduser()


def for_session(session_key: str) -> dict[str, Any] | None:
    try:
        mapping = json.loads((CREW_DIR / "session_map.json").read_text(encoding="utf-8"))
        sid = (mapping.get(f"dashboard:{session_key}") or {}).get("sid")
        if not sid:
            return None
        files = glob.glob(str(CREW_DIR / "crew-log" / "sessions" / f"{glob.escape(sid)}-*" / "projections" / "usage.json"))
        if not files:
            return None
        state = json.loads(Path(files[0]).read_text(encoding="utf-8"))["state"]
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return None
    return {
        "credits": round(float(state.get("credits") or 0), 3),
        "turns": int(state.get("turns_completed") or 0),
        "steps": int(state.get("steps") or 0),
        "duration_ms": int(state.get("duration_ms") or 0),
        "context_tokens": int(state.get("context_tokens") or 0),
        "credits_by_source": {k: round(float((v or {}).get("credits") or 0), 3)
                              for k, v in (state.get("credits_by_source") or {}).items()},
    }


def turns_for_session(session_key: str, limit: int = 5) -> list[dict[str, Any]] | None:
    """The last turns of a launched session (prompt and reply), read from KiroCrew's outline projection. Read-only."""
    try:
        mapping = json.loads((CREW_DIR / "session_map.json").read_text(encoding="utf-8"))
        sid = (mapping.get(f"dashboard:{session_key}") or {}).get("sid")
        if not sid:
            return None
        files = glob.glob(str(CREW_DIR / "crew-log" / "sessions" / f"{glob.escape(sid)}-*" / "projections" / "outline.json"))
        if not files:
            return None
        turns = json.loads(Path(files[0]).read_text(encoding="utf-8"))["state"].get("turns") or []
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return None
    out = []
    for t in turns[-limit:]:
        if not isinstance(t, dict):
            continue
        out.append({
            "actor": str(t.get("actor") or ""),
            "prompt": str(t.get("prompt") or "")[:500],
            "reply": str(t.get("reply") or "")[:1200],
            "time": int(t.get("time") or 0) // 1000 if str(t.get("time") or "0").isdigit() else 0,
        })
    return out


_CACHE: dict[str, tuple[float, dict[str, Any] | None]] = {}
_TTL_S = 60.0


def cached_for_session(session_key: str) -> dict[str, Any] | None:
    """for_session with a one-minute cache, so project totals do not reread every file on each refresh."""
    import time
    now = time.monotonic()
    hit = _CACHE.get(session_key)
    if hit and now - hit[0] < _TTL_S:
        return hit[1]
    data = for_session(session_key)
    if data is not None:  # a session with no record yet is asked again, so a fresh launch shows its usage at once
        _CACHE[session_key] = (now, data)
    return data
