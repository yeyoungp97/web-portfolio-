# Nav 구조 개편 (Project / Play / Archive / About Me) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 네비바를 `Work/Project/Archive/About Me` 섹션 앵커 구조에서 `Project/Play/Archive/About Me` 4개의 독립 페이지로 이동하는 구조로 바꾼다. 홈페이지(`/`)는 Hero만 남기고, `/play`·`/archive`·`/about`을 새 라우트로 만든다.

**Architecture:** 라우팅/구조 개편만 다룬다 (설계 문서 [2026-07-18-nav-restructure-design.md](../specs/2026-07-18-nav-restructure-design.md) 참조). 새 페이지들은 플레이스홀더 콘텐츠로 스캐폴드만 만들고, 실제 콘텐츠 디자인은 후속 spec에서 다룬다. 각 태스크는 그 자체로 빌드가 깨지지 않도록 순서를 잡았다 — 컴포넌트 파일을 먼저 지우고, 그 파일들이 참조하던 `content.ts` 상수는 그 다음에 지운다.

**Tech Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS

---

### Task 1: 홈페이지를 Hero만 남기고 정리 + 고아가 된 컴포넌트 삭제

**Files:**
- Modify: `src/app/page.tsx`
- Delete: `src/components/ProjectCaseStudy.tsx`
- Delete: `src/components/FeatureTimeline.tsx`
- Delete: `src/components/ArchiveScrollIndicator.tsx`
- Delete: `src/components/ProjectDeepDive.tsx`
- Delete: `src/components/ProjectGrid.tsx`

- [ ] **Step 1: `src/app/page.tsx`를 Hero만 렌더링하도록 교체**

전체 파일을 아래 내용으로 교체:

```tsx
import Hero from "@/components/Hero";

export default function Home() {
  return <Hero />;
}
```

- [ ] **Step 2: 이제 아무 곳에서도 import하지 않는 컴포넌트 5개 삭제**

```bash
rm "src/components/ProjectCaseStudy.tsx" \
   "src/components/FeatureTimeline.tsx" \
   "src/components/ArchiveScrollIndicator.tsx" \
   "src/components/ProjectDeepDive.tsx" \
   "src/components/ProjectGrid.tsx"
```

이 시점에서 이 파일들이 참조하던 `content.ts`의 `ARCHIVE_TIMELINE`/`PROJECT_DEEP_DIVE`는 아직 건드리지 않는다 (Task 2에서 정리). `PROJECT_CASE_STUDY`/`PROJECT_GRID`는 다른 파일(`ProjectCard.tsx`, `ProjectDetailContent.tsx`)이 계속 쓰므로 그대로 둔다.

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공. `WorkCategories`, `Testimonials`는 아직 `page.tsx`에서 안 쓰이지만 파일 자체는 남아있고 다른 곳에서 import하지 않으므로 컴파일 에러 없음.

- [ ] **Step 4: 커밋**

```bash
uv run git-commit src/app/page.tsx src/components/ProjectCaseStudy.tsx src/components/FeatureTimeline.tsx src/components/ArchiveScrollIndicator.tsx src/components/ProjectDeepDive.tsx src/components/ProjectGrid.tsx -m "refactor(home): 홈페이지를 Hero만 남기고 구 섹션 컴포넌트 정리"
```

(삭제된 파일도 `git-commit` 인자로 경로를 넘기면 `git add`가 삭제를 스테이징한다.)

---

### Task 2: 네비바 라우팅 개편 + content.ts 정리

**Files:**
- Modify: `src/lib/content.ts`
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: `src/lib/content.ts`에서 `NAV_LINKS` 교체, `ABOUT_ME` 추가, `ARCHIVE_TIMELINE`/`PROJECT_DEEP_DIVE` 삭제**

