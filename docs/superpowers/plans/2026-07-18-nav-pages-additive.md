# Nav 구조 개편 v2 (홈 유지, 페이지 추가) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 홈페이지(`/`)는 지금 그대로 두고, 네비바만 `Project/Play/Archive/About Me` 4개의 실제 페이지 라우팅으로 바꾼다. `/play`, `/archive`(새 개념), `/about`을 새로 만들고 `/projects`는 기존 그대로 재사용한다.

**Architecture:** 설계 문서 [2026-07-18-nav-pages-additive-design.md](../specs/2026-07-18-nav-pages-additive-design.md) 참조. 이전 버전(v1, `docs/superpowers/plans/2026-07-18-nav-restructure.md`)과 달리 **삭제나 이관이 전혀 없다** — 홈의 기존 컴포넌트(`WorkCategories`, `ProjectCaseStudy`, `FeatureTimeline`, `ProjectGrid`, `ProjectDeepDive`, `Testimonials`)와 `content.ts`의 관련 상수, 기존 `lib/archive.ts`(연도 타임라인)와 `/archive/[slug]` 라우트는 전부 그대로 둔다. 새 `/archive` 저장-아이템 개념은 이름 충돌을 피하기 위해 별도 파일(`lib/savedArchive.ts`)을 쓴다.

**Tech Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS

---

### Task 1: 네비바 라우팅 개편 (content.ts + Navbar.tsx)

**Files:**
- Modify: `src/lib/content.ts`
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: `src/lib/content.ts`의 `NAV_LINKS` 교체**

