"""Project playbook: standards and output format in the first message, the default trust, the path check."""

import asyncio
import json
import logging
import sys
import types
from collections import namedtuple
from pathlib import Path
from types import SimpleNamespace

import pytest

from backend import launcher, prompts, settings
from backend.store import StoreError, TodoStore


def _routes_module():
    """backend.routes imports the gateway host module; outside the gateway a stand-in is used."""
    try:
        import kiro_crew.apps.route_registry  # noqa: F401
    except ImportError:
        registry = types.ModuleType("kiro_crew.apps.route_registry")
        registry.AppRoute = namedtuple("AppRoute", "method path handler")
        sys.modules.setdefault("kiro_crew", types.ModuleType("kiro_crew"))
        sys.modules.setdefault("kiro_crew.apps", types.ModuleType("kiro_crew.apps"))
        sys.modules.setdefault("kiro_crew.apps.route_registry", registry)
    from backend import routes
    return routes


routes = _routes_module()
FIXTURE = Path(__file__).parent / "fixtures" / "launch_message_baseline.json"
PLAYBOOK = {"standards": ["Довідники/Стандарти/Розробка/03 Тестування.md", "Довідники/Git.md"],
            "output_template": "## Результат\n- статус\n- що зроблено", "default_trust": None, "mcp_allowed": ["jira"]}
TODO = {"id": "td_7", "title": "Fix login", "description": "## Goal\nFix it", "project": "/work/demo-project",
        "jira_key": "DEMO-1"}


@pytest.fixture
def cfg(tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "DATA_DIR", tmp_path / "data")
    monkeypatch.setattr(settings, "FILE", tmp_path / "data" / "settings.json")
    monkeypatch.setattr(prompts, "CLI", "/CLI/todo.py")  # the same values as the baseline fixture
    monkeypatch.setattr(prompts, "summary_dir", lambda: Path("/SUMMARIES"))
    return tmp_path


def test_project_without_playbook_gets_the_same_first_message(cfg):
    """Regression: the launch message of a project without a playbook is byte-identical to the one before playbooks."""
    data = json.loads(FIXTURE.read_text(encoding="utf-8"))
    assert data["cli"] == prompts.CLI and data["summaries"] == str(prompts.summary_dir())
    for case in data["cases"]:
        todo = {**data["todo"], "project": case["project"]}
        wt = tuple(case["worktree"]) if case["worktree"] else None
        for playbook in (None, {}):
            msg = prompts.launch_message(todo, lang=case["lang"], worktree=wt, previous=case["previous"], playbook=playbook)
            assert msg == case["text"], (case["lang"], case["project"], wt, case["previous"] is not None)


class FakeGw:
    def __init__(self):
        self.calls, self.sent = [], []

    async def folders(self):
        return []

    async def create_folder(self, name, project_dir=None):
        return {"id": "f1"}

    async def create_slot(self, *, name, title, folder_id):
        return {"key": "slot-1"}

    async def set_project(self, key, project):
        pass

    async def trust(self, key):
        self.calls.append("trust")

    async def send(self, key, message, send_id):
        self.sent.append(message)


@pytest.mark.asyncio
async def test_launch_without_playbook_sends_the_plain_message(cfg, tmp_path):
    gw = FakeGw()
    todo = {**TODO, "project": str(tmp_path)}
    await launcher.launch(gw, todo)
    assert gw.calls == ["trust"]
    assert gw.sent == [prompts.launch_message({**todo})]


def test_playbook_block_follows_the_description(cfg):
    msg = prompts.launch_message(TODO, lang="en", playbook=PLAYBOOK)
    assert "Standards:\n- Довідники/Стандарти/Розробка/03 Тестування.md\n- Довідники/Git.md" in msg
    assert "Response format:\n## Результат\n- статус\n- що зроблено" in msg
    assert msg.index("## Goal") < msg.index("Standards:") < msg.index("Response format:") < msg.index("The task is ready")


def test_playbook_headings_are_localised(cfg):
    uk = prompts.launch_message(TODO, lang="uk", playbook=PLAYBOOK)
    ru = prompts.launch_message(TODO, lang="ru", playbook=PLAYBOOK)
    assert "Стандарти:\n- Довідники" in uk and "Формат відповіді:\n## Результат" in uk
    assert "Стандарты:\n- Довідники" in ru and "Формат ответа:\n## Результат" in ru


def test_long_format_is_kept_in_a_file_and_referred_to(cfg):
    long_pb = {**PLAYBOOK, "output_template": "x" * 3990}
    msg = prompts.launch_message(TODO, lang="en", playbook=long_pb)
    path = prompts.playbook_file(TODO["project"])
    assert prompts.playbook_too_long(long_pb, "en")
    assert f"Response format is in the file: {path}" in msg
    assert "x" * 100 not in msg
    assert "Standards:" in msg  # the standards are still listed
    assert str(path).startswith(str(cfg / "data" / "playbooks"))


def test_format_at_the_limit_stays_inline(cfg):
    short_pb = {**PLAYBOOK, "output_template": "y" * 100}
    assert not prompts.playbook_too_long(short_pb, "en")
    assert "y" * 100 in prompts.launch_message(TODO, lang="en", playbook=short_pb)


def test_format_file_follows_the_saved_template(cfg):
    proj = "/work/demo-project"
    routes._sync_playbook_file(proj, {**PLAYBOOK, "output_template": "abc"})
    assert prompts.playbook_file(proj).read_text(encoding="utf-8") == "abc"
    routes._sync_playbook_file(proj, None)
    assert not prompts.playbook_file(proj).exists()


