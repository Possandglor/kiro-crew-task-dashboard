"""HTTP routes of the "План" tab: /api/apps/task-dashboard/plan/* (registered from backend.routes).

The same actions as the former Flowline app, under their own prefix so they do not clash with the task routes
(/settings and /prompts are task-dashboard's own).
"""

from __future__ import annotations

import json
from typing import Any

from aiohttp import web
from kiro_crew.apps.route_registry import AppRoute  # host module, always present in the gateway

from . import graph, prompts, settings
from .engine import Engine
from .store import PlanStore, StoreError, VersionConflict, norm_project
from ..gateway import Gateway, GatewayError

BASE = "/plan"
_engines: dict[str, Engine] = {}


def engine_for(ctx: Any) -> Engine:
    """One engine per data folder: its tasks and its locks are shared by every route and the startup hook."""
    key = str(ctx.data_dir)
    if key not in _engines:
        async def token() -> str:
            return await ctx.app_token()
        _engines[key] = Engine(ctx.data_dir, Gateway(token))
    return _engines[key]


def _json(data: Any, status: int = 200) -> web.Response:
    return web.json_response(data, status=status)


def _err(status: int, message: str, code: str) -> web.Response:
    return _json({"error": message, "code": code}, status)


async def _body(request: web.Request) -> dict[str, Any]:
    raw = await request.read()
    if len(raw) > 256 * 1024:
        raise StoreError("request body is too large")
    try:
        data = json.loads(raw.decode("utf-8") or "{}")
    except ValueError:
        raise StoreError("request body is not JSON") from None
    if not isinstance(data, dict):
        raise StoreError("request body must be a JSON object")
    return data


def _credit_limit(value: Any) -> float:
    try:
        number = float(value or 0)
    except (TypeError, ValueError):
        raise StoreError("max_credits must be a number") from None
    if number < 0:
        raise StoreError("max_credits cannot be negative")
    return round(number, 2)


def _summary(plan: dict[str, Any]) -> dict[str, Any]:
    steps = plan.get("steps", [])
    counts: dict[str, int] = {}
    for s in steps:
        counts[s["status"]] = counts.get(s["status"], 0) + 1
    return {
        "id": plan["id"], "title": plan["title"], "status": plan["status"], "project": plan["project"],
        "steps_total": len(steps), "steps_done": counts.get(graph.DONE, 0),
        "credits": round(plan.get("planning_credits", 0.0) + sum(s.get("credits", 0.0) for s in steps), 4),
        "max_credits": float(plan.get("max_credits") or 0.0),
        "updated_at": plan["updated_at"],
    }


def _detail(plan: dict[str, Any], engine: Engine) -> dict[str, Any]:
    steps = plan.get("steps", [])
    stage = graph.stages(steps) if steps else {}
    summary = _summary(plan)
    out = dict(plan)
    out["busy"] = engine.busy(plan["id"])
    out["results_dir"] = str(engine.results_dir(plan["id"]))
    out["summary"] = summary
    out["steps"] = [dict(s, stage=stage.get(s["id"], 1)) for s in steps]
    out["credits"] = {
        "planning": round(plan.get("planning_credits", 0.0), 4),
        "steps": round(sum(s.get("credits", 0.0) for s in steps), 4),
        "total": summary["credits"],
    }
    return out


def _settings_payload(data_dir) -> dict[str, Any]:  # noqa: ANN001
    return {
        "settings": settings.load(data_dir),
        "prompts": {name: {"text": prompts.get(data_dir, name),
                           "default": name in prompts.DEFAULTS and prompts.DEFAULTS[name] == prompts.get(data_dir, name)}
                    for name in prompts.NAMES},
    }


def _wrap(ctx: Any, fn):  # noqa: ANN001, ANN201
    """Turn store, plan and gateway errors into JSON answers."""
    async def handler(request: web.Request, route_ctx: Any) -> web.Response:
        try:
            return await fn(request, route_ctx)
        except VersionConflict as exc:
            return _err(409, str(exc), "version_conflict")
        except StoreError as exc:
            status = 404 if str(exc).startswith("no plan") else 400
            return _err(status, str(exc), "invalid")
        except (graph.PlanError, KeyError, ValueError) as exc:
            return _err(400, str(exc), "invalid")
        except GatewayError as exc:
            ctx.logger.info("task-dashboard: plan gateway call failed: %s", exc.code)
            return _err(502, str(exc), exc.code or "gateway")
    return handler


