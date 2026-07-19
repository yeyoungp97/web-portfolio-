# PlayEntryRow 설명/날짜 폰트 크기 조정 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `PlayEntryRow`의 설명 텍스트를 17px(`text-sm`), 날짜 텍스트를 13px(`text-caption`)로 바꾸고, 두 크기를 `globals.css`에 이름 있는 토큰으로 저장한다.

**Architecture:** `globals.css`의 `@theme` 블록에 `--text-sm`(17px, `--text-md`와 `--text-h3` 사이)와 `--text-caption`(13px, `--text-body`와 `--text-nav` 사이) 토큰을 크기 내림차순을 유지하며 추가하고, `PlayEntryRow.tsx`의 설명/날짜 클래스를 각각 `text-sm`/`text-caption`으로 교체한다. 제목(`text-md`, 19px)은 그대로 둔다.

**Tech Stack:** Next.js, React, Tailwind CSS v4 (`@theme` 커스텀 토큰)

**참고 스펙:** [docs/superpowers/specs/2026-07-19-play-entry-row-sizes-design.md](../specs/2026-07-19-play-entry-row-sizes-design.md)

**테스트 정책 참고:** 이 프로젝트에는 자동화 테스트 프레임워크가 없다. `npm run lint`와 최종 실제 브라우저 수동 검증으로 검증한다.

**주의:** `src/app/globals.css`에는 이 계획과 무관한, 아직 커밋되지 않은 로컬 수정(`--color-thumbnail` 값)이 있을 수 있다. 이 계획의 작업자는 그 줄을 건드리지 않는다.

---

### Task 1: `text-sm`, `text-caption` 토큰 추가 및 `PlayEntryRow`에 적용

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/PlayEntryRow.tsx`

- [ ] **Step 1: `globals.css`의 현재 관련 부분 확인**

`src/app/globals.css`의 `--text-md`, `--text-h3`, `--text-body`, `--text-nav` 선언 부분 (다른 줄, 특히 `--color-thumbnail` 값은 로컬에서 수정 중일 수 있으니 그대로 둘 것):

```css
  --text-md: 19px; /* text-h2와 text-body의 중간값 — /play 리스트 항목 제목/설명 크기 통일용 */
  --text-md--line-height: 1.4;
  --text-md--letter-spacing: -0.015em;

  --text-h3: 15px;
  --text-h3--line-height: 1.3;
  --text-h3--letter-spacing: -0.01em;

  --text-body: 15px;
  --text-body--line-height: 1.6;
  --text-body--letter-spacing: -0.01em;

  --text-nav: 12px; /* nav/GNB items, one step below body */
  --text-nav--line-height: 1.4;
  --text-nav--letter-spacing: -0.01em;
```

- [ ] **Step 2: `--text-md`와 `--text-h3` 사이에 `--text-sm` 삽입, `--text-body`와 `--text-nav` 사이에 `--text-caption` 삽입**

전체가 다음과 같아지도록 수정한다 (크기 내림차순 40/23/19/17/15/15/13/12/11 유지):

```css
  --text-md: 19px; /* text-h2와 text-body의 중간값 — /play 리스트 항목 제목/설명 크기 통일용 */
  --text-md--line-height: 1.4;
  --text-md--letter-spacing: -0.015em;

  --text-sm: 17px; /* text-md보다 2px 작음 — /play 리스트 항목 설명 텍스트용 */
  --text-sm--line-height: 1.5;
  --text-sm--letter-spacing: -0.01em;

  --text-h3: 15px;
  --text-h3--line-height: 1.3;
  --text-h3--letter-spacing: -0.01em;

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

`--color-thumbnail` 줄이나 파일의 다른 부분은 건드리지 않는다.

- [ ] **Step 3: `PlayEntryRow.tsx`의 설명/날짜 클래스 교체**

`src/components/PlayEntryRow.tsx`에서 현재:

```tsx
            <p className="mt-4 text-md font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-xs font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
```

를 다음으로 교체 (`text-md` → `text-sm`, `text-xs` → `text-caption`만 변경, 나머지는 그대로):

```tsx
            <p className="mt-4 text-sm font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-caption font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
```

제목(`text-md`)과 썸네일(`text-h2`), 레이아웃은 변경하지 않는다.

- [ ] **Step 4: lint 실행**

Run: `npm run lint`
Expected: 통과, 에러 없음.

- [ ] **Step 5: 개발 서버 실행 및 육안 확인**

Run: `npm run dev`

브라우저에서 `http://localhost:3000/play` 접속 후 확인 (실제 브라우저 사용):
- 설명 텍스트가 제목보다 눈에 띄게 작아졌는지 (제목 19px vs 설명 17px)
- 날짜 텍스트가 이전보다 커졌는지 (11px → 13px)
- 다른 페이지의 텍스트 크기는 영향받지 않는지

- [ ] **Step 6: 커밋**

```bash
uv run git-commit src/app/globals.css src/components/PlayEntryRow.tsx -m "feat(play): 설명 17px(text-sm), 날짜 13px(text-caption) 토큰 적용"
```

---

## Post-Implementation

이 계획은 `docs/superpowers/specs/2026-07-19-play-entry-row-sizes-design.md`의 "목표" 섹션(설명 17px, 날짜 13px, 이름 있는 토큰, 내림차순 정렬 유지)을 Task 1 하나로 모두 커버한다. "범위 밖"에 명시된 제목 크기 변경, 다른 페이지 영향은 포함하지 않는다.