def test_path_check_reports_existing_and_missing_notes(cfg, tmp_path):
    vault = tmp_path / "vault"
    (vault / "Довідники").mkdir(parents=True)
    (vault / "Довідники" / "Git.md").write_text("x", encoding="utf-8")
    settings.save({"vault_path": str(vault)})
    out = routes._vault_check(["Довідники/Git.md", "Довідники/Missing.md"])
    assert out["vault_ok"] is True
    assert out["paths"] == [{"path": "Довідники/Git.md", "exists": True},
                            {"path": "Довідники/Missing.md", "exists": False}]


@pytest.mark.asyncio
async def test_missing_path_is_a_warning_on_save(cfg, tmp_path):
    vault = tmp_path / "vault"
    vault.mkdir()
    settings.save({"vault_path": str(vault)})
    warnings = await routes._playbook_warnings({**PLAYBOOK, "standards": ["nope.md"]})
    assert warnings == [{"code": "missing_path", "path": "nope.md"}]


def test_vault_path_must_be_an_existing_folder_and_defaults_to_notes(cfg, tmp_path):
    assert str(settings.vault_path()) == str(Path("~/Notes").expanduser())
    with pytest.raises(ValueError):
        settings.save({"vault_path": str(tmp_path / "no-such-folder")})
    settings.save({"vault_path": str(tmp_path)})
    assert settings.vault_path() == tmp_path


@pytest.mark.parametrize("task_trust, default, expected", [
    (False, True, False),   # the task's own key wins over the playbook
    (True, False, True),    # ... in both directions
    (None, False, False),   # key not set: the playbook default
    (None, True, True),
    (None, None, True),     # playbook without a default, or no playbook: on
])
def test_effective_trust_rules(task_trust, default, expected):
    playbook = {"default_trust": default} if default is not None else {}
    assert launcher.effective_trust({"trust": task_trust}, playbook) is expected


def test_effective_trust_without_playbook_is_on():
    assert launcher.effective_trust({}) is True
    assert launcher.effective_trust({"trust": None}, None) is True


@pytest.mark.asyncio
async def test_launch_takes_the_playbook_default_and_its_standards(cfg, tmp_path):
    gw = FakeGw()
    todo = {**TODO, "project": str(tmp_path), "trust": None}
    await launcher.launch(gw, todo, playbook={**PLAYBOOK, "default_trust": False})
    assert gw.calls == []  # trust is off: the session waits for approvals
    assert "Standards:" in gw.sent[0] and "Response format:" in gw.sent[0]


def test_store_keeps_a_valid_playbook_and_refuses_bad_ones(tmp_path):
    st = TodoStore(tmp_path)
    st.add_project("/p/a", "Alpha")
    st.update_project("/p/a", playbook=PLAYBOOK)
    assert st.playbook("/p/a")["standards"] == PLAYBOOK["standards"]
    assert st.project_index()[0]["playbook"]["mcp_allowed"] == ["jira"]
    with pytest.raises(StoreError):
        st.update_project("/p/a", playbook={**PLAYBOOK, "output_template": "x" * 4001})
    with pytest.raises(StoreError):
        st.update_project("/p/a", playbook={**PLAYBOOK, "default_trust": "yes"})
    st.update_project("/p/a", playbook=None)
    assert st.playbook("/p/a") is None


def test_task_trust_is_inherited_until_set(tmp_path):
    st = TodoStore(tmp_path)
    todo = st.add(title="t")
    assert todo["trust"] is None
    assert st.update(todo["id"], todo["version"], trust=True)["trust"] is True


def _call(data_dir, method, path, query=None, body=None):
    ctx = SimpleNamespace(data_dir=data_dir, logger=logging.getLogger("playbook-test"), app_token=None)
    handler = next(r for r in routes.register_routes(ctx) if r.method == method and r.path == path).handler
    raw = json.dumps(body).encode() if body is not None else b""

    async def read():
        return raw
    request = SimpleNamespace(query=query or {}, match_info={}, read=read)
    response = asyncio.run(handler(request, ctx))
    return response.status, json.loads(response.body)


def test_check_route_flags_existing_and_missing_paths(cfg, tmp_path):
    vault = tmp_path / "vault"
    vault.mkdir()
    (vault / "Git.md").write_text("x", encoding="utf-8")
    settings.save({"vault_path": str(vault)})
    status, out = _call(cfg / "data", "POST", "/projects/playbook/check", body={"standards": ["Git.md", "No.md"]})
    assert status == 200 and out["vault_ok"] is True
    assert out["paths"] == [{"path": "Git.md", "exists": True}, {"path": "No.md", "exists": False}]
    assert _call(cfg / "data", "POST", "/projects/playbook/check", body={"standards": "Git.md"})[0] == 400


def test_saving_a_playbook_writes_the_format_file_and_warns_about_missing_notes(cfg, tmp_path):
    vault = tmp_path / "vault"
    vault.mkdir()
    settings.save({"vault_path": str(vault)})
    project = tmp_path / "demo"
    TodoStore(cfg / "data").add_project(str(project), "Demo")
    status, out = _call(cfg / "data", "PATCH", "/projects", query={"path": str(project)},
                        body={"playbook": {**PLAYBOOK, "standards": ["No.md"]}})
    assert status == 200 and out["name"] == "Demo"
    assert {"code": "missing_path", "path": "No.md"} in out["warnings"]
    assert prompts.playbook_file(str(project)).read_text(encoding="utf-8") == PLAYBOOK["output_template"]
    status, out = _call(cfg / "data", "PATCH", "/projects", query={"path": str(project)}, body={"playbook": None})
    assert status == 200 and out["playbook"] is None
    assert not prompts.playbook_file(str(project)).exists()
