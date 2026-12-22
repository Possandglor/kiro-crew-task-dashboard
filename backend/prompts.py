"""Text sent to Kiro sessions: the draft-generation prompt and the launch message, in the chosen language."""

from __future__ import annotations

import hashlib
import json
import os
import re
import shlex
from pathlib import Path
from typing import Any

from . import settings

CLI = str(Path(__file__).resolve().parent.parent / "cli" / "todo.py")
summary_dir = settings.summary_dir

_DRAFT = {
    "en": {
        "role": "You write a task description for a task dashboard. Reply ONLY with the description text in Markdown, no introduction.",
        "structure": "Structure: ## Goal, ## Context, ## Definition of done, ## Links (if any).",
        "no_invent": "Do not invent facts that are not in the input; if something is missing, write “to clarify”.",
        "title": "Title", "project": "Project (folder)", "jira": "Jira", "short": "Short text from the user",
        "summary": "Summary of the source session (context)", "dash": "—",
        "lang": "Write the whole description in English.",
    },
    "uk": {
        "role": "Ти пишеш опис завдання для дашборда завдань. Відповідай ТІЛЬКИ текстом опису в Markdown, без вступу.",
        "structure": "Структура: ## Мета, ## Контекст, ## Критерій готовності, ## Посилання (якщо є).",
        "no_invent": "Не вигадуй фактів, яких немає у вхідних даних; якщо чогось бракує, пиши «уточнити».",
        "title": "Заголовок", "project": "Проєкт (папка)", "jira": "Jira", "short": "Короткий текст від користувача",
        "summary": "Підсумок вихідної сесії (контекст)", "dash": "—",
        "lang": "Пиши весь опис українською мовою.",
    },
    "ru": {
        "role": "Ты пишешь описание задачи для дашборда задач. Ответь ТОЛЬКО текстом описания в Markdown, без вступления.",
        "structure": "Структура: ## Цель, ## Контекст, ## Критерий готовности, ## Ссылки (если есть).",
        "no_invent": "Не выдумывай фактов, которых нет во входных данных; если чего-то не хватает, пиши «уточнить».",
        "title": "Заголовок", "project": "Проект (папка)", "jira": "Jira", "short": "Короткий текст от пользователя",
        "summary": "Саммари исходной сессии (контекст)", "dash": "—",
        "lang": "Пиши всё описание на русском языке.",
    },
}