def plan_routes(ctx: Any) -> list[AppRoute]:  # noqa: ANN401 - host contract (ctx from the gateway)
    engine = engine_for(ctx)
    store: PlanStore = engine.store
    data_dir = ctx.data_dir

    async def list_plans(request: web.Request, _c: Any) -> web.Response:
        return _json({"plans": [_summary(p) for p in store.list()]})

    async def create_plan(request: web.Request, _c: Any) -> web.Response:
        body = await _body(request)
        plan = store.create(title=str(body.get("title") or ""), request=str(body.get("request") or ""),
                            project=str(body.get("project") or ""), use_obsidian=bool(body.get("use_obsidian", True)))
        if "max_credits" in body:
            plan = store.update(plan["id"], plan["version"], {"max_credits": _credit_limit(body.get("max_credits"))})
        return _json(_detail(plan, engine), 201)

    async def get_plan(request: web.Request, _c: Any) -> web.Response:
        return _json(_detail(store.get(request.match_info["plan_id"]), engine))

    async def update_plan(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        body = await _body(request)
        if engine.busy(pid):
            raise StoreError("the plan is running; stop it before editing")
        patch: dict[str, Any] = {}
        if "title" in body:
            title = str(body["title"]).strip()[:200]
            if not title:
                raise StoreError("title is required")
            patch["title"] = title
        if "request" in body:
            patch["request"] = str(body["request"]).strip()[:20000]
        if "project" in body:
            patch["project"] = norm_project(str(body["project"]))
        if "use_obsidian" in body:
            patch["use_obsidian"] = bool(body["use_obsidian"])
        if "max_credits" in body:
            patch["max_credits"] = _credit_limit(body["max_credits"])
        if "steps" in body:
            patch["steps"] = graph.normalize(body["steps"])
        plan = store.update(pid, int(body.get("version") or 0), patch)
        return _json(_detail(plan, engine))

    async def delete_plan(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        if engine.busy(pid):
            raise StoreError("the plan is running; stop it first")
        store.delete(pid)
        engine.forget(pid)
        return _json({"ok": True})

    async def plan_it(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        engine.start_planning(pid)
        return _json(_detail(store.get(pid), engine), 202)

    async def run_it(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        engine.start_run(pid)
        return _json(_detail(store.get(pid), engine), 202)

    async def cancel_it(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        await engine.cancel(pid)
        return _json(_detail(store.get(pid), engine), 202)

    async def retry_step(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        engine.start_retry(pid, request.match_info["step_id"])
        return _json(_detail(store.get(pid), engine), 202)

    async def confirm_step_it(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        engine.confirm_step(pid, request.match_info["step_id"])
        return _json(_detail(store.get(pid), engine), 202)

    async def recheck_step_it(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        engine.start_recheck(pid, request.match_info["step_id"])
        return _json(_detail(store.get(pid), engine), 202)

    async def analyze_it(request: web.Request, _c: Any) -> web.Response:
        pid = request.match_info["plan_id"]
        key = await engine.open_analysis(pid)
        return _json({"session": key, "url": f"/chat?sid={key}"}, 201)

    async def get_settings(request: web.Request, _c: Any) -> web.Response:
        return _json(_settings_payload(data_dir))

    async def put_settings(request: web.Request, _c: Any) -> web.Response:
        body = await _body(request)
        settings.save(data_dir, body)
        return _json(_settings_payload(data_dir))

    async def put_prompt(request: web.Request, _c: Any) -> web.Response:
        name = request.match_info["name"]
        if name not in prompts.NAMES:
            raise StoreError(f"unknown prompt {name}")
        body = await _body(request)
        if body.get("reset"):
            prompts.reset(data_dir, name)
        else:
            prompts.put(data_dir, name, str(body.get("text") or ""))
        return _json(_settings_payload(data_dir))

    p = BASE + "/plans"
    return [
        AppRoute("GET", p, _wrap(ctx, list_plans)),
        AppRoute("POST", p, _wrap(ctx, create_plan)),
        AppRoute("GET", p + "/{plan_id}", _wrap(ctx, get_plan)),
        AppRoute("PUT", p + "/{plan_id}", _wrap(ctx, update_plan)),
        AppRoute("DELETE", p + "/{plan_id}", _wrap(ctx, delete_plan)),
        AppRoute("POST", p + "/{plan_id}/plan", _wrap(ctx, plan_it)),
        AppRoute("POST", p + "/{plan_id}/run", _wrap(ctx, run_it)),
        AppRoute("POST", p + "/{plan_id}/cancel", _wrap(ctx, cancel_it)),
        AppRoute("POST", p + "/{plan_id}/steps/{step_id}/retry", _wrap(ctx, retry_step)),
        AppRoute("POST", p + "/{plan_id}/steps/{step_id}/confirm", _wrap(ctx, confirm_step_it)),
        AppRoute("POST", p + "/{plan_id}/steps/{step_id}/recheck", _wrap(ctx, recheck_step_it)),
        AppRoute("POST", p + "/{plan_id}/analyze", _wrap(ctx, analyze_it)),
        AppRoute("GET", BASE + "/settings", _wrap(ctx, get_settings)),
        AppRoute("PUT", BASE + "/settings", _wrap(ctx, put_settings)),
        AppRoute("PUT", BASE + "/prompts/{name}", _wrap(ctx, put_prompt)),
    ]