[content.ts:1-8](src/lib/content.ts#L1-L8)의 `NAV_LINKS`를 아래로 교체:

```ts
export const NAV_LINKS: { label: Bilingual; href: string }[] = [
  { label: { en: "Project", ko: "프로젝트" }, href: "/projects" },
  { label: { en: "Play", ko: "플레이" }, href: "/play" },
  { label: { en: "Archive", ko: "아카이브" }, href: "/archive" },
  { label: { en: "About Me", ko: "소개" }, href: "/about" },
];
```

[content.ts:29-36](src/lib/content.ts#L29-L36)의 `ARCHIVE_TIMELINE` 블록 전체를 삭제.

[content.ts:69-76](src/lib/content.ts#L69-L76)의 `PROJECT_DEEP_DIVE` 블록 전체를 삭제 (바로 아래 `METHOD_COLUMNS`는 별도 export이므로 그대로 둔다).

`METHOD_COLUMNS` 바로 위(또는 파일 하단, `FOOTER` 앞)에 `ABOUT_ME` 추가:

```ts
export const ABOUT_ME = {
  heading: { en: "About Me", ko: "저에 대해" },
  intro: {
    en: "[About intro placeholder] — to be replaced with a real self-introduction.",
    ko: "[소개 인트로 플레이스홀더] — 실제 자기소개 문장으로 교체 예정입니다.",
  },
} satisfies Record<string, Bilingual>;
```

- [ ] **Step 2: `src/components/Navbar.tsx`에서 `<a>`를 `Link`로 교체**

[Navbar.tsx:3](src/components/Navbar.tsx#L3) 아래에 import 추가:

```tsx
import Link from "next/link";
```

[Navbar.tsx:46-64](src/components/Navbar.tsx#L46-L64)의 로고 `<a href="#" ...>`를 `Link`로 교체 (href를 `/`로 변경 — nav가 전부 실제 페이지 이동이 되므로 로고도 실제 홈 이동이어야 함):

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

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공 (이 시점에는 `/play`, `/archive`, `/about` 라우트가 아직 없어서 링크는 만들어지지만 대상 페이지는 404 — Task 4~6에서 채워질 예정. 빌드 자체는 통과해야 함).

- [ ] **Step 4: lint 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/lib/content.ts src/components/Navbar.tsx -m "feat(navbar): nav를 project/play/archive/about 페이지 라우팅으로 개편"
```

---

### Task 3: 프로젝트 목록에 카테고리 필터 이관 + WorkCategories 삭제

**Files:**
- Modify: `src/components/ProjectListPageContent.tsx`
- Delete: `src/components/WorkCategories.tsx`

- [ ] **Step 1: `ProjectListPageContent.tsx` 전체 교체**

현재 파일은 [ProjectListPageContent.tsx](src/components/ProjectListPageContent.tsx) 전체. 아래 내용으로 교체 (뒤로가기 링크 문구 수정 + 카테고리 필터 행 추가):

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage, type Bilingual } from "@/lib/i18n";
import { CATEGORIES, getCategoryCount, type Project } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  empty: {
    en: "No projects yet.",
    ko: "아직 등록된 프로젝트가 없습니다.",
  },
};

export default function ProjectListPageContent({
  heading,
  projects,
}: {
  heading: Bilingual;
  projects: Project[];
}) {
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
          {t(heading)}
        </h1>

        <nav className="mt-8 flex flex-wrap justify-start gap-x-8 gap-y-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="text-body font-medium font-sans text-content-primary transition-opacity hover:opacity-70"
            >
              {t(category.label)} ({getCategoryCount(category.slug)})
            </Link>
          ))}
        </nav>

        {projects.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

이 컴포넌트는 `/projects`와 `/category/[slug]` 둘 다에서 쓰이므로, 카테고리 페이지 안에서도 필터 행이 보여서 다른 카테고리로 바로 전환할 수 있게 된다 (의도한 동작).

- [ ] **Step 2: `WorkCategories.tsx` 삭제** (마크업이 위로 이관되어 더 이상 쓰이지 않음)

```bash
rm "src/components/WorkCategories.tsx"
```

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공

- [ ] **Step 4: 커밋**

```bash
uv run git-commit src/components/ProjectListPageContent.tsx src/components/WorkCategories.tsx -m "feat(projects): 프로젝트 목록에 카테고리 필터 이관, 뒤로가기 문구 수정"
```

---

### Task 4: `/play` 페이지 신설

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

- [ ] **Step 4: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공, `/play` 라우트가 정적 페이지로 생성됨

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/lib/play.ts src/components/PlayListContent.tsx src/app/play/page.tsx -m "feat(play): 개인 작업 모음 /play 페이지 스캐폴드 추가"
```

---

### Task 5: `/archive` 페이지 재생성 (기존 연도 타임라인 → 저장 아이템 개념으로 교체)

**Files:**
- Delete: `src/app/archive/[slug]/page.tsx` (및 빈 디렉터리)
- Modify: `src/lib/archive.ts` (기존 연도 타임라인 데이터를 저장 아이템 데이터로 재작성)
- Create: `src/components/ArchiveListContent.tsx`
- Create: `src/app/archive/page.tsx`

- [ ] **Step 1: 기존 `/archive/[slug]` 라우트 삭제**

```bash
rm -rf "src/app/archive"
```

- [ ] **Step 2: `src/lib/archive.ts`를 저장 아이템 데이터 모델로 재작성**

전체 파일을 아래 내용으로 교체:

```ts
import type { Bilingual } from "@/lib/i18n";

export type ArchiveEntryType = "image" | "article" | "link";

export type ArchiveEntry = {
  id: string;
  type: ArchiveEntryType;
  title: Bilingual;
  note: Bilingual;
};

/**
 * Placeholder saved-items data — replace with real bookmarked images/articles/links.
 * Structure only: titles and notes below are not real yet.
 */
export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: "archive-01",
    type: "article",
    title: { en: "[Archive 01] Title placeholder", ko: "[Archive 01] 제목 플레이스홀더" },
    note: {
      en: "[Archive 01] Note placeholder — why this was saved.",
      ko: "[Archive 01] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
  },
  {
    id: "archive-02",
    type: "image",
    title: { en: "[Archive 02] Title placeholder", ko: "[Archive 02] 제목 플레이스홀더" },
    note: {
      en: "[Archive 02] Note placeholder — why this was saved.",
      ko: "[Archive 02] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
  },
];
```

- [ ] **Step 3: `src/components/ArchiveListContent.tsx` 생성**

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { ArchiveEntry } from "@/lib/archive";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  heading: { en: "Archive", ko: "아카이브" },
  empty: { en: "Nothing saved yet.", ko: "아직 저장된 항목이 없습니다." },
};

export default function ArchiveListContent({ entries }: { entries: ArchiveEntry[] }) {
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

- [ ] **Step 4: `src/app/archive/page.tsx` 생성**

```tsx
import { ARCHIVE_ENTRIES } from "@/lib/archive";
import ArchiveListContent from "@/components/ArchiveListContent";

export default function ArchivePage() {
  return <ArchiveListContent entries={ARCHIVE_ENTRIES} />;
}
```

- [ ] **Step 5: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공, `/archive` 라우트가 정적 페이지로 생성됨. 기존 `/archive/[slug]` 동적 라우트는 더 이상 존재하지 않음.

- [ ] **Step 6: 커밋**

```bash
uv run git-commit src/app/archive src/lib/archive.ts src/components/ArchiveListContent.tsx -m "feat(archive): 연도 타임라인을 저장 아이템 개념의 /archive 페이지로 교체"
```

---

### Task 6: `/about` 페이지 신설 (METHOD_COLUMNS + Testimonials 이관)

**Files:**
- Create: `src/components/AboutContent.tsx`
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: `src/components/AboutContent.tsx` 생성**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import { ABOUT_ME, METHOD_COLUMNS } from "@/lib/content";
import Testimonials from "@/components/Testimonials";

export default function AboutContent() {
  const { t } = useLanguage();

  return (
    <div>
      <div className="bg-surface-primary">
        <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
          <h1 className="text-h1 font-semibold font-sans text-content-primary text-balance">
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

- [ ] **Step 2: `src/app/about/page.tsx` 생성**

```tsx
import AboutContent from "@/components/AboutContent";

export default function AboutPage() {
  return <AboutContent />;
}
```

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 성공, `/about` 라우트가 정적 페이지로 생성됨

- [ ] **Step 4: 커밋**

```bash
uv run git-commit src/components/AboutContent.tsx src/app/about/page.tsx -m "feat(about): 방법론 리스트와 동료 평가를 이관한 /about 페이지 추가"
```

---

### Task 7: 최종 검증

**Files:** 없음 (검증 전용 태스크)

- [ ] **Step 1: 전체 lint 실행**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 2: 전체 빌드 실행**

Run: `npm run build`
Expected: 에러 없이 성공. 아래 라우트가 모두 생성되었는지 출력에서 확인: `/`, `/projects`, `/projects/[id]`, `/category/[category]`, `/play`, `/archive`, `/about`

- [ ] **Step 3: 개발 서버 실행 및 실제 브라우저에서 확인**

Run: `npm run dev` (백그라운드로 실행 중이 아니라면)

VSCode Simple Browser는 가짜 렌더링 버그를 보일 수 있으므로, 실제 브라우저(Chrome/Safari 등)에서 확인한다. 어떤 브라우저를 쓸지 애매하면 사용자에게 먼저 물어본다.

확인 항목:
1. `http://localhost:3000` 접속 시 Hero만 보이고 그 아래 다른 섹션이 없는지 확인
2. 네비바 순서가 Project → Play → Archive → About Me → Eng/한글인지 확인
3. Project 클릭 → `/projects`로 이동, 카테고리 필터 행이 보이고 클릭 시 `/category/[slug]`로 정상 이동하는지 확인
4. Play 클릭 → `/play`로 이동, 플레이스홀더 카드 2개가 보이는지 확인
5. Archive 클릭 → `/archive`로 이동, 저장 아이템 플레이스홀더 카드 2개가 보이는지 확인 (기존 연도 타임라인 스크롤 애니메이션은 더 이상 없어야 함)
6. About Me 클릭 → `/about`로 이동, 인트로 + 방법론 리스트 + 동료 평가 캐러셀이 보이는지 확인
7. 로고(YP) 클릭 시 어느 페이지에서든 `/`로 이동하는지 확인
8. Eng/한글 토글이 4개 페이지 모두에서 정상 동작하는지 확인
9. 모바일 너비(예: 375px)로 줄여서 햄버거 메뉴에 동일한 4개 링크가 뜨고 각각 정상 이동하는지 확인

- [ ] **Step 4: 완료 조건 재확인**

- 네비바 4개 항목이 각각 독립 페이지로 이동함
- 홈페이지는 Hero만 남음
- `/projects`에서 카테고리 필터 정상 동작
- `/play`, `/archive`, `/about`이 플레이스홀더 콘텐츠로 정상 렌더됨
- lint, build 통과
- 모든 태스크 커밋 완료

---

## 완료 조건

- `NAV_LINKS`가 Project/Play/Archive/About Me 순서로 실제 라우트(`/projects`, `/play`, `/archive`, `/about`)를 가리킴
- 홈페이지(`/`)는 Hero만 렌더링
- `/play`, `/archive`, `/about` 페이지가 새로 생성되어 정상 동작
- 더 이상 쓰이지 않는 컴포넌트(`ProjectCaseStudy`, `FeatureTimeline`, `ArchiveScrollIndicator`, `ProjectDeepDive`, `ProjectGrid`, `WorkCategories`)와 구 `/archive/[slug]` 라우트가 삭제됨
- `METHOD_COLUMNS`, `Testimonials`가 `/about`으로 이관됨
- `npm run lint`, `npm run build` 통과
- 실제 브라우저에서 4개 nav 항목과 로고 이동을 육안으로 확인함
