"""The verifier: criteria parsing, the strict reply format, the verdict and the done/blocked decision (no gateway)."""

import asyncio
import json

from backend.verifier import (NO_CRITERIA, Verdict, criteria_list, decide, parse_reply, split_criteria,
                              verify, verify_prompt)


def test_split_criteria_takes_the_list_under_the_heading():
    text = "## Goal\nDo X.\n\n## Definition of done\nok\n\nКРИТЕРІЇ ГОТОВНОСТІ:\n- тест проходить\n- 2. у git є коміт\n\n- зайве"
    description, criteria = split_criteria(text)
    assert description.startswith("## Goal")
    assert "КРИТЕРІЇ" not in description
    assert criteria == ["тест проходить", "у git є коміт"]


def test_split_criteria_without_heading_keeps_text_and_has_no_criteria():
    assert split_criteria("  just text  ") == ("just text", [])


def test_criteria_list_cleans_input():
    assert criteria_list("- one\n\n2. two\n  \nthree") == ["one", "two", "three"]
    assert len(criteria_list([f"c{i}" for i in range(30)])) == 12
    assert criteria_list(None) == []


def test_parse_reply_accepts_strict_json_and_fills_missing_ids():
    reply = json.dumps([{"id": 1, "verdict": "pass", "evidence": "тест зелений"},
                        {"id": 2, "verdict": "fail", "evidence": "немає коміта"}])
    items = parse_reply(reply, 3)
    assert [i["verdict"] for i in items] == ["pass", "fail", "unknown"]
    assert items[2]["evidence"] == "вердикту немає"


def test_parse_reply_invalid_json_makes_every_criterion_unknown():
    items = parse_reply("Усе добре, я перевірив!", 2)
    assert [i["verdict"] for i in items] == ["unknown", "unknown"]


def test_parse_reply_rejects_unknown_verdict_words_and_non_lists():
    assert parse_reply('[{"id": 1, "verdict": "ok", "evidence": "x"}]', 1)[0]["verdict"] == "unknown"
    assert parse_reply('{"id": 1}', 1)[0]["verdict"] == "unknown"
    assert parse_reply('[{"id": true, "verdict": "pass"}]', 1)[0]["verdict"] == "unknown"


def test_decide_table():
    def v(*verdicts):
        items = [{"id": i + 1, "text": f"c{i + 1}", "verdict": x, "evidence": ""} for i, x in enumerate(verdicts)]
        return Verdict("pass" if all(x == "pass" for x in verdicts) else "fail", items)

    assert decide(v("pass", "pass", "pass")) == ("done", "")
    status, reason = decide(v("pass", "fail", "pass"))
    assert status == "blocked" and "2. c2" in reason and "Не виконано" in reason
    status, reason = decide(v("pass", "unknown"))
    assert status == "blocked" and "людиною" in reason
    status, reason = decide(Verdict("error", error="таймаут"))
    assert status == "blocked" and "таймаут" in reason


def test_verify_all_pass_is_pass():
    async def launch(prompt):
        return json.dumps([{"id": 1, "verdict": "pass", "evidence": "a"}, {"id": 2, "verdict": "pass", "evidence": "b"}])
    out = asyncio.run(verify(["c1", "c2"], {}, {"title": "t"}, launch=launch))
    assert out.result == "pass"
    assert [i["text"] for i in out.items] == ["c1", "c2"]


def test_verify_one_fail_is_fail():
    async def launch(prompt):
        return json.dumps([{"id": 1, "verdict": "pass", "evidence": "a"}, {"id": 2, "verdict": "fail", "evidence": "b"}])
    assert asyncio.run(verify(["c1", "c2"], {}, {}, launch=launch)).result == "fail"


def test_verify_timeout_and_errors_are_error_results():
    async def slow(prompt):
        raise TimeoutError()

    async def broken(prompt):
        raise RuntimeError("gateway down")
    timed = asyncio.run(verify(["c1"], {}, {}, launch=slow))
    assert timed.result == "error" and "не відповів вчасно" in timed.error
    failed = asyncio.run(verify(["c1"], {}, {}, launch=broken))
    assert failed.result == "error" and "gateway down" in failed.error


def test_verify_without_criteria_is_an_error_and_never_launches():
    async def launch(prompt):
        raise AssertionError("must not launch")
    assert asyncio.run(verify([], {}, {}, launch=launch)).result == "error"


def test_prompt_is_read_only_and_leaves_out_the_executor_chat():
    prompt = verify_prompt(["тест є"], {"title": "T", "summary": "я все зробив"}, {"git": "x"})
    assert "ТІЛЬКИ ЧИТАННЯ" in prompt
    assert "1. тест є" in prompt
    assert "я все зробив" in prompt  # the short summary only, as a hint
    assert "messages" not in prompt.lower()
    assert NO_CRITERIA.startswith("Немає критеріїв готовності")


# -- replies the reviewer really sends: fenced, wrapped in prose, string ids, several arrays ------------------------

def test_parse_reply_reads_a_fenced_json_block_inside_prose():
    reply = 'Ось результат:\n```json\n[{"id": 1, "verdict": "pass", "evidence": "тести зелені"}]\n```\nГотово.'
    assert parse_reply(reply, 1)[0]["verdict"] == "pass"


def test_parse_reply_reads_a_raw_array_with_text_before_and_after():
    reply = 'Перевірив git і тести.\n[{"id": 1, "verdict": "fail", "evidence": "немає тесту"}]\nЦе все.'
    assert parse_reply(reply, 1)[0] == {"id": 1, "verdict": "fail", "evidence": "немає тесту"}


def test_parse_reply_accepts_string_ids_uppercase_verdicts_and_a_wrapper_object():
    reply = '{"verdicts": [{"id": "2", "verdict": "PASS", "evidence": "ok"}]}'
    items = parse_reply(reply, 2)
    assert items[1]["verdict"] == "pass"
    assert items[0]["verdict"] == "unknown"  # criterion 1 has no verdict


def test_parse_reply_uses_the_last_verdict_array_when_there_are_several():
    reply = '[{"id": 1, "verdict": "unknown", "evidence": "старий"}]\nФінал:\n[{"id": 1, "verdict": "pass", "evidence": "новий"}]'
    assert parse_reply(reply, 1)[0]["verdict"] == "pass"


def test_unparsed_reply_says_so_and_keeps_the_start_of_the_reply():
    items = parse_reply("Не можу перевірити, немає доступу до репозиторію", 2)
    assert [i["verdict"] for i in items] == ["unknown", "unknown"]
    assert "не розібрано" in items[0]["evidence"] and "Не можу перевірити" in items[0]["evidence"]
