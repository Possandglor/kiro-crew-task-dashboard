"""The done gate and the background check, with the store for real and the reviewer session stubbed."""

import asyncio
import json

import pytest

from backend import verification
from backend.store import StoreError, TodoStore
from backend.verifier import NO_CRITERIA


@pytest.fixture
def store(tmp_path):
    return TodoStore(tmp_path)


def _todo_with_criteria(store, criteria=("тест проходить", "коміт є", "опис оновлено")):
    todo = store.add(title="Check me", project="", jira_key="IDA-1")
    store.update(todo["id"], todo["version"], acceptance=list(criteria))
    return store.get(todo["id"])


def _verdicts(*pairs):
    return json.dumps([{"id": i, "verdict": v, "evidence": f"e{i}"} for i, v in pairs])


class _Gw:
    """Stands in for the gateway: the reviewer session itself is replaced by the stub in `_stub`."""


def _stub(monkeypatch, reply=None, error=None):
    async def fake_ask(gw, todo, project_name, prompt, timeout, **kw):
        if error is not None:
            raise error
        return reply
    monkeypatch.setattr(verification, "ask_session", fake_ask)
    from backend import facts
    monkeypatch.setattr(facts, "todo_facts", lambda todo, **kw: {"repos": [], "jira": None})


def test_done_without_criteria_is_refused_with_the_text(store):
    todo = store.add(title="No criteria", project="")
    with pytest.raises(StoreError) as err:
        verification.request_done(store, todo["id"], todo["version"], summary="done")
    assert str(err.value) == NO_CRITERIA
    assert store.get(todo["id"])["status"] == "open"


def test_done_with_criteria_goes_to_verifying_first(store):
    todo = _todo_with_criteria(store)
    saved = verification.request_done(store, todo["id"], todo["version"], summary="it works")
    assert saved["status"] == "verifying"
    assert saved["summary"] == "it works"
    assert store.list(status="verifying")[0]["id"] == todo["id"]
    assert verification.pending(store) == [todo["id"]]


def test_all_pass_marks_done_and_keeps_the_verdict(store, monkeypatch, tmp_path):
    _stub(monkeypatch, reply=_verdicts((1, "pass"), (2, "pass"), (3, "pass")))
    todo = _todo_with_criteria(store)
    verification.request_done(store, todo["id"], todo["version"])
    asyncio.run(verification.run(tmp_path, lambda: _Gw(), todo["id"]))
    out = store.get(todo["id"])
    assert out["status"] == "done"
    assert out["verdict"]["result"] == "pass" and out["verdict"]["mode"] == "verifier"
    assert any("Перевірка: пройдено" in n["text"] for n in out["notes"])


def test_one_unmet_criterion_keeps_the_task_out_of_done(store, monkeypatch, tmp_path):
    _stub(monkeypatch, reply=_verdicts((1, "pass"), (2, "fail"), (3, "pass")))
    todo = _todo_with_criteria(store)
    verification.request_done(store, todo["id"], todo["version"])
    asyncio.run(verification.run(tmp_path, lambda: _Gw(), todo["id"]))
    out = store.get(todo["id"])
    assert out["status"] == "blocked"
    assert "Не виконано" in out["blocked_reason"] and "коміт є" in out["blocked_reason"]
    assert out["verdict"]["items"][1]["verdict"] == "fail"


def test_invalid_reply_becomes_unknown_and_needs_a_person(store, monkeypatch, tmp_path):
    _stub(monkeypatch, reply="Все добре, перевірив.")
    todo = _todo_with_criteria(store)
    verification.request_done(store, todo["id"], todo["version"])
    asyncio.run(verification.run(tmp_path, lambda: _Gw(), todo["id"]))
    out = store.get(todo["id"])
    assert out["status"] == "blocked"
    assert "людиною" in out["blocked_reason"]
    assert all(i["verdict"] == "unknown" for i in out["verdict"]["items"])


def test_timeout_blocks_with_the_reason(store, monkeypatch, tmp_path):
    _stub(monkeypatch, error=TimeoutError())
    todo = _todo_with_criteria(store)
    verification.request_done(store, todo["id"], todo["version"])
    asyncio.run(verification.run(tmp_path, lambda: _Gw(), todo["id"]))
    out = store.get(todo["id"])
    assert out["status"] == "blocked"
    assert "Перевірка не завершилась" in out["blocked_reason"]


def test_closed_while_checking_keeps_the_person_outcome(store, monkeypatch, tmp_path):
    todo = _todo_with_criteria(store)
    verification.request_done(store, todo["id"], todo["version"])

    async def ask_then_force(gw, t, project_name, prompt, timeout, **kw):
        cur = store.get(t["id"])
        verification.force_done(store, t["id"], cur["version"], "проверено вручную")
        return _verdicts((1, "fail"), (2, "fail"), (3, "fail"))
    monkeypatch.setattr(verification, "ask_session", ask_then_force)
    from backend import facts
    monkeypatch.setattr(facts, "todo_facts", lambda todo, **kw: {"repos": [], "jira": None})
    asyncio.run(verification.run(tmp_path, lambda: _Gw(), todo["id"]))
    out = store.get(todo["id"])
    assert out["status"] == "done"
    assert out["verdict"]["mode"] == "forced"


def test_force_done_needs_a_reason_and_records_it(store):
    todo = _todo_with_criteria(store)
    with pytest.raises(StoreError):
        verification.force_done(store, todo["id"], todo["version"], "   ")
    out = verification.force_done(store, todo["id"], todo["version"], "заказчик принял без проверки")
    assert out["status"] == "done"
    assert out["verdict"] == {**out["verdict"], "mode": "forced", "reason": "заказчик принял без проверки"}
    assert any("Закрито примусово без перевірки: заказчик принял без проверки" in n["text"] for n in out["notes"])


def test_schedule_runs_each_task_once(store, monkeypatch, tmp_path):
    started = []

    async def fake_run(data_dir, make_gateway, todo_id):
        started.append(todo_id)
        await asyncio.sleep(0.05)
    monkeypatch.setattr(verification, "run", fake_run)

    async def main():
        assert verification.schedule(tmp_path, lambda: _Gw(), "td_a") is True
        assert verification.schedule(tmp_path, lambda: _Gw(), "td_a") is False
        await asyncio.sleep(0.2)
    asyncio.run(main())
    assert started == ["td_a"]
