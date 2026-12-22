from backend.plans import prompts


def test_render_fills_tokens_once():
    out = prompts.render("Цель: {goal}. Шаг: {step_description}", {
        "goal": "сделать X",
        "step_description": "вставить {goal} буквально и {unknown}",
    })
    # The value of step_description contains "{goal}"; it must stay as written, not be filled again.
    assert out == "Цель: сделать X. Шаг: вставить {goal} буквально и {unknown}"


def test_render_leaves_unknown_tokens():
    assert prompts.render("{a} {b}", {"a": "1"}) == "1 {b}"
