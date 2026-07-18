# 프로젝트 목록 카드 썸네일/제목 강조 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/projects` 전체 프로젝트 목록 카드에서 이미지(플레이스홀더)와 제목이 가장 먼저 눈에 들어오도록 `ProjectCard`를 재구성하고, 넓어진 카드 비율에 맞춰 그리드를 2컬럼으로 변경한다.

**Architecture:** `ProjectCard.tsx`를 이미지 영역(상단, 2:1 비율 플레이스홀더 박스) + 텍스트 영역(하단, 카테고리 라벨 + 확대된 제목 + 호버 CTA)으로 재구성한다. 설명문은 제거한다. `ProjectListPageContent.tsx`의 그리드를 3컬럼에서 2컬럼으로 바꾼다. 참고 스펙: `docs/superpowers/specs/2026-07-18-project-list-thumbnail-emphasis-design.md`.

**Tech Stack:** Next.js, React, Tailwind CSS (커스텀 `@theme` 토큰). 이 프로젝트에는 테스트 프레임워크가 없으므로 (`package.json`에 `lint`만 존재), 검증은 `next lint` + `next build` + 개발 서버를 통한 수동 확인으로 진행한다.

---

### Task 1: ProjectCard 재구성 — 썸네일 + 제목 강조, 설명문 제거

**Files:**
- Modify: `src/components/ProjectCard.tsx`

현재 파일 전체:

```tsx
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_GRID } from "@/lib/content";
import { getCategoryBySlug, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const category = getCategoryBySlug(project.categorySlug);

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group rounded-card border border-border bg-surface-primary p-8 transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary hover:shadow-card-hover"
    >
      {category && (
        <p className="text-nav font-semibold text-content-secondary">
          {t(category.label)}
        </p>
      )}
      <h3 className="mt-4 text-nav font-semibold font-sans text-content-primary text-balance">
        {t(project.title)}
      </h3>
      <p className="mt-3 text-xs font-regular font-sans text-content-secondary text-balance">
        {t(project.problem)}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-content-primary opacity-0 transition-opacity group-hover:opacity-100">
        {t(PROJECT_GRID.viewCaseStudy)}
        <ArrowUpRight size={12} />
      </span>
    </Link>
  );
}
```

- [ ] **Step 1: 카드 컴포넌트를 아래 내용으로 전체 교체**

```tsx
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_CASE_STUDY, PROJECT_GRID } from "@/lib/content";
import { getCategoryBySlug, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const category = getCategoryBySlug(project.categorySlug);

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary hover:shadow-card-hover"
    >
      <div className="aspect-[2/1] overflow-hidden bg-surface-secondary">
        <div className="flex h-full w-full items-center justify-center transition-transform duration-400 ease-in-out group-hover:scale-[1.03]">
          <span className="text-body font-semibold text-content-secondary">
            {t(project.title)} — {t(PROJECT_CASE_STUDY.bannerPlaceholder)}
          </span>
        </div>
      </div>

      <div className="p-6">
        {category && (
          <p className="text-nav font-semibold text-content-secondary">
            {t(category.label)}
          </p>
        )}
        <h3 className="mt-4 text-h3 font-semibold font-sans text-content-primary text-balance">
          {t(project.title)}
        </h3>
        <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-content-primary opacity-0 transition-opacity group-hover:opacity-100">
          {t(PROJECT_GRID.viewCaseStudy)}
          <ArrowUpRight size={12} />
        </span>
      </div>
    </Link>
  );
}
```

주요 변경점:
- `p-8`이 카드 최상위에서 하단 텍스트 `div`(`p-6`)로 이동, 최상위엔 `overflow-hidden` 추가 (이미지가 모서리까지 꽉 차게 클리핑).
- 상단에 `aspect-[2/1]` 플레이스홀더 이미지 박스 추가 (홈 케이스 스터디 블록과 동일 톤: `bg-surface-secondary` + 가운데 정렬 텍스트, `PROJECT_CASE_STUDY.bannerPlaceholder` 카피 재사용).
- 이미지 박스에 호버 시 `scale-[1.03]` 확대 효과 (바깥 `overflow-hidden`이 클리핑).
- 제목 `text-nav`(12px) → `text-h3`(15px)로 확대.
- 설명문(`project.problem`) `<p>` 완전히 제거.
- `PROJECT_GRID` import에 `PROJECT_CASE_STUDY` 추가.

- [ ] **Step 2: lint 실행**

Run: `npm run lint`
Expected: 에러 없이 통과 (미사용 import 등 없어야 함)

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/ProjectCard.tsx -m "feat(projects): 목록 카드에 썸네일 이미지 추가, 제목 강조 및 설명문 제거"
```

---

### Task 2: 그리드 2컬럼으로 변경

**Files:**
- Modify: `src/components/ProjectListPageContent.tsx:46`

현재:

```tsx
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
```

- [ ] **Step 1: `md:grid-cols-3`를 `md:grid-cols-2`로 변경**

```tsx
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
```

- [ ] **Step 2: lint 실행**

Run: `npm run lint`
Expected: 에러 없이 통과

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/ProjectListPageContent.tsx -m "style(projects): 목록 그리드를 3컬럼에서 2컬럼으로 변경"
```

---

### Task 3: 빌드 검증 및 브라우저 확인

**Files:** 없음 (검증 전용)

- [ ] **Step 1: 프로덕션 빌드 실행**

Run: `npm run build`
Expected: 빌드 성공, 타입 에러 없음

- [ ] **Step 2: 개발 서버 실행 후 `/projects` 페이지 확인**

Run: `npm run dev`

브라우저에서 `http://localhost:3000/projects` 접속해 다음을 확인:
- 카드가 한 줄에 2개씩 배치되는지
- 각 카드 상단에 2:1 비율의 회색 플레이스홀더 박스가 모서리까지 꽉 차 있는지
- 제목이 카테고리 라벨보다 눈에 띄게 큰지, 설명문이 사라졌는지
- 카드에 마우스를 올렸을 때 테두리/그림자 변화 + 이미지 확대 + "케이스 스터디 보기" CTA가 나타나는지
- 모바일 너비(예: 375px)에서 1컬럼으로 정상적으로 쌓이는지

이 단계는 실제 브라우저에서 사람이 확인해야 하며, 에이전트가 자동으로 검증할 수 없다 — 확인 결과를 사용자에게 보고할 것.

- [ ] **Step 3: `npm run dev` 프로세스 종료**
