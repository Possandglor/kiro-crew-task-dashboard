"""Weekly time draft: the week's done tasks and routine buckets, one row per task per workday.

build_week is pure. Below it: reads are `jt --json worklog list`; writes are `jt --dry-run worklog add` for every row
first, then `jt --json worklog add` for each row. Nothing is written without approval (routes.py checks approved: true).
Arguments go to jt as a list, never through a shell.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import threading
from datetime import date, datetime, timedelta
from pathlib import Path
from typing import Any

from . import settings
from .store import TodoStore

NORM = settings.WORKDAY_MIN
JT_TIMEOUT_S = 60
ROUTINE_TITLE = "Рутина"
ACTIVITY_ATTR = "_Trackingactivity_"
MAX_ROWS = 300
_WEEK_RE = re.compile(r"(\d{4})-W(\d{2})")
_KEY_RE = re.compile(r"[A-Z][A-Z0-9]+-\d+")
_UUID_RE = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")
NOTE_DIR = "Інструменти/Тижневий облік"  # under the Obsidian vault
REMIND_WEEKDAY, REMIND_HOUR = 4, 15  # Friday 15:00 local
REMIND_TEXT = {
    "en": ("Time to log the week", "Log this week's tasks and routine in the time draft."),
    "uk": ("Час затрекати тиждень", "Запишіть тиждень у черновику обліку часу."),
    "ru": ("Пора заполнить учёт времени за неделю", "Запишите неделю в черновике учёта времени."),
}
_write_lock = threading.Lock()  # one write at a time: a double click must not log the same rows twice


class WeekError(ValueError):
    """Bad week or rows from the client. The message is safe to show."""


# -- weeks -----------------------------------------------------------------------------------

def parse_week(value: str | None, today: date | None = None) -> date:
    """Monday of the ISO week YYYY-Www. Without a value: the week of today."""
    if not value:
        year, week, _ = (today or date.today()).isocalendar()
    else:
        m = _WEEK_RE.fullmatch(value.strip())
        if not m:
            raise WeekError("week must look like 2026-W52")
        year, week = int(m[1]), int(m[2])
    try:
        return date.fromisocalendar(year, week, 1)
    except ValueError:
        raise WeekError("week must look like 2026-W52") from None


def week_id(monday: date) -> str:
    year, week, _ = monday.isocalendar()
    return f"{year}-W{week:02d}"


def workdays(monday: date) -> list[date]:
    return [monday + timedelta(days=i) for i in range(5)]


# -- pure distribution ---------------------------------------------------------------------------

def _stamp(todo: dict[str, Any]) -> tuple[float | None, bool]:
    """(epoch seconds the task was closed, approximate). A task closed before done_at existed uses updated_at."""
    for name, approximate in (("done_at", False), ("updated_at", True)):
        value = todo.get(name)
        if isinstance(value, (int, float)) and not isinstance(value, bool):
            return float(value), approximate
    return None, True


def _row(day: str, key: str, title: str, minutes: int, activity: str, desc: str, approximate: bool) -> dict[str, Any]:
    return {"date": day, "key": key, "title": title, "minutes": minutes, "activity": activity,
            "desc": desc[:500], "approximate": approximate}


def build_week(todos: list[dict[str, Any]], week_start: date, routine: list[dict[str, Any]],
               logged: list[dict[str, Any]], activity: str = settings.DEFAULT_ROUTINE_ACTIVITY) -> dict[str, Any]:
    """Rows and day totals for the week. No I/O.

    Per workday the budget is NORM minus the minutes already logged that day. Routine buckets take their per_day_min
    first; a bucket whose key is already logged that day is skipped (its minutes are in the logged total). The rest is
    split equally among that day's done tasks, floored to 5 minutes, and the remainder goes to the first task.
    A day with no done tasks gives the rest to the first routine bucket, or to a "Рутина" bucket when there is none.
    A task whose key is already logged that day is skipped the same way.
    """
    days = workdays(week_start)
    closed: dict[str, list[tuple[float, dict[str, Any], bool]]] = {d.isoformat(): [] for d in days}
    for todo in todos:
        stamp, approximate = _stamp(todo)
        if todo.get("status") != "done" or stamp is None:
            continue
        day = datetime.fromtimestamp(stamp).date().isoformat()
        if day in closed:
            closed[day].append((stamp, todo, approximate))

    rows: list[dict[str, Any]] = []
    day_totals: list[dict[str, Any]] = []
    warnings: list[dict[str, Any]] = []
    for day in days:
        iso = day.isoformat()
        mine = [w for w in logged if w["date"] == iso]
        logged_min = sum(w["minutes"] for w in mine)
        taken = {w["key"] for w in mine if w.get("key")}
        buckets = [b for b in routine if not (b["key"] and b["key"] in taken)]
        rest = max(NORM - logged_min - sum(b["per_day_min"] for b in buckets), 0)
        tasks = sorted((x for x in closed[iso] if not (x[1].get("jira_key") and x[1]["jira_key"] in taken)),
                       key=lambda x: x[0])
        out: list[dict[str, Any]] = []
        if tasks:
            share = rest // len(tasks) // 5 * 5
            for i, (_, todo, approximate) in enumerate(tasks):
                minutes = share + (rest - share * len(tasks) if i == 0 else 0)
                out.append(_row(iso, str(todo.get("jira_key") or ""), str(todo.get("title") or ""), minutes, activity,
                                str(todo.get("summary") or todo.get("title") or ""), approximate))
            out += [_row(iso, b["key"], b["title"], b["per_day_min"], b["activity"], b["title"], False) for b in buckets]
        elif buckets:
            for i, b in enumerate(buckets):
                out.append(_row(iso, b["key"], b["title"], b["per_day_min"] + (rest if i == 0 else 0), b["activity"],
                                b["title"], False))
        elif rest:
            out.append(_row(iso, routine[0]["key"] if routine else "", ROUTINE_TITLE, rest, activity, ROUTINE_TITLE, False))
        out = [r for r in out if r["minutes"] > 0]
        minutes = sum(r["minutes"] for r in out)
        total = logged_min + minutes
        day_totals.append({"date": iso, "logged": logged_min, "minutes": minutes, "total": total, "over_limit": total > NORM})
        if total > NORM:
            warnings.append({"code": "over_limit", "date": iso, "total": total})
        for r in out:
            if r["approximate"]:
                warnings.append({"code": "approximate", "date": iso, "key": r["key"], "title": r["title"]})
            if not r["key"]:
                warnings.append({"code": "no_key", "date": iso, "title": r["title"]})
        rows += out
    return {"week": week_id(week_start), "rows": rows, "days": day_totals,
            "week_minutes": sum(r["minutes"] for r in rows), "week_logged": sum(d["logged"] for d in day_totals),
            "warnings": warnings}


def in_progress(todos: list[dict[str, Any]], week_start: date) -> list[dict[str, Any]]:
    """Tasks still in work and touched this week. Listed for the person only: never proposed as rows."""
    start = datetime.combine(week_start, datetime.min.time()).timestamp()
    end = start + 7 * 86400
    return [{"id": t.get("id"), "title": t.get("title", ""), "key": t.get("jira_key", ""), "status": t["status"]}
            for t in todos if t.get("status") in ("running", "verifying", "blocked")
            and isinstance(t.get("updated_at"), (int, float)) and start <= t["updated_at"] < end]


# -- jt: reads -----------------------------------------------------------------------------------

def _run(argv: list[str]) -> tuple[bool, str]:
    """Run jt with an argument list. (True, stdout) or (False, short reason)."""
    try:
        proc = subprocess.run(argv, capture_output=True, text=True, timeout=JT_TIMEOUT_S, stdin=subprocess.DEVNULL)
    except subprocess.TimeoutExpired:
        return False, "jt timed out"
    except OSError as exc:
        return False, f"jt is not available ({exc.strerror or type(exc).__name__})"
    if proc.returncode != 0:
        return False, (proc.stderr or proc.stdout).strip()[:300] or f"jt exited with {proc.returncode}"
    return True, proc.stdout


def parse_worklogs(data: Any) -> list[dict[str, Any]]:
    """Rows of the `data` array of `jt --json worklog list`: key, date, minutes, activity. Odd items are skipped.

    Observed shape (one item): issue.key, startDate "YYYY-MM-DD", timeSpentSeconds, attributes.values
    [{key: "_Trackingactivity_", value: <activity>}].
    """
    out: list[dict[str, Any]] = []
    for item in data if isinstance(data, list) else []:
        if not isinstance(item, dict):
            continue
        issue = item.get("issue") if isinstance(item.get("issue"), dict) else {}
        attrs = item.get("attributes") if isinstance(item.get("attributes"), dict) else {}
        values = attrs.get("values") if isinstance(attrs.get("values"), list) else []
        seconds, day = item.get("timeSpentSeconds"), item.get("startDate")
        if not isinstance(seconds, (int, float)) or isinstance(seconds, bool) or not isinstance(day, str) or len(day) < 10:
            continue
        activity = next((str(v.get("value")) for v in values
                         if isinstance(v, dict) and v.get("key") == ACTIVITY_ATTR and v.get("value")), "")
        out.append({"key": str(issue.get("key") or ""), "date": day[:10], "minutes": round(seconds / 60), "activity": activity})
    return out


def read_logged(monday: date) -> tuple[list[dict[str, Any]], str]:
    """This week's worklogs in Tempo (read only). (rows, "") or ([], reason) when jt cannot give them."""
    ok, out = _run(["jt", "--json", "worklog", "list", "--from", monday.isoformat(),
                    "--to", (monday + timedelta(days=6)).isoformat()])
    if not ok:
        return [], out
    try:
        payload = json.loads(out or "null")
    except ValueError:
        return [], "jt worklog list did not return JSON"
    if isinstance(payload, dict):
        if payload.get("ok") is False:
            return [], "jt worklog list reported an error"
        payload = payload.get("data")
    return parse_worklogs(payload), ""


