"""Start a Kiro session for a todo, and generate a draft description in a throwaway session.

Launch: a new session in the todo's project folder, trusted (no approval prompts), first message = the
approved description plus the CLI commands that close the todo. Generate: one temporary session, one reply,
then the session is deleted so nothing stays in the history.
"""

from __future__ import annotations

import asyncio
import secrets
import logging
from pathlib import Path
from typing import Any, Callable

from . import worktree
from .gateway import Gateway, GatewayError
from .prompts import draft_prompt, launch_message

log = logging.getLogger(__name__)
APP_NAME = "task-dashboard"  # the owner_app KiroCrew stores on folders this app creates
TODO_FOLDER = "Task Dashboard"
GENERATE_TIMEOUT_S = 240.0
POLL_S = 2.0


async def _folder_for(gw: Gateway, project: str, display_name: str = "", by_name: bool = False) -> str:
    """The sidebar folder for a project, named after the project.

    A project's folder is found by its path (project_dir) and renamed to the project's name when that differs.
    Standalone tasks ("Точечные задачи") share the home path with nothing of their own, so their folder is found
    by name. Generation uses the plain TODO folder (no project_dir).
    """
    name = display_name or (Path(project).name if project else TODO_FOLDER)
    folders = [f for f in await gw.folders() if not f.get("hidden")]

    def same_dir(f: dict[str, Any]) -> bool:
        return (f.get("project_dir") or "") == project

    if by_name:
        match = next((f for f in folders if f.get("name") == name and same_dir(f)), None)
    else:
        match = next((f for f in folders if project and same_dir(f)), None)
    if match is not None:
        if match.get("name") != name and match.get("owner_app") == APP_NAME:
            # Only folders this app made are renamed. A folder the person made in the UI is theirs: the gateway
            # refuses the rename (and logs the refusal), so it is not even tried.
            try:
                await gw.rename_folder(str(match["id"]), name)
            except GatewayError as exc:
                log.info("task-dashboard: folder rename refused (%s); launching into %r", exc.code, match.get("name"))
        return str(match["id"])
    created = await gw.create_folder(name, project_dir=project or None)
    if not created.get("id"):
        raise GatewayError(0, "could not create a folder", "no_folder")
    return str(created["id"])


async def _slot_row(gw: Gateway, key: str) -> dict[str, Any] | None:
    for row in await gw.slots():
        if str(row.get("key") or "") == key:
            return row
    return None


async def _wait_reply(gw: Gateway, key: str, send_id: str, timeout: float, *, all_replies: bool = False) -> str:
    """The session's answer to one message: its last assistant message, or with all_replies every assistant message
    after the message (a reviewer may put its verdict before a closing sentence)."""
    loop = asyncio.get_running_loop()
    deadline = loop.time() + timeout
    while True:
        row = await _slot_row(gw, key)
        busy = row is None or bool(row.get("running") or row.get("pending_approval") or int(row.get("queue_depth") or 0))
        msgs = await gw.messages(key)
        idx = next((i for i in range(len(msgs) - 1, -1, -1)
                    if msgs[i].get("role") == "user" and (msgs[i].get("meta") or {}).get("sendId") == send_id), None)
        after = msgs[idx + 1:] if idx is not None else []
        errors = [m for m in after if m.get("role") == "error"]
        replies = [m for m in after if m.get("role") == "assistant" and str(m.get("content") or "").strip()]
        if not busy and replies:
            if all_replies:
                return "\n".join(str(m.get("content") or "").strip() for m in replies)
            return str(replies[-1].get("content") or "").strip()
        if not busy and errors and not replies:
            raise GatewayError(0, "the session reported an error", "session_error")
        if row is None and not msgs:
            raise GatewayError(0, "the session disappeared", "session_gone")
        if loop.time() > deadline:
            raise GatewayError(0, "the session did not answer in time", "timeout")
        await asyncio.sleep(POLL_S)


async def generate_draft(gw: Gateway, todo: dict[str, Any], source_summary: str = "") -> str:
    """One temporary session writes the description; the session is deleted afterwards."""
    folder = await _folder_for(gw, "", TODO_FOLDER, by_name=True)
    key = ""
    try:
        row = await gw.create_slot(name=f"todo-gen-{secrets.token_hex(3)}", title=f"Опис: {todo['title']}"[:80],
                                   folder_id=folder)
        key = str(row.get("key") or row.get("name") or "")
        if not key:
            raise GatewayError(0, "creating the session returned no key", "no_key")
        await gw.trust(key)
        send_id = f"gen-{secrets.token_hex(4)}"
        await gw.send(key, draft_prompt(todo, source_summary), send_id)
        return await _wait_reply(gw, key, send_id, GENERATE_TIMEOUT_S)
    finally:
        if key:
            try:
                await gw.delete_slot(key)
            except GatewayError:
                pass  # best effort: the temporary session is hidden from the list either way


