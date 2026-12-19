import json

from backend import usage


def test_reads_credits_for_a_launched_session(tmp_path, monkeypatch):
    monkeypatch.setattr(usage, "CREW_DIR", tmp_path)
    (tmp_path / "session_map.json").write_text(json.dumps(
        {"dashboard:todo-td_1-abcd": {"sid": "sess_x-1"}}))
    proj = tmp_path / "crew-log" / "sessions" / "sess_x-1-deadbeef" / "projections"
    proj.mkdir(parents=True)
    (proj / "usage.json").write_text(json.dumps({"state": {
        "credits": 2.5, "turns_completed": 3, "steps": 7, "duration_ms": 1000,
        "context_tokens": 500, "credits_by_source": {"turn": {"credits": 2.0}}}}))
    got = usage.for_session("todo-td_1-abcd")
    assert got["credits"] == 2.5 and got["turns"] == 3 and got["credits_by_source"] == {"turn": 2.0}


def test_missing_data_gives_none(tmp_path, monkeypatch):
    monkeypatch.setattr(usage, "CREW_DIR", tmp_path)
    assert usage.for_session("todo-td_nope") is None


def test_turns_are_read_and_truncated(tmp_path, monkeypatch):
    monkeypatch.setattr(usage, "CREW_DIR", tmp_path)
    (tmp_path / "session_map.json").write_text(json.dumps({"dashboard:todo-td_2-ef": {"sid": "sess_y-2"}}))
    proj = tmp_path / "crew-log" / "sessions" / "sess_y-2-cafe" / "projections"
    proj.mkdir(parents=True)
    turns = [{"actor": "user", "prompt": "p" * 900, "reply": "r", "time": 1795797201349} for _ in range(7)]
    (proj / "outline.json").write_text(json.dumps({"state": {"turns": turns}}))
    got = usage.turns_for_session("todo-td_2-ef", limit=5)
    assert len(got) == 5 and len(got[0]["prompt"]) == 500 and got[0]["time"] == 1795797201
    assert usage.turns_for_session("todo-td_none") is None