[content.ts:3-8](src/lib/content.ts#L3-L8)을 아래로 교체:

```ts
export const NAV_LINKS: { label: Bilingual; href: string }[] = [
  { label: { en: "Project", ko: "프로젝트" }, href: "/projects" },
  { label: { en: "Play", ko: "플레이" }, href: "/play" },
  { label: { en: "Archive", ko: "아카이브" }, href: "/archive" },
  { label: { en: "About Me", ko: "소개" }, href: "/about" },
];
```

**중요: 이 파일의 다른 어떤 export도 건드리지 않는다.** `HERO`, `PROJECT_CASE_STUDY`, `ARCHIVE_TIMELINE`, `TESTIMONIALS`, `TESTIMONIAL_ITEMS`, `PROJECT_GRID`, `ALL_PROJECTS`, `PROJECT_DEEP_DIVE`, `METHOD_COLUMNS`, `FOOTER`, `SOCIAL_LINKS`는 전부 홈페이지가 계속 쓰므로 삭제하거나 수정하지 않는다.

- [ ] **Step 2: `ABOUT_ME` 상수 추가**

[content.ts:91](src/lib/content.ts#L91)의 `METHOD_COLUMNS` export 바로 다음, `FOOTER` export([content.ts:93](src/lib/content.ts#L93)) 바로 앞에 추가:

```ts
export const ABOUT_ME = {
  heading: { en: "About Me", ko: "저에 대해" },
  intro: {
    en: "[About intro placeholder] — to be replaced with a real self-introduction.",
    ko: "[소개 인트로 플레이스홀더] — 실제 자기소개 문장으로 교체 예정입니다.",
  },
} satisfies Record<string, Bilingual>;
```

- [ ] **Step 3: `src/components/Navbar.tsx`에서 `<a>`를 `Link`로 교체**

[Navbar.tsx:3](src/components/Navbar.tsx#L3) 아래에 import 추가:

```tsx
import Link from "next/link";
```

[Navbar.tsx:46-64](src/components/Navbar.tsx#L46-L64)의 로고 `<a href="#" ...>`를 `Link`로 교체 (href를 `/`로 변경):

```tsx
<Link
  href="/"
  className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all ${
    isScrolled ? "duration-150 gap-0" : "duration-300 gap-2"
  }`}
>
  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-content-primary text-[11px] font-semibold tracking-tight text-content-invert-primary">
    YP
  </span>
  <span
    className={`overflow-hidden whitespace-nowrap transition-all ${
      isScrolled
        ? "duration-150 max-w-0 opacity-0"
        : "duration-300 max-w-[220px] opacity-100"
    }`}
  >
    YeYoung Paeng
  </span>
</Link>
```

[Navbar.tsx:71-81](src/components/Navbar.tsx#L71-L81) 데스크톱 nav의 `<a>`를 `Link`로 교체:

```tsx
{NAV_LINKS.map((link) => (
  <Link
    key={link.href}
    href={link.href}
    className={`inline-flex items-center justify-center rounded-full border border-border bg-surface-primary/60 font-semibold text-content-primary transition-all hover:bg-surface-secondary ${
      isScrolled ? "duration-150 h-7 px-3 text-xs" : "duration-300 h-9 px-4 text-nav"
    }`}
  >
    {t(link.label)}
  </Link>
))}
```

[Navbar.tsx:107-116](src/components/Navbar.tsx#L107-L116) 모바일 메뉴의 `<a>`를 `Link`로 교체:

```tsx
{NAV_LINKS.map((link) => (
  <Link
    key={link.href}
    href={link.href}
    className="rounded-lg px-2 py-3 text-nav font-semibold text-content-primary"
    onClick={() => setIsMenuOpen(false)}
  >
    {t(link.label)}
  </Link>
))}
```

나머지(스크롤 축소 로직, 언어 토글, 햄버거 버튼)는 그대로 둔다.

- [ ] **Step 4: `src/app/page.tsx`가 변경되지 않았는지 확인**

이 태스크는 `src/app/page.tsx`나 홈페이지 컴포넌트를 전혀 건드리지 않는다. `git status`로 이 두 파일(`content.ts`, `Navbar.tsx`) 외에 다른 파일이 수정되지 않았는지 확인.

- [ ] **Step 5: 빌드/린트 확인**

Run: `npm run build` — 에러 없이 성공해야 함. `/play`, `/archive`, `/about`은 아직 없어서 nav 링크가 404가 될 수 있지만 빌드 자체는 통과해야 한다 (후속 태스크에서 채워짐).
Run: `npm run lint` — 에러 없음.

- [ ] **Step 6: 커밋**

```bash
uv run git-commit src/lib/content.ts src/components/Navbar.tsx -m "feat(navbar): nav를 project/play/archive/about 페이지 라우팅으로 개편(홈은 유지)"
```

---

### Task 2: `/play` 페이지 신설

**Files:**
- Create: `src/lib/play.ts`
- Create: `src/components/PlayListContent.tsx`
- Create: `src/app/play/page.tsx`

- [ ] **Step 1: `src/lib/play.ts` 생성**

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

- [ ] **Step 2: `src/components/PlayListContent.tsx` 생성**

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
                className="rounded-card border border-border bg-surface-primary p-6"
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

- [ ] **Step 3: `src/app/play/page.tsx` 생성**

```tsx
import { PLAY_ENTRIES } from "@/lib/play";
import PlayListContent from "@/components/PlayListContent";

export default function PlayPage() {
  return <PlayListContent entries={PLAY_ENTRIES} />;
}
```

- [ ] **Step 4: 빌드/린트 확인**

Run: `npm run build` — `/play`가 정적 라우트로 생성되는지 확인.
Run: `npm run lint` — 에러 없음.

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/lib/play.ts src/components/PlayListContent.tsx src/app/play/page.tsx -m "feat(play): 개인 작업 모음 /play 페이지 스캐폴드 추가"
```

---

### Task 3: `/archive` 페이지 신설 (새 개념, 기존 연도 타임라인과 별도 파일)

**Files:**
- Create: `src/lib/savedArchive.ts`
- Create: `src/components/ArchiveListContent.tsx`
- Create: `src/app/archive/page.tsx`

**주의: 기존 `src/lib/archive.ts`와 `src/app/archive/[slug]/page.tsx`는 절대 수정하거나 삭제하지 않는다.** 이들은 홈의 `FeatureTimeline`(연도별 타임라인)이 쓰는 별개의 기능이며 이 태스크와 무관하다. Next.js App Router에서는 `src/app/archive/page.tsx`(정적)와 `src/app/archive/[slug]/page.tsx`(동적)가 같은 디렉터리에 공존할 수 있다 — `/archive`는 새 `page.tsx`가, `/archive/2024`처럼 하위 경로는 기존 `[slug]/page.tsx`가 응답한다.

- [ ] **Step 1: `src/lib/savedArchive.ts` 생성**

```ts
import type { Bilingual } from "@/lib/i18n";

export type SavedArchiveEntryType = "image" | "article" | "link";

export type SavedArchiveEntry = {
  id: string;
  type: SavedArchiveEntryType;
  title: Bilingual;
  note: Bilingual;
};

/**
 * Placeholder saved-items data — replace with real bookmarked images/articles/links.
 * Structure only: titles and notes below are not real yet.
 */
export const SAVED_ARCHIVE_ENTRIES: SavedArchiveEntry[] = [
  {
    id: "saved-archive-01",
    type: "article",
    title: { en: "[Archive 01] Title placeholder", ko: "[Archive 01] 제목 플레이스홀더" },
    note: {
      en: "[Archive 01] Note placeholder — why this was saved.",
      ko: "[Archive 01] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
  },
  {
    id: "saved-archive-02",
    type: "image",
    title: { en: "[Archive 02] Title placeholder", ko: "[Archive 02] 제목 플레이스홀더" },
    note: {
      en: "[Archive 02] Note placeholder — why this was saved.",
      ko: "[Archive 02] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
  },
];
```

Note: types/names are deliberately prefixed/distinct (`SavedArchiveEntry`/`SAVED_ARCHIVE_ENTRIES`, not `ArchiveEntry`/`ARCHIVE_ENTRIES`) so nothing collides with the existing `src/lib/archive.ts` exports.

- [ ] **Step 2: `src/components/ArchiveListContent.tsx` 생성**

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { SavedArchiveEntry } from "@/lib/savedArchive";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  heading: { en: "Archive", ko: "아카이브" },
  empty: { en: "Nothing saved yet.", ko: "아직 저장된 항목이 없습니다." },
};

export default function ArchiveListContent({ entries }: { entries: SavedArchiveEntry[] }) {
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
                className="rounded-card border border-border bg-surface-primary p-6"
              >
                <p className="text-nav font-semibold text-content-secondary uppercase">
                  {entry.type}
                </p>
                <h3 className="mt-3 text-h3 font-semibold font-sans text-content-primary text-balance">
                  {t(entry.title)}
                </h3>
                <p className="mt-4 text-body font-regular text-content-secondary text-balance">
                  {t(entry.note)}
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

- [ ] **Step 3: `src/app/archive/page.tsx` 생성**

```tsx
import { SAVED_ARCHIVE_ENTRIES } from "@/lib/savedArchive";
import ArchiveListContent from "@/components/ArchiveListContent";

export default function ArchivePage() {
  return <ArchiveListContent entries={SAVED_ARCHIVE_ENTRIES} />;
}
```

- [ ] **Step 4: 빌드/린트 확인 + 기존 라우트 공존 확인**

Run: `npm run build` — 라우트 출력에서 `/archive`(새 정적 페이지)와 `/archive/[slug]`(기존 동적 라우트, `/archive/2024` 등) 둘 다 존재하는지 확인.
Run: `npm run lint` — 에러 없음.

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/lib/savedArchive.ts src/components/ArchiveListContent.tsx src/app/archive/page.tsx -m "feat(archive): 저장 아이템 개념의 /archive 페이지 추가(기존 연도 타임라인과 별도)"
```

---

### Task 4: `/about` 페이지 신설 (METHOD_COLUMNS + Testimonials 재사용, 홈은 그대로)

**Files:**
- Create: `src/components/AboutContent.tsx`
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: `src/components/AboutContent.tsx` 생성**

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_ME, METHOD_COLUMNS } from "@/lib/content";
import Testimonials from "@/components/Testimonials";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
};

export default function AboutContent() {
  const { t } = useLanguage();

  return (
    <div>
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
            {t(ABOUT_ME.heading)}
          </h1>
          <p className="mt-6 max-w-md text-body font-regular font-sans text-content-secondary text-balance">
            {t(ABOUT_ME.intro)}
          </p>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-x-8 gap-y-3 border-t border-border pt-8">
            {METHOD_COLUMNS.map((column) => (
              <ul key={t(column[0])} className="space-y-3">
                {column.map((method) => (
                  <li key={t(method)} className="text-body font-regular text-content-secondary">
                    {t(method)}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <Testimonials />
    </div>
  );
}
```

`METHOD_COLUMNS`와 `Testimonials`는 홈의 `ProjectDeepDive`/homepage에서도 계속 쓰인다 — 이 컴포넌트는 그 데이터/컴포넌트를 **가져다 쓰기만** 할 뿐 홈 쪽 사용을 변경하지 않는다. 홈 컴포넌트(`src/components/ProjectDeepDive.tsx`, `src/app/page.tsx`)는 이 태스크에서 건드리지 않는다.

- [ ] **Step 2: `src/app/about/page.tsx` 생성**

```tsx
import AboutContent from "@/components/AboutContent";

export default function AboutPage() {
  return <AboutContent />;
}
```

- [ ] **Step 3: 빌드/린트 확인**

Run: `npm run build` — `/about`이 정적 라우트로 생성되는지 확인. 홈(`/`)의 라우트 출력이나 크기가 이전과 달라지지 않았는지(=홈이 변경되지 않았는지) 확인.
Run: `npm run lint` — 에러 없음.

- [ ] **Step 4: 커밋**

```bash
uv run git-commit src/components/AboutContent.tsx src/app/about/page.tsx -m "feat(about): 방법론 리스트와 동료 평가를 재사용한 /about 페이지 추가(홈은 유지)"
```

---

### Task 5: 최종 검증

**Files:** 없음 (검증 전용 태스크)

- [ ] **Step 1: 전체 lint/build 실행**

Run: `npm run lint` — 에러 없음.
Run: `npm run build` — 에러 없이 성공. 라우트 출력에서 아래가 전부 존재하는지 확인:
`/`, `/play`, `/archive`, `/about`, `/archive/[slug]`(예: `/archive/2024`), `/projects`, `/projects/[id]`, `/category/[category]`

- [ ] **Step 2: 홈페이지가 변경되지 않았는지 확인**

`ede9350703a3de464527cb43f770567e2a475e8`은 이 계획의 첫 태스크(Task 1) 시작 직전 커밋(설계 문서 커밋)이다. 이 시점과 현재를 비교한다:

```bash
git diff ede9350703a3de464527cb43f770567e2a475e8 -- src/app/page.tsx src/components/Hero.tsx src/components/WorkCategories.tsx src/components/ProjectCaseStudy.tsx src/components/FeatureTimeline.tsx src/components/ProjectGrid.tsx src/components/ProjectDeepDive.tsx
```

이 명령의 출력이 비어있어야 한다 — 즉 이 파일들 중 아무것도 이번 계획으로 수정되지 않았어야 한다.

- [ ] **Step 3: 개발 서버 실행 및 실제 브라우저에서 확인**

Run: `npm run dev` (이미 백그라운드로 실행 중이 아니라면)

VSCode Simple Browser는 가짜 렌더링 버그를 보일 수 있으므로, 실제 브라우저(Chrome/Safari 등)에서 확인한다. 어떤 브라우저를 쓸지 애매하면 사용자에게 먼저 물어본다.

확인 항목:
1. `http://localhost:3000` 접속 시 **이전과 완전히 동일하게** Hero, WorkCategories, 프로젝트 케이스 스터디들, 아카이브 타임라인, 프로젝트 그리드, 방법론+비주얼 섹션, Testimonials가 전부 그대로 보이는지 확인 (스크린샷과 비교해도 좋음)
2. 네비바 순서가 Project → Play → Archive → About Me → Eng/한글인지 확인
3. Project 클릭 → `/projects`로 정상 이동
4. Play 클릭 → `/play`로 이동, 플레이스홀더 카드 2개 확인
5. Archive 클릭 → `/archive`로 이동, 저장 아이템 플레이스홀더 카드 2개 확인 (연도 타임라인이 아님)
6. 홈을 스크롤해서 기존 연도별 타임라인 아카이브 섹션이 여전히 잘 보이고, 그 안의 링크(`/archive/2024` 등)도 여전히 정상 동작하는지 확인
7. About Me 클릭 → `/about`로 이동, 인트로 + 방법론 리스트 + Testimonials 캐러셀이 보이는지 확인
8. 로고(YP) 클릭 시 어느 페이지에서든 `/`로 이동하는지 확인
9. Eng/한글 토글이 홈 및 4개 신규/기존 페이지 모두에서 정상 동작하는지 확인
10. 모바일 너비(예: 375px)에서 햄버거 메뉴의 4개 링크가 정상 동작하는지 확인

- [ ] **Step 4: 완료 조건 재확인**

- 네비바 4개 항목이 각각 독립 페이지로 이동함
- 홈페이지는 전과 완전히 동일하게 유지됨 (섹션 삭제/변경 없음)
- `/play`, `/about`이 새로 생기고, `/archive`가 새 개념으로 추가되면서도 기존 `/archive/[slug]`는 그대로 살아있음
- `/projects`는 기존 그대로
- lint, build 통과
- 모든 태스크 커밋 완료

---

## 완료 조건

- `NAV_LINKS`가 Project/Play/Archive/About Me 순서로 실제 라우트(`/projects`, `/play`, `/archive`, `/about`)를 가리킴
- 홈페이지(`/`)와 그 안의 모든 기존 컴포넌트는 이번 계획으로 **전혀 수정되지 않음**
- `/play`, `/archive`(새 개념), `/about` 페이지가 새로 생성되어 정상 동작
- 기존 `src/lib/archive.ts`, `src/app/archive/[slug]/page.tsx`(연도 타임라인)는 그대로 유지되고 새 `/archive` 정적 페이지와 충돌 없이 공존
- `METHOD_COLUMNS`, `Testimonials`가 홈과 `/about` 양쪽에서 중복 사용됨 (의도된 동작)
- `npm run lint`, `npm run build` 통과
- 실제 브라우저에서 홈이 기존과 동일하고, 4개 nav 항목과 로고 이동이 정상 동작하는 것을 육안으로 확인함
