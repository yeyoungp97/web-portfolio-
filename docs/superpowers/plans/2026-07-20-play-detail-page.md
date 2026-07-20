# Play Detail Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/play` 목록의 카드를 클릭 가능하게 만들고, `/play/[id]` 상세 페이지에서 제목/날짜/설명과 함께 텍스트·이미지가 자유롭게 섞인 본문 블록을 순서대로 보여준다.

**Architecture:** 기존 `/projects/[id]`, `/archive/[id]`, `/history/[slug]` 라우트와 동일한 정적 라우트 패턴(`generateStaticParams` + id로 배열에서 찾기 + `notFound()`)을 따른다. `src/lib/play.ts`의 `PlayEntry`에서 `thumbnailLabel`(텍스트 라벨)을 제거하고 `thumbnailImageUrl`(목록 카드용 실제 이미지)과 `blocks`(상세 페이지 본문 — `{type:"text"}` | `{type:"image"}` 순서 배열)를 추가한다. `PlayEntryRow.tsx`는 `Link`로 감싸 `/play/${id}`로 이동하게 하고, 썸네일은 텍스트 라벨 대신 `thumbnailImageUrl` 이미지를 렌더링한다. 새 컴포넌트 `PlayDetailContent.tsx`가 `blocks` 배열을 순회하며 텍스트 블록은 문단으로, 이미지 블록은 크롭 없이 원본 비율 그대로 렌더링한다.

**Tech Stack:** Next.js (App Router, Client/Server Components), React, Tailwind CSS v4, `next/link`. 자동화 테스트 프레임워크가 없으므로(기존 Project/Archive/History 상세 페이지 작업과 동일) `npx tsc --noEmit` / `npm run lint` / `npm run build` 및 개발 서버 기반 실제 브라우저 확인으로 검증한다.

---

### Task 1: `src/lib/play.ts` 데이터 레이어 확장

**Files:**
- Modify: `src/lib/play.ts` (전체 교체)

- [ ] **Step 1: 전체 파일을 아래 내용으로 교체**

`thumbnailLabel` 필드를 제거하고 `thumbnailImageUrl`, `blocks`를 추가한다. `play-01`은 텍스트-이미지-텍스트-이미지가 섞인 항목, `play-02`는 세로로 긴 이미지 1장짜리 항목(피그마 스크롤 캡처 같은 케이스)으로 구성해 두 레이아웃 케이스를 모두 커버한다.

```ts
import type { Bilingual } from "@/lib/i18n";

export type PlayContentBlock =
  | { type: "text"; text: Bilingual }
  | { type: "image"; imageUrl: string };

export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: Bilingual;
  thumbnailImageUrl: string;
  blocks: PlayContentBlock[];
};

/**
 * Placeholder play data — replace with real personal projects.
 * Structure only: titles, descriptions, dates, and blocks below are not real yet.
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
    thumbnailImageUrl: "https://picsum.photos/seed/play-01-thumb/1200/600",
    blocks: [
      {
        type: "text",
        text: {
          en: "[Play 01] Body placeholder — the first paragraph of the write-up goes here.",
          ko: "[Play 01] 본문 플레이스홀더 — 글의 첫 문단이 들어갈 자리입니다.",
        },
      },
      { type: "image", imageUrl: "https://picsum.photos/seed/play-01-a/1200/700" },
      {
        type: "text",
        text: {
          en: "[Play 01] Body placeholder — a second paragraph continuing the write-up.",
          ko: "[Play 01] 본문 플레이스홀더 — 글을 이어가는 두 번째 문단입니다.",
        },
      },
      { type: "image", imageUrl: "https://picsum.photos/seed/play-01-b/1200/700" },
    ],
  },
  {
    id: "play-02",
    title: { en: "[Play 02] Title placeholder", ko: "[Play 02] 제목 플레이스홀더" },
    description: {
      en: "[Play 02] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 02] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
    date: { en: "May 2, 2026", ko: "2026년 5월 2일" },
    thumbnailImageUrl: "https://picsum.photos/seed/play-02-thumb/1200/600",
    blocks: [
      { type: "image", imageUrl: "https://picsum.photos/seed/play-02-scroll/1200/3600" },
    ],
  },
];

export function getPlayEntryById(id: string): PlayEntry | undefined {
  return PLAY_ENTRIES.find((entry) => entry.id === id);
}
```

- [ ] **Step 2: 타입 체크 (아직 `thumbnailLabel`을 참조하는 `PlayEntryRow.tsx`에서 에러가 나는 게 정상)**

Run: `npx tsc --noEmit`
Expected: `src/components/PlayEntryRow.tsx`에서 `Property 'thumbnailLabel' does not exist` 에러 — Task 2에서 해소됨. 다른 에러가 없는지만 확인.

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/lib/play.ts -m "feat(play): 상세 페이지용 블록 콘텐츠(blocks)와 썸네일 이미지 필드 추가"
```

---

### Task 2: `PlayEntryRow.tsx`를 클릭 가능하게 만들고 썸네일을 실제 이미지로 교체

**Files:**
- Modify: `src/components/PlayEntryRow.tsx` (전체 교체)

- [ ] **Step 1: 전체 파일을 아래 내용으로 교체**

카드 전체를 `/play/${entry.id}`로 이동하는 `Link`로 감싼다. 기존 `hover:bg-surface-secondary` 전환은 안쪽 grid `div`에 그대로 두고, 바깥 `border-t border-border`를 `Link`로 옮긴다. 썸네일 박스는 가운데 텍스트 라벨 대신 `thumbnailImageUrl` 이미지를 채운다.

```tsx
"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

