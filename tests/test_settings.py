import pytest

from backend import settings


@pytest.fixture
def cfg(tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "DATA_DIR", tmp_path)
    monkeypatch.setattr(settings, "FILE", tmp_path / "settings.json")
    return tmp_path


def test_language_defaults_to_english_and_saves(cfg):
    assert settings.language() == "en"
    settings.save({"language": "uk"})
    assert settings.language() == "uk"


def test_bad_language_is_refused_and_keeps_default(cfg):
    with pytest.raises(ValueError):
        settings.save({"language": "de"})
    assert settings.language() == "en"


def test_summary_dir_defaults_to_data_dir(cfg):
    assert settings.summary_dir() == cfg / "summaries"
    settings.save({"summary_dir": str(cfg / "notes")})
    assert settings.summary_dir() == cfg / "notes"


def test_empty_summary_dir_resets_to_default(cfg):
    settings.save({"summary_dir": str(cfg / "notes")})
    settings.save({"summary_dir": "   "})
    assert settings.summary_dir() == cfg / "summaries"
    assert "summary_dir" not in settings.load()


def test_summary_dir_must_not_be_a_file(cfg):
    f = cfg / "plain.txt"
    f.write_text("x", encoding="utf-8")
    with pytest.raises(ValueError):
        settings.save({"summary_dir": str(f)})
    assert settings.summary_dir() == cfg / "summaries"


def test_summary_dir_rejects_non_string(cfg):
    with pytest.raises(ValueError):
        settings.save({"summary_dir": 42})