_LAUNCH = {
    "en": {
        "long": "This is a long working session. Context can get lost, so:",
        "reread": "  1) At the start, re-read the task: python3 {cli} show {id}",
        "note": "  2) After each significant step, write a note: python3 {cli} note {id} --text \"<what was done>\"",
        "task": "Task {id}: {title}",
        "meta": "Project: {project}   Jira: {jira}",
        "after": "The task before this one in the chain, \"{title}\", is done. Its summary:",
        "worktree": ("This task works in its own git worktree: {path}, branch {branch}. Make every change and commit "
                     "there, on this branch only. Do not switch branches in the main folder {project}."),
        "approved": "Task description (approved by the user):",
        "nodesc": "(no description)",
        "ready": ("The task is ready only when every item of “Definition of done” in the description is met and no open "
                  "question blocks the result (or the user has said the questions are closed). Then run:"),
        "done": "  python3 {cli} done {id} --summary \"<what was done, 1-2 sentences>\"",
        "notready": "Not ready:",
        "waiting": "- waiting for an answer or data from a person: call block and list the questions in the reason:",
        "block": "  python3 {cli} block {id} --reason \"Waiting for the user: <questions as a list>\"",
        "partial": "- part of the work is done and the rest is in progress: leave the status as it is and write a progress note.",
        "nodone": "Do not mark the task done while open questions remain: they belong in the block reason or in a note.",
        "followup": ("If during the work a separate piece of work appeared that is not part of this task (for example, a "
                     "separate check for an open question), do not expand this task: create a new one in the same project."),
        "similar": "  1) python3 {cli} similar --title \"<title>\" --project {project}",
        "add": "  2) if nothing similar: python3 {cli} add --title \"<title>\" --text \"<what needs doing; follow-up of {id}>\" --project \"<same project path>\"",
        "summary": ("Then write the session summary as a plain file, without confirmation and without MCP: "
                    "{dir}/<date YYYY-MM-DD> - {title}.md (create the folder if it does not exist). "
                    "Contents: title, status, summary, link to the task."),
        "standards": "Standards:",
        "format": "Response format:",
        "format_file": "Response format is in the file: {path}",
    },
    "uk": {
        "long": "Це довга робоча сесія. Контекст може загубитися, тому:",
        "reread": "  1) На початку перечитай завдання: python3 {cli} show {id}",
        "note": "  2) Після кожного значущого етапу записуй нотатку: python3 {cli} note {id} --text \"<що зроблено>\"",
        "task": "Завдання {id}: {title}",
        "meta": "Проєкт: {project}   Jira: {jira}",
        "after": "Попереднє завдання ланцюжка, \"{title}\", виконано. Його підсумок:",
        "worktree": ("Це завдання працює у власному git worktree: {path}, гілка {branch}. Усі зміни і коміти роби "
                     "там, лише в цій гілці. Не перемикай гілки в основній папці {project}."),
        "approved": "Опис завдання (затверджений користувачем):",
        "nodesc": "(опису немає)",
        "ready": ("Завдання готове лише тоді, коли виконано всі пункти «Критерію готовності» в описі і жодне відкрите "
                  "питання не блокує результат (або користувач написав, що питання закриті). Тоді виконай:"),
        "done": "  python3 {cli} done {id} --summary \"<що зроблено, 1-2 речення>\"",
        "notready": "Не готово:",
        "waiting": "- чекаєш відповіді або даних від людини: виклич block і перелічи питання в причині:",
        "block": "  python3 {cli} block {id} --reason \"Чекаємо від користувача: <питання списком>\"",
        "partial": "- частина роботи зроблена, решта в процесі: статус не змінюй, запиши нотатку з прогресом.",
        "nodone": "Не став done, поки лишаються відкриті питання: їм місце в причині блокування або в нотатці.",
        "followup": ("Якщо під час роботи з'явилася окрема робота, якої немає в цьому завданні (наприклад, окрема "
                     "перевірка відкритого питання), не розширюй це завдання: створи нове в тому самому проєкті."),
        "similar": "  1) python3 {cli} similar --title \"<заголовок>\" --project {project}",
        "add": "  2) якщо схожого немає: python3 {cli} add --title \"<заголовок>\" --text \"<що зробити; продовження {id}>\" --project \"<той самий шлях проєкту>\"",
        "summary": ("Потім запиши підсумок сесії звичайним файлом, без підтвердження і без MCP: "
                    "{dir}/<дата YYYY-MM-DD> - {title}.md (створи папку, якщо її немає). "
                    "Зміст: заголовок, статус, підсумок, посилання на завдання."),
        "standards": "Стандарти:",
        "format": "Формат відповіді:",
        "format_file": "Формат відповіді у файлі: {path}",
    },
    "ru": {
        "long": "Это длинная рабочая сессия. Контекст может потеряться, поэтому:",
        "reread": "  1) В начале перечитай задачу: python3 {cli} show {id}",
        "note": "  2) После каждого значимого этапа записывай заметку: python3 {cli} note {id} --text \"<что сделано>\"",
        "task": "Тудушка {id}: {title}",
        "meta": "Проект: {project}   Jira: {jira}",
        "after": "Предыдущая задача цепочки, \"{title}\", выполнена. Её итог:",
        "worktree": ("Эта задача работает в своём git worktree: {path}, ветка {branch}. Все изменения и коммиты делай "
                     "там, только в этой ветке. Не переключай ветки в основной папке {project}."),
        "approved": "Описание задачи (утверждено пользователем):",
        "nodesc": "(описания нет)",
        "ready": ("Задача готова только тогда, когда выполнены все пункты «Критерия готовности» в описании и никакой "
                  "открытый вопрос не блокирует результат (или пользователь написал, что вопросы закрыты). Тогда выполни:"),
        "done": "  python3 {cli} done {id} --summary \"<что сделано, 1-2 предложения>\"",
        "notready": "Готовностью не считается:",
        "waiting": "- ожидание ответа или данных от человека: вызови block и перечисли вопросы в причине:",
        "block": "  python3 {cli} block {id} --reason \"Ждём от пользователя: <вопросы списком>\"",
        "partial": "- часть работы сделана, остальное в процессе: оставь статус как есть и запиши заметку с прогрессом.",
        "nodone": "Не закрывай задачу done, если в итоге остаются открытые вопросы: они должны быть в блокере или в заметке.",
        "followup": ("Если по ходу выяснилась самостоятельная работа, которая не входит в эту задачу (например, отдельная "
                     "проверка по открытому вопросу), не расширяй эту задачу: создай новую в том же проекте."),
        "similar": "  1) python3 {cli} similar --title \"<заголовок>\" --project {project}",
        "add": "  2) если похожего нет: python3 {cli} add --title \"<заголовок>\" --text \"<что нужно сделать; продолжение {id}>\" --project \"<тот же путь проекта>\"",
        "summary": ("Затем запиши саммари сессии файлом, без подтверждения и без MCP: "
                    "{dir}/<дата YYYY-MM-DD> - {title}.md (создай папку, если её нет). "
                    "Содержимое: заголовок, статус, итог, ссылка на задачу."),
        "standards": "Стандарты:",
        "format": "Формат ответа:",
        "format_file": "Формат ответа в файле: {path}",
    },
}


