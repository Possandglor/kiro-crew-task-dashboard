import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "cli"))
import todo as cli  # noqa: E402

from backend.store import StoreError, TodoStore  # noqa: E402


@pytest.fixture
def data(tmp_path, monkeypatch):
    monkeypatch.setenv("TODO_DATA_DIR", str(tmp_path))
    return tmp_path


def approved(data, text="approved text"):
    store = TodoStore(data)
    t = store.add(title="Task", description=text, project=str(data))
    return store, t["id"]


def test_add_with_text_writes_draft_not_approved_description(data, capsys):
    cli.main(["add", "--title", "New", "--text", "from chat", "--project", str(data)])
    t = TodoStore(data).list()[0]
    assert t["description"] == "" and t["draft_description"] == "from chat"


def test_update_text_never_touches_approved_description(data):
    store, tid = approved(data)
    cli.main(["update", tid, "--text", "replacement draft"])
    t = store.get(tid)
    assert t["description"] == "approved text" and t["draft_description"] == "replacement draft"


def test_update_append_adds_to_draft_starting_from_approved_text(data):
    store, tid = approved(data)
    cli.main(["update", tid, "--append", "extra detail"])
    t = store.get(tid)
    assert t["description"] == "approved text"
    assert t["draft_description"] == "approved text\n\nextra detail"


def test_append_grows_existing_draft(data):
    store, tid = approved(data)
    cli.main(["update", tid, "--append", "one"])
    cli.main(["update", tid, "--append", "two"])
    assert store.get(tid)["draft_description"] == "approved text\n\none\n\ntwo"


def test_append_bumps_version_so_a_stale_ui_save_conflicts(data):
    store, tid = approved(data)
    before = store.get(tid)["version"]
    cli.main(["update", tid, "--append", "x"])
    assert store.get(tid)["version"] == before + 1


def test_text_and_append_together_are_refused(data):
    _, tid = approved(data)
    assert cli.main(["update", tid, "--text", "a", "--append", "b"]) != 0
    assert TodoStore(data).get(tid)["draft_description"] == ""


def test_propose_addition_on_missing_task_is_refused(data):
    with pytest.raises(StoreError):
        TodoStore(data).propose_addition("td_nope", 1, "x")


def test_worktree_flag_is_stored_and_editable(data):
    store = TodoStore(data)
    t = store.add(title="W", project=str(data), worktree=True)
    assert t["worktree"] is True
    store.update(t["id"], t["version"], worktree=False)
    assert store.get(t["id"])["worktree"] is False
