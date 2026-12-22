"""A step whose check the reviewer cannot decide waits for a person. It is not run again and it does not fail the plan:
the person confirms it, or asks for a new check of the saved result, and the plan goes on. Fake gateway only."""

import json

import pytest

from test_plans_routes import _client, _sync  # first: it installs the host stub that the plan routes import

from backend.gateway import GatewayError
from backend.plans import graph
from backend.plans import routes as plan_routes
from backend.plans.engine import Engine
from backend.plans.store import StoreError
from test_plans_engine import FakeGateway, _project, _settings, _wait_idle, fast  # noqa: F401

REVIEWER_MARK = "Критерії готовності"  # the reviewer's prompt; every other session is a step session


def unknown_reply():
    return json.dumps([{"id": 1, "verdict": "unknown", "evidence": "даних немає"}])


def pass_reply():
    return json.dumps([{"id": 1, "verdict": "pass", "evidence": "видно в звіті"}])


class Reviewer:
    """Answers the reviewer sessions: the n-th check gets ``replies[n-1]``, the last reply repeats. A GatewayError
    instance is raised as a failed session. Step sessions answer "ok"."""

    def __init__(self, *replies):
        self.replies = list(replies)
        self.calls = 0

    def __call__(self, key, msg):
        if REVIEWER_MARK not in msg:
            return "ok"
        self.calls += 1
        reply = self.replies[min(self.calls, len(self.replies)) - 1]
        if isinstance(reply, GatewayError):
            raise reply
        return reply


def _step_sends(gw):
    return [m for m in gw.started if REVIEWER_MARK not in m]


def _by_id(plan):
    return {s["id"]: s for s in plan["steps"]}


def _make(engine, tmp_path, steps):
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], plan["version"], {"steps": graph.normalize(steps)})
    return plan["id"]


def _checked_then_dependent():
    return [
        {"id": "a", "title": "A", "description": "do a", "depends_on": [], "check": "тест зелений"},
        {"id": "b", "title": "B", "description": "do b", "depends_on": ["a"]},
    ]


@pytest.mark.asyncio
async def test_unknown_check_waits_for_a_person_and_is_not_run_again(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=2)
    gw = FakeGateway(Reviewer(unknown_reply()))
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, _checked_then_dependent())
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    saved = engine.store.get(pid)
    steps = _by_id(saved)
    assert saved["status"] == "review"
    assert steps["a"]["status"] == "review"
    assert "тест зелений" in steps["a"]["error"]
    assert steps["a"]["result"] == "ok"  # the report is kept for the person
    assert steps["b"]["status"] == "pending"  # waits, is not skipped
    assert len(_step_sends(gw)) == 1  # the step ran once: no retry for a check nobody could decide


@pytest.mark.asyncio
async def test_confirm_takes_the_plan_on_to_the_steps_after_it(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    gw = FakeGateway(Reviewer(unknown_reply()))
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, _checked_then_dependent())
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    engine.confirm_step(pid, "a")
    await _wait_idle(engine, pid)
    saved = engine.store.get(pid)
    assert saved["status"] == "done", saved["error"]
    assert _by_id(saved)["a"]["status"] == "done"
    assert _by_id(saved)["b"]["status"] == "done"
    assert len(_step_sends(gw)) == 2  # a once, then b; nothing ran twice


@pytest.mark.asyncio
async def test_only_a_waiting_step_can_be_confirmed_or_checked_again(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    engine = Engine(data, FakeGateway(Reviewer(pass_reply())), home=tmp_path)
    pid = _make(engine, tmp_path, [{"id": "a", "title": "A", "description": "do a", "depends_on": []}])
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    with pytest.raises(StoreError):
        engine.confirm_step(pid, "a")
    with pytest.raises(StoreError):
        engine.start_recheck(pid, "a")


@pytest.mark.asyncio
async def test_check_again_that_passes_lets_the_plan_go_on(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    reviewer = Reviewer(unknown_reply(), pass_reply())
    gw = FakeGateway(reviewer)
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, _checked_then_dependent())
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    assert engine.store.get(pid)["status"] == "review"
    engine.start_recheck(pid, "a")
    await _wait_idle(engine, pid)
    saved = engine.store.get(pid)
    assert saved["status"] == "done", saved["error"]
    assert reviewer.calls == 2
    assert len(_step_sends(gw)) == 2  # the check ran again, the step itself did not


@pytest.mark.asyncio
async def test_check_again_that_is_still_unknown_keeps_waiting(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=2)
    reviewer = Reviewer(unknown_reply())
    gw = FakeGateway(reviewer)
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, _checked_then_dependent())
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    engine.start_recheck(pid, "a")
    await _wait_idle(engine, pid)
    saved = engine.store.get(pid)
    assert saved["status"] == "review"
    assert _by_id(saved)["a"]["status"] == "review"
    assert reviewer.calls == 2
    assert len(_step_sends(gw)) == 1


