import asyncio
import json
from pathlib import Path

import pytest

from backend.plans import engine as eng
from backend.plans.engine import Engine
from backend.gateway import GatewayError
from backend.plans.store import StoreError


class FakeGateway:
    """Stands in for the gateway. Each send finishes after a short delay; ``responder(key, text)`` decides the reply
    or raises GatewayError. Tracks how many sessions were busy at the same time."""

    def __init__(self, responder):
        self.responder = responder
        self.slots_made: list[str] = []
        self.msgs: dict[str, list[dict]] = {}
        self.busy: dict[str, bool] = {}
        self.active = 0
        self.max_active = 0
        self.started: list[str] = []  # step ids in the order their sessions started
        self.projects: dict[str, str] = {}
        self.folder_list: list[dict] = []
        self.app_folders: set[str] = set()
        self.modes: dict[str, str] = {}
        self.deleted: list[str] = []
        self.slot_folders: dict[str, str] = {}
        self.stopped: list[str] = []

    async def folders(self):
        return list(self.folder_list)

    async def create_folder(self, name, project_dir=None, parent_id=None):
        # Same rule as Kiro Crew: an app may nest only under folders it created itself.
        if parent_id and parent_id not in self.app_folders:
            from backend.gateway import GatewayError as GE
            raise GE(403, "cannot create a folder inside one this app does not own", "folder_not_owned")
        f = {"id": f"f{len(self.folder_list) + 1}", "name": name, "project_dir": project_dir or "",
             "parent_id": parent_id or ""}
        self.folder_list.append(f)
        self.app_folders.add(f["id"])
        return f

    async def create_slot(self, *, name, title, folder_id, memory_mode="persistent"):
        self.slots_made.append(name)
        self.modes[name] = memory_mode
        self.slot_folders[name] = folder_id
        return {"key": name, "title": title}

    async def set_project(self, key, project):
        self.projects[key] = project

    async def trust(self, key):
        return None

    async def send(self, key, message, send_id):
        self.started.append(message)
        self.busy[key] = True
        self.active += 1
        self.max_active = max(self.max_active, self.active)
        self.msgs.setdefault(key, []).append({"role": "user", "content": message, "meta": {"sendId": send_id}})
        asyncio.get_running_loop().create_task(self._finish(key, message))

    async def _finish(self, key, message):
        await asyncio.sleep(0.03)
        try:
            reply = self.responder(key, message)
            self.msgs[key].append({"role": "assistant", "content": reply})
        except GatewayError as exc:
            self.msgs[key].append({"role": "error", "content": str(exc)})
        self.busy[key] = False
        self.active -= 1

    async def slots(self):
        return [{"key": k, "running": v} for k, v in self.busy.items()]

    async def messages(self, key, limit=200):
        return list(self.msgs.get(key, []))

    async def delete_slot(self, key):
        self.deleted.append(key)
        self.msgs.pop(key, None)

    async def stop(self, key):
        self.stopped.append(key)


@pytest.fixture(autouse=True)
def fast(monkeypatch):
    monkeypatch.setattr(eng, "POLL_S", 0.005)
    monkeypatch.setattr(eng, "USAGE_FLUSH_S", 0.001)


def _project(tmp_path: Path) -> str:
    p = tmp_path / "proj"
    p.mkdir(exist_ok=True)
    return str(p)


def _settings(data_dir: Path, **kw):
    data_dir.mkdir(parents=True, exist_ok=True)
    base = {"max_parallel": 2, "retries": 1, "step_timeout_s": 60, "obsidian_path": "~/Notes"}
    base.update(kw)
    (data_dir / "plan-settings.json").write_text(json.dumps(base), encoding="utf-8")


PLAN_JSON = json.dumps({"steps": [
    {"id": "a", "title": "A", "description": "do a", "depends_on": []},
    {"id": "b", "title": "B", "description": "do b", "depends_on": []},
    {"id": "c", "title": "C", "description": "do c", "depends_on": ["a", "b"]},
]})


async def _wait_idle(engine: Engine, pid: str):
    for _ in range(2000):
        if not engine.busy(pid):
            return
        await asyncio.sleep(0.005)
    raise AssertionError("engine did not finish")


