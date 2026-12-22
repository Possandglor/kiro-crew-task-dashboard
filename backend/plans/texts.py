"""User-visible texts of the plan engine: notifications and the notes and errors stored on a plan or a step.

The language is the app language (settings.language()): the caller passes it in. An unknown language falls back
to English; a key missing in a language falls back to its English text.
"""

from __future__ import annotations

from typing import Any

TEXT: dict[str, dict[str, str]] = {
    "en": {
        "session_plan": "Plan: {title}",
        "session_step": "Step {sid}: {title}",
        "session_check": "Check: {title}",
        "session_analysis": "Analysis: {title}",
        "no_result": "(no result)",
        "st_pending": "pending",
        "st_running": "running",
        "st_draft": "draft",
        "st_ready": "ready",
        "st_skipped": "skipped",
        "st_planning": "planning",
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
        "st_review": "waiting for check",
        "notify_review": "Plan: step waits for your check",
        "notify_review_body": "{plan} · №{sid} {step}: check the result, then confirm the step",
        "note_checking": "the reviewer is checking the result",
        "review_unknown": "The reviewer could not check: {items}. Check the result yourself, then confirm the step or check again.",
        "review_error": "The check did not finish: {error}. Check the result yourself, then confirm the step or check again.",
    },
    "uk": {
        "session_plan": "План: {title}",
        "session_step": "Крок {sid}: {title}",
        "session_check": "Перевірка: {title}",
        "session_analysis": "Аналіз: {title}",
        "no_result": "(немає результату)",
        "st_pending": "очікує",
        "st_running": "виконується",
        "st_draft": "чернетка",
        "st_ready": "готовий",
        "st_skipped": "пропущено",
        "st_planning": "складається",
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
        "st_review": "чекає перевірки",
        "notify_review": "План: крок чекає вашої перевірки",
        "notify_review_body": "{plan} · №{sid} {step}: перевірте результат і підтвердіть крок",
        "note_checking": "перевіряльник перевіряє результат",
        "review_unknown": "Перевіряльник не зміг перевірити: {items}. Перевірте результат самі, далі підтвердіть крок або перевірте ще раз.",
        "review_error": "Перевірка не завершилась: {error}. Перевірте результат самі, далі підтвердіть крок або перевірте ще раз.",
    },
    "ru": {
        "session_plan": "План: {title}",
        "session_step": "Шаг {sid}: {title}",
        "session_check": "Проверка: {title}",
        "session_analysis": "Анализ: {title}",
        "no_result": "(нет результата)",
        "st_pending": "ждёт",
        "st_running": "выполняется",
        "st_draft": "черновик",
        "st_ready": "готов",
        "st_skipped": "пропущен",
        "st_planning": "составляется",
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
        "st_review": "ждёт проверки",
        "notify_review": "План: шаг ждёт вашей проверки",
        "notify_review_body": "{plan} · №{sid} {step}: проверьте результат и подтвердите шаг",
        "note_checking": "проверяющий проверяет результат",
        "review_unknown": "Проверяющий не смог проверить: {items}. Проверьте результат сами, затем подтвердите шаг или проверьте ещё раз.",
        "review_error": "Проверка не завершилась: {error}. Проверьте результат сами, затем подтвердите шаг или проверьте ещё раз.",
    },
}


def text(key: str, lang: str, **vars: Any) -> str:
    table = TEXT.get(lang, TEXT["en"])
    return table.get(key, TEXT["en"][key]).format(**vars)


def status(name: str, lang: str) -> str:
    """Localized plan or step state for a notification; unknown states are shown as they are."""
    return text(f"st_{name}", lang) if f"st_{name}" in TEXT["en"] else name
