"""Todo store: one JSON file (``<data_dir>/todos.json``) guarded by flock.

Zero dependencies: the backend and the ``todo`` CLI (cli/todo.py) both import this module.

- Every read-modify-write runs inside one exclusive ``flock`` on ``<data_dir>/.lock``, so
  several sessions writing at once never lose each other's edits.
- Every todo has a ``version``; ``update`` must pass the version it read (CAS). A stale
  version raises ``VersionConflict`` instead of overwriting.
- Writes are atomic: a temp file in the same directory, then ``os.replace``.
"""

from __future__ import annotations

import fcntl
import json
import os
import re
import secrets
import time
from contextlib import contextmanager
from pathlib import Path
from typing import Any, Generator

from .verifier import criteria_list

STATUSES = ("open", "running", "verifying", "done", "blocked", "cancelled")
TITLE_MAX = 200
TEXT_MAX = 20000
_JIRA_RE = re.compile(r"^[A-Z][A-Z0-9]+-\d+$")
_WORD_RE = re.compile(r"[\w]+", re.UNICODE)


class StoreError(ValueError):
    """Invalid input or unknown todo. The message is safe to show the user."""


class VersionConflict(StoreError):
    """The todo changed since it was read; the caller must re-read and retry."""


def norm_project(value: str) -> str:
    """Project path as an absolute path: '~' and '~/x' expand to the home folder, trailing slashes go."""
    value = (value or "").strip()
    if not value:
        return ""
    return os.path.abspath(os.path.expanduser(value))


def _now() -> float:
    return time.time()


def _clip(value: Any, limit: int, field: str) -> str:
    if value is None:
        return ""
    if not isinstance(value, str):
        raise StoreError(f"{field} must be a string")
    if len(value) > limit:
        raise StoreError(f"{field} is longer than {limit} characters")
    return value.strip()


def _check_created_by(value: str) -> str:
    if value == "user" or (value.startswith("agent:") and len(value) > len("agent:")):
        return value
    raise StoreError("created_by must be 'user' or 'agent:<session id>'")


def _check_status(value: str) -> str:
    if value not in STATUSES:
        raise StoreError(f"status must be one of {', '.join(STATUSES)}")
    return value


PROJECT_COLORS = ("#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c")


PLAYBOOK_TEMPLATE_MAX = 4000
PLAYBOOK_LIST_MAX = 50


def check_playbook(value: Any) -> dict[str, Any] | None:
    """A project's playbook: standards (note paths in the Obsidian vault), the output format, the default trust for
    its tasks and the MCP servers it needs (shown only). None or an empty object clears it."""
    if not value:
        return None
    if not isinstance(value, dict):
        raise StoreError("playbook must be an object")
    lists = {k: value.get(k) or [] for k in ("standards", "mcp_allowed")}
    if not all(isinstance(v, list) for v in lists.values()):
        raise StoreError("standards and mcp_allowed must be lists")
    fmt = _clip(value.get("output_template"), PLAYBOOK_TEMPLATE_MAX, "output format")
    trust = value.get("default_trust")
    if trust is not None and not isinstance(trust, bool):
        raise StoreError("default trust must be on, off or unset")
    clean = {k: list(dict.fromkeys(_clip(str(x).strip(), 500, k) for x in v if str(x).strip()))[:PLAYBOOK_LIST_MAX]
             for k, v in lists.items()}
    return {"standards": clean["standards"], "output_template": fmt, "default_trust": trust,
            "mcp_allowed": clean["mcp_allowed"]}


def _check_color(value: str) -> str:
    value = (value or "").strip()
    if value and value not in PROJECT_COLORS:
        raise StoreError("unknown colour")
    return value


def _check_jira(value: str) -> str:
    if value and not _JIRA_RE.match(value):
        raise StoreError("jira_key must look like TASK-1234 or be empty")
    return value


def _tokens(text: str) -> set[str]:
    return {w.lower() for w in _WORD_RE.findall(text or "") if len(w) > 2}


def _chain_reaches(todos: dict[str, Any], start: str, target: str) -> bool:
    """True if following the 'after' links from *start* reaches *target* (or loops without reaching it)."""
    seen: set[str] = set()
    cur = start
    while cur and cur not in seen:
        if cur == target:
            return True
        seen.add(cur)
        cur = (todos.get(cur) or {}).get("after") or ""
    return False