@pytest.mark.asyncio
async def test_planning_stores_validated_steps(tmp_path):
    data = tmp_path / "data"
    _settings(data)
    gw = FakeGateway(lambda key, msg: f"Вот план:\n```json\n{PLAN_JSON}\n```")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="сделай", project=_project(tmp_path), use_obsidian=True)
    engine.start_planning(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "ready", saved["error"]
    assert [s["id"] for s in saved["steps"]] == ["a", "b", "c"]
    assert "Obsidian" in gw.started[0] or "obsidian" in gw.started[0].lower()


@pytest.mark.asyncio
async def test_bad_planner_answer_goes_back_to_draft(tmp_path):
    data = tmp_path / "data"
    _settings(data)
    gw = FakeGateway(lambda key, msg: "I cannot plan this")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.start_planning(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "draft"
    assert "JSON" in saved["error"]


@pytest.mark.asyncio
async def test_run_respects_dependencies_and_parallel_limit(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=2)
    gw = FakeGateway(lambda key, msg: "готово: " + msg.split("\n")[0][:20])
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "done", saved["error"]
    assert all(s["status"] == "done" and s["result"] for s in saved["steps"])
    assert gw.max_active == 2  # a and b ran together, c waited for both
    c_prompt = next(m for m in gw.started if "Шаг c." in m)
    assert "### a. A" in c_prompt and "### b. B" in c_prompt  # dependency results are passed on


@pytest.mark.asyncio
async def test_failed_step_is_retried_then_dependents_skipped(tmp_path):
    data = tmp_path / "data"
    _settings(data, retries=1)

    def responder(key, msg):
        if "Шаг a." in msg:
            raise GatewayError(0, "boom", "session_error")
        return "ok"

    gw = FakeGateway(responder)
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = {s["id"]: s for s in engine.store.get(plan["id"])["steps"]}
    assert saved["a"]["status"] == "failed" and saved["a"]["attempts"] == 2
    assert "boom" in saved["a"]["error"]
    assert saved["c"]["status"] == "skipped"
    assert saved["b"]["status"] == "done"
    assert engine.store.get(plan["id"])["status"] == "failed"
    assert any("Предыдущая попытка не удалась" in m and "boom" in m for m in gw.started)


@pytest.mark.asyncio
async def test_rerun_after_fix_only_redoes_unfinished_steps(tmp_path):
    data = tmp_path / "data"
    _settings(data, retries=0)
    fail = {"on": True}

    def responder(key, msg):
        if "Шаг a." in msg and fail["on"]:
            raise GatewayError(0, "boom", "session_error")
        return "ok"

    gw = FakeGateway(responder)
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    fail["on"] = False
    before = len(gw.started)
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    assert engine.store.get(plan["id"])["status"] == "done"
    new_prompts = gw.started[before:]
    assert len(new_prompts) == 2  # a and c; b was already done and is not repeated
    assert not any("Шаг b." in m for m in new_prompts)


@pytest.mark.asyncio
async def test_cancel_marks_running_steps(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await asyncio.sleep(0.01)
    await engine.cancel(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "cancelled"
    assert all(s["status"] in ("cancelled", "pending", "done") for s in saved["steps"])
    assert gw.stopped, "the running session must receive Stop"


@pytest.mark.asyncio
async def test_retry_step_reruns_it_and_its_dependents(tmp_path):
    data = tmp_path / "data"
    _settings(data, retries=0)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    steps = eng.graph.normalize(json.loads(PLAN_JSON)["steps"])
    for s in steps:
        s["status"] = "done"
    steps[2]["status"] = "skipped"  # c depends on a and b
    engine.store.update(plan["id"], 1, {"steps": steps, "status": "failed"})
    steps_now = engine.store.get(plan["id"])["steps"]
    steps_now[0]["status"] = "failed"  # a is not done, so c (which needs a) cannot be retried yet
    engine.store.update(plan["id"], engine.store.get(plan["id"])["version"], {"steps": steps_now})
    with pytest.raises(StoreError, match="first finish"):
        engine.start_retry(plan["id"], "c")
    steps_now = engine.store.get(plan["id"])["steps"]
    steps_now[0]["status"] = "done"
    engine.store.update(plan["id"], engine.store.get(plan["id"])["version"], {"steps": steps_now})
    engine.start_retry(plan["id"], "b")
    await _wait_idle(engine, plan["id"])
    saved = {s["id"]: s for s in engine.store.get(plan["id"])["steps"]}
    assert saved["a"]["status"] == "done" and saved["b"]["status"] == "done"
    assert saved["c"]["status"] == "done"
    assert len(gw.started) == 2  # b and its dependent c


@pytest.mark.asyncio
async def test_forget_removes_result_files(tmp_path):
    data = tmp_path / "data"
    _settings(data)
    engine = Engine(data, FakeGateway(lambda k, m: "ok"), home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    d = engine.results_dir(plan["id"])
    d.mkdir(parents=True)
    (d / "report.md").write_text("x", encoding="utf-8")
    engine.forget(plan["id"])
    assert not d.exists()


@pytest.mark.asyncio
async def test_folder_is_recreated_once_when_gateway_no_longer_has_it(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=1)
    project = _project(tmp_path)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    engine._save_root_map({project: "gone"})  # a folder id from earlier, deleted by the person
    real_create_slot = gw.create_slot

    async def create_slot(**kw):
        if kw["folder_id"] == "gone":
            raise GatewayError(404, "folder not found", "not_found")
        return await real_create_slot(**kw)
    gw.create_slot = create_slot
    key = await engine._open_session(project, "flow-x", "x", "persistent")
    assert key in gw.slots_made
    assert engine._root_map()[project] != "gone"


@pytest.mark.asyncio
async def test_parallel_steps_share_one_folder(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=3)
    project = _project(tmp_path)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    keys = await asyncio.gather(*(engine._open_session(project, f"n{i}", "t", "persistent") for i in range(4)))
    assert len(keys) == 4
    assert len(gw.folder_list) == 1  # the lock stops parallel steps from each creating a folder
    assert len(set(gw.slot_folders.values())) == 1


def test_parse_plan_json_takes_the_last_block_and_ignores_prose_braces():
    text = ('Пример: ```json\n{"steps": [{"title": "old"}]}\n``` и ещё {скобки}.\n'
            'Итог:\n```json\n' + PLAN_JSON + '\n```\nСпасибо {всё}')
    steps = eng.parse_plan_json(text)
    assert [s["id"] for s in steps] == ["a", "b", "c"]


def test_parse_plan_json_reports_missing_plan():
    with pytest.raises(eng.PlanParseError, match="JSON"):
        eng.parse_plan_json("```json\n{\"other\": 1}\n```")


@pytest.mark.asyncio
async def test_recover_makes_running_plan_resumable(tmp_path):
    data = tmp_path / "data"
    _settings(data)
    engine = Engine(data, FakeGateway(lambda k, m: "ok"), home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "running"})
    engine.store.mutate(plan["id"], lambda p: p["steps"][0].update(status="running"))
    engine.recover()
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "interrupted"
    assert saved["steps"][0]["status"] == "pending"


@pytest.mark.asyncio
async def test_run_without_steps_is_refused(tmp_path):
    data = tmp_path / "data"
    _settings(data)
    engine = Engine(data, FakeGateway(lambda k, m: "ok"), home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    with pytest.raises(StoreError, match="no steps"):
        engine.start_run(plan["id"])


@pytest.mark.asyncio
async def test_sessions_go_to_one_project_folder_owned_by_app(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=3)
    project = _project(tmp_path)
    gw = FakeGateway(lambda key, msg: "ok")
    # The person's own folder for the project exists; the app must not nest into it.
    gw.folder_list.append({"id": "person", "name": "proj", "project_dir": project, "parent_id": ""})
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="Лямбды", request="x", project=project, use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    root = next(f for f in gw.folder_list if f["id"] in gw.app_folders and f["name"] == "План · proj")
    assert root["id"] != "person"
    assert not [f for f in gw.folder_list if f["parent_id"]]  # no sub-folders
    assert gw.slot_folders and set(gw.slot_folders.values()) == {root["id"]}


@pytest.mark.asyncio
async def test_folder_ids_are_reused_even_if_folder_list_is_empty(tmp_path):
    """The folder list may not show folders the app just made; the app must not create copies per step."""
    data = tmp_path / "data"
    _settings(data, max_parallel=3)
    project = _project(tmp_path)
    gw = FakeGateway(lambda key, msg: "ok")
    gw.folders = lambda: _async([])  # the list shows nothing
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="Лямбды", request="x", project=project, use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    roots = [f for f in gw.folder_list if not f["parent_id"]]
    assert len(roots) == 1 and not [f for f in gw.folder_list if f["parent_id"]]
    assert set(gw.slot_folders.values()) == {roots[0]["id"]}


async def _async(value):
    return value


@pytest.mark.asyncio
async def test_temporary_sessions_are_deleted_and_credits_still_counted(tmp_path, monkeypatch):
    data = tmp_path / "data"
    _settings(data, max_parallel=2, temporary_sessions=True)
    home = tmp_path / "home"
    shard = home / "usage" / "tokens"
    shard.mkdir(parents=True)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=home)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})

    # Each step's turn lands in the journal with its session key, as Kiro Crew writes it.
    orig_finish = gw._finish

    async def finish_and_log(key, message):
        await orig_finish(key, message)
        from datetime import date
        with open(shard / f"{date.today().isoformat()}.jsonl", "a", encoding="utf-8") as fh:
            fh.write(json.dumps({"_type": "tokens", "slot": key, "credits": 0.25}) + "\n")
    gw._finish = finish_and_log

    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    saved = engine.store.get(plan["id"])
    assert saved["status"] == "done"
    assert set(gw.modes.values()) == {"temporary"}
    assert sorted(gw.deleted) == sorted(gw.slots_made)  # every session removed after its answer
    assert round(sum(s["credits"] for s in saved["steps"]), 3) == round(0.25 * 3, 3)  # still counted


@pytest.mark.asyncio
async def test_persistent_sessions_when_setting_is_off(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=3, temporary_sessions=False)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="t", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    assert set(gw.modes.values()) == {"persistent"}
    assert gw.deleted == []


@pytest.mark.asyncio
async def test_results_are_written_to_files_per_step_and_report(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=2)
    gw = FakeGateway(lambda key, msg: "итог шага " + msg.split("Шаг ")[1][:1])
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="Лямбды", request="x", project=_project(tmp_path), use_obsidian=False)
    engine.store.update(plan["id"], 1, {"steps": eng.graph.normalize(json.loads(PLAN_JSON)["steps"]), "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    d = engine.results_dir(plan["id"])
    names = sorted(p.name for p in d.iterdir())
    assert "report.md" in names and len([n for n in names if n[0] in "abc"]) == 3
    step_c = (d / "c-C.md").read_text(encoding="utf-8")
    assert "итог шага c" in step_c and "№c. C" in step_c and "Зависит от" in step_c
    report = (d / "report.md").read_text(encoding="utf-8")
    assert "Отчёт: Лямбды" in report and "[готово]" in report and "(c-C.md)" in report


@pytest.mark.asyncio
async def test_analysis_opens_persistent_session_with_results_path_and_checks(tmp_path):
    data = tmp_path / "data"
    _settings(data, max_parallel=2)
    gw = FakeGateway(lambda key, msg: "ok")
    engine = Engine(data, gw, home=tmp_path)
    plan = engine.store.create(title="Лямбды", request="x", project=_project(tmp_path), use_obsidian=False)
    steps = eng.graph.normalize(json.loads(PLAN_JSON)["steps"])
    steps[0]["check"] = "латентность меньше 2 с"
    engine.store.update(plan["id"], 1, {"steps": steps, "status": "ready"})
    engine.start_run(plan["id"])
    await _wait_idle(engine, plan["id"])
    key = await engine.open_analysis(plan["id"])
    assert gw.modes[key] == "persistent"
    sent = gw.msgs[key][0]["content"]
    assert str(engine.results_dir(plan["id"])) in sent and "латентность меньше 2 с" in sent
    assert engine.store.get(plan["id"])["analysis_sessions"] == [key]
