"""Credits per session, read from the Kiro Crew usage journal.

Kiro Crew appends one JSON line per turn to <KIROCREW_HOME>/usage/tokens/<YYYY-MM-DD>.jsonl. Each line
has "slot" (the session key the turn ran in) and "credits" (kiro's billing units for that turn). Plans
gives every step its own session, so a step's credits are the sum over its session keys.
"""

from __future__ import annotations

import json
import logging
import os
from datetime import date, timedelta
from pathlib import Path
from typing import Iterable

LOOKBACK_DAYS = 3  # a run can span midnight; older shards are not read
log = logging.getLogger(__name__)


def kiro_home() -> Path:
    return Path(os.environ.get("KIROCREW_HOME") or "~/.kiro/crew").expanduser()


def _shards(home: Path, today: date) -> list[Path]:
    shard_dir = home / "usage" / "tokens"
    if not shard_dir.is_dir():
        return []
    cutoff = today - timedelta(days=LOOKBACK_DAYS)
    out: list[Path] = []
    for p in shard_dir.iterdir():
        if p.suffix != ".jsonl":
            continue
        try:
            day = date.fromisoformat(p.stem)
        except ValueError:
            continue
        if day >= cutoff:
            out.append(p)
    return out


def credits_for_slots(slot_keys: Iterable[str], home: Path | None = None, today: date | None = None) -> float:
    """Total credits of all turns recorded in the given sessions. Unreadable lines are skipped.

    Blocking file I/O: callers in the event loop run it through asyncio.to_thread. Lines are read one by one,
    and a cheap substring check skips lines that cannot belong to the sessions before the JSON is parsed.
    """
    keys = {k for k in slot_keys if k}
    if not keys:
        return 0.0
    home = home or kiro_home()
    today = today or date.today()
    total = 0.0
    for path in _shards(home, today):
        try:
            with path.open(encoding="utf-8") as fh:
                for line in fh:
                    if not any(k in line for k in keys):
                        continue
                    try:
                        rec = json.loads(line)
                    except ValueError:
                        log.debug("credits: skipped a bad journal line in %s", path.name)
                        continue
                    if rec.get("_type") == "tokens" and rec.get("slot") in keys:
                        try:
                            total += float(rec.get("credits") or 0.0)
                        except (TypeError, ValueError):
                            log.debug("credits: skipped a non-numeric credits value in %s", path.name)
        except OSError:
            log.debug("credits: cannot read %s", path.name)
    return round(total, 4)