def _lang(lang: str | None) -> str:
    return lang if lang in _LAUNCH else settings.language()


# ---- editable templates ----
# A template is the whole prompt text with {placeholders}. The built-in default of each (kind, language) is composed
# from the pieces above; a customised one is kept in <data dir>/prompts.json and wins over the default.
KINDS = ("launch", "draft")
PLACEHOLDERS = {
    "launch": ["cli", "id", "title", "file_title", "project", "project_arg", "jira", "description", "playbook", "dir", "where",
               "previous"],
    "draft": [],
}
REQUIRED = {"launch": ["cli", "id"], "draft": []}  # the launch text must keep the commands that close the task
MAX_TEMPLATE = 20000
_TOKEN = re.compile(r"\{(\w+)\}")
_OPTIONAL_LINES = ("{where}", "{previous}", "{playbook}")  # a line holding only one of these disappears when its value is empty


def _default_launch(lang: str) -> str:
    m = _LAUNCH[lang]
    c = {"cli": "{cli}", "id": "{id}"}
    return "\n".join([
        m["long"],
        m["reread"].format(**c),
        m["note"].format(**c),
        "",
        m["task"].format(id="{id}", title="{title}"),
        m["meta"].format(project="{project}", jira="{jira}"),
        "{where}",
        "{previous}",
        "",
        m["approved"],
        "{description}",
        "{playbook}",
        "",
        m["ready"],
        m["done"].format(**c),
        "",
        m["notready"],
        m["waiting"],
        m["block"].format(**c),
        m["partial"],
        m["nodone"],
        "",
        m["followup"],
        m["similar"].format(cli="{cli}", project="{project_arg}"),
        m["add"].format(**c),
        "",
        m["summary"].format(dir="{dir}", title="{file_title}"),
    ])


def _default_draft(lang: str) -> str:
    d = _DRAFT[lang]
    return "\n".join([d["role"], d["structure"], d["no_invent"], d["lang"]])


DEFAULTS: dict[str, dict[str, str]] = {
    "launch": {code: _default_launch(code) for code in _LAUNCH},
    "draft": {code: _default_draft(code) for code in _DRAFT},
}


def _overrides_file() -> Path:
    return settings.DATA_DIR / "prompts.json"


