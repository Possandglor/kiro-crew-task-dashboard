"""Independent check of a task's acceptance criteria before it is marked done. Pure logic, no store or gateway here.

`verify` asks a reviewer session (through the `launch` callable the caller supplies) to judge every criterion from
the artifacts: code, tests, git state and tracker facts. It never sees the executor's chat, only the executor's
short summary, and it is told to only read. The reply must be a strict JSON array; anything else counts as unknown.

Result policy (see `decide`): all pass -> done; any fail -> blocked with the failed criteria; any unknown without a
fail -> blocked for a human; an error (timeout, no session) -> blocked with the reason.
"""

from __future__ import annotations

import asyncio
import json
import re
from dataclasses import dataclass, field
from typing import Any, Awaitable, Callable

VERDICTS = ("pass", "fail", "unknown")
MAX_CRITERIA = 12
MAX_CRITERION = 300
NO_CRITERIA = "Немає критеріїв готовності. Додайте їх або закрийте примусово."

Launch = Callable[[str], Awaitable[str]]

# A heading line that starts the criteria list in a generated description (any of the three languages).
_HEADING = re.compile(
    r"^[ \t#*_]*(КРИТЕРІЇ ГОТОВНОСТІ|КРИТЕРИИ ГОТОВНОСТИ|ACCEPTANCE CRITERIA|КРИТЕРІЇ|КРИТЕРИИ|ACCEPTANCE)[ \t*_:#]*$",
    re.IGNORECASE | re.MULTILINE)
_BULLET = re.compile(r"^\s*(?:[-*•]|\d+[.)])\s+(.+?)\s*$")


@dataclass
class Verdict:
    result: str  # pass | fail | unknown | error
    items: list[dict[str, Any]] = field(default_factory=list)
    error: str = ""


def criteria_list(raw: Any) -> list[str]:
    """Clean list of criteria from stored or typed input: trimmed, no blanks, capped in count and length."""
    if isinstance(raw, str):
        raw = raw.splitlines()
    if not isinstance(raw, list):
        return []
    out = []
    for item in raw:
        text = re.sub(r"^\s*(?:[-*•]|\d+[.)])\s+", "", str(item)).strip()
        if text:
            out.append(text[:MAX_CRITERION])
    return out[:MAX_CRITERIA]


def split_criteria(text: str) -> tuple[str, list[str]]:
    """Split a generated description into (description, criteria). The last criteria heading wins."""
    matches = list(_HEADING.finditer(text or ""))
    if not matches:
        return (text or "").strip(), []
    last = matches[-1]
    description = (text[:last.start()]).strip()
    bullets = []
    for line in text[last.end():].splitlines():
        if not line.strip():
            if bullets:
                break
            continue
        found = _BULLET.match(line)
        if found:
            bullets.append(found.group(1))
        elif bullets:
            break
    return description, criteria_list(bullets)


def verify_prompt(criteria: list[str], context: dict[str, Any], facts: dict[str, Any]) -> str:
    numbered = "\n".join(f"{i}. {c}" for i, c in enumerate(criteria, 1))
    return "\n".join([
        "Ти незалежний перевіряльник виконаної задачі. ТІЛЬКИ ЧИТАННЯ: не змінюй файли, не роби commit, push, merge, "
        "не пиши в Jira, GitLab, Google Chat і не запускай команди, які щось змінюють. Якщо для перевірки потрібен "
        "запис, не виконуй його: напиши, що перевірити не можна.",
        "Перевір кожен критерій за артефактами в папці проєкту (код, тести, git-стан) і за фактами нижче. "
        "Самоопис виконавця нижче - лише орієнтир, йому не вір без доказів.",
        "Поверни ТІЛЬКИ JSON-масив, без тексту до і після, у вигляді:",
        '[{"id": 1, "verdict": "pass|fail|unknown", "evidence": "коротко: що саме перевірено і що побачено"}]',
        "pass - доведено. fail - не виконано. unknown - перевірити не вдалося.",
        "",
        "Критерії готовності:",
        numbered,
        "",
        f"Задача: {context.get('title', '')}",
        f"Опис: {context.get('description') or '-'}",
        f"Факти (git, merge request, Jira): {json.dumps(facts, ensure_ascii=False, default=str)[:6000]}",
        f"Самоопис виконавця (орієнтир): {context.get('summary') or '-'}",
    ])


def parse_reply(reply: str, count: int) -> list[dict[str, Any]]:
    """One item per criterion (1..count). A reply that is not the expected JSON makes every criterion unknown."""
    def unknown(i: int, why: str) -> dict[str, Any]:
        return {"id": i, "verdict": "unknown", "evidence": why}

    try:
        data = json.loads((reply or "").strip())
    except ValueError:
        return [unknown(i, "відповідь перевіряльника не розібрано") for i in range(1, count + 1)]
    if not isinstance(data, list):
        return [unknown(i, "відповідь перевіряльника не є списком") for i in range(1, count + 1)]
    by_id: dict[int, dict[str, Any]] = {}
    for item in data:
        if not isinstance(item, dict) or not isinstance(item.get("id"), int) or isinstance(item.get("id"), bool):
            continue
        verdict = str(item.get("verdict") or "")
        by_id[item["id"]] = {"id": item["id"],
                             "verdict": verdict if verdict in VERDICTS else "unknown",
                             "evidence": str(item.get("evidence") or "")[:1000]
                             if verdict in VERDICTS else "недопустимий вердикт: " + verdict[:40]}
    return [by_id.get(i) or unknown(i, "вердикту немає") for i in range(1, count + 1)]


async def verify(criteria: list[str], facts: dict[str, Any], context: dict[str, Any], *, launch: Launch) -> Verdict:
    """Ask the reviewer for a verdict on each criterion. `launch(prompt)` returns the reviewer's reply text, or raises."""
    if not criteria:
        return Verdict("error", error="немає критеріїв")
    try:
        reply = await launch(verify_prompt(criteria, context, facts))
    except (asyncio.TimeoutError, TimeoutError):
        return Verdict("error", error="перевіряльник не відповів вчасно")
    except Exception as exc:  # the caller blocks the task with this reason; nothing is marked done
        if getattr(exc, "code", "") == "timeout":
            return Verdict("error", error="перевіряльник не відповів вчасно")
        return Verdict("error", error=str(exc) or type(exc).__name__)
    items = parse_reply(reply, len(criteria))
    for item in items:
        item["text"] = criteria[item["id"] - 1]
    if any(i["verdict"] == "fail" for i in items):
        result = "fail"
    elif any(i["verdict"] == "unknown" for i in items):
        result = "unknown"
    else:
        result = "pass"
    return Verdict(result, items)


def decide(verdict: Verdict) -> tuple[str, str]:
    """(status, reason): done only when every criterion passed. The reason is for a blocked task."""
    if verdict.result == "error":
        return "blocked", f"Перевірка не завершилась: {verdict.error}"
    failed = [i for i in verdict.items if i["verdict"] == "fail"]
    if failed:
        return "blocked", "Не виконано: " + "; ".join(f"{i['id']}. {i['text']}" for i in failed)
    unknown = [i for i in verdict.items if i["verdict"] == "unknown"]
    if unknown:
        return "blocked", "Потрібна перевірка людиною: " + "; ".join(f"{i['id']}. {i['text']}" for i in unknown)
    return "done", ""


def record(verdict: Verdict, status: str, reason: str, at: float) -> dict[str, Any]:
    """What the task keeps: the verdict per criterion, the decision, and when."""
    return {"at": at, "result": verdict.result, "status": status, "reason": reason, "error": verdict.error,
            "items": verdict.items, "mode": "verifier"}
