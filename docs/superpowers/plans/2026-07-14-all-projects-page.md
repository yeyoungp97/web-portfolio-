# 전체 프로젝트 페이지 + 홈 버튼 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 홈 "03. 선정 작업"(`ProjectGrid`) 섹션에 "전체 프로젝트 보기" 버튼을 추가하고, 클릭 시 `PROJECTS` 전체를 나열하는 새 `/projects` 페이지로 이동하게 만든다.

**Architecture:** 기존 `/category/[category]` 페이지가 쓰는 `CategoryPageContent`(뒤로가기 링크 + 제목 + 프로젝트 그리드 + 빈 상태)를 `heading: Bilingual` prop을 받는 범용 컴포넌트 `ProjectListPageContent`로 일반화해 `/category/[category]`와 신규 `/projects` 두 라우트가 공유한다. 홈 `ProjectGrid`는 `PROJECTS` 전체를 계속 보여주는 기존 동작을 유지한 채, 제목 옆에 `/projects`로 가는 링크 버튼만 추가한다.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, lucide-react. 자동화 테스트 프레임워크가 없으므로(이전 작업들과 동일) `npm run lint` / `npm run build` 및 `curl` + 실제 브라우저 확인으로 검증한다.

---

### Task 1: 카피 추가 (`content.ts`)

**Files:**
- Modify: `src/lib/content.ts`

- [ ] **Step 1: `PROJECT_GRID`에 `viewAllProjects` 추가**

변경 전:
```ts
export const PROJECT_GRID = {
  eyebrow: { en: "03 Selected work", ko: "03 선정 작업" },
  heading: {
    en: "A few projects worth a closer look.",
    ko: "자세히 살펴볼 만한 프로젝트들입니다.",
  },
  viewCaseStudy: { en: "View case study", ko: "케이스 스터디 보기" },
} satisfies Record<string, Bilingual>;
```

변경 후:
```ts
export const PROJECT_GRID = {
  eyebrow: { en: "03 Selected work", ko: "03 선정 작업" },
  heading: {
    en: "A few projects worth a closer look.",
    ko: "자세히 살펴볼 만한 프로젝트들입니다.",
  },
  viewCaseStudy: { en: "View case study", ko: "케이스 스터디 보기" },
  viewAllProjects: { en: "View all projects", ko: "전체 프로젝트 보기" },
} satisfies Record<string, Bilingual>;
```

- [ ] **Step 2: `ALL_PROJECTS` 상수 추가**

`PROJECT_GRID` 선언 바로 다음 줄에 추가:

```ts
export const ALL_PROJECTS = {
  heading: { en: "All projects", ko: "전체 프로젝트" },
} satisfies Record<string, Bilingual>;
```

- [ ] **Step 3: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음

---

### Task 2: `CategoryPageContent` → `ProjectListPageContent` 일반화

**Files:**
- Create: `src/components/ProjectListPageContent.tsx`
- Delete: `src/components/CategoryPageContent.tsx`

- [ ] **Step 1: 새 파일 생성**

`src/components/ProjectListPageContent.tsx`:

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage, type Bilingual } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

