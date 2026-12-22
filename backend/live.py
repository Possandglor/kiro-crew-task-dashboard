"""Live state of a running task's session, from KiroCrew's slot list. Shown next to the task; never stored."""

from __future__ import annotations

from typing import Any

# KiroCrew's slot rows carry booleans, not one status string: pending_approval (a rule or the person must approve a
# tool call; the session is blocked), needs_input / has_options (the agent asked something), running (a turn is in flight).
# A row with none of them is idle. The old string `status` is still read, so a gateway that sends it keeps working.
LEGACY_BY_SESSION_STATUS = {
    "running": "working",
    "needs_approval": "approval",
    "needs_input": "question",
    "needs_choice": "question",
    "idle": "idle",
}


def session_state(slot: dict[str, Any]) -> str:
    """The state of one slot row. Blocking on approval wins over everything, then questions, then a running turn."""
    if slot.get("pending_approval") is True:
        return "approval"
    if slot.get("needs_input") is True or slot.get("has_options") is True:
        return "question"
    if slot.get("running") is True:
        return "working"
    return LEGACY_BY_SESSION_STATUS.get(str(slot.get("status") or ""), "idle")


def apply(rows: list[dict[str, Any]], slots: list[Any], stalled: frozenset[str] = frozenset()) -> None:
    """Set `live` on each running task: its state, or "gone" when KiroCrew no longer has the session (deleted by hand).
    `stalled` holds the session keys the watchdog found without new output: those show "stalled" while a turn runs.
    Call it only with a slot list that was read successfully; an unreachable gateway leaves the rows as they are."""
    by_key = {str(s.get("key") or ""): s for s in slots if isinstance(s, dict)}
    for r in rows:
        if r.get("status") != "running" or not r.get("launched_session_id"):
            continue
        slot = by_key.get(r["launched_session_id"])
        state = "gone" if slot is None else session_state(slot)
        if state == "working" and r["launched_session_id"] in stalled:
            state = "stalled"
        r["live"] = state
