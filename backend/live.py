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
    """Set `live` on each running task: its state, or "gone" when KiroCrew no longer has the session (deleted by hand).
    Call it only with a slot list that was read successfully; an unreachable gateway leaves the rows as they are."""
    by_key = {str(s.get("key") or ""): str(s.get("status") or "idle") for s in slots if isinstance(s, dict)}
    for r in rows:
        if r.get("status") != "running" or not r.get("launched_session_id"):
            continue
        seen = by_key.get(r["launched_session_id"])
        r["live"] = "gone" if seen is None else LIVE_BY_SESSION_STATUS.get(seen, "idle")
