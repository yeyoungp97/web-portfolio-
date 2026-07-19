# PlayEntryRow 날짜 크기 축소 (text-caption 제거) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `PlayEntryRow`의 날짜 텍스트를 13px(`text-caption`)에서 11px로 되돌리고, 값이 기존 `--text-xs`와 완전히 동일하므로 `--text-caption` 토큰을 삭제한 뒤 `text-xs`를 재사용한다.

**Architecture:** `globals.css`에서 `--text-caption` 관련 3줄을 삭제하고, `PlayEntryRow.tsx`의 날짜 클래스를 `text-caption`에서 `text-xs`로 되돌린다.

**Tech Stack:** Next.js, React, Tailwind CSS v4 (`@theme` 커스텀 토큰)

**참고 스펙:** [docs/superpowers/specs/2026-07-20-play-entry-date-size-revert-design.md](../specs/2026-07-20-play-entry-date-size-revert-design.md)

**테스트 정책 참고:** 이 프로젝트에는 자동화 테스트 프레임워크가 없다. `npm run lint`와 최종 실제 브라우저 수동 검증으로 검증한다.

**주의:** `src/app/globals.css`에는 이 계획과 무관한, 아직 커밋되지 않은 로컬 수정(`--color-thumbnail` 값)이 있을 수 있다. 이 계획의 작업자는 그 줄을 건드리지 않는다.

---

### Task 1: `--text-caption` 토큰 삭제 및 날짜를 `text-xs`로 되돌리기

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/PlayEntryRow.tsx`

- [ ] **Step 1: `globals.css`의 현재 관련 부분 확인**

`src/app/globals.css`의 `--text-body`, `--text-caption`, `--text-nav` 선언 부분:

```css
  --text-body: 15px;
  --text-body--line-height: 1.6;
  --text-body--letter-spacing: -0.01em;

  --text-caption: 13px; /* /play 리스트 항목 날짜 등 캡션성 텍스트용 */
  --text-caption--line-height: 1.4;
  --text-caption--letter-spacing: -0.01em;

  --text-nav: 12px; /* nav/GNB items, one step below body */
  --text-nav--line-height: 1.4;
  --text-nav--letter-spacing: -0.01em;
```

- [ ] **Step 2: `--text-caption` 3줄(및 그 앞 빈 줄) 삭제**

다음과 같이 `--text-body` 블록 다음에 바로 `--text-nav` 블록이 오도록 만든다:

```css
  --text-body: 15px;
  --text-body--line-height: 1.6;
  --text-body--letter-spacing: -0.01em;

  --text-nav: 12px; /* nav/GNB items, one step below body */
  --text-nav--line-height: 1.4;
  --text-nav--letter-spacing: -0.01em;
```

`--color-thumbnail` 줄이나 파일의 다른 부분(특히 `--text-md`, `--text-sm`)은 건드리지 않는다.

- [ ] **Step 3: `PlayEntryRow.tsx`의 날짜 클래스를 `text-xs`로 되돌리기**

`src/components/PlayEntryRow.tsx`에서 현재:

```tsx
          <p className="mt-8 text-caption font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
```

를 다음으로 교체 (`text-caption` → `text-xs`만 변경):

```tsx
          <p className="mt-8 text-xs font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
```

설명(`text-sm`), 제목(`text-md`), 썸네일, 레이아웃은 변경하지 않는다.

- [ ] **Step 4: lint 실행**

Run: `npm run lint`
Expected: 통과, 에러 없음. `text-caption` 클래스나 `--text-caption` 토큰이 코드베이스 어디에도 남아있지 않아야 한다.

Run 추가 확인: `grep -rn "text-caption" src/`
Expected: 결과 없음 (아무 곳에서도 참조되지 않음)

- [ ] **Step 5: 개발 서버 실행 및 육안 확인**

Run: `npm run dev`

브라우저에서 `http://localhost:3000/play` 접속 후 확인 (실제 브라우저 사용):
- 날짜 텍스트가 이전보다 작아졌는지 (13px → 11px)
- 설명(17px)과 제목(19px) 크기는 변경 없이 그대로인지

- [ ] **Step 6: 커밋**

```bash
uv run git-commit src/app/globals.css src/components/PlayEntryRow.tsx -m "fix(play): 날짜 크기를 11px(text-xs)로 되돌리고 중복 text-caption 토큰 제거"
```

---

## Post-Implementation

이 계획은 `docs/superpowers/specs/2026-07-20-play-entry-date-size-revert-design.md`의 "목표" 섹션(11px로 복귀, `--text-caption` 삭제, 중복 토큰 방지)을 Task 1 하나로 모두 커버한다. "범위 밖"에 명시된 다른 토큰·제목·썸네일·레이아웃 변경은 포함하지 않는다.