def draft(data_dir: Path | str, monday: date) -> dict[str, Any]:
    """The week's draft for the page: rows, day totals, warnings and tasks in progress. Reads only."""
    todos = TodoStore(data_dir).list()
    logged, error = read_logged(monday)
    result = build_week(todos, monday, settings.routine(), logged, activity=settings.routine_activity())
    result["in_progress"] = in_progress(todos, monday)
    result["monday"] = monday.isoformat()
    if error:
        result["warnings"].insert(0, {"code": "jt_read_failed", "error": error})
    return result


# -- jt: writes ----------------------------------------------------------------------------------

def activities() -> tuple[list[str], str]:
    """Tempo activity names for the activity select (`jt activities`, one per line). UUID-only lines are dropped."""
    ok, out = _run(["jt", "activities"])
    if not ok:
        return [], out
    names = (line.strip() for line in out.splitlines())
    return list(dict.fromkeys(n for n in names if n and not _UUID_RE.fullmatch(n))), ""


def clean_rows(raw: Any, monday: date) -> list[dict[str, Any]]:
    """Validate the rows the page sends back: a workday of this week, a Jira key, 1..480 minutes, an activity."""
    if not isinstance(raw, list) or not raw:
        raise WeekError("rows must be a non-empty list")
    if len(raw) > MAX_ROWS:
        raise WeekError(f"at most {MAX_ROWS} rows")
    days = {d.isoformat() for d in workdays(monday)}
    out = []
    for r in raw:
        if not isinstance(r, dict):
            raise WeekError("each row must be an object")
        day, key, minutes = r.get("date"), r.get("key"), r.get("minutes")
        activity, desc = r.get("activity"), r.get("desc", "")
        if day not in days:
            raise WeekError(f"date {day} is not a workday of this week")
        if not isinstance(key, str) or not _KEY_RE.fullmatch(key):
            raise WeekError(f"row {r.get('title') or day} has no Jira key; add the key before writing")
        if not isinstance(minutes, int) or isinstance(minutes, bool) or not 1 <= minutes <= NORM:
            raise WeekError(f"minutes must be a whole number from 1 to {NORM}")
        if not isinstance(activity, str) or not activity.strip() or len(activity) > 100:
            raise WeekError("activity is required")
        if not isinstance(desc, str) or len(desc) > 500:
            raise WeekError("desc must be a string up to 500 characters")
        out.append({"date": day, "key": key, "title": str(r.get("title") or ""), "minutes": minutes,
                    "activity": activity.strip(), "desc": desc.strip()})
    return out


