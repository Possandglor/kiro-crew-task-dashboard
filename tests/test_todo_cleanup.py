"""The test-leftover rule of scripts/todo-cleanup-tests.py: whole-word prefixes, cancelled tasks skipped."""

from __future__ import annotations

import importlib.util
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "todo_cleanup", Path(__file__).resolve().parent.parent / "scripts" / "todo-cleanup-tests.py")
cleanup = importlib.util.module_from_spec(_SPEC)
_SPEC.loader.exec_module(cleanup)


def _titles(rows):
    return [r["title"] for r in cleanup.leftovers(rows)]


def test_matches_the_three_test_prefixes_as_whole_words():
    rows = [{"title": "Тест", "status": "open"}, {"title": "Тест дашборда", "status": "done"},
            {"title": "Тестовая задача 3", "status": "blocked"}, {"title": "Тесттаск дашборда", "status": "open"}]
    assert _titles(rows) == ["Тест", "Тест дашборда", "Тестовая задача 3", "Тесттаск дашборда"]


def test_real_tasks_with_the_same_stem_are_not_matched():
    rows = [{"title": "Тестирование API", "status": "open"}, {"title": "Тестовый стенд обновить", "status": "open"},
            {"title": "Tests for the parser", "status": "open"}]
    assert _titles(rows) == []


def test_cancelled_tasks_are_skipped():
    assert _titles([{"title": "Тест", "status": "cancelled"}]) == []
