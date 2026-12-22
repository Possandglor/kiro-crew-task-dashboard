"""Shared fixtures: a real git project with origin and stub glpb/jt on PATH."""

import os
import stat
import subprocess

import pytest


def git(cwd, *args):
    return subprocess.run(["git", "-C", str(cwd), *args], check=True, capture_output=True, text=True).stdout


def _fake(path, body):
    path.write_text("#!/usr/bin/env bash\n" + body + "\n", encoding="utf-8")
    path.chmod(path.stat().st_mode | stat.S_IEXEC)


@pytest.fixture
def world(tmp_path, monkeypatch):
    """A project repo with an origin (bare), and branches covering every delivery stage."""
    origin = tmp_path / "origin.git"
    subprocess.run(["git", "init", "-q", "--bare", "-b", "main", str(origin)], check=True)
    seed = tmp_path / "proj"
    subprocess.run(["git", "init", "-q", "-b", "main", str(seed)], check=True)
    git(seed, "config", "user.email", "t@t")
    git(seed, "config", "user.name", "t")
    git(seed, "remote", "add", "origin", str(origin))

    def commit(name):
        (seed / name).write_text(name)
        git(seed, "add", ".")
        git(seed, "commit", "-qm", name)

    commit("README")
    git(seed, "push", "-q", "origin", "main")
    git(seed, "checkout", "-qb", "develop")
    git(seed, "push", "-q", "origin", "develop")
    # TASK-1: pushed and merged into develop
    git(seed, "checkout", "-qb", "feature/TASK-1", "develop")
    commit("a")
    git(seed, "push", "-q", "origin", "feature/TASK-1")
    git(seed, "checkout", "-q", "develop")
    git(seed, "merge", "-q", "--no-ff", "-m", "merge TASK-1", "feature/TASK-1")
    git(seed, "push", "-q", "origin", "develop")
    # TASK-2: committed only locally
    git(seed, "checkout", "-qb", "feature/TASK-2", "develop")
    commit("b")
    # TASK-3: pushed, not merged (MR is faked below)
    git(seed, "checkout", "-q", "develop")
    git(seed, "checkout", "-qb", "feature/TASK-3", "develop")
    commit("c")
    git(seed, "push", "-q", "origin", "feature/TASK-3")
    # Task Runner branch for TASK-1 must be ignored
    git(seed, "checkout", "-q", "develop")
    git(seed, "branch", "kirocrew/task/TASK-1-plan", "develop")
    # TASK-4: checked out with an untracked file (dirty)
    git(seed, "checkout", "-qb", "feature/TASK-4", "develop")
    (seed / "untracked.txt").write_text("u")

    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    _fake(bin_dir / "glpb", (
        'if [ -f "$FAKE_DIR/glpb-fail" ]; then echo "GitLab down" >&2; exit 1; fi\n'
        'case "$*" in\n'
        '  *TASK-3*) echo \'[{"state":"opened","web_url":"https://gl/mr/3","target_branch":"develop"}]\' ;;\n'
        '  *) echo "[]" ;;\n'
        'esac'))
    _fake(bin_dir / "jt", "echo '{\"ok\":true,\"data\":{\"key\":\"X\",\"fields\":{\"status\":{\"name\":\"Готово\"}}}}'")
    monkeypatch.setenv("FAKE_DIR", str(tmp_path))
    monkeypatch.setenv("PATH", f"{bin_dir}{os.pathsep}{os.environ['PATH']}")
    return seed
