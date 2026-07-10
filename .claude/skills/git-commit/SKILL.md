---
name: git-commit
description: git add + Conventional Commit 실행 — 파일과 메시지를 인자로 받아 Co-Authored-By 포함 커밋 생성
tags: [git]
useable-scripts: git-commit
---

<!-- GREP ANCHORS: [PURPOSE] [CONVENTION] [STEPS] [OUTPUT] [CASES] [QUALITY] [NOTES] -->

# Git Commit Skill

<!-- [PURPOSE] -->
## Purpose

`uv run git-commit`을 통해 `git add + commit`을 단일 명령으로, 항상 지정된 파일에만 한정해서 실행한다.
`Co-Authored-By` 자동 추가, Conventional Commits 형식 강제.
목적은 커밋을 작게·자주·범위가 명확하게 만들어서, 몇 시간치 변경을 한 커밋에 몰아넣거나
의도치 않은 파일이 함께 커밋되는 것을 막는 것이다.

<!-- [CONVENTION] -->
## Commit Convention

```
<type>(<scope>): 한국어 제목 (50자 이내)

한국어 본문 (선택 — why/what 설명)

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>
```

이 프로젝트의 메인 산출물은 `src/` 이하의 Next.js 앱이다. `scripts/`는 그걸 뒷받침하는 보조 도구(현재는 이 git-commit 스킬 자체)일 뿐, 제품 기능이 아니다. 그래서 타입은 **"뭘 했나"가 아니라 "어디를 건드렸나"로 먼저 갈라진다**:

| type | 용도 |
|------|------|
| feat | `src/` 이하 새 기능 (메인 앱) |
| fix | `src/` 이하 버그 수정 |
| refactor | `src/` 이하 기능 변경 없는 코드 개선 |
| test | 테스트 추가/수정 |
| style | 포맷, 공백, 이름 변경 |
| script | `scripts/` 이하 변경 전체 — 신규 스크립트 추가든 버그 수정이든 리팩터든, 성격과 무관하게 경로 기준으로 이 타입 하나만 사용. 보조 도구이므로 feat/fix로 나누지 않음 |
| skill | `.claude/skills/` 스킬 정의/등록 변경 (`SKILL.md`의 `useable-scripts:` 필드 등) |
| docs | 순수 설명 문서 (`docs/`, `README.md` 등). 실행 코드·스킬 정의는 건드리지 않음 — `scripts/`나 `.claude/skills/` 경로 변경 시 사용 불가 |
| chore | 빌드·설정·기타 (`package.json`, `.gitignore`, `.claude/settings.json`, `pyproject.toml` 등) |

### Path → Type 우선순위

파일 경로가 여러 타입에 걸치면 아래 순서로 판정 (위에서부터 먼저 매칭되는 것 사용):

1. `scripts/**` 이 하나라도 포함 → `script` (다른 경로와 섞였으면 커밋을 나눔)
2. `.claude/skills/**` 포함 → `skill`
3. `src/**` 만 포함 → feat/fix/refactor/test/style 중 성격에 맞게 선택
4. `docs/**`, `README.md` 등 순수 문서 → `docs`
5. 그 외 (설정/빌드 파일) → `chore`

scope: 변경 컴포넌트명 (e.g. `navbar`, `archive`, `i18n`, `hero`, `tooling`).

<!-- [STEPS] -->
## Invocation

When user invokes `/git-commit <file(s)> "<subject>" ["<body>"]`:

### Step 1: Parse Arguments

Extract from user input:
- **files**: 변경된 파일 경로 목록
- **subject**: `type(scope): 한국어 제목` 형식 문자열
- **body**: 본문 (선택)

### Step 2: Validate Subject Format

subject가 `type(scope): ` 패턴인지 확인. 아니면 사용자에게 형식 안내 후 중단.

### Step 3: Execute

```bash
uv run git-commit <file1> [file2 ...] -m "<subject>" [--body "<body>"]
```

`--dry-run` 먼저 실행해 계획 확인 후 본 실행하는 것도 가능.

### Step 4: Report

성공:
```
커밋 완료: <hash> — <subject>
```
실패: 에러 코드와 stderr 안내.

<!-- [OUTPUT] -->
## Output

스크립트 stdout:
```json
{"ok": true, "hash": "abc1234", "message": "feat(navbar): 설명"}
```

또는 `--json` 없이 실행 시 plain text.

<!-- [CASES] -->
## Special Cases

### 여러 파일 커밋
```bash
uv run git-commit a.tsx b.tsx c.md -m "refactor(navbar): 함수 분리"
```

### dry-run 미리보기
```bash
uv run git-commit src/components/Hero.tsx -m "feat(hero): 애니메이션 추가" --dry-run
```

### 본문 포함
```bash
uv run git-commit src/lib/i18n.tsx -m "fix(i18n): 기본 언어 버그 수정" --body "useLocale() 초기값이 always 'ko'였던 버그 수정"
```

### scripts/ 변경 (성격 무관 — 항상 script 타입)
```bash
uv run git-commit scripts/git_commit.py -m "script(tooling): --amend 옵션 추가"
```
새 스크립트를 추가하는 경우도 동일하게 `script` — `feat`이 아님.

### nothing to commit
staged 변경이 없으면 `COMMIT_FAILED` 반환. `git status`로 확인 후 재시도.

<!-- [QUALITY] -->
## Quality Checklist
- [ ] subject가 `type(scope): 한국어` 형식인지 확인
- [ ] 파일 경로가 프로젝트 루트 기준 상대경로인지 확인
- [ ] 파일이 `scripts/`에 있는데 type을 `feat`/`fix`로 쓰지 않았는지 확인 (→ `script`)
- [ ] 한 커밋에 관련 없는 변경을 섞지 않았는지 확인 (범위가 넓어지면 커밋을 나눔)
- [ ] push는 사용자 수동 (`origin`에 자동 push 안 함)

<!-- [NOTES] -->
## Notes

- 스크립트: `scripts/git_commit.py`
- push 금지: 사용자가 수동 push, 이 스킬은 커밋만 담당
- 이 스킬은 2026-07-10 사고(사용자 브리핑 문서를 세션이 확인 없이 삭제하고 다른 방향으로 재작성한 사건) 이후, 커밋을 잘게·자주 나누기 위해 도입됨. 파일 삭제·git 재초기화·전면 재작성처럼 되돌리기 어려운 작업은 이 스킬로 대체되지 않는다 — 그런 작업은 여전히 사전에 사용자 확인이 필요하다.
