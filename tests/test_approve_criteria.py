"""Approving a description: criteria written inside the text move to the acceptance field, out of the text."""

from __future__ import annotations

import asyncio
import json
import logging
from types import SimpleNamespace

from backend import settings
from backend.store import TodoStore
from test_delivery import _routes_module


def _approve(tmp_path, todo_id: str, body: dict):
    ctx = SimpleNamespace(data_dir=tmp_path, logger=logging.getLogger("test"), app_token=None)
    routes = _routes_module().register_routes(ctx)
    handler = next(r.handler for r in routes if r.method == "POST" and r.path.endswith("/{todo_id}/approve"))
    raw = json.dumps(body).encode()

    async def read():
        return raw
    request = SimpleNamespace(query={}, match_info={"todo_id": todo_id}, read=read)
    response = asyncio.run(handler(request, ctx))
    return response.status, json.loads(response.body)


def test_criteria_inside_the_text_move_to_the_acceptance_field(tmp_path):
    settings.bind(tmp_path)
    todo = TodoStore(tmp_path).add(title="T", project=str(tmp_path))
    text = "Зробити X.\n\n**Критерії готовності:**\n- тести зелені\n- [ ] документація оновлена"
    status, saved = _approve(tmp_path, todo["id"], {"description": text})
    assert status == 200
    assert saved["acceptance"] == ["тести зелені", "документація оновлена"]
    assert saved["description"] == "Зробити X."


def test_criteria_sent_with_the_approval_win_over_the_text(tmp_path):
    settings.bind(tmp_path)
    todo = TodoStore(tmp_path).add(title="T", project=str(tmp_path))
    text = "Зробити X.\n\nКритерії готовності:\n- з тексту"
    status, saved = _approve(tmp_path, todo["id"], {"description": text, "acceptance": ["свій критерій"]})
    assert status == 200
    assert saved["acceptance"] == ["свій критерій"]
