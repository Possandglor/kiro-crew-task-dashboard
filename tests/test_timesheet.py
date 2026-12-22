"""Weekly time draft: distribution rules, dedupe, approval gate, dry-run and write stops, note, reminder.

Every route test puts a fake `jt` first on PATH (a bash script that logs its arguments). The real jt is never run.
"""

import asyncio
import json
import logging
import os
import shutil
import sys
import types
from collections import namedtuple
from datetime import date, datetime, time, timedelta
from pathlib import Path
from types import SimpleNamespace

import pytest

from backend import notify, settings
from backend import timesheet as ts
from backend.scheduler import Scheduler

MON = date(2026, 12, 14)  # a Monday: the fixed week for the pure tests
TUE, WED = MON + timedelta(days=1), MON + timedelta(days=2)


def _when(day, hour=12):
    return datetime.combine(day, time(hour)).timestamp()


def _done(key, title, day, hour=12, **extra):
    return {"id": "td_" + key.replace("-", ""), "status": "done", "title": title, "jira_key": key, "summary": "",
            "project": "", "version": 1, "created_at": _when(day, hour) - 3600,
            "done_at": _when(day, hour), "updated_at": _when(day, hour), **extra}


def _rows(result, day):
    return [r for r in result["rows"] if r["date"] == day.isoformat()]


# -- distribution (pure) ----------------------------------------------------------------------------

def test_every_workday_is_480_and_routine_is_the_remainder():
    todos = [_done("AAA-1", "A", MON, 9), _done("AAA-2", "B", MON, 15)]
    routine = [{"title": "Team", "activity": "Teammeetingo2o", "per_day_min": 60, "key": "AAA-9"}]
    out = ts.build_week(todos, MON, routine, [])
    assert [d["total"] for d in out["days"]] == [480] * 5
    assert sorted(r["minutes"] for r in _rows(out, MON)) == [60, 210, 210]
    assert [r["minutes"] for r in _rows(out, TUE)] == [480]  # no done task: the rest goes to the routine bucket
    assert out["week_minutes"] == 480 * 5


def test_rounding_leftover_goes_to_the_first_task():
    todos = [_done("AAA-1", "A", MON, 9), _done("AAA-2", "B", MON, 10), _done("AAA-3", "C", MON, 11)]
    routine = [{"title": "Team", "activity": "Testing", "per_day_min": 380, "key": "AAA-9"}]
    tasks = [r["minutes"] for r in _rows(ts.build_week(todos, MON, routine, []), MON) if r["key"] != "AAA-9"]
    assert tasks == [40, 30, 30]  # rest 100: 30 each (floored to 5), the remainder 10 to the first task


def test_routine_alone_over_the_norm_is_flagged():
    routine = [{"title": "Big", "activity": "Testing", "per_day_min": 500, "key": "AAA-9"}]  # settings refuse this; the pure rule still flags it
    out = ts.build_week([], MON, routine, [])
    assert all(d["over_limit"] for d in out["days"])
    assert {w["code"] for w in out["warnings"]} == {"over_limit"}


def test_empty_day_goes_to_the_fallback_bucket_when_no_routine_is_set():
    out = ts.build_week([], MON, [], [], activity="Development")
    assert [(r["title"], r["minutes"], r["activity"], r["key"]) for r in _rows(out, MON)] == [("Рутина", 480, "Development", "")]
    assert {w["code"] for w in out["warnings"]} == {"no_key"}  # the fallback has no Jira key yet: the write refuses it


def test_logged_key_is_not_proposed_and_its_minutes_come_off_the_budget():
    todos = [_done("AAA-1", "A", MON, 9), _done("AAA-2", "B", MON, 15)]
    logged = [{"key": "AAA-1", "date": MON.isoformat(), "minutes": 120, "activity": "Development"}]
    out = ts.build_week(todos, MON, [], logged)
    assert [(r["key"], r["minutes"]) for r in _rows(out, MON)] == [("AAA-2", 360)]
    assert out["days"][0] == {"date": MON.isoformat(), "logged": 120, "minutes": 360, "total": 480, "over_limit": False}


def test_task_without_done_at_is_approximate():
    old = {"id": "td_old", "status": "done", "title": "Old", "jira_key": "AAA-7", "updated_at": _when(MON, 10)}
    out = ts.build_week([old, _done("AAA-8", "New", MON, 11)], MON, [], [])
    approx = {r["key"]: r["approximate"] for r in _rows(out, MON)}
    assert approx == {"AAA-7": True, "AAA-8": False}
    assert {"code": "approximate", "date": MON.isoformat(), "key": "AAA-7", "title": "Old"} in out["warnings"]