class TodoStore:
    """One instance per data directory. Safe to create per request: all state is on disk."""

    def __init__(self, data_dir: Path | str) -> None:
        self.data_dir = Path(data_dir)
        self.path = self.data_dir / "todos.json"
        self.lock_path = self.data_dir / ".lock"

    # -- locking and file I/O ---------------------------------------------------

    @contextmanager
    def _locked(self) -> Generator[None, None, None]:
        self.data_dir.mkdir(parents=True, exist_ok=True)
        fh = open(self.lock_path, "a+")
        try:
            fcntl.flock(fh.fileno(), fcntl.LOCK_EX)
            yield
        finally:
            fcntl.flock(fh.fileno(), fcntl.LOCK_UN)
            fh.close()

    def _read(self) -> dict[str, Any]:
        if not self.path.exists():
            return {"version": 1, "todos": {}, "projects": {}}
        try:
            data = json.loads(self.path.read_text(encoding="utf-8"))
        except (OSError, ValueError) as exc:
            raise StoreError(f"todo store is unreadable: {type(exc).__name__}") from None
        if not isinstance(data, dict) or not isinstance(data.get("todos"), dict):
            raise StoreError("todo store has an unexpected shape")
        data.setdefault("projects", {})
        return data

    def _write(self, data: dict[str, Any]) -> None:
        self.data_dir.mkdir(parents=True, exist_ok=True)
        tmp = self.path.with_name(f".todos.{os.getpid()}.{secrets.token_hex(4)}.tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        os.replace(tmp, self.path)

    # -- public API --------------------------------------------------------------

    def add(self, *, title: str, description: str = "", project: str = "", jira_key: str = "",
            created_by: str = "user", source_session_id: str = "", status: str = "open",
            draft_description: str = "", scheduled_at: float | None = None, worktree: bool = False,
            after: str = "", trust: bool | None = None) -> dict[str, Any]:
        title = _clip(title, TITLE_MAX, "title")
        if not title:
            raise StoreError("title is required")
        todo = {
            "id": "td_" + secrets.token_hex(4),
            "title": title,
            "description": _clip(description, TEXT_MAX, "description"),
            "draft_description": _clip(draft_description, TEXT_MAX, "draft_description"),
            "project": norm_project(_clip(project, 500, "project")),
            "jira_key": _check_jira(_clip(jira_key, 32, "jira_key")),
            "status": _check_status(status),
            "blocked_reason": "",
            "summary": "",
            "notes": [],
            "created_by": _check_created_by(created_by),
            "source_session_id": _clip(source_session_id, 200, "source_session_id"),
            "launched_session_id": "",
            "scheduled_at": scheduled_at,
            "worktree": bool(worktree),
            "after": _clip(after, 200, "after"),
            "trust": None if trust is None else bool(trust),  # None: the project's playbook default, else on
            "acceptance": [],
            "draft_acceptance": [],
            "verdict": None,
            "worktree_path": "",
            "worktree_branch": "",
            "worktree_base": "",
            "created_at": _now(),
            "updated_at": _now(),
            "version": 1,
        }
        with self._locked():
            data = self._read()
            data["todos"][todo["id"]] = todo
            self._write(data)
        return todo

    def get(self, todo_id: str) -> dict[str, Any]:
        data = self._read()
        todo = data["todos"].get(todo_id)
        if todo is None:
            raise StoreError(f"no todo {todo_id}")
        return todo

    def list(self, *, project: str | None = None, status: str | None = None) -> list[dict[str, Any]]:
        rows = list(self._read()["todos"].values())
        if project is not None:
            rows = [t for t in rows if t["project"] == project]
        if status is not None:
            _check_status(status)
            rows = [t for t in rows if t["status"] == status]
        return sorted(rows, key=lambda t: t["created_at"])

    def projects(self) -> list[str]:
        return sorted({t["project"] for t in self._read()["todos"].values() if t["project"]})

    _EDITABLE = {"title", "description", "draft_description", "project", "jira_key", "scheduled_at", "worktree", "after", "trust",
                 "acceptance", "draft_acceptance"}

    def update(self, todo_id: str, expected_version: int, **fields: Any) -> dict[str, Any]:
        """Change editable fields. Raises VersionConflict if the todo moved on since *expected_version*."""
        unknown = set(fields) - self._EDITABLE
        if unknown:
            raise StoreError(f"cannot set {', '.join(sorted(unknown))} here")
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            for key, value in fields.items():
                if key == "title":
                    value = _clip(value, TITLE_MAX, "title")
                    if not value:
                        raise StoreError("title is required")
                elif key in ("description", "draft_description"):
                    value = _clip(value, TEXT_MAX, key)
                elif key == "project":
                    value = norm_project(_clip(value, 500, "project"))
                    if value != todo["project"]:
                        # A chain stays inside one project: a moved task drops its predecessor, and tasks that
                        # followed it drop it.
                        todo["after"] = ""
                        for other in data["todos"].values():
                            if other.get("after") == todo_id:
                                other["after"] = ""
                elif key == "jira_key":
                    value = _check_jira(_clip(value, 32, "jira_key"))
                elif key == "trust":
                    value = None if value is None else bool(value)
                elif key == "worktree":
                    value = bool(value)
                elif key in ("acceptance", "draft_acceptance"):
                    value = criteria_list(value)
                elif key == "after":
                    value = _clip(value, 200, "after")
                    if value and (value not in data["todos"] or _chain_reaches(data["todos"], value, todo_id)):
                        raise StoreError("the task to start after must be an existing task, and it may not make a loop")
                todo[key] = value
            todo["version"] += 1
            todo["updated_at"] = _now()
            self._write(data)
        return todo

    def propose_addition(self, todo_id: str, expected_version: int, text: str) -> dict[str, Any]:
        """Add a detail that came up in a chat. It goes to the draft for the person to approve, never into the
        approved description. The draft starts from the current draft, or from the approved description when there
        is no draft, so the approval shows the whole text. CAS on version, like every other edit of the draft."""
        text = _clip(text, TEXT_MAX, "addition")
        if not text:
            raise StoreError("addition text is required")
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            base = (todo.get("draft_description") or todo.get("description") or "").rstrip()
            todo["draft_description"] = _clip((base + "\n\n" + text) if base else text, TEXT_MAX, "draft_description")
            todo["version"] += 1
            todo["updated_at"] = _now()
            self._write(data)
        return todo

    def set_worktree(self, todo_id: str, path: str, branch: str, base: str) -> dict[str, Any]:
        """Record where a launched task's worktree is. System write: no version bump (like a note)."""
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            todo.update(worktree_path=_clip(path, 1000, "worktree_path"), worktree_branch=_clip(branch, 200, "worktree_branch"),
                        worktree_base=_clip(base, 100, "worktree_base"))
            self._write(data)
        return todo

    def clear_worktree(self, todo_id: str) -> dict[str, Any]:
        """The worktree folder was removed. The branch name and base stay on the task for history."""
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            todo["worktree_path"] = ""
            self._write(data)
        return todo

    def resume(self, todo_id: str, expected_version: int) -> dict[str, Any]:
        """A blocked task goes back to running after the person answered it in the session."""
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            if todo["status"] != "blocked" or not todo.get("launched_session_id"):
                raise StoreError("only a blocked task with an open session can be answered")
            todo.update(status="running", blocked_reason="", version=todo["version"] + 1, updated_at=_now())
            self._write(data)
        return todo

    def set_status(self, todo_id: str, expected_version: int, status: str, *,
                   summary: str = "", blocked_reason: str = "", launched_session_id: str | None = None) -> dict[str, Any]:
        _check_status(status)
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            todo["status"] = status
            if status == "done":
                todo["done_at"] = _now()
            if status == "blocked":
                reason = _clip(blocked_reason, 2000, "blocked_reason")
                if not reason:
                    raise StoreError("blocked needs a reason")
                todo["blocked_reason"] = reason
            else:
                todo["blocked_reason"] = ""
            if summary:
                todo["summary"] = _clip(summary, TEXT_MAX, "summary")
            if launched_session_id is not None:
                todo["launched_session_id"] = _clip(launched_session_id, 200, "launched_session_id")
            todo["version"] += 1
            todo["updated_at"] = _now()
            self._write(data)
        return todo

    # -- projects: a folder (path) with a display name; todos without one are "standalone" ----

    def add_project(self, path: str, name: str = "", color: str = "", icon: str = "") -> dict[str, Any]:
        path = norm_project(_clip(path, 500, "project path"))
        if not path:
            raise StoreError("project path is required")
        name = _clip(name, 120, "project name") or path.rstrip("/").rsplit("/", 1)[-1]
        style = {"color": _check_color(color), "icon": _clip(icon, 8, "icon")}
        with self._locked():
            data = self._read()
            if path in data["projects"]:
                raise StoreError("this project already exists")
            data["projects"][path] = {"name": name, "created_at": _now(), **style}
            self._write(data)
        return {"path": path, "name": name, **style}

    def update_project(self, path: str, **fields: Any) -> dict[str, Any]:
        """Change a project's name, colour, icon or playbook."""
        with self._locked():
            data = self._read()
            meta = data["projects"].get(path)
            if meta is None:
                raise StoreError("no such project")
            if "name" in fields:
                meta["name"] = _clip(fields["name"], 120, "project name") or meta["name"]
            if "color" in fields:
                meta["color"] = _check_color(fields["color"])
            if "icon" in fields:
                meta["icon"] = _clip(fields["icon"], 8, "icon")
            if "playbook" in fields:
                meta["playbook"] = check_playbook(fields["playbook"])
            self._write(data)
            return {"path": path, **meta}

    def move_project(self, old: str, new_path: str) -> str:
        """Point a project at another folder. Its tasks move with it. Refused if that folder is already a project."""
        new = norm_project(new_path)
        with self._locked():
            data = self._read()
            if data["projects"].get(old) is None:
                raise StoreError("no such project")
            if new == old:
                return old
            if new in data["projects"] or any(t["project"] == new for t in data["todos"].values()):
                raise StoreError("another project already uses this folder")
            if not Path(new).is_dir():
                raise StoreError("the folder does not exist on this machine")
            data["projects"][new] = data["projects"].pop(old)
            for t in data["todos"].values():
                if t["project"] == old:
                    t["project"] = new
                    t["updated_at"] = _now()
            self._write(data)
            return new

    def delete_project(self, path: str) -> None:
        with self._locked():
            data = self._read()
            if any(t["project"] == path for t in data["todos"].values()):
                raise StoreError("the project still has tasks; move or delete them first")
            if data["projects"].pop(path, None) is None:
                raise StoreError("no such project")
            self._write(data)

    def project_index(self) -> list[dict[str, Any]]:
        """Stored projects plus any project a task points to; name falls back to the folder name."""
        data = self._read()
        paths = set(data["projects"]) | {t["project"] for t in data["todos"].values() if t["project"]}
        out = []
        for path in sorted(paths, key=lambda p: (data["projects"].get(p, {}).get("order", 10**9), p)):
            meta = data["projects"].get(path, {})
            out.append({"path": path, "name": meta.get("name") or path.rstrip("/").rsplit("/", 1)[-1],
                        "color": meta.get("color", ""), "icon": meta.get("icon", ""), "playbook": meta.get("playbook")})
        return out

    def playbook(self, path: str) -> dict[str, Any] | None:
        """The project's playbook, or None when it has none."""
        return self._read()["projects"].get(path, {}).get("playbook") or None

    def set_project_order(self, paths: list[str]) -> None:
        """Save the order the user dragged the projects into. Unknown paths are added to the stored list."""
        clean = list(dict.fromkeys(str(p) for p in paths if isinstance(p, str) and p))
        with self._locked():
            data = self._read()
            for i, path in enumerate(clean):
                meta = data["projects"].setdefault(path, {"name": "", "created_at": _now()})
                meta["order"] = i
            self._write(data)

    def set_verdict(self, todo_id: str, expected_version: int, verdict: dict[str, Any]) -> dict[str, Any]:
        """Keep the reviewer's verdict on the task (per-criterion results, decision, reason)."""
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            todo["verdict"] = verdict
            todo["version"] += 1
            todo["updated_at"] = _now()
            self._write(data)
        return todo

    def force_done(self, todo_id: str, expected_version: int, reason: str, verdict: dict[str, Any]) -> dict[str, Any]:
        """Close a task without the check. The reason is required and goes into the notes next to the verdict."""
        reason = _clip(reason, 2000, "reason").strip()
        if not reason:
            raise StoreError("a reason is required to close a task without the check")
        return self._close(todo_id, expected_version, verdict, f"Закрито примусово без перевірки: {reason}")

    def close_by_hand(self, todo_id: str, expected_version: int, verdict: dict[str, Any],
                       note: str = "Закрито вручну") -> dict[str, Any]:
        """The person closes the task in the app: no check, no reason needed. Kept as a note and in the verdict."""
        return self._close(todo_id, expected_version, verdict, note)

    def _close(self, todo_id: str, expected_version: int, verdict: dict[str, Any], note: str) -> dict[str, Any]:
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            if todo["status"] == "done":
                raise StoreError("the task is already done")
            now = _now()
            todo["status"] = "done"
            todo["done_at"] = now
            todo["blocked_reason"] = ""
            todo["verdict"] = verdict
            todo.setdefault("notes", []).append({"text": note, "at": now})
            todo["version"] += 1
            todo["updated_at"] = now
            self._write(data)
        return todo

    def add_note(self, todo_id: str, text: str) -> dict[str, Any]:
        """Append a progress note. Notes do not bump the version: they never conflict with an edit."""
        text = _clip(text, 2000, "note")
        if not text:
            raise StoreError("note text is required")
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            todo.setdefault("notes", []).append({"text": text, "at": _now()})
            todo["updated_at"] = _now()
            self._write(data)
        return todo

    def mark_seen(self, todo_id: str | None = None) -> int:
        """Record that the user has looked at a task (or at every task when todo_id is None).

        Sets seen_at only; it does not bump version, so it never conflicts with an edit.
        Returns how many tasks were marked.
        """
        with self._locked():
            data = self._read()
            now = _now()
            if todo_id is None:
                targets = list(data["todos"].values())
            else:
                todo = data["todos"].get(todo_id)
                if todo is None:
                    raise StoreError(f"no todo {todo_id}")
                targets = [todo]
            for todo in targets:
                todo["seen_at"] = now
            if targets:
                self._write(data)
        return len(targets)

    def mark_launched(self, todo_id: str, expected_version: int, session_id: str) -> dict[str, Any]:
        """Status running, the session id, and the schedule cleared, in one write."""
        with self._locked():
            data = self._read()
            todo = data["todos"].get(todo_id)
            if todo is None:
                raise StoreError(f"no todo {todo_id}")
            if todo["version"] != expected_version:
                raise VersionConflict(f"{todo_id} is at version {todo['version']}, not {expected_version}")
            key = _clip(session_id, 200, "session_id")
            todo.update(status="running", blocked_reason="", launched_session_id=key,
                        scheduled_at=None, version=todo["version"] + 1, updated_at=_now())
            todo.setdefault("sessions", []).append({"key": key, "at": _now()})
            self._write(data)
        return todo

    def delete(self, todo_id: str) -> None:
        with self._locked():
            data = self._read()
            if data["todos"].pop(todo_id, None) is None:
                raise StoreError(f"no todo {todo_id}")
            self._write(data)

    def find_similar(self, title: str, project: str = "", limit: int = 5) -> list[dict[str, Any]]:
        """Open or running todos in *project* whose title shares most words with *title* (for dedup).

        Scoring is Jaccard on word sets. A hit is a suggestion for the agent to show the user,
        never an automatic merge.
        """
        want = _tokens(title)
        if not want:
            return []
        scored = []
        for t in self.list(project=project):
            if t["status"] not in ("open", "running", "blocked"):
                continue
            have = _tokens(t["title"])
            if not have:
                continue
            score = len(want & have) / len(want | have)
            if score >= 0.3:
                scored.append((score, t))
        scored.sort(key=lambda pair: pair[0], reverse=True)
        return [t for _, t in scored[:limit]]
