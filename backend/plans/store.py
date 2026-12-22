"""Plan store: one JSON file (<data_dir>/plans.json) guarded by flock, atomic writes, version CAS.

Same discipline as task-dashboard's store: every read-modify-write runs under an exclusive lock on
<data_dir>/.lock; every plan has a ``version``; a user edit must pass the version it read (409 otherwise).
The engine updates steps with ``mutate`` (no version check: it owns the run state).
"""

from __future__ import annotations

import fcntl
import json
import os
import secrets
import time
from contextlib import contextmanager
from pathlib import Path
from typing import Any, Callable, Generator

PLAN_STATUSES = ("draft", "planning", "ready", "running", "done", "failed", "interrupted", "cancelled")
TITLE_MAX = 200
REQUEST_MAX = 20000


class StoreError(ValueError):
    """Invalid input or unknown plan. Safe to show the user."""


class VersionConflict(StoreError):
    """The plan changed since it was read."""


def norm_project(value: str) -> str:
    value = (value or "").strip()
    return os.path.abspath(os.path.expanduser(value)) if value else ""


def _now() -> float:
    return time.time()


class PlanStore:
    def __init__(self, data_dir: Path | str) -> None:
        self.dir = Path(data_dir).expanduser()
        self.file = self.dir / "plans.json"
        self.lock_file = self.dir / ".lock"

    @contextmanager
    def _locked(self) -> Generator[dict[str, Any], None, None]:
        self.dir.mkdir(parents=True, exist_ok=True)
        with open(self.lock_file, "a+") as lock:
            fcntl.flock(lock.fileno(), fcntl.LOCK_EX)
            try:
                yield self._read()
            finally:
                fcntl.flock(lock.fileno(), fcntl.LOCK_UN)

    def _read(self) -> dict[str, Any]:
        try:
            data = json.loads(self.file.read_text(encoding="utf-8"))
        except (FileNotFoundError, ValueError):
            data = {}
        if not isinstance(data.get("plans"), dict):
            data["plans"] = {}
        return data

    def _write(self, data: dict[str, Any]) -> None:
        self.dir.mkdir(parents=True, exist_ok=True)
        tmp = self.file.with_name(f".{self.file.name}.{secrets.token_hex(4)}.tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        os.replace(tmp, self.file)

    def list(self) -> list[dict[str, Any]]:
        with self._locked() as data:
            plans = list(data["plans"].values())
        plans.sort(key=lambda p: p.get("updated_at", 0), reverse=True)
        return plans

    def get(self, pid: str) -> dict[str, Any]:
        with self._locked() as data:
            plan = data["plans"].get(pid)
        if plan is None:
            raise StoreError(f"no plan {pid}")
        return plan

    def create(self, *, title: str, request: str, project: str, use_obsidian: bool) -> dict[str, Any]:
        request = (request or "").strip()
        title = (title or "").strip()[:TITLE_MAX]
        if not title and request:
            title = request.splitlines()[0][:TITLE_MAX]
        if not title:
            raise StoreError("title or request is required")
        if len(request) > REQUEST_MAX:
            raise StoreError("request is too long")
        now = _now()
        plan = {
            "id": secrets.token_hex(6),
            "title": title,
            "request": request,
            "project": norm_project(project),
            "use_obsidian": bool(use_obsidian),
            "status": "draft",
            "error": "",
            "goal": "",
            "steps": [],
            "planning_credits": 0.0,
            "max_credits": 0.0,  # 0 = no limit
            "planning_slot_keys": [],
            "analysis_sessions": [],
            "version": 1,
            "created_at": now,
            "updated_at": now,
        }
        with self._locked() as data:
            data["plans"][plan["id"]] = plan
            self._write(data)
        return plan

    def update(self, pid: str, version: int, patch: dict[str, Any]) -> dict[str, Any]:
        """User edit with CAS: ``version`` must match the stored plan."""
        with self._locked() as data:
            plan = data["plans"].get(pid)
            if plan is None:
                raise StoreError(f"no plan {pid}")
            if int(version) != int(plan["version"]):
                raise VersionConflict("the plan changed; reload it and retry")
            plan.update(patch)
            plan["version"] += 1
            plan["updated_at"] = _now()
            self._write(data)
            return plan

    def mutate(self, pid: str, fn: Callable[[dict[str, Any]], None]) -> dict[str, Any] | None:
        """Engine write: apply ``fn`` to the stored plan under the lock. Returns None if the plan is gone."""
        with self._locked() as data:
            plan = data["plans"].get(pid)
            if plan is None:
                return None
            fn(plan)
            plan["version"] += 1
            plan["updated_at"] = _now()
            self._write(data)
            return plan

    def delete(self, pid: str) -> None:
        with self._locked() as data:
            if data["plans"].pop(pid, None) is None:
                raise StoreError(f"no plan {pid}")
            self._write(data)
