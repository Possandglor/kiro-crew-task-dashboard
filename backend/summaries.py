"""Read-only access to the Markdown files in the summary folder, for the side panel.

Only plain ``*.md`` files directly inside ``summary_dir`` are listed or read. A name with a path separator,
a leading dot, or any other extension is refused, and a symlink that points outside the folder is refused too.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any

MAX_BYTES = 512 * 1024  # a summary is a page of text; a bigger file is shown as its first part
MAX_LIST = 200


def _is_md_name(name: str) -> bool:
    return bool(name) and not name.startswith(".") and "/" not in name and "\\" not in name and name.endswith(".md")


def _resolve(folder: Path, name: str) -> Path:
    """Return the file path for `name`, or raise ValueError when the name would leave the folder."""
    if not _is_md_name(name):
        raise ValueError("only Markdown files in the summary folder can be opened")
    base = folder.resolve()
    target = (base / name).resolve()
    if target.parent != base:
        raise ValueError("the file is outside the summary folder")
    return target


def list_files(folder: Path) -> list[dict[str, Any]]:
    """Markdown files in `folder`, newest first. A missing folder is an empty list, not an error."""
    if not folder.is_dir():
        return []
    rows: list[dict[str, Any]] = []
    for entry in folder.iterdir():
        if not _is_md_name(entry.name) or not entry.is_file():
            continue
        try:
            resolved = entry.resolve()
            if resolved.parent != folder.resolve():
                continue  # a symlink to somewhere else
            stat = resolved.stat()
        except OSError:
            continue
        rows.append({"name": entry.name, "size": stat.st_size, "modified": int(stat.st_mtime)})
    rows.sort(key=lambda r: r["modified"], reverse=True)
    return rows[:MAX_LIST]


def read_markdown(raw: str) -> dict[str, Any]:
    """Text of one Markdown file given by its absolute path (a path a chat names). Only ``.md`` files are read.

    Raises ValueError for a bad path or a non-Markdown file, and FileNotFoundError when it is missing.
    """
    text = str(raw or "").strip()
    if not text:
        raise ValueError("no file path")
    path = Path(text).expanduser()
    if not path.is_absolute():
        raise ValueError("the file path must be absolute")
    if path.suffix.lower() != ".md":
        raise ValueError("only Markdown (.md) files open in the side panel")
    if not path.is_file():
        raise FileNotFoundError(text)
    path = path.resolve()
    size = path.stat().st_size
    with path.open("rb") as fh:
        raw_bytes = fh.read(MAX_BYTES)
    return {
        "name": path.name,
        "path": str(path),
        "size": size,
        "truncated": size > MAX_BYTES,
        "content": raw_bytes.decode("utf-8", errors="replace"),
    }