export default function PlayEntryRow({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <Link href={`/play/${entry.id}`} className="block border-t border-border">
      <div className="grid grid-cols-1 gap-6 rounded-card px-6 py-10 transition-colors duration-200 hover:bg-surface-secondary md:grid-cols-2 md:gap-10 md:py-16">
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-md font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-sm font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-caption font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
        </div>
        <div className="aspect-[2/1] overflow-hidden rounded-3xl bg-thumbnail">
          <img
            src={entry.thumbnailImageUrl}
            alt={t(entry.title)}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: 타입 체크 + 린트**

Run: `npx tsc --noEmit && npm run lint`
Expected: 에러 없음 (`<img>` 사용으로 인한 `@next/next/no-img-element` 경고는 허용 — 외부 URL 이미지라 `next/image` 리모트 패턴 설정은 이번 스코프에 포함하지 않음, `SavedItemDetailContent.tsx`와 동일한 판단)

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/PlayEntryRow.tsx -m "fix(play): 카드를 상세 페이지로 연결하고 썸네일을 실제 이미지로 교체 (기존엔 클릭해도 무반응이었음)"
```

---

### Task 3: `PlayDetailContent` 컴포넌트 생성

**Files:**
- Create: `src/components/PlayDetailContent.tsx`

- [ ] **Step 1: 컴포넌트 작성**

`SavedItemDetailContent.tsx`/`HistoryDetailContent.tsx`와 동일한 뒤로가기 링크 + 헤더 구조를 따르되, 배너 한 장 대신 `entry.blocks`를 순서대로 순회해 텍스트 블록은 문단으로, 이미지 블록은 `aspect-[2/1]` 크롭 없이 원본 비율 그대로(`h-auto w-full`) 렌더링한다 — `play-02`처럼 세로로 긴 이미지가 잘리지 않도록 하기 위함이다.

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

const COPY = {
  back: { en: "Back to play", ko: "플레이로 돌아가기" },
};

export default function PlayDetailContent({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/play"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <p className="mt-6 text-body font-semibold text-content-secondary">{t(entry.date)}</p>
        <h1 className="mt-2 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(entry.title)}
        </h1>
        <p className="mt-6 max-w-xl text-body font-regular font-sans text-content-secondary text-balance">
          {t(entry.description)}
        </p>

        {entry.blocks.map((block, index) =>
          block.type === "text" ? (
            <p
              key={`${entry.id}-block-${index}`}
              className="mt-10 max-w-xl text-body font-regular font-sans text-content-secondary text-balance"
            >
              {t(block.text)}
            </p>
          ) : (
            <div
              key={`${entry.id}-block-${index}`}
              className="relative mt-10 overflow-hidden rounded-3xl bg-surface-secondary"
            >
              <img src={block.imageUrl} alt="" className="h-auto w-full" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 타입 체크 + 린트**

Run: `npx tsc --noEmit && npm run lint`
Expected: 에러 없음 (`no-img-element` 경고는 Task 2와 동일하게 허용)

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/PlayDetailContent.tsx -m "feat(play): 상세 페이지 컨텐츠 컴포넌트 추가 (텍스트/이미지 블록 순서 렌더링)"
```

---

### Task 4: `/play/[id]` 라우트 생성

**Files:**
- Create: `src/app/play/[id]/page.tsx`

- [ ] **Step 1: `archive/[id]/page.tsx`와 동일한 패턴으로 라우트 작성**

```tsx
import { notFound } from "next/navigation";
import { PLAY_ENTRIES, getPlayEntryById } from "@/lib/play";
import PlayDetailContent from "@/components/PlayDetailContent";

export function generateStaticParams() {
  return PLAY_ENTRIES.map((entry) => ({ id: entry.id }));
}

export default async function PlayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = getPlayEntryById(id);

  if (!entry) {
    notFound();
  }

  return <PlayDetailContent entry={entry} />;
}
```

- [ ] **Step 2: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공, `/play/play-01`, `/play/play-02`가 정적 경로로 생성됨.

- [ ] **Step 3: 커밋**

```bash
uv run git-commit "src/app/play/[id]/page.tsx" -m "feat(play): /play/[id] 상세 페이지 라우트 추가"
```

---

### Task 5: 전체 검증

**Files:** (읽기 전용, 수정 없음)

- [ ] **Step 1: 전체 빌드 + 린트**

Run: `npm run build && npm run lint`
Expected: 둘 다 에러 없이 성공. 빌드 로그에 `/play/play-01`, `/play/play-02` 정적 경로 확인.

- [ ] **Step 2: 실제 브라우저에서 확인**

[[feedback_verify_in_real_browser]]에 따라 IDE 내장 브라우저가 아닌 실제 브라우저 사용 여부를 사용자에게 먼저 확인. `npm run dev` 실행 후:

1. `/play` 목록에서 카드 썸네일이 텍스트 라벨이 아니라 실제 이미지로 보이는지 확인
2. `play-01` 카드 클릭 → `/play/play-01`로 이동, 뒤로가기 링크 → 날짜 → 제목 → 설명 → 텍스트/이미지 블록이 순서대로(문단-이미지-문단-이미지) 보이는지 확인
3. `play-02` 카드 클릭 → `/play/play-02`로 이동, 세로로 긴 이미지가 잘리지 않고 원본 비율로 전체가 보이는지 확인 (2:1 박스로 크롭되지 않아야 함)
4. "플레이로 돌아가기" 클릭 시 `/play`로 돌아가는지 확인
5. 한국어/영어 토글 시 두 상세 페이지의 라벨과 텍스트 블록이 모두 올바르게 바뀌는지 확인
6. `http://localhost:3000/play/not-a-real-id`가 404를 보여주는지 확인

- [ ] **Step 3: 문제 없으면 완료 — 별도 커밋 불필요 (검증 전용 태스크)**