@pytest.mark.asyncio
async def test_reviewer_that_does_not_answer_waits_for_a_person_not_a_retry(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=2)
    gw = FakeGateway(Reviewer(GatewayError(0, "reviewer is down", "session_error")))
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, [{"id": "a", "title": "A", "description": "do a", "depends_on": [], "check": "тест зелений"}])
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    saved = engine.store.get(pid)
    assert saved["status"] == "review"
    assert _by_id(saved)["a"]["status"] == "review"
    assert len(_step_sends(gw)) == 1


@pytest.mark.asyncio
async def test_resume_does_not_run_a_step_that_waits_for_a_check(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=2, retries=0)
    gw = FakeGateway(Reviewer(unknown_reply()))
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, [
        {"id": "a", "title": "A", "description": "do a", "depends_on": [], "check": "тест зелений"},
        {"id": "c", "title": "C", "description": "do c", "depends_on": []},
    ])
    engine.start_run(pid)
    await _wait_idle(engine, pid)
    assert len(_step_sends(gw)) == 2  # a and c, once each
    engine.start_run(pid)  # "Resume": the waiting step keeps its place
    await _wait_idle(engine, pid)
    saved = engine.store.get(pid)
    assert saved["status"] == "review"
    assert _by_id(saved)["a"]["status"] == "review"
    assert len(_step_sends(gw)) == 2


def test_plan_status_waits_for_a_person_only_when_nothing_failed():
    def steps(*statuses):
        return [{"status": s} for s in statuses]

    assert graph.plan_status(steps("review", "pending")) == "review"
    assert graph.plan_status(steps("done", "review")) == "review"
    assert graph.plan_status(steps("review", "failed")) == "failed"
    assert graph.plan_status(steps("review", "skipped")) == "failed"
    assert graph.plan_status(steps("pending", "done")) == "interrupted"
    assert graph.plan_status(steps("done", "done")) == "done"


@pytest.mark.asyncio
async def test_plan_blocked_before_this_change_is_reopened_on_start(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1, retries=0)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    pid = _make(engine, tmp_path, _checked_then_dependent())
    # What the old engine left behind: the check's "could not decide" text as a failed step, the next step skipped.
    steps = engine.store.get(pid)["steps"]
    steps[0].update(status="failed", error="Потрібна перевірка людиною: 1. тест зелений. Перевірте самі.")
    steps[1].update(status="skipped", error="skipped: a step it depends on did not finish")
    engine.store.mutate(pid, lambda p: p.update(status="failed", steps=steps))

    engine.recover()

    saved = engine.store.get(pid)
    assert saved["status"] == "review"
    assert _by_id(saved)["a"]["status"] == "review"
    assert _by_id(saved)["b"]["status"] == "pending"
    assert _step_sends(gw) == []  # reopening runs nothing
    engine.confirm_step(pid, "a")
    await _wait_idle(engine, pid)
    assert engine.store.get(pid)["status"] == "done"


@_sync
async def test_confirm_and_check_again_routes(tmp_path):
    reviewer = Reviewer(unknown_reply(), unknown_reply(), pass_reply())
    client = await _client(tmp_path, FakeGateway(reviewer))
    engine = plan_routes._engines[str(tmp_path / "data")]
    try:
        pid = (await (await client.post("/plan/plans", json={"title": "T", "request": "x", "project": _project(tmp_path),
                                                       "use_obsidian": False})).json())["id"]
        steps = [{"id": "a", "title": "A", "description": "do a", "depends_on": [], "check": "тест зелений"}]
        version = engine.store.get(pid)["version"]
        assert (await client.put(f"/plan/plans/{pid}", json={"version": version, "steps": steps})).status == 200
        assert (await client.post(f"/plan/plans/{pid}/run")).status == 202
        await _wait_idle(engine, pid)
        assert engine.store.get(pid)["status"] == "review"
        assert (await client.post(f"/plan/plans/{pid}/steps/a/recheck")).status == 202
        await _wait_idle(engine, pid)
        assert _by_id(engine.store.get(pid))["a"]["status"] == "review"  # the second check is still unknown
        assert (await client.post(f"/plan/plans/{pid}/steps/a/recheck")).status == 202
        await _wait_idle(engine, pid)
        assert engine.store.get(pid)["status"] == "done"  # the third check passed: nothing left to confirm
        assert (await client.post(f"/plan/plans/{pid}/steps/a/confirm")).status == 400  # not waiting any more
        assert (await client.post(f"/plan/plans/{pid}/steps/zzz/recheck")).status == 400  # no such step
    finally:
        await client.close()
