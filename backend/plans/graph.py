"""Plan graph rules: validation, stages (columns for the UI) and readiness. Pure functions, no I/O.

A step depends on other steps by id (``depends_on``). A stage is the longest chain of dependencies
ending at the step: stage 1 has no dependencies, stage N needs something from stage N-1. Steps of one
stage never depend on each other, so they can run in parallel and the UI can show each stage as one column
with no crossing arrows.
"""

from __future__ import annotations

from typing import Any

DONE = "done"
FAILED = "failed"
SKIPPED = "skipped"
PENDING = "pending"
RUNNING = "running"
CANCELLED = "cancelled"
# The step's result is kept, but the reviewer could not decide whether it is done: a person checks it, then confirms
# the step or asks for a new check. Nothing runs again by itself, and the steps after it wait instead of being skipped.
REVIEW = "review"
TERMINAL_BAD = (FAILED, SKIPPED, CANCELLED)
MAX_STEPS = 40


class PlanError(ValueError):
    """The plan is not valid. The message is safe to show the user."""


def normalize(raw: Any) -> list[dict[str, Any]]:
    """Turn planner or UI input into step dicts with ids, lists and a status. Raises PlanError on bad shape."""
    if not isinstance(raw, list):
        raise PlanError("steps must be a list")
    if len(raw) > MAX_STEPS:
        raise PlanError(f"too many steps (max {MAX_STEPS})")
    steps: list[dict[str, Any]] = []
    for i, item in enumerate(raw, 1):
        if not isinstance(item, dict):
            raise PlanError(f"step {i} is not an object")
        sid = str(item.get("id") or f"s{i}").strip()[:20]
        title = str(item.get("title") or "").strip()[:200]
        if not title:
            raise PlanError(f"step {sid} has no title")
        deps = item.get("depends_on") or []
        if not isinstance(deps, list):
            raise PlanError(f"step {sid}: depends_on must be a list")
        steps.append({
            "id": sid,
            "title": title,
            "description": str(item.get("description") or "").strip()[:8000],
            "check": str(item.get("check") or "").strip()[:1000],
            "depends_on": [str(d).strip() for d in deps if str(d).strip()],
            "status": str(item.get("status") or PENDING),
            "result": str(item.get("result") or "")[:8000],
            "error": str(item.get("error") or "")[:2000],
            "note": str(item.get("note") or "")[:200],  # live hint while running, e.g. waiting for approval
            "credits": float(item.get("credits") or 0.0),
            "attempts": int(item.get("attempts") or 0),
            "slot_keys": [str(k) for k in (item.get("slot_keys") or [])],
            "trust": bool(item.get("trust", True)),  # trust on: no approval prompts in the step's session
        })
    validate(steps)
    return steps


def validate(steps: list[dict[str, Any]]) -> list[str]:
    """Check ids, references and cycles. Returns a topological order of ids."""
    ids = [s["id"] for s in steps]
    if len(set(ids)) != len(ids):
        raise PlanError("step ids must be unique")
    known = set(ids)
    for s in steps:
        for d in s["depends_on"]:
            if d not in known:
                raise PlanError(f"step {s['id']} depends on unknown step {d}")
            if d == s["id"]:
                raise PlanError(f"step {s['id']} depends on itself")
    indeg = {s["id"]: len(s["depends_on"]) for s in steps}
    children: dict[str, list[str]] = {i: [] for i in ids}
    for s in steps:
        for d in s["depends_on"]:
            children[d].append(s["id"])
    queue = [i for i in ids if indeg[i] == 0]
    order: list[str] = []
    while queue:
        cur = queue.pop(0)
        order.append(cur)
        for c in children[cur]:
            indeg[c] -= 1
            if indeg[c] == 0:
                queue.append(c)
    if len(order) != len(ids):
        raise PlanError("the plan has a dependency cycle")
    return order


def stages(steps: list[dict[str, Any]]) -> dict[str, int]:
    """Stage number per step id (1-based longest dependency chain). Assumes a valid plan."""
    by_id = {s["id"]: s for s in steps}
    memo: dict[str, int] = {}

    def level(sid: str) -> int:
        if sid not in memo:
            deps = by_id[sid]["depends_on"]
            memo[sid] = 1 + max((level(d) for d in deps), default=0)
        return memo[sid]

    return {s["id"]: level(s["id"]) for s in steps}


def ready(steps: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Pending steps whose dependencies are all done."""
    done = {s["id"] for s in steps if s["status"] == DONE}
    return [s for s in steps if s["status"] == PENDING and all(d in done for d in s["depends_on"])]


def mark_blocked(steps: list[dict[str, Any]]) -> list[str]:
    """Pending steps with a failed, skipped or cancelled dependency become skipped. Returns their ids."""
    changed: list[str] = []
    again = True
    while again:
        again = False
        bad = {s["id"] for s in steps if s["status"] in TERMINAL_BAD}
        for s in steps:
            if s["status"] == PENDING and any(d in bad for d in s["depends_on"]):
                s["status"] = SKIPPED
                s["error"] = "skipped: a step it depends on did not finish"
                changed.append(s["id"])
                again = True
    return changed


def plan_status(steps: list[dict[str, Any]]) -> str:
    """Overall status derived from steps when a run ends. "review" means the plan waits for a person's check: nothing
    failed, so the person can finish the plan by confirming the waiting steps."""
    statuses = {s["status"] for s in steps}
    if REVIEW in statuses and not statuses & set(TERMINAL_BAD):
        return "review"
    if statuses & {PENDING, RUNNING}:
        return "interrupted"
    if statuses <= {DONE}:
        return "done"
    return "failed"