def test_task_without_jira_key_gets_a_warning_and_no_write():
    out = ts.build_week([_done("", "No key", MON)], MON, [], [])
    assert {"code": "no_key", "date": MON.isoformat(), "title": "No key"} in out["warnings"]


def test_parse_worklogs_reads_the_observed_shape_and_skips_odd_items():
    data = [{"tempoWorklogId": 1, "issueId": 1, "timeSpentSeconds": 5400, "startDate": "2026-12-14", "startTime": "09:00:00",
             "description": "x", "author": {"accountId": "a"},
             "attributes": {"values": [{"key": "_Trackingactivity_", "value": "Testing"}]}, "issue": {"id": 1, "key": "AAA-1"}},
            "not a dict", {"timeSpentSeconds": "bad"}]
    assert ts.parse_worklogs(data) == [{"key": "AAA-1", "date": "2026-12-14", "minutes": 90, "activity": "Testing"}]


def test_week_parsing():
    assert ts.parse_week("2026-W52") == date(2026, 12, 21)
    assert ts.week_id(date(2026, 12, 21)) == "2026-W52"
    with pytest.raises(ts.WeekError):
        ts.parse_week("2026-52")


# -- settings: routine buckets -------------------------------------------------------------------

@pytest.fixture
def data(tmp_path):
    settings.bind(tmp_path / "data")
    (tmp_path / "data").mkdir()
    return tmp_path / "data"


def test_routine_validation_in_settings(data):
    ok = [{"title": "Team", "activity": "Testing", "per_day_min": 60, "key": "AAA-9"}]
    assert settings.check_routine(ok) == ok
    for bad in ([{"title": "x", "activity": "a", "per_day_min": 481}],
                [{"title": "x", "activity": "a", "per_day_min": True}],
                [{"title": "x", "activity": "a", "per_day_min": 10, "key": "not a key"}],
                [{"title": "", "activity": "a", "per_day_min": 10}],
                [{"title": "a", "activity": "a", "per_day_min": 300}, {"title": "b", "activity": "b", "per_day_min": 200}]):
        with pytest.raises(ValueError):
            settings.check_routine(bad)
    settings.save({"routine": ok})
    assert settings.routine() == ok
    settings.save({"routine": None})
    assert "routine" not in settings.load() and settings.routine() == []


# -- routes with a fake jt on PATH ------------------------------------------------------------

FAKE_JT = r'''#!/usr/bin/env bash
echo "$*" >> "$FAKE_JT_LOG"
if [[ "$1" == "--dry-run" ]]; then
  if [[ -n "${FAKE_JT_DRY_FAIL:-}" && "$*" == *"$FAKE_JT_DRY_FAIL"* ]]; then echo "dry-run refused" >&2; exit 1; fi
  exit 0
fi
if [[ "$*" == *"worklog list"* ]]; then
  if [[ -n "${FAKE_JT_LIST_FAIL:-}" ]]; then echo "list failed" >&2; exit 1; fi
  cat "$FAKE_JT_LIST"; exit 0
fi
if [[ "$*" == *"worklog add"* ]]; then
  echo x >> "$FAKE_JT_LOG.writes"
  n=$(wc -l < "$FAKE_JT_LOG.writes")
  if [[ -n "${FAKE_JT_WRITE_FAIL_AT:-}" && "$n" == "$FAKE_JT_WRITE_FAIL_AT" ]]; then echo "write refused" >&2; exit 1; fi
  echo '{"ok": true, "data": null, "run_id": "fake"}'; exit 0
fi
if [[ "$1" == "activities" ]]; then printf 'Development\nTesting\n'; exit 0; fi
exit 2
'''


def _routes_module():
    try:
        import kiro_crew.apps.route_registry  # noqa: F401
    except ImportError:
        registry = types.ModuleType("kiro_crew.apps.route_registry")
        registry.AppRoute = namedtuple("AppRoute", "method path handler")
        sys.modules.setdefault("kiro_crew", types.ModuleType("kiro_crew"))
        sys.modules.setdefault("kiro_crew.apps", types.ModuleType("kiro_crew.apps"))
        sys.modules.setdefault("kiro_crew.apps.route_registry", registry)
    from backend import routes
    return routes


