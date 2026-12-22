"""Done picked in the app closes the task by hand; agents and the CLI still go through the readiness check."""

from __future__ import annotations

import asyncio
import json
import logging
from types import SimpleNamespace

from backend import settings, verification
from backend.store import TodoStore
from test_delivery import _routes_module


def _set_status(tmp_path, todo_id: str, body: dict, scheduled: list):
    ctx = SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("test"), app_token=None)
    routes = _routes_module().register_routes(ctx)
    handler = next(r.handler for r in routes if r.method == "POST" and r.path.endswith("/{todo_id}/status"))
    raw = json.dumps(body).encode()

    async def read():
        return raw
    request = SimpleNamespace(query={}, match_info={"todo_id": todo_id}, read=read)
    response = asyncio.run(handler(request, ctx))
    return response.status, json.loads(response.body)


def _task(tmp_path, criteria: list[str]):
    settings.bind(tmp_path)
    store = TodoStore(tmp_path)
    todo = store.add(title="T", project=str(tmp_path))
    if criteria:
        todo = store.update(todo["id"], todo["version"], acceptance=criteria)
    return todo


def test_done_picked_in_the_app_closes_by_hand_without_a_reviewer(tmp_path, monkeypatch):
    scheduled: list[str] = []
    monkeypatch.setattr(verification, "schedule", lambda *a, **k: scheduled.append(a) or True)
    todo = _task(tmp_path, [])  # no criteria: the check would refuse, the person's close does not need them
    status, saved = _set_status(tmp_path, todo["id"], {"version": todo["version"], "status": "done", "by_hand": True}, scheduled)
    assert status == 200
    assert saved["status"] == "done"
    assert saved["verdict"]["mode"] == "manual"
    assert saved["notes"][-1]["text"] == "Закрито вручну"
    assert scheduled == []  # no reviewer session is started


def test_done_without_by_hand_still_goes_through_the_check(tmp_path, monkeypatch):
    scheduled: list[str] = []
    monkeypatch.setattr(verification, "schedule", lambda *a, **k: scheduled.append(a) or True)
    todo = _task(tmp_path, ["тести зелені"])
    status, saved = _set_status(tmp_path, todo["id"], {"version": todo["version"], "status": "done"}, scheduled)
    assert status == 200
    assert saved["status"] == "verifying"
    assert len(scheduled) == 1


def test_done_without_by_hand_and_without_criteria_is_refused(tmp_path, monkeypatch):
    monkeypatch.setattr(verification, "schedule", lambda *a, **k: True)
    todo = _task(tmp_path, [])
    status, saved = _set_status(tmp_path, todo["id"], {"version": todo["version"], "status": "done"}, [])
    assert status >= 400
    assert "Немає критеріїв готовності" in json.dumps(saved, ensure_ascii=False)
