import pytest

from backend import launcher
from backend.gateway import GatewayError
from backend.prompts import CLI, launch_message


class FakeGateway:
    def __init__(self, reply="## Цель\nok", fail_status=None):
        self.calls = []
        self.reply = reply
        self.folder_list = []
        self.sent = []
        self.key = "slot-1"

    async def folders(self):
        return list(self.folder_list)

    async def rename_folder(self, folder_id, name):
        self.calls.append(("rename_folder", folder_id, name))
        for f in self.folder_list:
            if f["id"] == folder_id:
                f["name"] = name

    async def create_folder(self, name, project_dir=None):
        self.calls.append(("create_folder", name, project_dir))
        f = {"id": f"f{len(self.calls)}", "name": name, "project_dir": project_dir}
        self.folder_list.append(f)
        return f

    async def create_slot(self, *, name, title, folder_id):
        self.calls.append(("create_slot", folder_id))
        return {"key": self.key}

    async def set_project(self, key, project):
        self.calls.append(("set_project", project))

    async def trust(self, key):
        self.calls.append(("trust", key))

    async def send(self, key, message, send_id):
        self.sent.append((key, message, send_id))
        self.calls.append(("send", send_id))

    async def slots(self):
        return [{"key": self.key, "running": False, "pending_approval": False, "queue_depth": 0}]

    async def messages(self, key, limit=200):
        if not self.sent:
            return []
        _, _, send_id = self.sent[-1]
        return [{"role": "user", "content": "x", "meta": {"sendId": send_id}},
                {"role": "assistant", "content": self.reply}]

    async def delete_slot(self, key):
        self.calls.append(("delete_slot", key))


@pytest.fixture(autouse=True)
def fast_poll(monkeypatch):
    monkeypatch.setattr(launcher, "POLL_S", 0)


@pytest.mark.asyncio
async def test_generate_returns_reply_and_deletes_session():
    gw = FakeGateway(reply="## Цель\nсделать X")
    todo = {"id": "td_1", "title": "X", "description": "коротко", "project": "", "jira_key": ""}
    text = await launcher.generate_draft(gw, todo, source_summary="саммари")
    assert text == "## Цель\nсделать X"
    assert ("delete_slot", "slot-1") in gw.calls


@pytest.mark.asyncio
async def test_generate_deletes_session_even_when_reply_fails():
    gw = FakeGateway()

    async def boom(*a, **k):
        raise GatewayError(0, "timeout", "timeout")

    gw.messages = boom
    todo = {"id": "td_1", "title": "X", "description": "", "project": ""}
    with pytest.raises(GatewayError):
        await launcher.generate_draft(gw, todo)
    assert ("delete_slot", "slot-1") in gw.calls


@pytest.mark.asyncio
async def test_launch_uses_project_folder_trust_and_message(tmp_path):
    gw = FakeGateway()
    todo = {"id": "td_9", "title": "Fix", "description": "approved text", "project": str(tmp_path), "jira_key": "TASK-1"}
    key = await launcher.launch(gw, todo)
    assert key == "slot-1"
    assert ("create_folder", tmp_path.name, str(tmp_path)) in gw.calls
    assert ("set_project", str(tmp_path)) in gw.calls
    assert ("trust", "slot-1") in gw.calls
    _, message, _ = gw.sent[-1]
    assert "approved text" in message and "td_9" in message and CLI in message


@pytest.mark.asyncio
async def test_launch_refuses_without_approved_description(tmp_path):
    gw = FakeGateway()
    with pytest.raises(GatewayError):
        await launcher.launch(gw, {"id": "td_1", "title": "x", "description": "", "project": str(tmp_path)})
    assert gw.calls == []


@pytest.mark.asyncio
async def test_launch_refuses_missing_project_dir(tmp_path):
    gw = FakeGateway()
    with pytest.raises(GatewayError):
        await launcher.launch(gw, {"id": "td_1", "title": "x", "description": "d", "project": str(tmp_path / "nope")})


def test_launch_message_contains_close_commands():
    msg = launch_message({"id": "td_5", "title": "T", "description": "D", "project": "/p", "jira_key": ""})
    assert f"{CLI} done td_5" in msg and f"{CLI} block td_5" in msg


@pytest.mark.asyncio
async def test_standalone_task_launches_in_home_folder():
    from pathlib import Path
    gw = FakeGateway()
    todo = {"id": "td_2", "title": "x", "description": "approved", "project": ""}
    await launcher.launch(gw, todo)
    assert ("set_project", str(Path.home())) in gw.calls
    assert ("create_folder", "Точечные задачи", str(Path.home())) in gw.calls


@pytest.mark.asyncio
async def test_existing_project_folder_is_renamed_to_project_name(tmp_path):
    gw = FakeGateway()
    gw.folder_list = [{"id": "old", "name": tmp_path.name, "project_dir": str(tmp_path), "owner_app": "task-dashboard"}]
    todo = {"id": "td_3", "title": "x", "description": "approved", "project": str(tmp_path)}
    await launcher.launch(gw, todo, "Тест проект")
    assert ("rename_folder", "old", "Тест проект") in gw.calls
    assert not any(c[0] == "create_folder" for c in gw.calls)


@pytest.mark.asyncio
async def test_standalone_folder_does_not_take_a_project_folder_at_home(tmp_path, monkeypatch):
    from pathlib import Path
    home = str(Path.home())
    gw = FakeGateway()
    gw.folder_list = [{"id": "proj", "name": "Тест проект", "project_dir": home}]
    await launcher.launch(gw, {"id": "td_4", "title": "x", "description": "d", "project": ""}, "")
    assert ("rename_folder", "proj", "Точечные задачи") not in gw.calls
    assert ("create_folder", "Точечные задачи", home) in gw.calls


def test_launch_message_asks_for_notes_and_rereading():
    msg = launch_message({"id": "td_7", "title": "T", "description": "D", "project": "/p", "jira_key": ""})
    assert f"{CLI} show td_7" in msg and f"{CLI} note td_7" in msg


def test_launch_message_defines_done_and_waiting_for_human():
    todo = {"id": "td_8", "title": "T", "description": "D", "project": "/p", "jira_key": ""}
    msg = launch_message(todo, lang="ru")
    assert "Критерия готовности" in msg
    assert "Ждём от пользователя" in msg and f"{CLI} block td_8" in msg
    assert f"{CLI} add" in msg and "в том же проекте" in msg


def test_launch_message_language_and_default():
    todo = {"id": "td_9", "title": "T", "description": "D", "project": "/p", "jira_key": ""}
    assert "Definition of done" in launch_message(todo, lang="en")  # English is the default
    assert "Критерия готовности" not in launch_message(todo, lang="en")
    assert "Критерію готовності" in launch_message(todo, lang="uk")
    assert f"{CLI} block td_9" in launch_message(todo, lang="uk")


@pytest.mark.asyncio
async def test_folder_the_person_made_is_not_renamed(tmp_path):
    gw = FakeGateway()
    gw.folder_list = [{"id": "mine", "name": "Zed Helper", "project_dir": str(tmp_path)}]
    todo = {"id": "td_5", "title": "x", "description": "approved", "project": str(tmp_path)}
    await launcher.launch(gw, todo, "Тест проект")
    assert not any(c[0] == "rename_folder" for c in gw.calls)
    assert ("set_project", str(tmp_path)) in gw.calls