def _argv(row: dict[str, Any], dry: bool) -> list[str]:
    # Values go as --flag=value so that a description starting with "-" is never read as a flag.
    return (["jt"] + (["--dry-run"] if dry else ["--json"]) +
            ["worklog", "add", row["key"], f"--time={row['minutes']}m", f"--activity={row['activity']}",
             f"--date={row['date']}", f"--desc={row['desc']}", "--yes"])


def _jt_reported_error(out: str) -> bool:
    try:
        payload = json.loads(out)
    except ValueError:
        return False
    return isinstance(payload, dict) and payload.get("ok") is False


def write_week(monday: date, rows: list[dict[str, Any]]) -> dict[str, Any]:
    """Dry-run every row, then write them one by one. Stops at the first failure and says which rows were written.

    The answer always has "ok": a stop is an answer with ok false and a code (the page shows it), not an HTTP error.
    Runs in a worker thread (blocking subprocess calls).
    """
    with _write_lock:
        logged, error = read_logged(monday)
        if error:
            return {"ok": False, "code": "jt_read_failed", "error": error, "written": []}
        already = [r for r in rows if any(w["key"] == r["key"] and w["date"] == r["date"] for w in logged)]
        if already:
            return {"ok": False, "code": "already_logged", "rows": already, "written": []}
        for row in rows:
            ok, out = _run(_argv(row, dry=True))
            if not ok:
                return {"ok": False, "code": "dry_run_failed", "failed": row, "error": out, "written": []}
        written: list[dict[str, Any]] = []
        for row in rows:
            ok, out = _run(_argv(row, dry=False))
            if ok and _jt_reported_error(out):
                ok, out = False, "jt reported an error"
            if not ok:
                return {"ok": False, "code": "write_failed", "failed": row, "error": out, "written": written}
            written.append(row)
    return {"ok": True, "written": written}