@pytest.fixture
def jt(tmp_path, monkeypatch):
    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    script = bin_dir / "jt"
    script.write_text(FAKE_JT, encoding="utf-8")
    script.chmod(0o755)
    monkeypatch.setenv("PATH", f"{bin_dir}{os.pathsep}{os.environ.get('PATH', '')}")
    assert shutil.which("jt") == str(script)  # the fake is the only jt in reach
    log, listing = tmp_path / "jt.log", tmp_path / "list.json"
    listing.write_text(json.dumps({"ok": True, "data": [], "run_id": "t"}), encoding="utf-8")
    monkeypatch.setenv("FAKE_JT_LOG", str(log))
    monkeypatch.setenv("FAKE_JT_LIST", str(listing))
    for name in ("FAKE_JT_DRY_FAIL", "FAKE_JT_WRITE_FAIL_AT", "FAKE_JT_LIST_FAIL"):
        monkeypatch.delenv(name, raising=False)
    return SimpleNamespace(log=log, listing=listing)


def _calls(jt):
    return jt.log.read_text(encoding="utf-8").splitlines() if jt.log.exists() else []


def _writes(jt):
    return [c for c in _calls(jt) if c.startswith("--json worklog add")]


def _dry(jt):
    return [c for c in _calls(jt) if c.startswith("--dry-run worklog add")]


@pytest.fixture
def week(tmp_path):
    """A data dir with three tasks done on the current week's Monday, and a vault that the note goes to."""
    data = tmp_path / "data"
    data.mkdir()
    vault = tmp_path / "vault"
    vault.mkdir()
    settings.bind(data)
    routine = [{"title": "Team", "activity": "Testing", "per_day_min": 0, "key": "AAA-9"}]  # no keyless fallback bucket
    (data / "settings.json").write_text(json.dumps({"vault_path": str(vault), "routine": routine}), encoding="utf-8")
    monday = ts.parse_week(None)
    todos = {t["id"]: t for t in [_done("AAA-1", "Alpha", monday, 9), _done("BBB-2", "Beta", monday, 13),
                                   _done("CCC-3", "Gamma", monday + timedelta(days=1), 10)]}
    (data / "todos.json").write_text(json.dumps({"version": 1, "todos": todos, "projects": {}}), encoding="utf-8")
    return SimpleNamespace(data=data, vault=vault, monday=monday)


def _call(data, method, path, query=None, body=None):
    routes = _routes_module()
    ctx = SimpleNamespace(data_dir=data, logger=logging.getLogger("ts-test"), app_token=None)
    handler = next(r for r in routes.register_routes(ctx) if r.method == method and r.path == path).handler
    raw = json.dumps(body).encode() if body is not None else b""

    async def read():
        return raw
    request = SimpleNamespace(query=query or {}, match_info={}, read=read)
    response = asyncio.run(handler(request, ctx))
    return response.status, json.loads(response.body)


def _rows_for(week):
    return [{"date": week.monday.isoformat(), "key": "AAA-1", "title": "Alpha", "minutes": 120, "activity": "Development", "desc": "Alpha"},
            {"date": (week.monday + timedelta(days=1)).isoformat(), "key": "BBB-2", "title": "Beta", "minutes": 240,
             "activity": "Testing", "desc": "Beta"},
            {"date": (week.monday + timedelta(days=2)).isoformat(), "key": "CCC-3", "title": "Gamma", "minutes": 60,
             "activity": "Development", "desc": "Gamma"}]


def _body(week, rows, approved=True):
    return {"week": ts.week_id(week.monday), "rows": rows, "approved": approved}


def test_draft_route_lists_rows_and_day_totals(jt, week):
    status, body = _call(week.data, "GET", "/timesheet/week-draft")
    assert status == 200 and body["week"] == ts.week_id(week.monday)
    assert {"AAA-1", "BBB-2", "CCC-3"} <= {r["key"] for r in body["rows"]}
    assert {r["key"] for r in body["rows"]} - {"AAA-1", "BBB-2", "CCC-3"} == {"AAA-9"}  # Wed-Fri: routine bucket
    assert all(d["total"] == 480 for d in body["days"])
    assert body["warnings"] == []


def test_draft_route_drops_keys_already_in_tempo(jt, week):
    listing = [{"issue": {"key": "AAA-1"}, "startDate": week.monday.isoformat(), "timeSpentSeconds": 7200,
                "attributes": {"values": [{"key": "_Trackingactivity_", "value": "Development"}]}}]
    jt.listing.write_text(json.dumps({"ok": True, "data": listing, "run_id": "t"}), encoding="utf-8")
    _, body = _call(week.data, "GET", "/timesheet/week-draft")
    assert "AAA-1" not in {r["key"] for r in _rows(body, week.monday)} and body["days"][0]["logged"] == 120


