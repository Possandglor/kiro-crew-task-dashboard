#!/usr/bin/env python3
"""Find test leftovers in the task dashboard and cancel them (never deletes).

A test leftover is a task whose title starts with "Тест", "Тестовая задача" or "Тесттаск" as a whole word
("Тестирование" is not matched). Tasks already cancelled are skipped.

Default: dry-run. It prints the list and changes nothing.
--apply: cancels the listed tasks through the store (the same lock and version check the gateway uses),
         after you type the confirmation the script asks for. A copy of todos.json is kept before any write.

Usage:
  python3 scripts/todo-cleanup-tests.py                 # dry-run, default data dir
  python3 scripts/todo-cleanup-tests.py --data DIR      # another data dir
  python3 scripts/todo-cleanup-tests.py --apply         # cancel, after confirmation
"""

from __future__ import annotations

import argparse
import re
import shutil
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))

from backend.store import StoreError, TodoStore  # noqa: E402

DEFAULT_DATA = Path("~/.kiro/crew/apps/task-dashboard/data").expanduser()
TEST_TITLE = re.compile(r"^(тест|тестовая задача|тесттаск)(?!\w)", re.IGNORECASE)


def leftovers(todos: list[dict]) -> list[dict]:
    return [t for t in todos if t.get("status") != "cancelled" and TEST_TITLE.match(str(t.get("title") or "").strip())]


def show(rows: list[dict]) -> None:
    for t in rows:
        print(f"  {t['id']}  {t.get('status', '?'):<10}  {t.get('title', '')}")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data", type=Path, default=DEFAULT_DATA, help="task dashboard data dir")
    ap.add_argument("--apply", action="store_true", help="cancel the listed tasks after confirmation")
    args = ap.parse_args()

    data = args.data.expanduser()
    if not (data / "todos.json").is_file():
        print(f"no todos.json in {data}", file=sys.stderr)
        return 1
    store = TodoStore(data)
    found = leftovers(store.list())
    print(f"test leftovers: {len(found)}")
    show(found)
    if not args.apply:
        print("dry-run: nothing changed. Run with --apply to cancel these tasks.")
        return 0
    if not found:
        return 0
    answer = input(f"Type 'cancel {len(found)}' to cancel these tasks: ").strip()
    if answer != f"cancel {len(found)}":
        print("not confirmed: nothing changed")
        return 1
    backup = data / f"todos.json.bak-{time.strftime('%Y%m%d-%H%M%S')}"
    shutil.copy2(data / "todos.json", backup)
    print(f"backup: {backup}")
    failed = 0
    for t in found:
        try:
            fresh = store.get(t["id"])
            store.set_status(t["id"], fresh["version"], "cancelled")
        except StoreError as exc:
            failed += 1
            print(f"  not cancelled {t['id']}: {exc}")
    print(f"cancelled {len(found) - failed} of {len(found)}")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
