import pytest

from backend import prompts, settings

TODO = {"id": "td_9", "title": "Задача", "description": "## Цель\nX", "project": "/p", "jira_key": ""}


@pytest.fixture
def cfg(tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "DATA_DIR", tmp_path)
    monkeypatch.setattr(settings, "FILE", tmp_path / "settings.json")
    return tmp_path


def test_default_is_used_without_overrides(cfg):
    assert not prompts.is_custom("launch", "ru")
    assert prompts.template("launch", "ru") == prompts.DEFAULTS["launch"]["ru"]
    assert "python3" in launch_text("ru")


def launch_text(lang):
    return prompts.launch_message(TODO, lang=lang)


def test_custom_template_replaces_default_and_reset_restores_it(cfg):
    custom = "Сделай задачу {id}. Закрой её: python3 {cli} done {id} --summary \"...\"\n{description}"
    prompts.save_template("launch", "ru", custom)
    assert prompts.is_custom("launch", "ru")
    msg = launch_text("ru")
    assert msg.startswith("Сделай задачу td_9.")
    assert "Цель" in msg
    prompts.save_template("launch", "ru", "   ")
    assert not prompts.is_custom("launch", "ru")
    assert "Это длинная рабочая сессия" in launch_text("ru")


def test_launch_template_must_keep_id_and_cli(cfg):
    with pytest.raises(ValueError):
        prompts.save_template("launch", "ru", "только текст {description}")
    with pytest.raises(ValueError):
        prompts.save_template("launch", "ru", "{cli} без идентификатора")
    assert not prompts.is_custom("launch", "ru")


def test_template_length_is_limited(cfg):
    with pytest.raises(ValueError):
        prompts.save_template("draft", "en", "x" * (prompts.MAX_TEMPLATE + 1))


def test_unknown_kind_or_language_is_refused(cfg):
    with pytest.raises(ValueError):
        prompts.save_template("nope", "en", "text")
    with pytest.raises(ValueError):
        prompts.save_template("draft", "de", "text")


def test_draft_template_is_customisable_and_keeps_task_fields(cfg):
    prompts.save_template("draft", "en", "Write it short.")
    text = prompts.draft_prompt(TODO, lang="en")
    assert text.startswith("Write it short.")
    assert "Title: Задача" in text


def test_braces_in_values_are_not_filled_again(cfg):
    todo = dict(TODO, description="пример {dir} и {cli}")
    msg = prompts.launch_message(todo, lang="ru")
    assert "пример {dir} и {cli}" in msg


def test_optional_chain_line_disappears_when_empty(cfg):
    assert "{previous}" not in launch_text("ru")
    assert "{where}" not in launch_text("ru")
    msg = prompts.launch_message(TODO, lang="ru", previous={"title": "Старая", "summary": "итог"})
    assert "Старая" in msg and "итог" in msg
