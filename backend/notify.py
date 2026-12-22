"""Desktop notifications through notify-send. Best effort: no notify-send, or a failed call, never breaks the caller.

`once` sends a given event one time per process, so a step that waits for approval for a long time, or a
plan that keeps failing the same way, does not notify again and again.
"""

from __future__ import annotations

import logging
import os
import shutil
import subprocess
import threading

log = logging.getLogger(__name__)
_sent: set[str] = set()
_lock = threading.Lock()


def _binary() -> str | None:
    return shutil.which("notify-send") or ("/usr/bin/notify-send" if os.path.exists("/usr/bin/notify-send") else None)


def send(title: str, body: str = "") -> bool:
    """Show one notification. True if the command was started."""
    binary = _binary()
    if not binary:
        log.info("task-dashboard: notify-send is not installed; skipped: %s", title)
        return False
    try:
        subprocess.Popen([binary, "--app-name=Task Dashboard", "--", title[:200], body[:500]],
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except OSError as exc:
        log.info("task-dashboard: notification failed: %s", exc)
        return False
    return True


def once(key: str, title: str, body: str = "") -> bool:
    """Send unless this key was already sent in this process. True if it was sent now."""
    with _lock:
        if key in _sent:
            return False
        _sent.add(key)
    return send(title, body)
