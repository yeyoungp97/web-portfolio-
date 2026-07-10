"""
scripts 패키지.

entry point(uv run git-commit 등)로 실행 시,
각 스크립트의 `import encoding_fix` 같은 bare import가 동작하도록
scripts/ 디렉터리를 sys.path에 추가한다.
"""
import os
import sys

_scripts_dir = os.path.dirname(__file__)
if _scripts_dir not in sys.path:
    sys.path.insert(0, _scripts_dir)