# -- Obsidian note and the Friday reminder ---------------------------------------------------------

def _cell(text: Any) -> str:
    return str(text).replace("|", "\\|").replace("\n", " ")


def write_note(monday: date, rows: list[dict[str, Any]], answer: dict[str, Any]) -> None:
    """Append this write attempt to <vault>/Інструменти/Тижневий облік/YYYY-Www.md: the rows, which were written,
    the row that failed, the totals. The script writes it, not a model. Sets answer["note"] or answer["note_error"]."""
    written = [(r["key"], r["date"], r["minutes"]) for r in answer.get("written", [])]
    status = "записано" if answer.get("ok") else f"зупинено: {answer.get('code')}"
    lines = [f"## {datetime.now():%Y-%m-%d %H:%M} · {status}", "",
             "| Дата | Ключ | Задача | Хвилини | Вид | Опис | Записано |", "|---|---|---|---|---|---|---|"]
    for r in rows:
        done = (r["key"], r["date"], r["minutes"]) in written
        lines.append(f"| {r['date']} | {_cell(r['key'])} | {_cell(r['title'])} | {r['minutes']} | {_cell(r['activity'])} "
                     f"| {_cell(r['desc'])} | {'так' if done else 'ні'} |")
    lines += ["", f"Разом у черновику: {hm(sum(r['minutes'] for r in rows))}. "
                  f"Записано в Tempo: {hm(sum(r['minutes'] for r in answer.get('written', [])))}."]
    if answer.get("code") == "dry_run_failed":
        lines.append("Dry-run не пройшов: нічого не записано.")
    if answer.get("failed"):
        f = answer["failed"]
        lines.append(f"Не пройшов рядок: {f['date']} {f['key']} ({f['minutes']} хв): {answer.get('error', '')}")
    folder = settings.vault_path() / NOTE_DIR
    path = folder / f"{week_id(monday)}.md"
    try:
        folder.mkdir(parents=True, exist_ok=True)
        with path.open("a", encoding="utf-8") as f:
            if f.tell() == 0:
                f.write(f"# Тижневий облік {week_id(monday)}\n\nПеріод: {monday.isoformat()} — "
                        f"{(monday + timedelta(days=6)).isoformat()}\n\n")
            f.write("\n".join(lines) + "\n\n")
    except OSError as exc:
        answer["note_error"] = exc.strerror or type(exc).__name__
        return
    answer["note"] = str(path)


def hm(minutes: int) -> str:
    return f"{minutes // 60}:{minutes % 60:02d}"


def _state_file(data_dir: Path | str) -> Path:
    return Path(data_dir) / "timesheet-state.json"


def reminder_due(data_dir: Path | str, now: datetime) -> str | None:
    """The ISO week to remind about: Friday 15:00 local or later, and that week was not reminded yet."""
    if now.weekday() != REMIND_WEEKDAY or now.hour < REMIND_HOUR:
        return None
    week = week_id(now.date() - timedelta(days=now.weekday()))
    try:
        state = json.loads(_state_file(data_dir).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        state = {}
    return None if isinstance(state, dict) and state.get("reminded_week") == week else week


def mark_reminded(data_dir: Path | str, week: str) -> None:
    path = _state_file(data_dir)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps({"reminded_week": week}), encoding="utf-8")
    os.replace(tmp, path)
