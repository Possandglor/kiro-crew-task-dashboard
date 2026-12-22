"""The person confirms what the reviewer could not check; a failed criterion is never confirmed; the reviewer gets the
task's trust."""

from __future__ import annotations

import asyncio
import json
import logging
from types import SimpleNamespace

import pytest

from backend import facts, settings, verification
from backend.store import StoreError, TodoStore
from test_delivery import _routes_module


def _blocked(store: TodoStore, items: list[dict], *, status: str = "blocked") -> dict:
    todo = store.add(title="Лямбды", project="")
    todo = store.update(todo["id"], todo["version"], acceptance=[i["text"] for i in items])
    todo = store.set_status(todo["id"], todo["version"], "blocked", blocked_reason="x")
    if status != "blocked":
        todo = store.set_status(todo["id"], todo["version"], status)
    return store.set_verdict(todo["id"], todo["version"],
                             {"at": 1.0, "result": "unknown", "status": "blocked", "reason": "x", "error": "",
                              "items": items, "mode": "verifier"})


def _item(i: int, text: str, verdict: str) -> dict:
    return {"id": i, "text": text, "verdict": verdict, "evidence": f"e{i}"}


@pytest.fixture
def store(tmp_path):
    settings.bind(tmp_path)
    return TodoStore(tmp_path)


def test_confirm_closes_by_hand_with_the_criteria_written_down(store):
    todo = _blocked(store, [_item(1, "залито і запущено", "unknown")])
    saved = verification.confirm(store, todo["id"], todo["version"])
    assert saved["status"] == "done"
    assert saved["verdict"]["mode"] == "human"
    assert saved["verdict"]["items"][0]["verdict"] == "pass"
    assert saved["notes"][-1]["text"] == "Підтверджено людиною: залито і запущено"


def test_confirm_refuses_when_a_criterion_failed(store):
    todo = _blocked(store, [_item(1, "тести", "fail"), _item(2, "деплой", "unknown")])
    with pytest.raises(StoreError, match="not done"):
        verification.confirm(store, todo["id"], todo["version"])
    assert store.get(todo["id"])["status"] == "blocked"


def test_confirm_refuses_a_task_that_is_not_blocked_by_the_check(store):
    todo = store.add(title="Ні", project="")
    with pytest.raises(StoreError):
        verification.confirm(store, todo["id"], todo["version"])


def test_check_again_sends_the_task_back_to_the_reviewer(tmp_path, store, monkeypatch):
    todo = _blocked(store, [_item(1, "деплой", "unknown")])
    scheduled: list[str] = []
    monkeypatch.setattr(verification, "schedule", lambda data_dir, gw, tid: scheduled.append(tid) or True)
    ctx = SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("test"), app_token=None)
    routes = _routes_module().register_routes(ctx)
    handler = next(r.handler for r in routes if r.method == "POST" and r.path.endswith("/{todo_id}/recheck"))
    raw = json.dumps({"version": todo["version"]}).encode()

    async def read():
        return raw
    response = asyncio.run(handler(SimpleNamespace(query={}, match_info={"todo_id": todo["id"]}, read=read), ctx))
    body = json.loads(response.body)
    assert body["status"] == "verifying"
    assert scheduled == [todo["id"]]


def test_reviewer_session_gets_the_task_trust(tmp_path, store, monkeypatch):
    todo = store.add(title="Перевірка", project="")
    todo = store.update(todo["id"], todo["version"], acceptance=["тести"], trust=False)
    todo = store.set_status(todo["id"], todo["version"], "verifying")
    seen: list[bool] = []

    async def fake_ask(gw, **kw):
        seen.append(kw["trust"])
        return '[{"id": 1, "verdict": "pass", "evidence": "ok"}]'
    monkeypatch.setattr(verification, "ask_session", fake_ask)
    monkeypatch.setattr(facts, "todo_facts", lambda task, **kw: {"repos": [], "jira": None})
    asyncio.run(verification.run(tmp_path, lambda: None, todo["id"]))
    assert seen == [False]  # the task said trust off: the reviewer waits for approvals too
