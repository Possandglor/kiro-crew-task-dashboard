#!/usr/bin/env python3
"""``todo``: the Task Dashboard CLI for agent sessions. Zero dependencies.

Data dir: $TODO_DATA_DIR, else ~/.kiro/crew/apps/task-dashboard/data (the dir KiroCrew gives the app).
Project defaults to the current directory, so a todo made in a session belongs to that session's project.

  todo add --title T [--text D] [--jira IDA-1] [--project P] [--session ID] [--draft]
  todo list [--project P] [--status S] [--json]
  todo show ID [--json]
  todo similar --title T [--project P]
  todo update ID [--title T] [--text D] [--jira K]
  todo done ID --summary S
  todo block ID --reason R
  todo note ID --text T
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from backend.store import STATUSES, StoreError, TodoStore, VersionConflict  # noqa: E402

DEFAULT_DATA = Path("~/.kiro/crew/apps/task-dashboard/data").expanduser()


def _store() -> TodoStore:
    return TodoStore(Path(os.environ.get("TODO_DATA_DIR") or DEFAULT_DATA))


def _show(t: dict, as_json: bool) -> None:
    if as_json:
        print(json.dumps(t, ensure_ascii=False, indent=2))
        return
    line = f"{t['id']}  [{t['status']}]  {t['title']}"
    if t.get("jira_key"):
        line += f"  ({t['jira_key']})"
    print(line)
    if t.get("project"):
        print(f"  project: {t['project']}")
    if t.get("blocked_reason"):
        print(f"  blocked: {t['blocked_reason']}")
    if t.get("summary"):
        print(f"  summary: {t['summary']}")
    for n in t.get("notes", []):
        print(f"  note: {n['text']}")


def _update_with_retry(store: TodoStore, todo_id: str, **fields) -> dict:
    """Read the version, then CAS-update. One retry if another writer got in between."""
    for attempt in range(2):
        cur = store.get(todo_id)
        try:
            return store.update(todo_id, cur["version"], **fields)
        except VersionConflict:
            if attempt:
                raise
    raise AssertionError("unreachable")


def _set_status_with_retry(store: TodoStore, todo_id: str, status: str, **kw) -> dict:
    for attempt in range(2):
        cur = store.get(todo_id)
        try:
            return store.set_status(todo_id, cur["version"], status, **kw)
        except VersionConflict:
            if attempt:
                raise
    raise AssertionError("unreachable")


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(prog="todo", description="Task Dashboard CLI")
    sub = p.add_subparsers(dest="cmd", required=True)

    a = sub.add_parser("add", help="add a todo")
    a.add_argument("--title", required=True)
    a.add_argument("--text", default="", help="description (or a draft with --draft)")
    a.add_argument("--draft", action="store_true", help="store --text as the draft, not as the approved description")
    a.add_argument("--jira", default="")
    a.add_argument("--project", default=os.getcwd())
    a.add_argument("--session", default="", help="this session's id: recorded as created_by agent:<id>")
    a.add_argument("--json", action="store_true")

    ls = sub.add_parser("list", help="list todos")
    ls.add_argument("--project")
    ls.add_argument("--status", choices=STATUSES)
    ls.add_argument("--json", action="store_true")

    sh = sub.add_parser("show", help="show one todo")
    sh.add_argument("id")
    sh.add_argument("--json", action="store_true")

    si = sub.add_parser("similar", help="find open todos with a similar title (dedup check)")
    si.add_argument("--title", required=True)
    si.add_argument("--project", default=os.getcwd())

    up = sub.add_parser("update", help="change title, text, or jira of a todo")
    up.add_argument("id")
    up.add_argument("--title")
    up.add_argument("--text")
    up.add_argument("--jira")

    dn = sub.add_parser("done", help="mark done with a summary")
    dn.add_argument("id")
    dn.add_argument("--summary", required=True)

    bl = sub.add_parser("block", help="mark blocked with a reason")
    bl.add_argument("id")
    bl.add_argument("--reason", required=True)

    nt = sub.add_parser("note", help="append a progress note (keep the task readable after a long session)")
    nt.add_argument("id")
    nt.add_argument("--text", required=True)

    args = p.parse_args(argv)
    store = _store()
    try:
        if args.cmd == "add":
            created_by = f"agent:{args.session}" if args.session else "user"
            t = store.add(title=args.title, description="" if args.draft else args.text,
                          draft_description=args.text if args.draft else "", project=args.project,
                          jira_key=args.jira, created_by=created_by)
            _show(t, args.json)
        elif args.cmd == "list":
            for t in store.list(project=args.project, status=args.status):
                _show(t, args.json)
        elif args.cmd == "show":
            _show(store.get(args.id), args.json)
        elif args.cmd == "similar":
            hits = store.find_similar(args.title, project=args.project)
            if not hits:
                print("no similar todos")
            for t in hits:
                _show(t, False)
        elif args.cmd == "update":
            fields = {k: v for k, v in (("title", args.title), ("description", args.text), ("jira_key", args.jira)) if v is not None}
            if not fields:
                raise StoreError("nothing to update")
            _show(_update_with_retry(store, args.id, **fields), False)
        elif args.cmd == "done":
            _show(_set_status_with_retry(store, args.id, "done", summary=args.summary), False)
        elif args.cmd == "note":
            _show(store.add_note(args.id, args.text), False)
        elif args.cmd == "block":
            _show(_set_status_with_retry(store, args.id, "blocked", blocked_reason=args.reason), False)
    except StoreError as exc:
        print(f"todo: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
