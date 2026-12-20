from backend import live


def test_running_tasks_get_the_session_state_and_others_do_not():
    rows = [
        {"id": "a", "status": "running", "launched_session_id": "k1"},
        {"id": "b", "status": "running", "launched_session_id": "k2"},
        {"id": "c", "status": "done", "launched_session_id": "k3"},
        {"id": "d", "status": "running", "launched_session_id": ""},
    ]
    slots = [{"key": "k1", "status": "running"}, {"key": "k2", "status": "idle"}, {"key": "k3", "status": "idle"}]
    live.apply(rows, slots)
    assert rows[0]["live"] == "working"
    assert rows[1]["live"] == "idle"
    assert "live" not in rows[2] and "live" not in rows[3]


def test_unknown_session_status_reads_as_idle_and_a_missing_session_reads_as_gone():
    rows = [{"id": "a", "status": "running", "launched_session_id": "k1"},
            {"id": "b", "status": "running", "launched_session_id": "gone"}]
    live.apply(rows, [{"key": "k1", "status": "something_new"}])
    assert rows[0]["live"] == "idle"
    assert rows[1]["live"] == "gone"  # the session was deleted in KiroCrew


def test_approval_and_questions_are_distinct():
    rows = [{"id": "a", "status": "running", "launched_session_id": "k1"},
            {"id": "b", "status": "running", "launched_session_id": "k2"},
            {"id": "c", "status": "running", "launched_session_id": "k3"}]
    live.apply(rows, [{"key": "k1", "status": "needs_approval"}, {"key": "k2", "status": "needs_input"},
                      {"key": "k3", "status": "needs_choice"}])
    assert [r["live"] for r in rows] == ["approval", "question", "question"]


def test_slot_flags_decide_the_state_and_approval_beats_running():
    # The real slot row has booleans: a turn parked on an approval keeps running=True.
    rows = [{"id": "a", "status": "running", "launched_session_id": "k1"},
            {"id": "b", "status": "running", "launched_session_id": "k2"},
            {"id": "c", "status": "running", "launched_session_id": "k3"},
            {"id": "d", "status": "running", "launched_session_id": "k4"}]
    live.apply(rows, [{"key": "k1", "running": True, "pending_approval": False, "needs_input": False},
                      {"key": "k2", "running": True, "pending_approval": True},
                      {"key": "k3", "running": False, "needs_input": True},
                      {"key": "k4", "running": False, "pending_approval": False, "needs_input": False}])
    assert [r["live"] for r in rows] == ["working", "approval", "question", "idle"]
