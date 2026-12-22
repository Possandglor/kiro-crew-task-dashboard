"""Watches the sessions of running tasks and says when one stops moving.

It never stops, restarts or changes a session: it changes the state a task shows and notifies once per change.

Session states: active (the turn moves), stalled (running, nothing new for stall_s), waiting_approval (a tool call has
waited for a person for approval_s or longer). The gateway is unresponsive after GATEWAY_FAILS failed polls in a row.
The scheduler polls (scheduler.py); the task list reads the states from shared().
"""

from __future__ import annotations

import hashlib
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any

ACTIVE = "active"
IDLE = "idle"
STALLED = "stalled"
WAITING = "waiting_approval"
GATEWAY_OK = "ok"
GATEWAY_DOWN = "unresponsive"
GATEWAY_FAILS = 3
POLL_TIMEOUT_S = 10.0
ALERT_STATES = (STALLED, WAITING)


@dataclass(frozen=True)
class Event:
    key: str    # the session key; "" for the gateway
    state: str  # the state entered: stalled, waiting_approval or unresponsive (gateway)


def fingerprint(messages: list[dict[str, Any]], queue_depth: Any) -> str:
    """What changes when a turn moves: the message count, the queue and the last message. Equal fingerprints mean nothing new."""
    last = json.dumps(messages[-1], sort_keys=True, default=str) if messages else ""
    return hashlib.sha1(f"{len(messages)}|{queue_depth}|{last}".encode("utf-8")).hexdigest()


class Watch:
    def __init__(self, *, stall_s: float, approval_s: float) -> None:
        self.stall_s = stall_s
        self.approval_s = approval_s
        self._sessions: dict[str, dict[str, Any]] = {}
        self._fails = 0
        self.gateway = GATEWAY_OK

    def state(self, key: str) -> str:
        rec = self._sessions.get(key)
        return rec["state"] if rec else IDLE

    def stalled(self) -> frozenset[str]:
        return frozenset(k for k, rec in self._sessions.items() if rec["state"] == STALLED)

    def observe(self, slots: list[dict[str, Any]], activity: dict[str, str], now: float) -> list[Event]:
        """One poll at time `now`. `activity` maps a running session to its fingerprint; a session missing from it
        keeps its last state."""
        t = now
        events: list[Event] = []
        seen: set[str] = set()
        for slot in slots:
            key = str(slot.get("key") or "")
            if not key:
                continue
            seen.add(key)
            rec = self._sessions.setdefault(key, {"state": IDLE, "fp": None, "changed": t, "approval": None})
            if slot.get("pending_approval") is True:
                if rec["approval"] is None:
                    rec["approval"] = t
                state = WAITING if t - rec["approval"] >= self.approval_s else ACTIVE
            elif slot.get("running") is True:
                rec["approval"] = None
                fp = activity.get(key)
                if fp is None:
                    # The read failed: no evidence either way, so the last state stands (a new session counts as active).
                    state = rec["state"] if rec["state"] in (ACTIVE, STALLED) else ACTIVE
                else:
                    if fp != rec["fp"]:
                        rec["fp"] = fp
                        rec["changed"] = t
                    state = STALLED if t - rec["changed"] >= self.stall_s else ACTIVE
            else:
                rec.update(state=IDLE, fp=None, changed=t, approval=None)
                state = IDLE
            if state != rec["state"]:
                rec["state"] = state
                if state in ALERT_STATES:
                    events.append(Event(key, state))
        for key in [k for k in self._sessions if k not in seen]:
            del self._sessions[key]
        return events

    def gateway_failed(self) -> list[Event]:
        self._fails += 1
        if self._fails >= GATEWAY_FAILS and self.gateway != GATEWAY_DOWN:
            self.gateway = GATEWAY_DOWN
            return [Event("", GATEWAY_DOWN)]
        return []

    def gateway_ok(self) -> None:
        self._fails = 0
        self.gateway = GATEWAY_OK


_watches: dict[str, Watch] = {}


def shared(data_dir: Path | str, *, stall_s: float = 900.0, approval_s: float = 300.0) -> Watch:
    """One Watch per data dir for this process: the scheduler writes it, the task list reads it."""
    key = str(Path(data_dir).expanduser())
    if key not in _watches:
        _watches[key] = Watch(stall_s=stall_s, approval_s=approval_s)
    return _watches[key]


# Notification texts. The language is the app's language setting (settings.language()).
_TEXT = {
    "en": {
        STALLED: ("Task Dashboard: session stalled",
                  "{task}: no new output for {minutes} min. Open the session or stop the turn."),
        WAITING: ("Task Dashboard: waiting for approval",
                  "{task}: a tool call has waited for approval for {minutes} min. Open the session."),
        GATEWAY_DOWN: ("KiroCrew gateway does not respond",
                       "Session states are not updated. Check KiroCrew."),
    },
    "uk": {
        STALLED: ("Task Dashboard: сесія зависла",
                  "{task}: немає нового виводу {minutes} хв. Відкрийте сесію або зупиніть хід."),
        WAITING: ("Task Dashboard: чекає підтвердження",
                  "{task}: виклик інструмента чекає підтвердження {minutes} хв. Відкрийте сесію."),
        GATEWAY_DOWN: ("Шлюз KiroCrew не відповідає",
                       "Стани сесій не оновлюються. Перевірте KiroCrew."),
    },
    "ru": {
        STALLED: ("Task Dashboard: сессия зависла",
                  "{task}: нет нового вывода {minutes} мин. Откройте сессию или остановите ход."),
        WAITING: ("Task Dashboard: ждёт подтверждения",
                  "{task}: вызов инструмента ждёт подтверждения {minutes} мин. Откройте сессию."),
        GATEWAY_DOWN: ("Шлюз KiroCrew не отвечает",
                       "Состояния сессий не обновляются. Проверьте KiroCrew."),
    },
}


def alert_text(event: Event, *, task: str, minutes: int, lang: str) -> tuple[str, str]:
    """(title, body) of the notification for an event. Unknown language falls back to English."""
    table = _TEXT.get(lang, _TEXT["en"])
    title, body = table.get(event.state, _TEXT["en"][event.state])
    return title, body.format(task=task or "—", minutes=minutes)
