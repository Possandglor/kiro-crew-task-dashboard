"""Live state of a running task's session, from KiroCrew's slot status. Shown next to the task; never stored."""

from __future__ import annotations

from typing import Any

LIVE_BY_SESSION_STATUS = {
    "running": "working",       # the session is thinking or running a tool
    "needs_approval": "approval",  # waiting for a tool approval
    "needs_input": "question",  # the agent asked the user something
    "needs_choice": "question", # the agent offered options
    "idle": "idle",             # the turn ended, the agent waits for the user
}


def apply(rows: list[dict[str, Any]], slots: list[Any]) -> None:
    """Set `live` on each running task whose session appears in the slot list. Other rows are untouched."""
    by_key = {str(s.get("key") or ""): str(s.get("status") or "idle") for s in slots if isinstance(s, dict)}
    for r in rows:
        if r.get("status") != "running" or not r.get("launched_session_id"):
            continue
        seen = by_key.get(r["launched_session_id"])
        if seen is not None:
            r["live"] = LIVE_BY_SESSION_STATUS.get(seen, "idle")
