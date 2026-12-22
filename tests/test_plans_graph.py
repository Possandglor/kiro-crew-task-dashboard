import pytest

from backend.plans import graph


def step(sid, deps=(), status="pending"):
    return {"id": sid, "title": sid, "depends_on": list(deps), "status": status}


def test_stages_are_longest_chain():
    steps = [step("a"), step("b"), step("c", ["a"]), step("d", ["a", "c"]), step("e", ["b"])]
    st = graph.stages(steps)
    assert st == {"a": 1, "b": 1, "c": 2, "d": 3, "e": 2}


def test_cycle_is_rejected():
    with pytest.raises(graph.PlanError, match="cycle"):
        graph.validate([step("a", ["b"]), step("b", ["a"])])


def test_unknown_and_self_dependency_rejected():
    with pytest.raises(graph.PlanError, match="unknown"):
        graph.validate([step("a", ["zz"])])
    with pytest.raises(graph.PlanError, match="itself"):
        graph.validate([step("a", ["a"])])


def test_ready_only_when_all_deps_done():
    steps = [step("a", status="done"), step("b", ["a"]), step("c", ["a", "b"])]
    assert [s["id"] for s in graph.ready(steps)] == ["b"]


def test_failed_dependency_skips_descendants():
    steps = [step("a", status="failed"), step("b", ["a"]), step("c", ["b"]), step("d")]
    changed = graph.mark_blocked(steps)
    assert sorted(changed) == ["b", "c"]
    assert {s["id"]: s["status"] for s in steps} == {"a": "failed", "b": "skipped", "c": "skipped", "d": "pending"}


def test_normalize_assigns_ids_and_checks_titles():
    out = graph.normalize([{"title": "one"}, {"id": "x", "title": "two", "depends_on": ["s1"]}])
    assert [s["id"] for s in out] == ["s1", "x"]
    with pytest.raises(graph.PlanError):
        graph.normalize([{"title": "  "}])


def test_plan_status_from_steps():
    assert graph.plan_status([step("a", status="done")]) == "done"
    assert graph.plan_status([step("a", status="failed")]) == "failed"
    assert graph.plan_status([step("a", status="pending")]) == "interrupted"
