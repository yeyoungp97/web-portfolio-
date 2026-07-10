#!/usr/bin/env python3
"""git add + Conventional Commit 래퍼.

Usage:
    uv run git-commit <file1> [file2 ...] -m "feat(scope): 설명" [--body "본문"]
    uv run git-commit scripts/foo.py -m "fix(dr): 버그 수정" --dry-run

Architecture:
    Domain → Infrastructure → Application → CLI
    Monad: Result[str, str] wraps all fallible git operations
"""
__description__ = "git add + Conventional Commit 실행 래퍼 — 파일 목록과 메시지를 인자로 받아 Co-Authored-By 포함 커밋 생성"

import encoding_fix  # noqa: F401
import argparse
import json
import logging
import subprocess
import sys
from typing import Final

import structlog
from returns.result import Failure, Result, Success

structlog.configure(
    wrapper_class=structlog.make_filtering_bound_logger(logging.WARNING),
)
log = structlog.get_logger()

# ─── Constants ────────────────────────────────────────────────────
CO_AUTHORED_BY: Final[str] = "Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>"

# ─── Domain Layer ─────────────────────────────────────────────────
def build_commit_message(subject: str, body: str | None) -> Result[str, str]:
    if not subject or not subject.strip():
        return Failure("EMPTY_SUBJECT: 커밋 메시지 제목이 비어 있습니다")

    parts: list[str] = [subject.strip()]
    if body and body.strip():
        parts.append(body.strip())
    parts.append(CO_AUTHORED_BY)
    return Success("\n\n".join(parts))


# ─── Infrastructure Layer ─────────────────────────────────────────
def run_git_add(files: list[str]) -> Result[str, str]:
    if not files:
        return Failure("NO_FILES: 커밋할 파일을 지정하세요")

    proc = subprocess.run(
        ["git", "add", "--"] + files,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if proc.returncode != 0:
        return Failure(f"ADD_FAILED\n{proc.stderr.strip()}")
    return Success(proc.stdout.strip())


def run_git_commit(message: str, files: list[str]) -> Result[str, str]:
    """files를 pathspec으로 넘겨 커밋 범위를 정확히 한정한다.
    git commit -m 만 쓰면 add 이후 우연히 다른 파일이 staged돼 있을 때
    그 변경까지 이번 커밋에 함께 섞여 들어간다 — 항상 의도한 파일에만 한정한다.
    """
    proc = subprocess.run(
        ["git", "commit", "-m", message, "--"] + files,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if proc.returncode != 0:
        return Failure(f"COMMIT_FAILED\n{proc.stderr.strip() or proc.stdout.strip()}")

    hash_proc = subprocess.run(
        ["git", "rev-parse", "--short", "HEAD"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    commit_hash = hash_proc.stdout.strip() if hash_proc.returncode == 0 else "unknown"
    return Success(commit_hash)


# ─── Output Helpers ───────────────────────────────────────────────
def _out(data: dict, *, as_json: bool) -> None:
    if as_json:
        print(json.dumps(data, ensure_ascii=False))
    else:
        if data.get("ok"):
            print(f"커밋 완료: {data.get('hash', '')} — {data.get('message', '')}")
        else:
            print(f"오류: {data.get('error', '')}", file=sys.stderr)


# ─── Application Layer ────────────────────────────────────────────
def cmd_commit(args: argparse.Namespace) -> int:
    files: list[str] = args.files
    subject: str = args.message
    body: str | None = args.body
    dry_run: bool = args.dry_run
    as_json: bool = args.json

    msg_result = build_commit_message(subject, body)
    if isinstance(msg_result, Failure):
        _out({"ok": False, "error": msg_result.failure()}, as_json=as_json)
        return 1

    full_message = msg_result.unwrap()

    if dry_run:
        plan = [
            f"[DRY-RUN] git add -- {' '.join(files)}",
            f"[DRY-RUN] git commit -m \"{full_message[:60]}...\"",
        ]
        for line in plan:
            print(line)
        return 0

    add_result = run_git_add(files)
    if isinstance(add_result, Failure):
        err = add_result.failure()
        log.error("git_add_failed", error=err)
        _out({"ok": False, "error_code": err.split("\n")[0], "stderr": err}, as_json=as_json)
        return 1

    commit_result = run_git_commit(full_message, files)
    if isinstance(commit_result, Failure):
        err = commit_result.failure()
        log.error("git_commit_failed", error=err)
        _out({"ok": False, "error_code": err.split("\n")[0], "stderr": err}, as_json=as_json)
        return 1

    commit_hash = commit_result.unwrap()
    _out({"ok": True, "hash": commit_hash, "message": subject}, as_json=as_json)
    return 0


# ─── CLI ──────────────────────────────────────────────────────────
def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        description="git add + Conventional Commit 실행 래퍼",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""예시:
  uv run git-commit scripts/foo.py -m "feat(dr): 기능 추가"
  uv run git-commit a.py b.py -m "fix(net): 버그 수정" --body "상세 설명"
  uv run git-commit scripts/foo.py -m "feat(dr): 테스트" --dry-run""",
    )
    p.add_argument("files", nargs="+", help="git add할 파일 경로(s)")
    p.add_argument("-m", "--message", required=True,
                   help='커밋 제목 — "type(scope): 한국어 설명" 형식')
    p.add_argument("--body", default=None, help="커밋 본문 (선택)")
    p.add_argument("--dry-run", action="store_true",
                   help="실행 없이 계획만 출력 [DRY-RUN]")
    p.add_argument("--json", action="store_true", help="JSON 출력 (AI 에이전트 모드)")
    return p


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()
    sys.exit(cmd_commit(args))


if __name__ == "__main__":
    main()
