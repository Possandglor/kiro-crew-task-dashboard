"""Text sent to Kiro sessions: the draft-generation prompt and the launch message."""

from __future__ import annotations

import json
import os
from pathlib import Path

CLI = str(Path(__file__).resolve().parent.parent / "cli" / "todo.py")
DATA_DIR = Path(os.environ.get("TODO_DATA_DIR") or "~/.kiro/crew/apps/task-dashboard/data").expanduser()


def summary_dir() -> Path:
    """Where the end-of-session summary file goes.

    Set `summary_dir` in <data dir>/settings.json to point it anywhere (for example an Obsidian folder).
    Default: <data dir>/summaries. The agent writes a plain file, so no MCP server or extra approval is needed.
    """
    try:
        configured = json.loads((DATA_DIR / "settings.json").read_text(encoding="utf-8")).get("summary_dir")
    except (OSError, ValueError, AttributeError):
        configured = None
    return Path(configured).expanduser() if isinstance(configured, str) and configured else DATA_DIR / "summaries"


def draft_prompt(todo: dict, source_summary: str = "") -> str:
    parts = [
        "Ты пишешь описание задачи для todo-панели. Ответь ТОЛЬКО текстом описания в Markdown, без вступления.",
        "Структура: ## Цель, ## Контекст, ## Критерий готовности, ## Ссылки (если есть).",
        "Не выдумывай факты, которых нет во входных данных; если чего-то не хватает, пиши «уточнить».",
        "",
        f"Заголовок: {todo['title']}",
        f"Проект (папка): {todo.get('project') or '—'}",
        f"Jira: {todo.get('jira_key') or '—'}",
        f"Короткий текст от пользователя: {todo.get('description') or todo.get('draft_description') or '—'}",
    ]
    if source_summary:
        parts += ["", "Саммари исходной сессии (контекст):", source_summary]
    return "\n".join(parts)


def launch_message(todo: dict) -> str:
    return "\n".join([
        "Это длинная рабочая сессия. Контекст может потеряться, поэтому:",
        f"  1) В начале перечитай задачу: python3 {CLI} show {todo['id']}",
        f"  2) После каждого значимого этапа записывай заметку: python3 {CLI} note {todo['id']} --text \"<что сделано>\"",

        f"Тудушка {todo['id']}: {todo['title']}",
        f"Проект: {todo.get('project') or '—'}   Jira: {todo.get('jira_key') or '—'}",
        "",
        "Описание задачи (утверждено пользователем):",
        todo.get("description") or "(описания нет)",
        "",
        "Когда задача готова: все пункты «Критерия готовности» из описания выполнены и не осталось вопросов,",
        "которые блокируют результат (или пользователь сам написал, что вопросы закрыты). Тогда выполни:",
        f'  python3 {CLI} done {todo["id"]} --summary "<что сделано, 1-2 предложения>"',
        "",
        "Готовностью не считается:",
        "- ожидание ответа или данных от человека: вызови block и перечисли вопросы в причине;",
        f'  python3 {CLI} block {todo["id"]} --reason "Ждём от пользователя: <вопросы списком>"',
        "- часть работы сделана, остальное в процессе: оставь статус как есть и запиши заметку с прогрессом.",
        "Не закрывай задачу done, если в итоге остаются открытые вопросы: они должны быть в блокере или в заметке.",
        "",
        "Если по ходу выяснилась самостоятельная работа, которая не входит в эту задачу (например, отдельная проверка",
        "по открытому вопросу), не расширяй эту задачу: создай новую в том же проекте.",
        f'  1) python3 {CLI} similar --title "<заголовок>" --project "{todo.get("project") or ""}"',
        f'  2) если похожего нет: python3 {CLI} add --title "<заголовок>" --text "<что нужно сделать; продолжение {todo["id"]}>" --project "<тот же путь проекта>"',
        "",
        "Затем запиши саммари сессии файлом, без подтверждения и без MCP: "
        f"{summary_dir()}/<дата YYYY-MM-DD> - <заголовок тудушки>.md "
        "(создай папку, если её нет). Содержимое: заголовок, статус, итог, ссылка на задачу.",
    ])
