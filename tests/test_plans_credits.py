import json
from datetime import date

import pytest

from backend.plans import credits
from backend.plans.engine import PlanParseError, parse_plan_json


def test_parse_fenced_block():
    text = 'Вот план:\n```json\n{"steps": [{"title": "a"}]}\n```\nготово'
    assert parse_plan_json(text) == [{"title": "a"}]


def test_parse_bare_object():
    assert parse_plan_json('{"steps": []}') == []


def test_parse_errors():
    with pytest.raises(PlanParseError):
        parse_plan_json("no json here")
    with pytest.raises(PlanParseError):
        parse_plan_json('```json\n{"steps": [oops]}\n```')
    with pytest.raises(PlanParseError):
        parse_plan_json('{"other": 1}')


def test_credits_sum_only_listed_slots(tmp_path):
    shard = tmp_path / "usage" / "tokens"
    shard.mkdir(parents=True)
    rows = [
        {"_type": "tokens", "slot": "flow-s1-a", "credits": 0.5},
        {"_type": "tokens", "slot": "flow-s1-a", "credits": 0.25},
        {"_type": "tokens", "slot": "other", "credits": 9},
        {"_type": "tokens", "slot": "flow-s2-b", "credits": "bad"},
    ]
    (shard / "2026-12-21.jsonl").write_text("\n".join(json.dumps(r) for r in rows) + "\nnot json\n", encoding="utf-8")
    total = credits.credits_for_slots(["flow-s1-a", "flow-s2-b"], home=tmp_path, today=date(2026, 12, 21))
    assert total == 0.75
    assert credits.credits_for_slots([], home=tmp_path) == 0.0
