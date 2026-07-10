"""
Windows 콘솔 한글/이모지 인코딩 수정 모듈.

사용법: 각 스크립트 import 블록에 아래 한 줄 추가
    import encoding_fix  # noqa: F401

import 시점에 자동으로 stdout/stderr를 UTF-8로 재설정.
별도 함수 호출 불필요 (모듈 로드 시 즉시 실행).
"""
import io
import sys


def _apply() -> None:
    if sys.platform != "win32":
        return
    for attr in ("stdout", "stderr"):
        stream = getattr(sys, attr)
        if getattr(stream, "encoding", "") == "utf-8":
            continue
        # reconfigure 지원 시 (Python 3.7+, 일반적)
        if hasattr(stream, "reconfigure"):
            try:
                stream.reconfigure(encoding="utf-8", errors="replace")
                continue
            except Exception:
                pass
        # fallback: buffer 래핑 (reconfigure 불가 환경)
        if hasattr(stream, "buffer"):
            setattr(sys, attr, io.TextIOWrapper(stream.buffer, encoding="utf-8", errors="replace"))


_apply()


def safe_decode(raw: bytes) -> str:
    """Decode bytes with BOM auto-detection (UTF-16 LE/BE, UTF-8, CP949 fallback).

    Use for any stdin or file read where encoding is unknown — especially on Windows
    where PowerShell pipes produce UTF-16 LE by default.
    """
    if raw.startswith(b"\xff\xfe"):  # UTF-16 LE BOM (PowerShell pipe default)
        return raw.decode("utf-16-le", errors="replace").lstrip("﻿")
    if raw.startswith(b"\xfe\xff"):  # UTF-16 BE BOM
        return raw.decode("utf-16-be", errors="replace").lstrip("﻿")
    if raw.startswith(b"\xef\xbb\xbf"):  # UTF-8 BOM
        return raw[3:].decode("utf-8", errors="replace")
    try:
        return raw.decode("utf-8")
    except UnicodeDecodeError:
        return raw.decode("cp949", errors="replace")
