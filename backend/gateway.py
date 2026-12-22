"""Minimal client for the KiroCrew gateway's chat API, called as this app over loopback.

The token comes from the hook context (``ctx.app_token()``). Only loopback is called.
Neither the token nor response bodies go into a log line or an error message.
"""

from __future__ import annotations

import asyncio
import json
import os
from typing import Any
from urllib.parse import quote

import aiohttp

TIMEOUT_S = 30.0


_session: aiohttp.ClientSession | None = None
_session_loop: asyncio.AbstractEventLoop | None = None


def _shared_session() -> aiohttp.ClientSession:
    """One HTTP session for the whole process (the UI polls, and a wait loop calls the gateway every 2 s).
    Recreated only if it was closed or the event loop changed."""
    global _session, _session_loop
    loop = asyncio.get_running_loop()
    if _session is None or _session.closed or _session_loop is not loop:
        _session = aiohttp.ClientSession()
        _session_loop = loop
    return _session


async def close_shared_session() -> None:
    """Close the process-wide HTTP session (called on shutdown)."""
    global _session
    if _session is not None and not _session.closed:
        await _session.close()
    _session = None


class GatewayError(RuntimeError):
    def __init__(self, status: int, message: str, code: str = "") -> None:
        super().__init__(message)
        self.status = status
        self.code = code


def base_url(env: Any = None) -> str:
    env = os.environ if env is None else env
    port = str(env.get("KIROCREW_BOUND_PORT") or env.get("KIROCREW_PORT") or "5476").strip()
    if not port.isdigit():
        raise GatewayError(0, "KIROCREW_BOUND_PORT is not a port", "no_port")
    host = str(env.get("KIROCREW_BOUND_HOST") or "").strip()
    if host in ("", "127.0.0.1", "0.0.0.0", "localhost"):
        return f"http://127.0.0.1:{port}"
    if host in ("::1", "::"):
        return f"http://[::1]:{port}"
    raise GatewayError(0, "the gateway is not bound to loopback", "no_loopback")


def q(key: str) -> str:
    return quote(str(key), safe="")


def rows(data: Any, key: str) -> list[dict[str, Any]]:
    if isinstance(data, list):
        return [r for r in data if isinstance(r, dict)]
    if isinstance(data, dict):
        for k in (key, "items", "data"):
            if isinstance(data.get(k), list):
                return [r for r in data[k] if isinstance(r, dict)]
    return []


class Gateway:
    def __init__(self, token_fn: Any, base: str | None = None) -> None:
        self._token_fn = token_fn  # async callable -> str
        self._base = base or base_url()

    async def request(self, method: str, path: str, *, params: dict[str, Any] | None = None, body: Any = None) -> Any:
        token = await self._token_fn()
        if not token:
            raise GatewayError(0, "no app token (is the app enabled?)", "no_token")
        query = {k: str(v) for k, v in (params or {}).items() if v is not None}
        query["token"] = token
        timeout = aiohttp.ClientTimeout(total=TIMEOUT_S)
        try:
            session = _shared_session()
            async with session.request(method, self._base + path, params=query, json=body, timeout=timeout) as resp:
                status, text = resp.status, await resp.text()
        except aiohttp.ClientError as exc:
            raise GatewayError(0, f"gateway unreachable ({type(exc).__name__})", "unreachable") from None
        try:
            data: Any = json.loads(text) if text else {}
        except ValueError:
            data = {}
        if status >= 400:
            err = data if isinstance(data, dict) else {}
            raise GatewayError(status, str(err.get("error") or err.get("message") or "gateway refused")[:200],
                               str(err.get("code") or ""))
        return data

    # -- the calls the launcher makes ----------------------------------------------------------

    async def folders(self) -> list[dict[str, Any]]:
        return rows(await self.request("GET", "/api/chat/folders"), "folders")

    async def create_folder(self, name: str, project_dir: str | None = None) -> dict[str, Any]:
        body: dict[str, Any] = {"name": name}
        if project_dir:
            body["project_dir"] = project_dir
        data = await self.request("POST", "/api/chat/folders", body=body)
        return data.get("folder", data) if isinstance(data, dict) else {}

    async def rename_folder(self, folder_id: str, name: str) -> None:
        await self.request("PATCH", f"/api/chat/folders/{q(folder_id)}", body={"name": name})

    async def slots(self) -> list[dict[str, Any]]:
        return rows(await self.request("GET", "/api/chat/slots"), "slots")

    async def create_slot(self, *, name: str, title: str, folder_id: str, memory_mode: str = "persistent") -> dict[str, Any]:
        # No model and no agent: the Kiro Crew defaults ("auto" model, default agent).
        # memory_mode "temporary": no memory reads or writes, and the session can be deleted after its answer.
        data = await self.request("POST", "/api/chat/slots",
                                  body={"name": name, "title": title, "folder_id": folder_id, "memory_mode": memory_mode})
        return data if isinstance(data, dict) else {}

    async def set_project(self, key: str, project: str) -> None:
        await self.request("POST", f"/api/chat/slots/{q(key)}/project", body={"project": project})

    async def trust(self, key: str) -> None:
        await self.request("POST", "/api/chat/mode", body={"mode": "trust", "slot": key})

    async def send(self, key: str, message: str, send_id: str) -> None:
        await self.request("POST", "/api/chat", params={"ws": 1},
                           body={"slot": key, "message": message, "meta": {"sendId": send_id}})

    async def stop(self, key: str) -> None:
        """Stop the turn that is running in the session (the same as the Stop button in the chat)."""
        await self.request("POST", f"/api/chat/slots/{q(key)}/stop", body={})

    async def messages(self, key: str, limit: int = 200) -> list[dict[str, Any]]:
        data = await self.request("GET", f"/api/chat/slots/{q(key)}", params={"limit": limit})
        raw = data.get("messages") if isinstance(data, dict) else None
        return [m for m in (raw or []) if isinstance(m, dict)]

    async def delete_slot(self, key: str) -> None:
        await self.request("DELETE", f"/api/chat/slots/{q(key)}")
