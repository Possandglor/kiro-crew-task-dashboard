import os

import pytest

from backend import summaries


@pytest.fixture
def folder(tmp_path):
    d = tmp_path / "summaries"
    d.mkdir()
    (d / "a.md").write_text("# A\n", encoding="utf-8")
    (d / "b.md").write_text("# B привіт\n", encoding="utf-8")
    (d / "notes.txt").write_text("skip", encoding="utf-8")
    (d / ".hidden.md").write_text("skip", encoding="utf-8")
    (d / "sub").mkdir()
    return d


def test_list_keeps_only_markdown_files_newest_first(folder):
    os.utime(folder / "a.md", (1000, 1000))
    os.utime(folder / "b.md", (2000, 2000))
    names = [r["name"] for r in summaries.list_files(folder)]
    assert names == ["b.md", "a.md"]


def test_missing_folder_lists_nothing(tmp_path):
    assert summaries.list_files(tmp_path / "nope") == []


def test_read_markdown_by_absolute_path(folder):
    data = summaries.read_markdown(str(folder / "b.md"))
    assert data["content"] == "# B привіт\n"
    assert data["name"] == "b.md"
    assert data["truncated"] is False


def test_read_markdown_outside_the_summary_folder_is_allowed(tmp_path):
    doc = tmp_path / "project" / "README.md"
    doc.parent.mkdir()
    doc.write_text("# readme", encoding="utf-8")
    assert summaries.read_markdown(str(doc))["content"] == "# readme"


@pytest.mark.parametrize("raw", ["", "relative/a.md", "/tmp/x.txt", "/tmp/x.py"])
def test_non_markdown_or_relative_paths_are_refused(raw):
    with pytest.raises(ValueError):
        summaries.read_markdown(raw)


def test_missing_markdown_raises_not_found(folder):
    with pytest.raises(FileNotFoundError):
        summaries.read_markdown(str(folder / "zzz.md"))


def test_large_file_is_cut_and_marked(tmp_path):
    big = tmp_path / "big.md"
    big.write_bytes(b"a" * (summaries.MAX_BYTES + 10))
    data = summaries.read_markdown(str(big))
    assert data["truncated"] is True
    assert len(data["content"]) == summaries.MAX_BYTES