const COPY = {
  back: { en: "Back to work", ko: "작업으로 돌아가기" },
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

        {projects.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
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

(주의: `Bilingual`이 `@/lib/i18n`에서 타입으로 export 되어야 함. `src/lib/projects.ts`가 이미 `import type { Bilingual } from "@/lib/i18n";`로 동일하게 가져오고 있으니 같은 방식 사용.)

- [ ] **Step 2: 기존 파일 삭제**

```bash
rm "src/components/CategoryPageContent.tsx"
```

- [ ] **Step 3: 컴파일 확인 (이 시점엔 옛 파일을 참조하던 곳이 아직 안 고쳐져 에러 나는 게 정상)**

Run: `npm run lint`
Expected: `src/app/category/[category]/page.tsx`에서 `Cannot find module '@/components/CategoryPageContent'` 에러 발생 — Task 3에서 고침. 지금은 이 에러만 있으면 됨(다른 에러 없어야 함).

---

### Task 3: `/category/[category]` 라우트가 새 컴포넌트를 쓰도록 수정

**Files:**
- Modify: `src/app/category/[category]/page.tsx`

- [ ] **Step 1: import 및 호출부 수정**

변경 전:
```tsx
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug, getProjectsByCategory } from "@/lib/projects";
import CategoryPageContent from "@/components/CategoryPageContent";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const projects = getProjectsByCategory(slug);

  return <CategoryPageContent category={category} projects={projects} />;
}
```

변경 후:
```tsx
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug, getProjectsByCategory } from "@/lib/projects";
import ProjectListPageContent from "@/components/ProjectListPageContent";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const projects = getProjectsByCategory(slug);

  return <ProjectListPageContent heading={category.label} projects={projects} />;
}
```

- [ ] **Step 2: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음 (Task 2에서 남은 에러가 이제 해결됨)

- [ ] **Step 3: 빌드로 카테고리 라우트 회귀 확인**

Run: `npm run build`
Expected: `/category/[category]` 관련 5개 카테고리 페이지(`ux-design`, `ux-research`, `ux-strategy`, `design-systems`, `product-design`)가 이전과 동일하게 정적 생성됨 (Route 목록에 그대로 출력)

---

### Task 4: 신규 라우트 `/projects`

**Files:**
- Create: `src/app/projects/page.tsx`

- [ ] **Step 1: 페이지 파일 생성**

`src/app/projects/page.tsx`:

```tsx
import { PROJECTS } from "@/lib/projects";
import { ALL_PROJECTS } from "@/lib/content";
import ProjectListPageContent from "@/components/ProjectListPageContent";

export default function AllProjectsPage() {
  return <ProjectListPageContent heading={ALL_PROJECTS.heading} projects={PROJECTS} />;
}
```

- [ ] **Step 2: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: Route 목록에 `○ /projects` (정적 페이지) 추가됨

---

### Task 5: 홈 `ProjectGrid`에 버튼 추가 + 최종 검증 + 커밋

**Files:**
- Modify: `src/components/ProjectGrid.tsx`

- [ ] **Step 1: 컴포넌트 전체 교체**

변경 전:
```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import { PROJECT_GRID } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectGrid() {
  const { t } = useLanguage();

  return (
    <section id="project" className="bg-surface-secondary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <p className="text-body font-semibold text-content-secondary">
          {t(PROJECT_GRID.eyebrow)}
        </p>
        <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-content-primary text-balance">
          {t(PROJECT_GRID.heading)}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

변경 후:
```tsx
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_GRID } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectGrid() {
  const { t } = useLanguage();

  return (
    <section id="project" className="bg-surface-secondary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-body font-semibold text-content-secondary">
              {t(PROJECT_GRID.eyebrow)}
            </p>
            <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(PROJECT_GRID.heading)}
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
          >
            {t(PROJECT_GRID.viewAllProjects)}
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 에러 없이 전체 빌드 성공, Route 목록에 `/`, `/projects`, `/category/[category]`(5개), `/archive/[slug]`(4개) 모두 정상 출력

- [ ] **Step 4: 개발 서버로 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

```bash
curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/
curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/projects
curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/category/ux-design
```
Expected: 셋 다 `200`

실제 브라우저(VSCode 내장 미리보기 아닌 Chrome/Safari)에서:
- 홈 "03. 선정 작업" 섹션 제목 옆에 "전체 프로젝트 보기" 버튼이 보이는지.
- 버튼 클릭 시 `/projects`로 이동하고 프로젝트 3개가 나열되는지, "작업으로 돌아가기" 클릭 시 홈으로 돌아오는지.
- 기존 `/category/ux-design` 페이지가 이전과 동일하게(카테고리명 제목 + 해당 프로젝트) 보이는지 — 회귀 확인.

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/lib/content.ts src/components/ProjectListPageContent.tsx src/components/CategoryPageContent.tsx "src/app/category/[category]/page.tsx" src/app/projects/page.tsx src/components/ProjectGrid.tsx -m "feat(projects): 전체 프로젝트 페이지 추가 및 홈에 진입 버튼 연결"
```

(파일 삭제도 `git add`로 함께 스테이징되어야 커밋에 반영됨 — `git-commit` 스크립트가 삭제된 경로를 인자로 받아 처리하는지 먼저 `git status`로 확인. 만약 스크립트가 삭제 파일을 인자로 못 받으면, 삭제는 `git rm "src/components/CategoryPageContent.tsx"`로 스테이징한 뒤 나머지 파일만 인자로 커밋 스크립트를 실행)

---

## Self-Review Notes

- **Spec coverage:** 스펙의 4개 변경 지점(컴포넌트 일반화, 카테고리 라우트 수정, 신규 라우트, 홈 버튼) 모두 Task 2~5에서 다룸. 카피 추가(Task 1)는 스펙 4번 항목.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** `ProjectListPageContent`의 `heading: Bilingual` prop 이름이 Task 3(`heading={category.label}`)과 Task 4(`heading={ALL_PROJECTS.heading}`) 호출부에서 동일하게 사용됨. `COPY.empty`, `COPY.back` 등 내부 상수명은 기존 파일에서 그대로 가져와 변경 없음.
- **회귀 위험:** `/category/[category]`는 컴포넌트 이름만 바뀌고 렌더링 결과는 동일해야 함 — Task 3 Step 3에서 빌드 시 5개 카테고리 페이지가 모두 정상 생성되는지 확인하는 것으로 회귀를 검증.
