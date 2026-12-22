"""Plan notifications and stored notes follow the app language (backend/plans/texts.py)."""

import re

from backend.plans import texts


def _holes(s: str) -> list[str]:
    return sorted(set(re.findall(r"\{(\w+)\}", s)))


def test_every_text_has_uk_and_ru_with_the_same_placeholders():
    assert set(texts.TEXT) == {"en", "uk", "ru"}
    for lang in ("uk", "ru"):
        assert set(texts.TEXT[lang]) == set(texts.TEXT["en"]), lang
    for key, en in texts.TEXT["en"].items():
        for lang in ("uk", "ru"):
            assert _holes(texts.TEXT[lang][key]) == _holes(en), (key, lang)


def test_unknown_language_falls_back_to_english():
    assert texts.text("limit_reached", "de", spent=1, limit=2) == texts.text("limit_reached", "en", spent=1, limit=2)
    assert texts.text("notify_plan", "", status="x") == "Plan: x"
    assert texts.status("zzz", "xx") == "zzz"


def test_notification_text_in_uk_differs_from_en():
    for key in ("notify_plan", "notify_approval", "notify_failed"):
        assert texts.text(key, "uk", status="s") != texts.text(key, "en", status="s"), key
    assert texts.text("notify_failed", "uk") == "План: крок не виконано"
    assert texts.status("failed", "uk") == "помилка"
