"""Editable prompts. The files live in <data dir>/prompts/ and are read on every use, so an edit in the app
takes effect on the next plan or step without a restart. A missing file falls back to the default below.

Placeholders are plain {name} tokens, filled by ``render``. Unknown tokens are left as they are.
"""

from __future__ import annotations

import re
from pathlib import Path

PLANNER = "planner"
STEP = "step"
ANALYSIS = "analysis"
NAMES = (PLANNER, STEP, ANALYSIS)

DEFAULTS: dict[str, str] = {
    PLANNER: """Ты составляешь план работы из шагов. План будет выполняться несколькими сессиями параллельно.

Цель:
{request}

Рабочая папка проекта: {project}

Источники знаний:
{sources}

Правила плана:
- Шаг — одно конкретное действие с проверяемым результатом.
- Связывай шаги только там, где один действительно нужен результат другого. Всё остальное делай независимым, чтобы шло параллельно.
- Не делай цепочку по умолчанию: шаг N не зависит от N-1, если это не так.
- Последний шаг — проверка результата.
- От 3 до 12 шагов.
- В описании шага пиши, что именно сделать, какие файлы, команды или заметки использовать.
- Для каждого шага задай критерий проверки: как по результату понять, что шаг сделан верно.
- Критерий опирайся на то, что проверяющий увидит сам: файл, команда, тест, git, отчёт шага. Не пиши критерий, который можно проверить только во внешней системе (Jira, почта, чат, интерфейс), если у проверяющего к ней нет доступа.

Ответь ОДНИМ блоком ```json без пояснений до и после:
{"steps": [{"id": "s1", "title": "короткое название", "description": "что сделать", "check": "критерий проверки", "depends_on": []}]}
depends_on — список id шагов, которые должны завершиться раньше. Для независимого шага — [].
""",
    STEP: """Ты выполняешь один шаг многошагового плана. Другие шаги выполняются параллельно в других сессиях.

Цель плана: {goal}
Рабочая папка: {project}

Шаг {step_id}. {step_title}
{step_description}

Критерий проверки: {step_check}

Результаты шагов, от которых зависит этот шаг:
{dependencies}
{retry_note}
Выполни только этот шаг, не делай чужую работу. Если нужно что-то изменить в файлах, делай это аккуратно и в рабочей папке.

Ответ в конце дай строго в таком виде, каждый раздел 2–5 строк:
## Сделано
## Проверено (по критерию проверки, с конкретными цифрами, путями или командами)
## Открыто (что не удалось проверить или что требует внимания)
""",
    ANALYSIS: """Ты проверяешь результаты многошагового плана «{title}».

Цель: {goal}
Файлы результатов: {results_dir} (начни с report.md, потом plan.md и файлы шагов).

Критерии проверки по шагам:
{checks}

Сделай:
1. Проверь, что каждый шаг выполнен по заданию и критерию. Опирайся на конкретные цифры, пути и команды из файлов, а не на общие слова.
2. Проверь зависимости: использует ли шаг результаты тех шагов, от которых зависит, нет ли противоречий между шагами.
3. Найди пропуски: что из цели не покрыто.
4. Итог: 1) подтверждено, 2) вызывает сомнение, 3) что перепроверить, со ссылкой на файл.
Если что-то нельзя проверить по файлам, так и напиши.
""",
}


def _path(data_dir: Path, name: str) -> Path:
    return Path(data_dir) / "prompts" / f"{name}.md"


def get(data_dir: Path, name: str) -> str:
    if name not in NAMES:
        raise KeyError(name)
    try:
        return _path(data_dir, name).read_text(encoding="utf-8")
    except FileNotFoundError:
        return DEFAULTS[name]


def put(data_dir: Path, name: str, content: str) -> None:
    if name not in NAMES:
        raise KeyError(name)
    if not content.strip():
        raise ValueError("the prompt is empty")
    path = _path(data_dir, name)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def reset(data_dir: Path, name: str) -> None:
    if name not in NAMES:
        raise KeyError(name)
    _path(data_dir, name).unlink(missing_ok=True)


_TOKEN = re.compile(r"\{([a-z_]+)\}")


def render(template: str, values: dict[str, str]) -> str:
    """Fill the {name} tokens in one pass. Text inserted for a token is never scanned again, so a value that
    happens to contain "{goal}" (for example a user's step description) stays as the user wrote it."""
    return _TOKEN.sub(lambda m: values[m.group(1)] if m.group(1) in values else m.group(0), template)