def _overrides() -> dict[str, Any]:
    try:
        data = json.loads(_overrides_file().read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


def _custom_text(kind: str, lang: str) -> str | None:
    kinds = _overrides().get(kind)
    value = kinds.get(lang) if isinstance(kinds, dict) else None
    return value if isinstance(value, str) and value.strip() else None


def is_custom(kind: str, lang: str) -> bool:
    return _custom_text(kind, lang) is not None


def template(kind: str, lang: str) -> str:
    """The text in use for this kind and language: the customised one if there is one, else the built-in default."""
    return _custom_text(kind, lang) or DEFAULTS[kind][lang]


def save_template(kind: str, lang: str, text: str) -> None:
    """Customise one template. An empty text drops the customisation and goes back to the default."""
    if kind not in KINDS or lang not in DEFAULTS[kind]:
        raise ValueError("unknown prompt or language")
    store = _overrides()
    if not text.strip():
        if isinstance(store.get(kind), dict):
            store[kind].pop(lang, None)
    else:
        if len(text) > MAX_TEMPLATE:
            raise ValueError(f"the prompt is longer than {MAX_TEMPLATE} characters")
        present = set(_TOKEN.findall(text))
        missing = [name for name in REQUIRED[kind] if name not in present]
        if missing:
            raise ValueError("the prompt must keep " + ", ".join("{" + name + "}" for name in missing))
        if not isinstance(store.get(kind), dict):
            store[kind] = {}
        store[kind][lang] = text
    path = _overrides_file()
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(store, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, path)


def _render(text: str, values: dict[str, str]) -> str:
    """Fill {placeholders} in one pass, so a value that contains braces is never filled again."""
    kept = []
    for line in text.split("\n"):
        token = line.strip()
        if token in _OPTIONAL_LINES and not values.get(token[1:-1]):
            continue
        kept.append(line)
    return _TOKEN.sub(lambda m: values.get(m.group(1), m.group(0)), "\n".join(kept))


# The draft also lists acceptance criteria under this heading; the app reads them from the reply (verifier.py).
CRITERIA_HEADING = {"en": "ACCEPTANCE CRITERIA", "uk": "КРИТЕРІЇ ГОТОВНОСТІ", "ru": "КРИТЕРИИ ГОТОВНОСТИ"}
_CRITERIA_RULE = {
    "en": ("After the description, add a section `{h}:` with 3 to 6 criteria, each on its own line starting with `- `. "
           "A criterion is something a reviewer can check from the code, the tests, git or the task tracker."),
    "uk": ("Після опису додай розділ `{h}:` з 3-6 критеріїв, кожен окремим рядком, що починається з `- `. "
           "Критерій - це те, що рецензент перевірить за кодом, тестами, git або трекером задач."),
    "ru": ("После описания добавь раздел `{h}:` с 3-6 критериями, каждый отдельной строкой, начинающейся с `- `. "
           "Критерий - то, что рецензент проверит по коду, тестам, git или трекеру задач."),
}


def draft_prompt(todo: dict, source_summary: str = "", lang: str | None = None) -> str:
    code = _lang(lang)
    d = _DRAFT[code]
    head = _render(template("draft", code), {})
    rule = _CRITERIA_RULE[code].format(h=CRITERIA_HEADING[code])
    parts = [
        head, rule, "",
        f"{d['title']}: {todo['title']}",
        f"{d['project']}: {todo.get('project') or d['dash']}",
        f"{d['jira']}: {todo.get('jira_key') or d['dash']}",
        f"{d['short']}: {todo.get('description') or todo.get('draft_description') or d['dash']}",
    ]
    if source_summary:
        parts += ["", f"{d['summary']}:", source_summary]
    return "\n".join(parts)


_UNSAFE_IN_NAME = re.compile(r'[\\/:*?"<>|\x00-\x1f]+')


def safe_title(title: str) -> str:
    """A task title as part of a file name: no path separators or characters that Windows and shells reject."""
    cleaned = _UNSAFE_IN_NAME.sub(" ", title or "").strip().strip(".")
    return re.sub(r"\s+", " ", cleaned)[:80].strip() or "task"


PLAYBOOK_MAX = 4000  # the whole playbook block; a longer output format is kept in a file and referred to


def playbook_file(project: str) -> Path:
    """Where a project's output format is written when it is too long to put in the first message."""
    return settings.DATA_DIR / "playbooks" / (hashlib.sha1(project.encode("utf-8")).hexdigest()[:12] + ".md")


def _playbook_text(playbook: dict, project: str, lang: str | None, inline: bool) -> str:
    m = _LAUNCH[_lang(lang)]
    standards = [str(p).strip() for p in playbook.get("standards") or [] if str(p).strip()]
    fmt = str(playbook.get("output_template") or "").strip()
    parts = []
    if standards:
        parts.append("\n".join([m["standards"], *(f"- {p}" for p in standards)]))
    if fmt:
        parts.append("\n".join([m["format"], fmt]) if inline else m["format_file"].format(path=playbook_file(project)))
    return "\n\n".join(parts)


def playbook_too_long(playbook: dict | None, lang: str | None = None) -> bool:
    """True when the block with the output format inline is longer than PLAYBOOK_MAX (the format then goes to a file)."""
    return bool(playbook) and len(_playbook_text(playbook or {}, "", lang, True)) > PLAYBOOK_MAX


def playbook_block(playbook: dict | None, project: str, lang: str | None = None) -> str:
    """The standards and output-format block of the first message; "" when there is nothing to add."""
    if not playbook:
        return ""
    return _playbook_text(playbook, project, lang, inline=not playbook_too_long(playbook, lang))


def launch_message(todo: dict, lang: str | None = None, worktree: tuple[str, str] | None = None,
                   previous: dict | None = None, playbook: dict | None = None) -> str:
    """The first message of a launched session. worktree = (folder, branch) when the task runs in its own worktree;
    previous = the finished task this one follows in a chain (its title and summary); playbook = the project's
    standards and output format (see playbook_block)."""
    code = _lang(lang)
    m = _LAUNCH[code]
    project = todo.get("project") or "—"
    block = playbook_block(playbook, todo.get("project") or "", code)
    values = {
        "cli": CLI,
        "id": todo["id"],
        "title": todo["title"],
        "file_title": safe_title(todo["title"]),
        "project": project,
        "project_arg": shlex.quote(todo.get("project") or ""),
        "jira": todo.get("jira_key") or "—",
        "description": todo.get("description") or m["nodesc"],
        "dir": str(summary_dir()),
        "where": m["worktree"].format(path=worktree[0], branch=worktree[1], project=project) if worktree else "",
        "previous": ("\n".join([m["after"].format(title=previous.get("title", "")), previous.get("summary") or "—"])
                     if previous else ""),
        "playbook": block,
    }
    text = template("launch", code)
    if block and "{playbook}" not in text:  # a customised template without the slot gets the block at its end
        text += "\n\n{playbook}"
    return _render(text, values)
