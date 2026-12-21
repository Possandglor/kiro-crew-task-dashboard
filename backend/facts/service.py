"""Serves task facts to HTTP routes without making a request wait for the network.

A page load gets the local git state plus whatever the cache holds, marked `stale` where the cache is old. When
something is stale (or the caller asks with refresh=true), the network part runs in a background thread; the next
request sees the new values. One refresh per task at a time.
"""

from __future__ import annotations

import logging
import threading
from pathlib import Path
from typing import Any

from . import todo_facts
from .cache import FactsCache

logger = logging.getLogger(__name__)


def is_stale(facts: dict[str, Any]) -> bool:
    """True if any network value in the facts is missing or older than its TTL."""
    if facts.get("jira") and facts["jira"].get("stale"):
        return True
    return any(b["mr"].get("stale") for repo in facts["repos"] for b in repo["branches"] if b.get("mr"))


class FactsService:
    def __init__(self, data_dir: Path | str) -> None:
        self.cache = FactsCache(Path(data_dir).expanduser() / "facts-cache.json")
        self._running: set[str] = set()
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
