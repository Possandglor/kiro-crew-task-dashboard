"""The plan changes made when the Flowline app moved into the "План" tab: per-step trust, the step check with a
retry, the credit limit, and one notification per event. Fake gateway only: no real sessions run."""

import asyncio
import json

import pytest

from backend import launcher, notify
from backend.gateway import GatewayError
from backend.plans import engine as eng
from backend.plans.engine import Engine
from test_plans_engine import PLAN_JSON, FakeGateway, _project, _settings, _wait_idle, fast  # noqa: F401


class TrustRecorder(FakeGateway):
    def __init__(self, responder):
        super().__init__(responder)
        self.trusted: list[str] = []

    async def trust(self, key):
        self.trusted.append(key)


def _run_plan(engine, plan):
    engine.start_run(plan["id"])


def _one_step(**extra):
    step = {"id": "a", "title": "A", "description": "do a", "depends_on": [], **extra}
    return json.dumps([step])


@pytest.mark.asyncio
async def test_step_with_trust_off_is_not_trusted(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    gw = TrustRecorder(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], plan["version"], {"steps": eng.graph.normalize(json.loads(_one_step(trust=False)))})
    _run_plan(engine, engine.store.get(plan["id"]))
    await _wait_idle(engine, plan["id"])
    assert engine.store.get(plan["id"])["status"] == "done"
    assert gw.trusted == []  # the step's own session waits for approvals instead of being trusted


@pytest.mark.asyncio
async def test_step_with_trust_on_is_trusted(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    gw = TrustRecorder(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], plan["version"], {"steps": eng.graph.normalize(json.loads(_one_step()))})
    _run_plan(engine, engine.store.get(plan["id"]))
    await _wait_idle(engine, plan["id"])
    assert len(gw.trusted) == 1


@pytest.mark.asyncio
async def test_planner_trust_switch_is_respected(tmp_path):
    data = tmp_path / "data"
    _settings(data, planner_trust=False)
    gw = TrustRecorder(lambda key, msg: f"```json\n{PLAN_JSON}\n```")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.start_planning(plan["id"])
    await _wait_idle(engine, plan["id"])
    assert engine.store.get(plan["id"])["status"] == "ready"
    assert gw.trusted == []


@pytest.mark.asyncio
async def test_failed_check_is_retried_with_the_reason(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=1)
    reviews = []

    def responder(key, msg):
        if "Критерії готовності" in msg:  # the reviewer session: fail the first time, pass the second
            reviews.append(msg)
            verdict = "fail" if len(reviews) == 1 else "pass"
            return json.dumps([{"id": 1, "verdict": verdict, "evidence": "тест не запущено"}])
        return "ok"

    gw = FakeGateway(responder)
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], plan["version"], {"steps": eng.graph.normalize(json.loads(_one_step(check="тест зелений")))})
    _run_plan(engine, engine.store.get(plan["id"]))
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "done", saved["error"]
    assert len(reviews) == 2
    retry_prompt = next(m for m in gw.started if "Предыдущая попытка не удалась" in m)
    assert "Не виконано: 1. тест зелений" in retry_prompt


@pytest.mark.asyncio
async def test_credit_limit_stops_the_next_step(tmp_path, monkeypatch):
    monkeypatch.setattr("backend.plans.engine.app_language", lambda: "en")  # the app language is not the test input
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    monkeypatch.setattr(eng.credits_mod, "credits_for_slots", lambda keys, home=None: 2.0)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    steps = [{"id": "a", "title": "A", "description": "a", "depends_on": []},
             {"id": "b", "title": "B", "description": "b", "depends_on": []}]
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    plan = engine.store.update(plan["id"], plan["version"],
                               {"steps": eng.graph.normalize(steps), "max_credits": 1.0})
    _run_plan(engine, plan)
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert len(gw.started) == 1  # step a ran; its 2.0 credits are over the 1.0 limit, so b never starts
    assert saved["status"] == "interrupted"
    assert "credit limit" in saved["error"]
    assert saved["steps"][1]["status"] == "pending"


def test_credit_limit_zero_means_no_limit():
    plan = {"max_credits": 0, "planning_credits": 999.0, "steps": []}
    assert eng.over_limit(plan) is False
    assert eng.over_limit({"max_credits": 5, "planning_credits": 5.0, "steps": []}) is True


class _Silent(FakeGateway):
    """A session that never answers and waits for an approval."""

    async def slots(self):
        return [{"key": "k1", "running": False, "pending_approval": True}]

    async def messages(self, key, limit=200):
        return []


@pytest.mark.asyncio
async def test_long_approval_wait_notifies_once():
    gw = _Silent(lambda key, msg: "never")
    calls = []
    with pytest.raises(GatewayError):
        await eng.wait_reply(gw, "k1", "s1", timeout=0.3, approval_notify_s=0.01,
                             on_long_approval=lambda: calls.append(1))
    assert len(calls) == 1


@pytest.fixture(autouse=True)
def _fast_reviewer(monkeypatch):
    monkeypatch.setattr(launcher, "POLL_S", 0.005)


def test_notification_for_one_event_is_sent_once(monkeypatch):
    sent = []
    monkeypatch.setattr(notify, "send", lambda title, body="": sent.append(title) or True)
    notify._sent.discard("plan-x:once")
    assert notify.once("plan-x:once", "Шаг ждёт") is True
    assert notify.once("plan-x:once", "Шаг ждёт") is False
    assert sent == ["Шаг ждёт"]


@pytest.mark.asyncio
async def test_plan_goes_from_planner_to_done(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=2, retries=0)
    answers = iter([f"```json\n{PLAN_JSON}\n```"])  # the first session is the planner; the rest are steps
    gw = FakeGateway(lambda key, msg: next(answers, "готово"))
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="сделай три шага", project=_project(tmp_path), use_obsidian=False)
    engine.start_planning(plan["id"])
    await _wait_idle(engine, plan["id"])
    assert engine.store.get(plan["id"])["status"] == "ready", engine.store.get(plan["id"])["error"]
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "done", saved["error"]
    assert all(s["status"] == "done" for s in saved["steps"])