async def ask_session(gw: Gateway, *, project: str, title: str, message: str, timeout: float,
                      project_name: str = "", by_name: bool = False, trust: bool = False,
                      name_prefix: str = "check", all_replies: bool = False,
                      on_key: Callable[[str], None] | None = None) -> str:
    """One temporary session in the project folder that answers one message, then is deleted. Trust is off by
    default: a write the session tries waits for approval, nobody answers, and the wait ends at the timeout.
    project "" means the home folder (by_name finds the standalone folder). on_key, if given, gets the session's
    key as soon as the session exists, so the caller can track it (Stop, credits)."""
    project = project or str(Path.home())
    if not Path(project).is_dir():
        raise GatewayError(0, "the project folder does not exist on this machine", "no_project")
    folder = await _folder_for(gw, project, project_name, by_name=by_name)
    key = ""
    try:
        row = await gw.create_slot(name=f"{name_prefix}-{secrets.token_hex(3)}", title=title[:80], folder_id=folder,
                                   memory_mode="temporary")
        key = str(row.get("key") or row.get("name") or "")
        if not key:
            raise GatewayError(0, "creating the session returned no key", "no_key")
        if on_key is not None:
            on_key(key)
        await gw.set_project(key, project)
        if trust:
            await gw.trust(key)
        send_id = f"{name_prefix}-{secrets.token_hex(4)}"
        await gw.send(key, message, send_id)
        return await _wait_reply(gw, key, send_id, timeout, all_replies=all_replies)
    finally:
        if key:
            try:
                await gw.delete_slot(key)
            except GatewayError:
                pass  # best effort: the session is hidden from the list either way


def effective_trust(todo: dict[str, Any], playbook: dict[str, Any] | None = None) -> bool:
    """The task's own trust when it is set; else the project playbook's default; else on."""
    if todo.get("trust") is not None:
        return bool(todo["trust"])
    default = (playbook or {}).get("default_trust")
    return True if default is None else bool(default)


async def launch(gw: Gateway, todo: dict[str, Any], project_name: str = "", previous: dict[str, Any] | None = None,
                 record: dict[str, Any] | None = None, playbook: dict[str, Any] | None = None) -> str:
    """Open a session in the todo's project folder, trusted, and send the approved description. Returns its key.
    record, if given, receives the worktree (path, branch, base) when the task runs in one, so the caller can save it.
    playbook, if given, is the project's playbook: its standards and output format go into the first message."""
    if not todo.get("description"):
        raise GatewayError(0, "the description is not approved yet", "no_description")
    # A task without a project ("Точечные задачи") runs in the home folder.
    standalone = not todo.get("project")
    project = str(Path.home()) if standalone else todo["project"]
    if not Path(project).is_dir():
        raise GatewayError(0, "the todo's project folder does not exist on this machine", "no_project")
    where: tuple[str, str] | None = None
    if todo.get("worktree"):
        if standalone:
            raise GatewayError(0, "a task without a project has no repository to work in a worktree", "no_repo")
        try:
            made = await asyncio.to_thread(worktree.create, project, todo)
        except worktree.WorktreeError as exc:
            raise GatewayError(0, str(exc), "worktree") from None
        where = (made["path"], made["branch"])
        if record is not None:
            record.update(worktree_path=made["path"], worktree_branch=made["branch"], worktree_base=made["base"])
    folder = await _folder_for(gw, project, "Точечные задачи" if standalone else project_name, by_name=standalone)
    row = await gw.create_slot(name=f"todo-{todo['id']}-{secrets.token_hex(2)}",
                               title=f"TODO: {todo['title']}"[:80], folder_id=folder)
    key = str(row.get("key") or row.get("name") or "")
    if not key:
        raise GatewayError(0, "creating the session returned no key", "no_key")
    await gw.set_project(key, where[0] if where else project)
    # Trust is on by default: no approval prompts. A task whose trust is off waits for approvals in its session.
    if effective_trust(todo, playbook):
        await gw.trust(key)
    await gw.send(key, launch_message(todo, worktree=where, previous=previous, playbook=playbook),
                  f"launch-{todo['id']}-{secrets.token_hex(3)}")
    return key
