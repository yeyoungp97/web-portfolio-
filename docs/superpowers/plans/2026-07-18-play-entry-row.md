# PlayEntryRow 컴포넌트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/play` 페이지의 3열 카드 그리드를 좌(텍스트)/우(썸네일) 분할 리스트 레이아웃으로 교체하고, 항목 렌더링을 새 컴포넌트 `PlayEntryRow`로 분리한다.

**Architecture:** `PlayEntry` 데이터 타입에 `date`/`thumbnailLabel` 필드를 추가하고, 항목 하나의 레이아웃(제목/설명/날짜 + 세이지그린 썸네일 플레이스홀더 + 호버 배경)을 담당하는 `PlayEntryRow.tsx`를 신설한다. `PlayListContent.tsx`는 그 컴포넌트를 세로로 나열하는 조립 역할만 남긴다.

**Tech Stack:** Next.js, React, Tailwind CSS v4 (`@theme` 커스텀 토큰)

**참고 스펙:** [docs/superpowers/specs/2026-07-18-play-entry-row-design.md](../specs/2026-07-18-play-entry-row-design.md)

**테스트 정책 참고:** 이 프로젝트에는 자동화 테스트 프레임워크가 없다 (`package.json`에 `dev`/`build`/`start`/`lint`만 존재). 각 태스크는 `npm run lint`와 최종 실제 브라우저 수동 검증으로 검증한다.

---

### Task 1: `PlayEntry` 데이터 모델 확장

**Files:**
- Modify: `src/lib/play.ts`

- [ ] **Step 1: 현재 파일 확인**

`src/lib/play.ts` 전체 내용:

```ts
import type { Bilingual } from "@/lib/i18n";

export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
};

/**
 * Placeholder play data — replace with real personal projects.
 * Structure only: titles and descriptions below are not real yet.
 */
export const PLAY_ENTRIES: PlayEntry[] = [
  {
    id: "play-01",
    title: { en: "[Play 01] Title placeholder", ko: "[Play 01] 제목 플레이스홀더" },
    description: {
      en: "[Play 01] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 01] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
  },
  {
    id: "play-02",
    title: { en: "[Play 02] Title placeholder", ko: "[Play 02] 제목 플레이스홀더" },
    description: {
      en: "[Play 02] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 02] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
  },
];
```

- [ ] **Step 2: 파일 전체를 아래 내용으로 교체**

```ts
import type { Bilingual } from "@/lib/i18n";

export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: Bilingual;
  thumbnailLabel: Bilingual;
};

/**
 * Placeholder play data — replace with real personal projects.
 * Structure only: titles, descriptions, dates, and thumbnail labels below are not real yet.
 */
export const PLAY_ENTRIES: PlayEntry[] = [
  {
    id: "play-01",
    title: { en: "[Play 01] Title placeholder", ko: "[Play 01] 제목 플레이스홀더" },
    description: {
      en: "[Play 01] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 01] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
    date: { en: "June 19, 2026", ko: "2026년 6월 19일" },
    thumbnailLabel: {
      en: "[Play 01] Illustration placeholder",
      ko: "[Play 01] 일러스트 플레이스홀더",
    },
  },
  {
    id: "play-02",
    title: { en: "[Play 02] Title placeholder", ko: "[Play 02] 제목 플레이스홀더" },
    description: {
      en: "[Play 02] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 02] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
    date: { en: "May 2, 2026", ko: "2026년 5월 2일" },
    thumbnailLabel: {
      en: "[Play 02] Illustration placeholder",
      ko: "[Play 02] 일러스트 플레이스홀더",
    },
  },
];
```

- [ ] **Step 3: lint 실행**

Run: `npm run lint`
Expected: `src/lib/play.ts`는 통과. `src/components/PlayListContent.tsx`가 아직 옛 타입을 쓰고 있어도 이 타입은 구조적으로 호환되므로(필드 추가만 했으므로) 에러가 나지 않아야 한다.

- [ ] **Step 4: 커밋**

```bash
uv run git-commit src/lib/play.ts -m "feat(play): PlayEntry에 date, thumbnailLabel 필드 추가"
```

---

### Task 2: 썸네일 색상 토큰 추가

**Files:**
- Modify: `src/app/globals.css:24-26`

- [ ] **Step 1: 현재 코드 확인**

`src/app/globals.css`의 23~26번 줄:

```css
  --color-content-invert-primary: #fff;
  --color-surface-primary: #f3f3f0;
  --color-surface-secondary: #e6e5e0;
  --color-border: #1a1a1a1a;
```

- [ ] **Step 2: `--color-surface-secondary` 아래에 새 토큰 추가**

23~27번 줄이 되도록 교체:

```css
  --color-content-invert-primary: #fff;
  --color-surface-primary: #f3f3f0;
  --color-surface-secondary: #e6e5e0;
  --color-thumbnail: #a6afa2;
  --color-border: #1a1a1a1a;
```

- [ ] **Step 3: lint 실행**

Run: `npm run lint`
Expected: 통과 (CSS 파일은 ESLint 대상이 아니므로 영향 없음)

- [ ] **Step 4: 커밋**

```bash
uv run git-commit src/app/globals.css -m "feat(play): Play 썸네일용 세이지그린 색상 토큰 추가"
```

---

### Task 3: `PlayEntryRow` 컴포넌트 생성

**Files:**
- Create: `src/components/PlayEntryRow.tsx`

