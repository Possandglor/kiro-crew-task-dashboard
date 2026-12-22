"""User-visible texts of the plan engine: notifications and the notes and errors stored on a plan or a step.

The language is the app language (settings.language()): the caller passes it in. An unknown language falls back
to English; a key missing in a language falls back to its English text.
"""

from __future__ import annotations

from typing import Any

TEXT: dict[str, dict[str, str]] = {
    "en": {
        "notify_plan": "Plan: {status}",
        "st_done": "done",
        "st_failed": "failed",
        "st_cancelled": "stopped",
        "st_interrupted": "interrupted",
        "notify_approval": "Plan: step waits for approval",
        "notify_approval_body": "{plan} · №{sid} {step}: reply in the session chat",
        "notify_failed": "Plan: step failed",
        "note_approval": "waiting for approval in the Kiro session: reply in that session's chat",
        "limit_reached": "credit limit: spent {spent} of {limit}; raise the limit and continue",
    },
    "uk": {
        "notify_plan": "План: {status}",
        "st_done": "виконано",
        "st_failed": "помилка",
        "st_cancelled": "зупинено",
        "st_interrupted": "перервано",
        "notify_approval": "План: крок чекає на підтвердження",
        "notify_approval_body": "{plan} · №{sid} {step}: відповідайте в чаті сесії",
        "notify_failed": "План: крок не виконано",
        "note_approval": "очікує підтвердження в сесії Kiro: відповідайте в чаті цієї сесії",
        "limit_reached": "ліміт кредитів: витрачено {spent} з {limit}; підніміть ліміт і продовжіть",
    },
    "ru": {
        "notify_plan": "План: {status}",
        "st_done": "готово",
        "st_failed": "ошибка",
        "st_cancelled": "остановлен",
        "st_interrupted": "прервано",
        "notify_approval": "План: шаг ждёт подтверждения",
        "notify_approval_body": "{plan} · №{sid} {step}: ответьте в чате сессии",
        "notify_failed": "План: шаг не выполнен",
        "note_approval": "ждёт подтверждения в сессии Kiro: ответьте в чате этой сессии",
        "limit_reached": "лимит кредитов: потрачено {spent} из {limit}; поднимите лимит и продолжите",
    },
}


def text(key: str, lang: str, **vars: Any) -> str:
    table = TEXT.get(lang, TEXT["en"])
    return table.get(key, TEXT["en"][key]).format(**vars)


def status(name: str, lang: str) -> str:
    """Localized plan or step state for a notification; unknown states are shown as they are."""
    return text(f"st_{name}", lang) if f"st_{name}" in TEXT["en"] else name
