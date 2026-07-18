# PlayEntryRow 제목/설명 폰트 크기 통일 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `PlayEntryRow`의 제목과 설명 텍스트가 동일한 폰트 크기(기존 `text-h2`(23px)와 `text-body`(15px)의 중간값)를 쓰도록 하고, 이 크기를 `globals.css`에 재사용 가능한 새 토큰 `text-md`로 저장한다.

**Architecture:** `globals.css`의 `@theme` 블록에 `--text-md`(19px/1.4/-0.015em) 토큰을 추가하고, `PlayEntryRow.tsx`의 제목/설명 클래스에서 `text-h2`/`text-body`를 `text-md`로 교체한다. 굵기(`font-semibold`/`font-regular`)는 그대로 유지한다.

**Tech Stack:** Next.js, React, Tailwind CSS v4 (`@theme` 커스텀 토큰)

**참고 스펙:** [docs/superpowers/specs/2026-07-19-play-entry-row-text-md-design.md](../specs/2026-07-19-play-entry-row-text-md-design.md)

**테스트 정책 참고:** 이 프로젝트에는 자동화 테스트 프레임워크가 없다. `npm run lint`와 최종 실제 브라우저 수동 검증으로 검증한다.

**주의:** `src/app/globals.css`에는 이 계획과 무관한, 아직 커밋되지 않은 로컬 수정(`--color-thumbnail` 값)이 있을 수 있다. 이 계획의 작업자는 그 줄을 건드리지 않고, `--text-h3`/`--text-body` 선언 부분만 수정한다.

---

### Task 1: `text-md` 토큰 추가 및 `PlayEntryRow`에 적용

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/PlayEntryRow.tsx`

- [ ] **Step 1: `globals.css`의 현재 관련 부분 확인**

`src/app/globals.css`의 `--text-h2`, `--text-h3` 선언 부분 (다른 줄, 특히 `--color-thumbnail` 값은 로컬에서 수정 중일 수 있으니 그대로 둘 것):

```css
  --text-h2: 23px;
  --text-h2--line-height: 1.2;
  --text-h2--letter-spacing: -0.02em;

  --text-h3: 15px;
  --text-h3--line-height: 1.3;
  --text-h3--letter-spacing: -0.01em;
```

- [ ] **Step 2: `--text-h2`와 `--text-h3` 사이에 `--text-md` 토큰 삽입 (크기 내림차순 유지, 용도 주석 포함)**

```css
  --text-h2: 23px;
  --text-h2--line-height: 1.2;
  --text-h2--letter-spacing: -0.02em;

  --text-md: 19px; /* text-h2와 text-body의 중간값 — /play 리스트 항목 제목/설명 크기 통일용 */
  --text-md--line-height: 1.4;
  --text-md--letter-spacing: -0.015em;

  --text-h3: 15px;
  --text-h3--line-height: 1.3;
  --text-h3--letter-spacing: -0.01em;
```

- [ ] **Step 3: `PlayEntryRow.tsx`의 제목/설명 클래스 교체**

`src/components/PlayEntryRow.tsx`에서 현재:

```tsx
            <h3 className="text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-body font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
```

를 다음으로 교체 (`text-h2` → `text-md`, `text-body` → `text-md`만 변경, 나머지 클래스는 그대로):

```tsx
            <h3 className="text-md font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-md font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
```

파일 내 다른 부분(날짜, 썸네일, 바깥 레이아웃)은 변경하지 않는다.

- [ ] **Step 4: lint 실행**

Run: `npm run lint`
Expected: 통과, 에러 없음. `text-md`가 `globals.css`에 정의돼 있으므로 Tailwind가 정상적으로 유틸리티 클래스를 생성해야 한다.

- [ ] **Step 5: 개발 서버 실행 및 육안 확인**

Run: `npm run dev`

브라우저에서 `http://localhost:3000/play` 접속 후 확인 (실제 브라우저 사용):
- 제목과 설명의 글자 크기가 육안으로 동일하게 보이는지
- 제목은 여전히 굵게(semibold), 설명은 여전히 보통 굵기(regular)로 구분되는지
- 홈, 프로젝트, 아카이브 등 다른 페이지의 텍스트 크기는 그대로인지 (영향 없어야 함)

- [ ] **Step 6: 커밋**

두 파일을 함께 커밋한다 (토큰과 그 사용처가 하나의 의미 단위이므로):

```bash
uv run git-commit src/app/globals.css src/components/PlayEntryRow.tsx -m "feat(play): 제목/설명 폰트 크기를 text-md 토큰으로 통일"
```

---

## Post-Implementation

이 계획은 `docs/superpowers/specs/2026-07-19-play-entry-row-text-md-design.md`의 "목표" 섹션(동일 크기, 중간값 계산, 새 토큰, 굵기 유지)을 Task 1 하나로 모두 커버한다. "범위 밖"에 명시된 다른 페이지의 `text-h2`/`text-body` 사용처와 폰트 굵기 변경은 포함하지 않는다.
