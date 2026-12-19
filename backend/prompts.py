"""Text sent to Kiro sessions: the draft-generation prompt and the launch message, in the chosen language."""

from __future__ import annotations

import re
import shlex
from pathlib import Path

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
    },
}


def _lang(lang: str | None) -> str:
    return lang if lang in _LAUNCH else settings.language()


def draft_prompt(todo: dict, source_summary: str = "", lang: str | None = None) -> str:
    d = _DRAFT[_lang(lang)]
    parts = [
        d["role"], d["structure"], d["no_invent"], d["lang"], "",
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


def launch_message(todo: dict, lang: str | None = None, worktree: tuple[str, str] | None = None,
                   previous: dict | None = None) -> str:
    """The first message of a launched session. worktree = (folder, branch) when the task runs in its own worktree;
    previous = the finished task this one follows in a chain (its title and summary)."""
    m = _LAUNCH[_lang(lang)]
    cli, tid = CLI, todo["id"]
    project = todo.get("project") or "—"
    jira = todo.get("jira_key") or "—"
    where = [m["worktree"].format(path=worktree[0], branch=worktree[1], project=project)] if worktree else []
    if previous:
        where += [m["after"].format(title=previous.get("title", "")), previous.get("summary") or "—", ""]
    return "\n".join([
        m["long"],
        m["reread"].format(cli=cli, id=tid),
        m["note"].format(cli=cli, id=tid),
        "",
        m["task"].format(id=tid, title=todo["title"]),
        m["meta"].format(project=project, jira=jira),
        *where,
        "",
        m["approved"],
        todo.get("description") or m["nodesc"],
        "",
        m["ready"],
        m["done"].format(cli=cli, id=tid),
        "",
        m["notready"],
        m["waiting"],
        m["block"].format(cli=cli, id=tid),
        m["partial"],
        m["nodone"],
        "",
        m["followup"],
        m["similar"].format(cli=cli, project=shlex.quote(todo.get("project") or "")),
        m["add"].format(cli=cli, id=tid),
        "",
        m["summary"].format(dir=summary_dir(), title=safe_title(todo["title"])),
    ])
