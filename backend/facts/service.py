"""Serves task facts to HTTP routes without making a request wait for the network.

A page load gets the local git state plus whatever the cache holds, marked `stale` where the cache is old. When
something is stale (or the caller asks with refresh=true), the network part runs in a background thread; the next
request sees the new values. One refresh per task at a time.
"""

from __future__ import annotations

import json
import logging
import os
import threading
import time
from pathlib import Path
from typing import Any

from . import git as gitfacts
from . import jira_key_of, todo_facts
from .cache import FactsCache

logger = logging.getLogger(__name__)

SNAPSHOT_EVERY_S = 24 * 3600  # the delivery snapshot is refreshed once a day by the scheduler


def is_stale(facts: dict[str, Any]) -> bool:
    """True if any network value in the facts is missing or older than its TTL."""
    if facts.get("jira") and facts["jira"].get("stale"):
        return True
    return any(b["mr"].get("stale") for repo in facts["repos"] for b in repo["branches"] if b.get("mr"))


class FactsService:
    """Facts for the HTTP routes and the delivery snapshot (`delivery.json`) that the task list reads.

    The snapshot holds, per task, the delivery stage and warnings, and per project whether it is a git repo. It is
    written by a background refresh of every task, so the list never runs git or the network itself.
    """

    def __init__(self, data_dir: Path | str) -> None:
        self.data_dir = Path(data_dir).expanduser()
        self.cache = FactsCache(self.data_dir / "facts-cache.json")
        self.snapshot_path = self.data_dir / "delivery.json"
        self._running: set[str] = set()
        self._all_running = False
        self._lock = threading.Lock()

    def view(self, todo: dict[str, Any]) -> dict[str, Any]:
        """Facts from local git and the cache. Never touches the network, so it is quick to return."""
        return todo_facts(todo, cache=self.cache, network=False)

    def is_running(self, todo_id: str) -> bool:
        with self._lock:
            return todo_id in self._running

    def refresh_in_background(self, todo: dict[str, Any]) -> bool:
        """Start a network refresh for this task unless one is already running. True if one was started."""
        todo_id = str(todo.get("id") or "")
        with self._lock:
            if todo_id in self._running:
                return False
            self._running.add(todo_id)
        thread = threading.Thread(target=self._refresh, args=(dict(todo),), name=f"facts-{todo_id}", daemon=True)
        thread.start()
        return True

    def _refresh(self, todo: dict[str, Any]) -> None:
        todo_id = str(todo.get("id") or "")
        try:
            todo_facts(todo, cache=self.cache, network=True)
        except Exception:  # a failed refresh must not kill the thread silently or leave the task marked running
            logger.exception("task-dashboard: facts refresh failed for %s", todo_id)
        finally:
            with self._lock:
                self._running.discard(todo_id)

    # ------------------------------------------------------------ delivery snapshot

    def read_snapshot(self) -> dict[str, Any]:
        """{updated_at, todos: {id: summary}, projects: {path: {not_repo}}}. Missing or broken file: empty."""
        try:
            data = json.loads(self.snapshot_path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            data = {}
        if not isinstance(data, dict):
            data = {}
        return {"updated_at": data.get("updated_at"), "todos": data.get("todos") or {},
                "projects": data.get("projects") or {}}

    def snapshot_running(self) -> bool:
        with self._lock:
            return self._all_running

    def snapshot_due(self, now: float | None = None) -> bool:
        """True when the snapshot is missing or older than a day, and no refresh is running."""
        if self.snapshot_running():
            return False
        updated = self.read_snapshot()["updated_at"]
        now = time.time() if now is None else now
        return updated is None or now - float(updated) >= SNAPSHOT_EVERY_S

    def refresh_snapshot_in_background(self, todos: list[dict[str, Any]], projects: list[str]) -> bool:
        """Refresh the delivery snapshot for every project task. True if a refresh was started."""
        with self._lock:
            if self._all_running:
                return False
            self._all_running = True
        args = ([dict(t) for t in todos], list(projects))
        threading.Thread(target=self._refresh_snapshot, args=args, name="delivery-snapshot", daemon=True).start()
        return True

    def _refresh_snapshot(self, todos: list[dict[str, Any]], projects: list[str]) -> None:
        try:
            self.write_snapshot(self.collect_snapshot(todos, projects))
        except Exception:  # one bad run must not leave the flag set for good
            logger.exception("task-dashboard: delivery snapshot refresh failed")
        finally:
            with self._lock:
                self._all_running = False

    def collect_snapshot(self, todos: list[dict[str, Any]], projects: list[str], now: float | None = None) -> dict[str, Any]:
        """Network-backed facts for every task in a project, and the git check for each project folder."""
        now = time.time() if now is None else now
        tasks: dict[str, Any] = {}
        for todo in todos:
            if todo.get("status") == "cancelled" or not todo.get("project"):
                continue
            try:
                facts = todo_facts(todo, cache=self.cache, network=True, now=now)
            except Exception:  # keep the other tasks; this one shows no badge until the next refresh
                logger.exception("task-dashboard: facts failed for %s", todo.get("id"))
                continue
            tasks[str(todo["id"])] = {
                "key": jira_key_of(todo), "stage": facts["delivery"]["stage"],
                "warnings": facts["delivery"]["warnings"],
                "jira_status": (facts["jira"] or {}).get("status"), "collected_at": now,
            }
        project_states = {path: {"not_repo": not gitfacts.project_repos(path)} for path in projects}
        return {"updated_at": now, "todos": tasks, "projects": project_states}

    def write_snapshot(self, snapshot: dict[str, Any]) -> None:
        with self._lock:
            self.data_dir.mkdir(parents=True, exist_ok=True)
            tmp = self.snapshot_path.with_suffix(".tmp")
            tmp.write_text(json.dumps(snapshot, ensure_ascii=False), encoding="utf-8")
            os.replace(tmp, self.snapshot_path)


_shared: dict[str, FactsService] = {}
_shared_lock = threading.Lock()


def shared(data_dir: Path | str) -> FactsService:
    """One service per data folder, so the routes and the scheduler share the running flags."""
    key = str(Path(data_dir).expanduser())
    with _shared_lock:
        if key not in _shared:
            _shared[key] = FactsService(key)
        return _shared[key]