**Depends on:** Task 1 (`PlayEntry` 타입에 `date`/`thumbnailLabel` 필요), Task 2 (`bg-thumbnail` 토큰 필요)

- [ ] **Step 1: 새 파일 작성**

`src/components/PlayEntryRow.tsx`:

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

export default function PlayEntryRow({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <div className="border-t border-border">
      <div className="grid grid-cols-1 gap-6 rounded-card px-6 py-10 transition-colors duration-200 hover:bg-surface-secondary md:grid-cols-2 md:items-stretch md:gap-10 md:py-16">
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-body font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-xs font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
        </div>
        <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-thumbnail p-6 text-center md:aspect-auto md:h-full">
          <span className="text-h2 font-semibold font-sans text-content-invert-primary text-balance">
            {t(entry.thumbnailLabel)}
          </span>
        </div>
      </div>
    </div>
  );
}
```

주의: 바깥 `div`(`border-t border-border`)에는 패딩이 없다 — 구분선이 항목 전체 너비로 곧게 이어지도록. 안쪽 `div`가 `px-6 py-10`(모바일) / `md:py-16`(데스크톱) 패딩과 `hover:bg-surface-secondary`를 함께 가진다 — 그래서 회색 호버 배경이 구분선에 닿지 않고 패딩 안쪽에만 나타난다.

- [ ] **Step 2: lint 실행**

Run: `npm run lint`
Expected: 통과. `entry.date`, `entry.thumbnailLabel` 타입 에러가 없어야 한다 (Task 1에서 이미 필드를 추가했으므로).

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/PlayEntryRow.tsx -m "feat(play): 좌우 분할 레이아웃의 PlayEntryRow 컴포넌트 추가"
```

---

### Task 4: `PlayListContent`를 `PlayEntryRow` 리스트로 교체

**Files:**
- Modify: `src/components/PlayListContent.tsx`

**Depends on:** Task 3

- [ ] **Step 1: 현재 파일 확인**

`src/components/PlayListContent.tsx` 전체 내용:

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  heading: { en: "Play", ko: "플레이" },
  empty: { en: "Nothing here yet.", ko: "아직 등록된 작업이 없습니다." },
};

export default function PlayListContent({ entries }: { entries: PlayEntry[] }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <h1 className="mt-6 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(COPY.heading)}
        </h1>

        {entries.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-card p-6 transition-colors duration-200 hover:bg-surface-secondary"
              >
                <h3 className="text-h3 font-semibold font-sans text-content-primary text-balance">
                  {t(entry.title)}
                </h3>
                <p className="mt-4 text-body font-regular text-content-secondary text-balance">
                  {t(entry.description)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: import 추가 및 리스트 렌더링 부분 교체**

파일 상단 import 목록에 `PlayEntryRow`를 추가한다:

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";
import PlayEntryRow from "@/components/PlayEntryRow";
```

`entries.length === 0 ? ... : (...)` 블록에서 `else` 분기(3열 그리드)를 다음으로 교체한다:

```tsx
        {entries.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16">
            {entries.map((entry) => (
              <PlayEntryRow key={entry.id} entry={entry} />
            ))}
          </div>
        )}
```

파일의 나머지 부분(상단 `Link`/`h1`, `COPY` 상수, 함수 시그니처)은 변경하지 않는다.

- [ ] **Step 3: lint 실행**

Run: `npm run lint`
Expected: 통과, 에러 없음

- [ ] **Step 4: 개발 서버 실행 및 육안 확인**

Run: `npm run dev`

브라우저에서 `http://localhost:3000/play` 접속 후 확인 (실제 브라우저 사용 — VSCode 내장 Simple Browser는 가짜 시각 버그를 보일 수 있음):
- 항목이 세로로 나열되고 각 항목 위(첫 항목 포함)에 얇은 구분선이 보이는지
- 데스크톱 너비에서 왼쪽(제목/설명/날짜)과 오른쪽(세이지그린 썸네일)이 나란히 배치되고 높이가 맞는지
- 브라우저 창을 좁혀 모바일 너비로 만들었을 때 텍스트가 위, 썸네일이 아래로 세로 스택되는지
- 항목 위에 마우스를 올렸을 때만 회색 배경(`#e6e5e0`)이 부드럽게 나타나고, 구분선 자체에는 배경이 묻지 않는지
- 마우스를 뗐을 때 회색 배경이 사라지는지
- 왼쪽 하단에 날짜, 오른쪽 썸네일 중앙에 흰색 텍스트가 보이는지
- 언어 전환 시 제목/설명/날짜/썸네일 텍스트가 모두 한/영으로 바뀌는지
- 빈 상태(`entries.length === 0`)는 코드 경로만 유지되고 실제로 트리거하기 어려우므로(현재 `PLAY_ENTRIES`에 2개 항목이 항상 존재) 별도 확인은 생략한다

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/components/PlayListContent.tsx -m "refactor(play): 3열 카드 그리드를 PlayEntryRow 리스트로 교체"
```

---

## Post-Implementation

이 계획은 `docs/superpowers/specs/2026-07-18-play-entry-row-design.md`의 "목표" 섹션 5개 항목(그리드 → 리스트 전면 교체, `PlayEntryRow` 분리, 구분선 + 호버 배경, 플레이스홀더 썸네일, 날짜만 표시)을 Task 1~4로 모두 커버한다. "범위 밖"에 명시된 실제 이미지 업로드, 클릭 가능한 링크화, 다른 페이지 카드 스타일 변경은 이 계획에 포함하지 않는다.