def test_draft_route_warns_when_jt_cannot_read(jt, week, monkeypatch):
    monkeypatch.setenv("FAKE_JT_LIST_FAIL", "1")
    status, body = _call(week.data, "GET", "/timesheet/week-draft")
    assert status == 200 and body["warnings"][0]["code"] == "jt_read_failed"
    assert body["rows"]  # the draft still works


@pytest.mark.parametrize("approval", [None, False, "yes", 1])
def test_write_refused_without_approved_true(jt, week, approval):
    body = _body(week, _rows_for(week))
    if approval is None:
        del body["approved"]
    else:
        body["approved"] = approval
    status, answer = _call(week.data, "POST", "/timesheet/week-draft/write", body=body)
    assert status == 400 and answer["code"] == "not_approved"
    assert _dry(jt) == [] and _writes(jt) == []


def test_write_refuses_a_row_without_jira_key(jt, week):
    rows = _rows_for(week)
    rows[0]["key"] = ""
    status, answer = _call(week.data, "POST", "/timesheet/week-draft/write", body=_body(week, rows))
    assert status == 400 and "Jira key" in answer["error"]
    assert _dry(jt) == [] and _writes(jt) == []


def test_write_happy_path_dry_runs_every_row_then_writes_and_notes(jt, week):
    _, answer = _call(week.data, "POST", "/timesheet/week-draft/write", body=_body(week, _rows_for(week)))
    assert answer["ok"] is True and len(answer["written"]) == 3
    assert len(_dry(jt)) == 3 and len(_writes(jt)) == 3
    assert all("--time=120m" in c or "--time=240m" in c or "--time=60m" in c for c in _writes(jt))
    note = Path(answer["note"])
    assert note == week.vault / "Інструменти" / "Тижневий облік" / f"{ts.week_id(week.monday)}.md"
    assert "| AAA-1 |" in note.read_text(encoding="utf-8") and "| так |" in note.read_text(encoding="utf-8")


def test_dry_run_failure_writes_nothing(jt, week, monkeypatch):
    monkeypatch.setenv("FAKE_JT_DRY_FAIL", "BBB-2")
    _, answer = _call(week.data, "POST", "/timesheet/week-draft/write", body=_body(week, _rows_for(week)))
    assert answer["ok"] is False and answer["code"] == "dry_run_failed"
    assert answer["failed"]["key"] == "BBB-2" and answer["written"] == []
    assert _writes(jt) == []


def test_failed_write_stops_and_reports_the_rows_written(jt, week, monkeypatch):
    monkeypatch.setenv("FAKE_JT_WRITE_FAIL_AT", "2")
    _, answer = _call(week.data, "POST", "/timesheet/week-draft/write", body=_body(week, _rows_for(week)))
    assert answer["ok"] is False and answer["code"] == "write_failed"
    assert [r["key"] for r in answer["written"]] == ["AAA-1"] and answer["failed"]["key"] == "BBB-2"
    assert len(_writes(jt)) == 2  # the third row is never sent
    assert "зупинено: write_failed" in Path(answer["note"]).read_text(encoding="utf-8")


def test_rows_already_in_tempo_are_refused_before_any_write(jt, week):
    listing = [{"issue": {"key": "AAA-1"}, "startDate": week.monday.isoformat(), "timeSpentSeconds": 3600,
                "attributes": {"values": []}}]
    jt.listing.write_text(json.dumps({"ok": True, "data": listing, "run_id": "t"}), encoding="utf-8")
    _, answer = _call(week.data, "POST", "/timesheet/week-draft/write", body=_body(week, _rows_for(week)))
    assert answer["code"] == "already_logged" and _writes(jt) == [] and _dry(jt) == []


def test_friday_reminder_is_sent_once_per_iso_week(tmp_path, monkeypatch):
    settings.bind(tmp_path)
    sent = []
    monkeypatch.setattr(notify, "send", lambda title, body="": sent.append(title) or True)
    sched = Scheduler(SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("t")))
    sched._remind_timesheet(datetime(2026, 12, 24, 18).timestamp())  # Thursday: nothing
    sched._remind_timesheet(datetime(2026, 12, 25, 14, 59).timestamp())  # Friday before 15:00: nothing
    sched._remind_timesheet(datetime(2026, 12, 25, 15, 0).timestamp())
    sched._remind_timesheet(datetime(2026, 12, 25, 20, 0).timestamp())
    assert sent == ["Time to log the week"]  # no settings.json here: English
    assert json.loads((tmp_path / "timesheet-state.json").read_text(encoding="utf-8")) == {"reminded_week": "2026-W52"}
