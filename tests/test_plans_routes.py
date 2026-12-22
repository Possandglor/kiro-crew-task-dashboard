import asyncio
"""HTTP tests for the plan routes: version conflicts (409), validation (400), missing plans (404), cleanup."""

import importlib.util
import logging
import sys
import types
from dataclasses import dataclass
from pathlib import Path
from types import SimpleNamespace

import pytest
from aiohttp import web
from aiohttp.test_utils import TestClient, TestServer

if importlib.util.find_spec("kiro_crew") is None:  # the host package is only present inside the gateway
    _stub_root = types.ModuleType("kiro_crew")
    _stub_apps = types.ModuleType("kiro_crew.apps")
    _stub_reg = types.ModuleType("kiro_crew.apps.route_registry")

    @dataclass
    class AppRoute:
        method: str
        path: str
        handler: object

    _stub_reg.AppRoute = AppRoute
    sys.modules.update({"kiro_crew": _stub_root, "kiro_crew.apps": _stub_apps,
                        "kiro_crew.apps.route_registry": _stub_reg})

from backend.plans import routes as plan_routes  # noqa: E402
from backend.plans.engine import Engine  # noqa: E402

from test_plans_engine import FakeGateway, _project, _settings  # noqa: E402  (tests/ is on sys.path under pytest)


def _sync(test):  # the suite runs without an async plugin: each async test runs in its own loop
    import functools

    @functools.wraps(test)
    def run(*args, **kwargs):
        return asyncio.run(test(*args, **kwargs))
    return run


async def _client(tmp_path: Path, gw: FakeGateway) -> TestClient:
    data = tmp_path / "data"
    _settings(data)
    plan_routes._engines[str(data)] = Engine(data, gw, home=tmp_path)
    ctx = SimpleNamespace(data_dir=data, logger=logging.getLogger("plans-test"))
    app = web.Application()
    for r in plan_routes.plan_routes(ctx):
        async def view(request, h=r.handler):
            return await h(request, ctx)
        app.router.add_route(r.method, r.path, view)
    client = TestClient(TestServer(app))
    await client.start_server()
    return client


@pytest.fixture(autouse=True)
def _reset_engine():
    yield
    plan_routes._engines.clear()


@_sync
async def test_create_get_and_unknown_plan(tmp_path):
    client = await _client(tmp_path, FakeGateway(lambda k, m: "ok"))
    try:
        r = await client.post("/plan/plans", json={"title": "T", "request": "x", "project": _project(tmp_path),
                                             "use_obsidian": False})
        assert r.status == 201
        pid = (await r.json())["id"]
        assert (await client.get(f"/plan/plans/{pid}")).status == 200
        assert (await client.get("/plan/plans/nope")).status == 404
    finally:
        await client.close()


@_sync
async def test_stale_version_gets_409(tmp_path):
    client = await _client(tmp_path, FakeGateway(lambda k, m: "ok"))
    try:
        pid = (await (await client.post("/plan/plans", json={"title": "T", "request": "x", "project": "",
                                                       "use_obsidian": False})).json())["id"]
        r = await client.put(f"/plan/plans/{pid}", json={"version": 99, "title": "New"})
        assert r.status == 409
        assert (await r.json())["code"] == "version_conflict"
    finally:
        await client.close()


@_sync
async def test_cyclic_steps_are_refused_with_400(tmp_path):
    client = await _client(tmp_path, FakeGateway(lambda k, m: "ok"))
    try:
        created = await (await client.post("/plan/plans", json={"title": "T", "request": "x", "project": "",
                                                          "use_obsidian": False})).json()
        steps = [{"id": "a", "title": "A", "depends_on": ["b"]}, {"id": "b", "title": "B", "depends_on": ["a"]}]
        r = await client.put(f"/plan/plans/{created['id']}", json={"version": created["version"], "steps": steps})
        assert r.status == 400
        assert "cycle" in (await r.json())["error"]
    finally:
        await client.close()


@_sync
async def test_cancel_of_idle_plan_is_refused(tmp_path):
    client = await _client(tmp_path, FakeGateway(lambda k, m: "ok"))
    try:
        pid = (await (await client.post("/plan/plans", json={"title": "T", "request": "x", "project": "",
                                                       "use_obsidian": False})).json())["id"]
        r = await client.post(f"/plan/plans/{pid}/cancel")
        assert r.status == 400
    finally:
        await client.close()


@_sync
async def test_retry_of_unknown_step_is_refused(tmp_path):
    client = await _client(tmp_path, FakeGateway(lambda k, m: "ok"))
    try:
        pid = (await (await client.post("/plan/plans", json={"title": "T", "request": "x", "project": "",
                                                       "use_obsidian": False})).json())["id"]
        r = await client.post(f"/plan/plans/{pid}/steps/zz/retry")
        assert r.status == 400
    finally:
        await client.close()


@_sync
async def test_delete_removes_plan_and_result_files(tmp_path):
    gw = FakeGateway(lambda k, m: "ok")
    client = await _client(tmp_path, gw)
    try:
        pid = (await (await client.post("/plan/plans", json={"title": "T", "request": "x", "project": "",
                                                       "use_obsidian": False})).json())["id"]
        d = plan_routes.engine_for(SimpleNamespace(data_dir=tmp_path / "data")).results_dir(pid)
        d.mkdir(parents=True)
        (d / "report.md").write_text("x", encoding="utf-8")
        assert (await client.delete(f"/plan/plans/{pid}")).status == 200
        assert (await client.get(f"/plan/plans/{pid}")).status == 404
        assert not d.exists()
    finally:
        await client.close()
