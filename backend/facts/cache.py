"""A small JSON cache for facts that come from the network (MR state, Jira status) and the last fetch time.

One file in the app data dir. Writes are atomic (temp file + replace) and guarded by a lock, because the blocking
facts calls run in worker threads.
"""

from __future__ import annotations

import json
import os
import threading
from pathlib import Path
from typing import Any


class FactsCache:
    def __init__(self, path: Path | str) -> None:
        self.path = Path(path).expanduser()
        self._lock = threading.Lock()

    def _load(self) -> dict[str, Any]:
        try:
            data = json.loads(self.path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return {}
        return data if isinstance(data, dict) else {}

    def get(self, key: str) -> tuple[Any, float] | None:
        """(value, stored_at) or None. The caller decides whether the entry is fresh enough."""
        with self._lock:
            entry = self._load().get(key)
        if not isinstance(entry, dict) or "at" not in entry:
            return None
        return entry.get("value"), float(entry["at"])

    def put(self, key: str, value: Any, now: float) -> None:
        with self._lock:
            data = self._load()
            data[key] = {"at": now, "value": value}
            self.path.parent.mkdir(parents=True, exist_ok=True)
            tmp = self.path.with_suffix(".tmp")
            tmp.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
            os.replace(tmp, self.path)
