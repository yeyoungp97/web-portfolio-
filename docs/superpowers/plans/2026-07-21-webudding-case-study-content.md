# Webudding Case Study Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `project-01`'s placeholder data with the full Webudding case study (real Korean+English copy) rendered through new section/chart components under `/projects/project-01`, matching the site's existing design tokens.

**Architecture:** A new discriminated-union content type (`CaseStudySection` in `src/lib/caseStudy.ts`) describes the case study as typed data. A set of small presentational chart/diagram components (`ProcessLoopDiagram`, `CycleLoopDiagram`, `BarCompareChart`, `RingChart`, `DarkFeatureBlock`) render the visualizations. One section component per section type composes those primitives. A `CaseStudySectionRenderer` switches on `section.type` and is mapped over `project.caseStudy.sections` inside `ProjectDetailContent.tsx`, which falls back to its existing simple layout when `caseStudy` is absent (so `project-02`/`project-03` keep working unchanged). `Project.categorySlug: string` becomes `categorySlugs: string[]` to support Webudding's three categories.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4 (design tokens in `src/app/globals.css`), no test runner in this repo (no `jest`/`vitest` in `package.json` — verification is `npm run lint` + manual browser check, matching this repo's existing plans).

---

### Task 1: `categorySlug` → `categorySlugs` array

**Files:**
- Modify: `src/lib/projects.ts`
- Modify: `src/components/ProjectCard.tsx`

- [ ] **Step 1: Update the `Project` type and the three placeholder projects**

In `src/lib/projects.ts`, change:

```ts
export type Project = {
  id: string;
  number: string;
  categorySlug: string;
  title: Bilingual;
  problem: Bilingual;
  solution: Bilingual;
};
```

to:

```ts
export type Project = {
  id: string;
  number: string;
  categorySlugs: string[];
  title: Bilingual;
  problem: Bilingual;
  solution: Bilingual;
  caseStudy?: CaseStudyContent;
};
```

Add the import at the top of the file:

```ts
import type { CaseStudyContent } from "@/lib/caseStudy";
```

(This import will fail to resolve until Task 2 creates `src/lib/caseStudy.ts` — that's expected; Task 2 runs immediately after.)

For the three existing placeholder entries, replace each `categorySlug: "ux-design",` / `"ux-research"` / `"ux-strategy"` line with the array form: `categorySlugs: ["ux-design"],`, `categorySlugs: ["ux-research"],`, `categorySlugs: ["ux-strategy"],` respectively (single-element arrays — only `project-01` becomes multi-category, in Task 17).

- [ ] **Step 2: Update the two functions that filter by category**

Change:

```ts
export function getCategoryCount(slug: string): number {
  return PROJECTS.filter((project) => project.categorySlug === slug).length;
}

export function getProjectsByCategory(slug: string): Project[] {
  return PROJECTS.filter((project) => project.categorySlug === slug);
}
```

to:

```ts
export function getCategoryCount(slug: string): number {
  return PROJECTS.filter((project) => project.categorySlugs.includes(slug)).length;
}

export function getProjectsByCategory(slug: string): Project[] {
  return PROJECTS.filter((project) => project.categorySlugs.includes(slug));
}
```

- [ ] **Step 3: Update `ProjectCard.tsx` to render all matching category labels**

In `src/components/ProjectCard.tsx`, replace:

```tsx
import { getCategoryBySlug, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const category = getCategoryBySlug(project.categorySlug);
```

with:

```tsx
import { CATEGORIES, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const categories = CATEGORIES.filter((category) =>
    project.categorySlugs.includes(category.slug),
  );
```

Replace the single-category render block:

```tsx
        {category && (
          <p className="text-nav font-semibold text-content-secondary">
            {t(category.label)}
          </p>
        )}
```

with a joined label (comma-separated, one line, consistent with the existing single-label style — avoids a layout change for the two projects that still have one category):

```tsx
        {categories.length > 0 && (
          <p className="text-nav font-semibold text-content-secondary">
            {categories.map((category) => t(category.label)).join(" · ")}
          </p>
        )}
```

- [ ] **Step 4: Run lint**

Run: `npm run lint`
Expected: fails only on the still-missing `@/lib/caseStudy` import from Step 1 (`Cannot find module '@/lib/caseStudy'`). No other errors. This confirms the rest of the change is correct; Task 2 resolves the missing module.

- [ ] **Step 5: Commit**

```bash
uv run git-commit src/lib/projects.ts src/components/ProjectCard.tsx -m "feat(projects): categorySlug을 categorySlugs 배열로 변경"
```

---

### Task 2: Case study content types

**Files:**
- Create: `src/lib/caseStudy.ts`

- [ ] **Step 1: Write the full type file**

```ts
import type { Bilingual } from "@/lib/i18n";

export type CaseStudyMetaItem = { label: Bilingual; value: Bilingual };

export type CaseStudyChart =
  | {
      type: "bar";
      fromLabel: Bilingual;
      fromValue: Bilingual;
      toValue: Bilingual;
      fromHeight: number;
      toHeight: number;
    }
  | { type: "ring"; percent: number; value: Bilingual; label: Bilingual };

export type CaseStudyHeroSection = {
  type: "hero";
  badge: Bilingual;
  lead: Bilingual;
  meta: CaseStudyMetaItem[];
  linkLabel: Bilingual;
  linkUrl: string;
  processSteps: Bilingual[];
  loopBetween: [number, number];
  heroImageCaption: Bilingual;
};

export type CaseStudyInfoCard = {
  eyebrow: Bilingual;
  title: Bilingual;
  body: Bilingual[];
  imageCaption: Bilingual;
  imageGrid?: boolean;
};

export type CaseStudyInfoCardsSection = {
  type: "infoCards";
  eyebrow: Bilingual;
  heading: Bilingual;
  cards: CaseStudyInfoCard[];
};

export type CaseStudyHypothesis = {
  tag: Bilingual;
  title: Bilingual;
  body: Bilingual;
  source: Bilingual;
  quote: Bilingual;
};

export type CaseStudyProblemSection = {
  type: "problemDiscovery";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  bigQuote: Bilingual;
  hypotheses: CaseStudyHypothesis[];
};

export type CaseStudyCycleStep = { badge: Bilingual; title: Bilingual; body: Bilingual };
export type CaseStudyImpactCard = { eyebrow: Bilingual; title: Bilingual; body: Bilingual };

export type CaseStudyCycleSection = {
  type: "cycle";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  steps: CaseStudyCycleStep[];
  impactCards?: CaseStudyImpactCard[];
  variant: "light" | "dark";
};

export type CaseStudyMethodStep = { title: Bilingual; body: Bilingual };
export type CaseStudyFinding = {
  label: Bilingual;
  title: Bilingual;
  body: Bilingual;
  pivot?: boolean;
};

export type CaseStudyInterviewSection = {
  type: "userInterview";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  methodSummary: Bilingual;
  methodSteps: CaseStudyMethodStep[];
  findings: CaseStudyFinding[];
};

export type CaseStudyDarkTransitionSection = {
  type: "darkTransition";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  insights: Bilingual[];
  cycleSteps: CaseStudyCycleStep[];
};

export type CaseStudyFeature = {
  tag: Bilingual;
  title: Bilingual;
  body: Bilingual;
  bullets: Bilingual[];
  imageCaption: Bilingual;
  reverse: boolean;
};

export type CaseStudyFeatureShowcaseSection = {
  type: "featureShowcase";
  eyebrow: Bilingual;
  heading: Bilingual;
  features: CaseStudyFeature[];
};

export type CaseStudyJourney = {
  category: Bilingual;
  title: Bilingual;
  hypothesis: Bilingual;
  quote: Bilingual;
  checks: Bilingual[];
  chart: CaseStudyChart;
};

export type CaseStudyUtResultsSection = {
  type: "utResults";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  journeys: CaseStudyJourney[];
};

export type CaseStudyResultBlock = { label: Bilingual; text: Bilingual };
export type CaseStudyResultCard = {
  chart: CaseStudyChart;
  headline: Bilingual;
  blocks: CaseStudyResultBlock[];
};

export type CaseStudyResultsSummarySection = {
  type: "resultsSummary";
  eyebrow: Bilingual;
  heading: Bilingual;
  cards: CaseStudyResultCard[];
  limitationNote: Bilingual;
};

export type CaseStudyReviewCard = {
  who: Bilingual;
  headline: Bilingual;
  blocks: CaseStudyResultBlock[];
  imageCaptions?: Bilingual[];
};

export type CaseStudyRetrospectiveSection = {
  type: "retrospective";
  eyebrow: Bilingual;
  heading: Bilingual;
  cards: CaseStudyReviewCard[];
};

export type CaseStudySection =
  | CaseStudyHeroSection
  | CaseStudyInfoCardsSection
  | CaseStudyProblemSection
  | CaseStudyCycleSection
  | CaseStudyInterviewSection
  | CaseStudyDarkTransitionSection
  | CaseStudyFeatureShowcaseSection
  | CaseStudyUtResultsSection
  | CaseStudyResultsSummarySection
  | CaseStudyRetrospectiveSection;

export type CaseStudyContent = { sections: CaseStudySection[] };
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors (the `@/lib/caseStudy` import in `projects.ts` from Task 1 now resolves).

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/lib/caseStudy.ts -m "feat(projects): 케이스 스터디 콘텐츠 타입 정의 추가"
```

---

### Task 3: Chart primitives — `BarCompareChart` + `RingChart`

**Files:**
- Create: `src/components/case-study/BarCompareChart.tsx`
- Create: `src/components/case-study/RingChart.tsx`

- [ ] **Step 1: Write `BarCompareChart.tsx`**

Two vertical bars (before/after), heights driven by a `0-100` scale prop so the caller controls proportions explicitly (no runtime measurement/scaling logic needed) — matches `caseStudy.ts`'s `{ type: "bar"; fromLabel; fromValue; toValue }` chart shape, with the scale passed alongside as props since visual proportion is a per-usage design decision, not derivable from the label strings alone.

```tsx
import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";

export default function BarCompareChart({
  fromLabel,
  fromValue,
  toValue,
  fromHeight,
  toHeight,
}: {
  fromLabel: Bilingual;
  fromValue: Bilingual;
  toValue: Bilingual;
  fromHeight: number;
  toHeight: number;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center">
      <div className="flex h-20 items-end gap-2.5">
        <div className="relative w-9 rounded-t-md bg-surface-secondary" style={{ height: `${fromHeight}px` }}>
          <span className="absolute -top-5 right-0 left-0 text-center text-xs font-semibold whitespace-nowrap">
            {t(fromValue)}
          </span>
        </div>
        <div className="relative w-9 rounded-t-md bg-brand-primary" style={{ height: `${toHeight}px` }}>
          <span className="absolute -top-5 right-0 left-0 text-center text-xs font-semibold whitespace-nowrap">
            {t(toValue)}
          </span>
        </div>
      </div>
      <div className="mt-2 flex gap-2.5">
        <span className="w-9 text-center text-[9px] text-content-secondary">{t(fromLabel)}</span>
        <span className="w-9 text-center text-[9px] text-content-secondary">TO-BE</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Write `RingChart.tsx`**

CSS conic-gradient progress ring, matches `{ type: "ring"; percent; value; label }`.

```tsx
import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";

export default function RingChart({
  percent,
  value,
  label,
}: {
  percent: number;
  value: Bilingual;
  label: Bilingual;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="mx-auto flex h-26 w-26 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(var(--color-brand-primary) 0% ${percent}%, var(--color-surface-secondary) ${percent}% 100%)`,
      }}
    >
      <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-surface-primary text-center">
        <span className="text-base font-semibold text-brand-primary">{t(value)}</span>
        <span className="mt-0.5 text-[9px] text-content-secondary">{t(label)}</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
uv run git-commit src/components/case-study/BarCompareChart.tsx src/components/case-study/RingChart.tsx -m "feat(projects): 막대/링 비교 차트 컴포넌트 추가"
```

---

### Task 4: `ProcessLoopDiagram` — 7-step hero process with an iteration loop

**Files:**
- Create: `src/components/case-study/ProcessLoopDiagram.tsx`

Renders a row of circles (one per `steps` entry); the two circles at `loopBetween` are wrapped in a dashed stadium-shaped loop with two arrowheads (top pointing left, bottom pointing right), matching the reference PDF's "과정" diagram (Service Analysis → User Interview → Insight → Design ⇄ Usability Test → Expert Validation → App Outcome).

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";

export default function ProcessLoopDiagram({
  steps,
  loopBetween,
}: {
  steps: Bilingual[];
  loopBetween: [number, number];
}) {
  const { t } = useLanguage();
  const [loopStart, loopEnd] = loopBetween;

  const outerCircle =
    "relative z-10 -ml-2 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-border bg-surface-primary text-center text-xs font-semibold text-content-secondary first:ml-0";
  const innerFirstCircle =
    "relative z-10 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-border bg-surface-primary text-center text-xs font-semibold text-content-secondary";
  const innerSecondCircle = `${innerFirstCircle} -ml-2`;

  return (
    <div className="flex flex-wrap items-center justify-center py-14">
      {steps.map((step, index) => {
        if (index === loopEnd) return null;
        if (index === loopStart) {
          return (
            <div key={`loop-${index}`} className="relative -ml-2 flex first:ml-0">
              <svg
                className="pointer-events-none absolute top-1/2 left-0 h-[155%] w-full -translate-y-1/2 overflow-visible"
                viewBox="-10 -10 196 160"
                preserveAspectRatio="none"
              >
                <path
                  d="M70,0 L106,0 A70,70 0 0,1 106,140 L70,140 A70,70 0 0,1 70,0"
                  fill="none"
                  stroke="#adada7"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <polygon points="96,-8 96,8 80,0" fill="#8f8f89" />
                <polygon points="80,132 80,148 96,140" fill="#8f8f89" />
              </svg>
              <div className={innerFirstCircle}>{t(step)}</div>
              <div className={innerSecondCircle}>{t(steps[loopEnd])}</div>
            </div>
          );
        }
        return (
          <div key={index} className={outerCircle}>
            {t(step)}
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/ProcessLoopDiagram.tsx -m "feat(projects): 7단계 과정 다이어그램 컴포넌트 추가"
```

---

### Task 5: `CycleLoopDiagram` — 3-step circulation loop (light/dark)

**Files:**
- Create: `src/components/case-study/CycleLoopDiagram.tsx`

A big dashed stadium loop around 3 columns, with 4 arrowheads (top/bottom/left/right) showing a counter-clockwise circulation. Used standalone (방향성 설정, light) and inside `DarkTransitionSection` (해결방안 구체화, dark). The loop's SVG box extends past the 3-column row on both sides via negative left/right insets so its dashes never touch the column text.

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyCycleStep } from "@/lib/caseStudy";

const STROKE_COLOR = "#28775c";

export default function CycleLoopDiagram({
  steps,
  variant,
}: {
  steps: CaseStudyCycleStep[];
  variant: "light" | "dark";
}) {
  const { t } = useLanguage();
  const titleClass =
    variant === "dark"
      ? "mt-2.5 text-base font-semibold text-content-invert-primary"
      : "mt-2.5 text-base font-semibold text-content-primary";
  const bodyClass =
    variant === "dark"
      ? "mt-1.5 px-2 text-xs text-white/60"
      : "mt-1.5 px-2 text-xs text-content-secondary";

  return (
    <div className="relative mt-14 py-9">
      <svg
        className="pointer-events-none absolute top-1/2 -left-6 -right-6 h-[220px] -translate-y-1/2 overflow-visible"
        viewBox="0 0 900 220"
        preserveAspectRatio="none"
      >
        <path
          d="M320,0 L580,0 A110,110 0 0,1 580,220 L320,220 A110,110 0 0,1 320,0"
          stroke={STROKE_COLOR}
          strokeWidth="1.5"
          strokeDasharray="4 6"
          fill="none"
        />
        <polygon points="470,-7 470,7 454,0" fill={STROKE_COLOR} />
        <polygon points="430,213 430,227 446,220" fill={STROKE_COLOR} />
        <polygon points="203,95 217,95 210,111" fill={STROKE_COLOR} />
        <polygon points="683,109 697,109 690,125" fill={STROKE_COLOR} />
      </svg>
      <div className="relative z-10 flex gap-6 px-7">
        {steps.map((step, index) => (
          <div key={index} className="flex-1 text-center">
            <span className="inline-block rounded-full bg-brand-primary px-2.5 py-0.5 text-[10px] font-bold text-content-invert-primary">
              {t(step.badge)}
            </span>
            <h4 className={titleClass}>{t(step.title)}</h4>
            <p className={bodyClass}>{t(step.body)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/CycleLoopDiagram.tsx -m "feat(projects): 3단계 순환 다이어그램 컴포넌트 추가"
```

---

### Task 6: `DarkFeatureBlock`

**Files:**
- Create: `src/components/case-study/DarkFeatureBlock.tsx`

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyFeature } from "@/lib/caseStudy";

export default function DarkFeatureBlock({ feature }: { feature: CaseStudyFeature }) {
  const { t } = useLanguage();
  const textOrder = feature.reverse ? "order-2" : "order-1";
  const imageOrder = feature.reverse ? "order-1" : "order-2";

  return (
    <div className="mt-6 grid gap-10 rounded-3xl bg-content-primary p-12 md:grid-cols-2 md:items-center md:gap-16">
      <div className={textOrder}>
        <span className="inline-block rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-content-invert-primary">
          {t(feature.tag)}
        </span>
        <h3 className="mt-4 text-h2 font-semibold text-content-invert-primary">
          {t(feature.title)}
        </h3>
        <p className="mt-3 max-w-sm text-body text-white/70">{t(feature.body)}</p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {feature.bullets.map((bullet, index) => (
            <li key={index} className="relative pl-4 text-xs text-white/60">
              <span className="absolute left-0 text-white/30">—</span>
              {t(bullet)}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`${imageOrder} flex aspect-[4/3] items-center justify-center rounded-2xl bg-white/5 text-center text-xs text-white/30`}
      >
        {t(feature.imageCaption)}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/DarkFeatureBlock.tsx -m "feat(projects): 다크 피처 블록 컴포넌트 추가"
```

---

### Task 7: `HeroSection` + `InfoCardsSection`

**Files:**
- Create: `src/components/case-study/HeroSection.tsx`
- Create: `src/components/case-study/InfoCardsSection.tsx`

- [ ] **Step 1: Write `HeroSection.tsx`**

Title/number come from `Project` (not duplicated into `CaseStudyHeroSection`), so the caller passes `title` explicitly.

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";
import type { CaseStudyHeroSection } from "@/lib/caseStudy";
import ProcessLoopDiagram from "./ProcessLoopDiagram";

export default function HeroSection({
  section,
  title,
}: {
  section: CaseStudyHeroSection;
  title: Bilingual;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-3 py-1.5 text-xs font-semibold text-content-invert-primary">
        {t(section.badge)}
      </span>
      <h1 className="mt-4 text-h1 font-semibold font-sans text-content-primary text-balance">
        {t(title)}
      </h1>
      <p className="mt-4 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>

      <div className="mt-8 flex flex-wrap gap-7 border-t border-border pt-6">
        {section.meta.map((item, index) => (
          <div key={index} className="max-w-[260px]">
            <p className="text-xs text-content-secondary">{t(item.label)}</p>
            <p className="mt-1 text-sm leading-relaxed font-semibold text-content-primary">
              {t(item.value)}
            </p>
          </div>
        ))}
        <a href={section.linkUrl} target="_blank" rel="noopener noreferrer" className="max-w-[260px]">
          <p className="text-xs text-content-secondary">{t(section.linkLabel)}</p>
          <p className="mt-1 text-sm font-semibold text-content-primary underline">
            {section.linkUrl}
          </p>
        </a>
      </div>

      <ProcessLoopDiagram steps={section.processSteps} loopBetween={section.loopBetween} />

      <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-surface-secondary text-body text-content-secondary">
        {t(section.heroImageCaption)}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Write `InfoCardsSection.tsx`**

`imageGrid: true` renders a 6-tile placeholder grid (for the product examples card); otherwise a single labeled placeholder box.

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyInfoCardsSection } from "@/lib/caseStudy";

export default function InfoCardsSection({ section }: { section: CaseStudyInfoCardsSection }) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {section.cards.map((card, index) => (
          <div key={index} className="flex flex-col rounded-card bg-surface-secondary p-6">
            <p className="text-xs font-semibold text-brand-primary">{t(card.eyebrow)}</p>
            <h3 className="mt-2 text-h3 font-semibold text-content-primary">{t(card.title)}</h3>
            <div className="mt-2 flex flex-col gap-2">
              {card.body.map((paragraph, bodyIndex) => (
                <p key={bodyIndex} className="text-xs text-content-secondary">
                  {t(paragraph)}
                </p>
              ))}
            </div>
            {card.imageGrid ? (
              <div className="mt-4 grid grid-cols-3 gap-1">
                {Array.from({ length: 6 }).map((_, tileIndex) => (
                  <div key={tileIndex} className="aspect-square rounded bg-surface-primary" />
                ))}
              </div>
            ) : (
              <div className="mt-4 flex min-h-[110px] flex-1 items-center justify-center rounded-lg bg-surface-primary text-center text-[10px] text-content-secondary">
                {t(card.imageCaption)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
uv run git-commit src/components/case-study/HeroSection.tsx src/components/case-study/InfoCardsSection.tsx -m "feat(projects): 히어로/서비스 소개 섹션 컴포넌트 추가"
```

---

### Task 8: `ProblemDiscoverySection`

**Files:**
- Create: `src/components/case-study/ProblemDiscoverySection.tsx`

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyProblemSection } from "@/lib/caseStudy";

export default function ProblemDiscoverySection({
  section,
}: {
  section: CaseStudyProblemSection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>
      <p className="mx-auto mt-8 max-w-2xl text-center text-h3 font-semibold text-content-primary text-balance">
        {t(section.bigQuote)}
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {section.hypotheses.map((hypothesis, index) => (
          <div key={index} className="flex flex-col rounded-card bg-surface-secondary p-6">
            <p className="text-xs font-bold text-[#c14444]">{t(hypothesis.tag)}</p>
            <h3 className="mt-1.5 text-h3 font-semibold text-content-primary">
              {t(hypothesis.title)}
            </h3>
            <p className="mt-2 text-xs text-content-secondary">{t(hypothesis.body)}</p>
            <p className="mt-2 text-[10px] text-content-secondary/50">{t(hypothesis.source)}</p>
            <p className="mt-3 rounded-lg bg-surface-primary p-3 text-xs text-content-primary">
              {t(hypothesis.quote)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/ProblemDiscoverySection.tsx -m "feat(projects): 문제 발견 섹션 컴포넌트 추가"
```

---

### Task 9: `CycleSection` (standalone, wraps `CycleLoopDiagram`)

**Files:**
- Create: `src/components/case-study/CycleSection.tsx`

Used both as its own section type (방향성 설정) and reused inside `DarkTransitionSection` (Task 11).

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyCycleSection } from "@/lib/caseStudy";
import CycleLoopDiagram from "./CycleLoopDiagram";

export default function CycleSection({ section }: { section: CaseStudyCycleSection }) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>

      <CycleLoopDiagram steps={section.steps} variant={section.variant} />

      {section.impactCards && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {section.impactCards.map((card, index) => (
            <div key={index} className="rounded-card bg-surface-secondary p-6">
              <p className="text-xs font-semibold text-content-secondary">{t(card.eyebrow)}</p>
              <h3 className="mt-1.5 text-base font-semibold text-brand-primary">
                {t(card.title)}
              </h3>
              <p className="mt-2 text-xs text-content-secondary">{t(card.body)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/CycleSection.tsx -m "feat(projects): 순환 구조 섹션 컴포넌트 추가"
```

---

### Task 10: `UserInterviewSection`

**Files:**
- Modify: `src/lib/content.ts`
- Create: `src/components/case-study/UserInterviewSection.tsx`

- [ ] **Step 1: Add the reusable "Method" label to `content.ts`**

This is a UI label (not per-project data), so it belongs alongside the other label constants in `content.ts`, not hardcoded in the component. Append after `PROJECT_DEEP_DIVE`:

```ts
export const CASE_STUDY_LABELS = {
  method: { en: "Method", ko: "진행 방식" },
} satisfies Record<string, Bilingual>;
```

- [ ] **Step 2: Write `UserInterviewSection.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import { CASE_STUDY_LABELS } from "@/lib/content";
import type { CaseStudyInterviewSection } from "@/lib/caseStudy";

export default function UserInterviewSection({
  section,
}: {
  section: CaseStudyInterviewSection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>

      <div className="mt-6 rounded-card bg-surface-secondary p-6">
        <h4 className="text-xs font-bold text-content-primary">{t(CASE_STUDY_LABELS.method)}</h4>
        <p className="mt-2 text-xs text-content-secondary">{t(section.methodSummary)}</p>
        <div className="mt-4 flex gap-2.5">
          {section.methodSteps.map((step, index) => (
            <div key={index} className="flex-1 rounded-lg bg-surface-primary p-3">
              <p className="text-xs font-bold text-content-primary">{t(step.title)}</p>
              <p className="mt-1 text-[11px] text-content-secondary">{t(step.body)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex flex-col gap-3.5">
        {section.findings.map((finding, index) => (
          <div
            key={index}
            className={`flex gap-5 rounded-card bg-surface-secondary p-6 ${
              finding.pivot ? "border border-[#c14444]" : ""
            }`}
          >
            <p
              className={`min-w-[100px] text-xs font-bold ${
                finding.pivot ? "text-[#c14444]" : "text-brand-primary"
              }`}
            >
              {t(finding.label)}
            </p>
            <div>
              <h3 className="text-h3 font-semibold text-content-primary">{t(finding.title)}</h3>
              <p className="mt-2 text-xs text-content-secondary">{t(finding.body)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
uv run git-commit src/lib/content.ts src/components/case-study/UserInterviewSection.tsx -m "feat(projects): 사용자 인터뷰 섹션 컴포넌트 추가"
```

---

### Task 11: `DarkTransitionSection`

**Files:**
- Create: `src/components/case-study/DarkTransitionSection.tsx`

Reuses `CycleLoopDiagram` directly (not `CycleSection`) — the outer section already renders its own eyebrow/heading/lead, so nesting the full `CycleSection` wrapper would duplicate that.

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyDarkTransitionSection } from "@/lib/caseStudy";
import CycleLoopDiagram from "./CycleLoopDiagram";

export default function DarkTransitionSection({
  section,
}: {
  section: CaseStudyDarkTransitionSection;
}) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl bg-content-primary p-12">
      <p className="text-xs font-semibold text-white/60">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-invert-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-white/70 text-balance">{t(section.lead)}</p>

      <div className="mt-8 flex gap-4">
        {section.insights.map((insight, index) => (
          <p key={index} className="flex-1 text-center text-xs leading-relaxed text-white/80">
            {t(insight)}
          </p>
        ))}
      </div>

      <CycleLoopDiagram steps={section.cycleSteps} variant="dark" />
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/DarkTransitionSection.tsx -m "feat(projects): 해결방안 구체화 섹션 컴포넌트 추가"
```

---

### Task 12: `FeatureShowcaseSection`

**Files:**
- Create: `src/components/case-study/FeatureShowcaseSection.tsx`

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyFeatureShowcaseSection } from "@/lib/caseStudy";
import DarkFeatureBlock from "./DarkFeatureBlock";

export default function FeatureShowcaseSection({
  section,
}: {
  section: CaseStudyFeatureShowcaseSection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      {section.features.map((feature, index) => (
        <DarkFeatureBlock key={index} feature={feature} />
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/FeatureShowcaseSection.tsx -m "feat(projects): 결과물 기능 소개 섹션 컴포넌트 추가"
```

---

### Task 13: `UtResultsSection`

**Files:**
- Create: `src/components/case-study/UtResultsSection.tsx`

Each journey card renders either a `BarCompareChart` or `RingChart` depending on `journey.chart.type`.

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyUtResultsSection } from "@/lib/caseStudy";
import BarCompareChart from "./BarCompareChart";
import RingChart from "./RingChart";

export default function UtResultsSection({ section }: { section: CaseStudyUtResultsSection }) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>

      <div className="mt-6 flex flex-col gap-4">
        {section.journeys.map((journey, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_130px] items-center gap-6 rounded-card bg-surface-secondary p-6"
          >
            <div>
              <p className="text-xs font-bold text-brand-primary">{t(journey.category)}</p>
              <h3 className="mt-1.5 text-h3 font-semibold text-content-primary">
                {t(journey.title)}
              </h3>
              <p className="mt-1 text-xs text-content-secondary/70">{t(journey.hypothesis)}</p>
              <p className="mt-2 rounded-md bg-surface-primary p-2 text-xs text-content-primary">
                {t(journey.quote)}
              </p>
              <ul className="mt-2 flex flex-col gap-1">
                {journey.checks.map((check, checkIndex) => (
                  <li key={checkIndex} className="text-[11px] text-content-secondary">
                    <span className="font-bold text-content-primary">✓</span> {t(check)}
                  </li>
                ))}
              </ul>
            </div>
            {journey.chart.type === "bar" ? (
              <BarCompareChart
                fromLabel={journey.chart.fromLabel}
                fromValue={journey.chart.fromValue}
                toValue={journey.chart.toValue}
                fromHeight={journey.chart.fromHeight}
                toHeight={journey.chart.toHeight}
              />
            ) : (
              <RingChart
                percent={journey.chart.percent}
                value={journey.chart.value}
                label={journey.chart.label}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/UtResultsSection.tsx -m "feat(projects): UT 결과 검증 섹션 컴포넌트 추가"
```

---

### Task 14: `ResultsSummarySection`

**Files:**
- Create: `src/components/case-study/ResultsSummarySection.tsx`

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyResultsSummarySection } from "@/lib/caseStudy";
import BarCompareChart from "./BarCompareChart";
import RingChart from "./RingChart";

export default function ResultsSummarySection({
  section,
}: {
  section: CaseStudyResultsSummarySection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {section.cards.map((card, index) => (
          <div key={index} className="rounded-card bg-surface-secondary p-6">
            {card.chart.type === "bar" ? (
              <BarCompareChart
                fromLabel={card.chart.fromLabel}
                fromValue={card.chart.fromValue}
                toValue={card.chart.toValue}
                fromHeight={card.chart.fromHeight}
                toHeight={card.chart.toHeight}
              />
            ) : (
              <RingChart
                percent={card.chart.percent}
                value={card.chart.value}
                label={card.chart.label}
              />
            )}
            <p className="mt-3.5 text-xs font-bold text-content-primary">{t(card.headline)}</p>
            {card.blocks.map((block, blockIndex) => (
              <div key={blockIndex} className="mt-2.5">
                <p className="text-[10px] font-bold text-content-secondary">{t(block.label)}</p>
                <p className="mt-0.5 text-xs text-content-secondary">{t(block.text)}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-6 border-t border-border pt-4 text-center text-xs text-content-secondary">
        {t(section.limitationNote)}
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/ResultsSummarySection.tsx -m "feat(projects): 결과 성과 섹션 컴포넌트 추가"
```

---

### Task 15: `RetrospectiveSection`

**Files:**
- Create: `src/components/case-study/RetrospectiveSection.tsx`

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyRetrospectiveSection } from "@/lib/caseStudy";

export default function RetrospectiveSection({
  section,
}: {
  section: CaseStudyRetrospectiveSection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {section.cards.map((card, index) => (
          <div key={index} className="rounded-card bg-surface-secondary p-6">
            <p className="text-xs font-bold text-brand-primary">{t(card.who)}</p>
            <p className="mt-3 text-h3 font-semibold text-content-primary text-balance">
              {t(card.headline)}
            </p>
            {card.blocks.map((block, blockIndex) => (
              <div key={blockIndex} className="mt-3">
                <p className="text-[10px] font-bold text-content-secondary">{t(block.label)}</p>
                <p className="mt-0.5 text-xs text-content-secondary">{t(block.text)}</p>
              </div>
            ))}
            {card.imageCaptions && (
              <div className="mt-3.5 flex gap-2.5">
                {card.imageCaptions.map((caption, captionIndex) => (
                  <div
                    key={captionIndex}
                    className="flex aspect-[4/3] flex-1 items-center justify-center rounded-lg bg-surface-primary p-2 text-center text-[10px] text-content-secondary"
                  >
                    {t(caption)}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/components/case-study/RetrospectiveSection.tsx -m "feat(projects): 결과 회고 섹션 컴포넌트 추가"
```

---

### Task 16: `CaseStudySectionRenderer` + wire into `ProjectDetailContent`

**Files:**
- Create: `src/components/case-study/CaseStudySectionRenderer.tsx`
- Modify: `src/components/ProjectDetailContent.tsx`

- [ ] **Step 1: Write `CaseStudySectionRenderer.tsx`**

```tsx
"use client";

import type { CaseStudySection } from "@/lib/caseStudy";
import type { Bilingual } from "@/lib/i18n";
import HeroSection from "./HeroSection";
import InfoCardsSection from "./InfoCardsSection";
import ProblemDiscoverySection from "./ProblemDiscoverySection";
import CycleSection from "./CycleSection";
import UserInterviewSection from "./UserInterviewSection";
import DarkTransitionSection from "./DarkTransitionSection";
import FeatureShowcaseSection from "./FeatureShowcaseSection";
import UtResultsSection from "./UtResultsSection";
import ResultsSummarySection from "./ResultsSummarySection";
import RetrospectiveSection from "./RetrospectiveSection";

export default function CaseStudySectionRenderer({
  section,
  title,
}: {
  section: CaseStudySection;
  title: Bilingual;
}) {
  switch (section.type) {
    case "hero":
      return <HeroSection section={section} title={title} />;
    case "infoCards":
      return <InfoCardsSection section={section} />;
    case "problemDiscovery":
      return <ProblemDiscoverySection section={section} />;
    case "cycle":
      return <CycleSection section={section} />;
    case "userInterview":
      return <UserInterviewSection section={section} />;
    case "darkTransition":
      return <DarkTransitionSection section={section} />;
    case "featureShowcase":
      return <FeatureShowcaseSection section={section} />;
    case "utResults":
      return <UtResultsSection section={section} />;
    case "resultsSummary":
      return <ResultsSummarySection section={section} />;
    case "retrospective":
      return <RetrospectiveSection section={section} />;
  }
}
```

- [ ] **Step 2: Replace `ProjectDetailContent.tsx`'s full contents**

The existing simple banner + problem/solution grid stays as a fallback for projects without `caseStudy` (`project-02`/`project-03`). Replace the entire file with:

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_CASE_STUDY } from "@/lib/content";
import type { Project } from "@/lib/projects";
import CaseStudySectionRenderer from "@/components/case-study/CaseStudySectionRenderer";

export default function ProjectDetailContent({ project }: { project: Project }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(PROJECT_CASE_STUDY.backToProjects)}
        </Link>

        {project.caseStudy ? (
          <div className="mt-10 flex flex-col gap-24">
            {project.caseStudy.sections.map((section, index) => (
              <CaseStudySectionRenderer key={index} section={section} title={project.title} />
            ))}
          </div>
        ) : (
          <>
            <p className="mt-6 text-body font-semibold text-content-secondary">
              {project.number}
            </p>
            <h1 className="mt-2 text-h1 font-semibold font-sans text-content-primary text-balance">
              {t(project.title)}
            </h1>

            <div className="mt-10 flex aspect-[2/1] items-center justify-center rounded-3xl bg-surface-secondary">
              <span className="text-body font-semibold text-content-secondary">
                {t(project.title)} — {t(PROJECT_CASE_STUDY.bannerPlaceholder)}
              </span>
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-x-8">
              <div>
                <p className="text-body font-semibold text-content-secondary">
                  {t(PROJECT_CASE_STUDY.problemLabel)}
                </p>
                <p className="mt-6 text-body font-semibold text-content-primary text-balance">
                  {t(project.problem)}
                </p>
              </div>

              <div className="md:col-start-3">
                <p className="text-body font-semibold text-content-secondary">
                  {t(PROJECT_CASE_STUDY.solutionLabel)}
                </p>
                <p className="mt-6 text-body font-semibold text-content-primary text-balance">
                  {t(project.solution)}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Run build**

Run: `npm run build`
Expected: succeeds. `project.caseStudy` is still `undefined` for every project at this point (Task 17 adds real data), so all three routes render the fallback branch — this step only proves the new branch compiles and the switch in `CaseStudySectionRenderer` is exhaustive.

- [ ] **Step 5: Commit**

```bash
uv run git-commit src/components/case-study/CaseStudySectionRenderer.tsx src/components/ProjectDetailContent.tsx -m "feat(projects): 케이스 스터디 섹션 렌더러를 프로젝트 상세 페이지에 연결"
```

---

### Task 17: Populate `project-01` with the real Webudding case study

**Files:**
- Modify: `src/lib/projects.ts`

- [ ] **Step 1: Replace the `project-01` entry in `PROJECTS`**

Replace the entire `project-01` object (currently the placeholder with `title`/`problem`/`solution` only) with the block below. `title`/`problem`/`solution` become real summary copy (still used by `ProjectCard` and the homepage `ProjectCaseStudy` teaser); `categorySlugs` becomes multi-category; `caseStudy.sections` carries the full case study.

```ts
  {
    id: "project-01",
    number: "01",
    categorySlugs: ["ux-design", "ux-research", "ux-strategy"],
    title: {
      en: "Redesigning a Global Digital Product Marketplace Into a Dedicated App",
      ko: "글로벌 디지털 상품 판매 플랫폼 개선 및 앱 구축",
    },
    problem: {
      en: "Once users bought something, they had no reason to come back — revisit share was stuck at 10%.",
      ko: "상품을 사고 나면 재방문 동기가 사라져, 재방문 비중이 10%에서 정체되고 있었습니다.",
    },
    solution: {
      en: "Centered the experience on a library that keeps the writing flow unbroken, connecting discovery, purchase, and use into one creation lifecycle.",
      ko: "필기 흐름을 잇는 보관함을 축으로, 탐색·구매·사용을 하나의 창작 라이프사이클로 연결했습니다.",
    },
    caseStudy: {
      sections: [
        {
          type: "hero",
          badge: { en: "GOAL · Increase service revisit rate", ko: "GOAL · 서비스 재방문율 향상" },
          lead: {
            en: "A project that analyzed web service usage behavior to propose features that resolve user pain points, improved the UX, and built it into a dedicated app.",
            ko: "웹 서비스의 사용 행태 분석을 기반으로 사용자의 불편함을 해소하는 기능을 제안하고 UX를 개선하여 전용 앱으로 구축한 프로젝트입니다.",
          },
          meta: [
            {
              label: { en: "Period", ko: "기간" },
              value: { en: "Aug 2023 – Feb 2024 (7 months)", ko: "2023.08 – 2024.02 (7개월)" },
            },
            {
              label: { en: "Team", ko: "멤버" },
              value: { en: "2 UX designers (PL)", ko: "2 UX 디자이너 (PL)" },
            },
            {
              label: { en: "Outcome", ko: "결과" },
              value: { en: "App launched", ko: "앱 구축" },
            },
            {
              label: { en: "Role", ko: "역할" },
              value: {
                en: "In-house & competitor analysis 60% · User IDI design & facilitation 70% · Prototype UT design & facilitation 60% · Design concept & screen production 50% · Expert IDI design & facilitation 60%",
                ko: "자사 및 타사 서비스 분석 60% · User IDI 설계 및 진행 70% · 프로토타입 UT 설계 및 진행 60% · 디자인 컨셉 및 화면 제작 50% · 전문가 IDI 설계 및 진행 60%",
              },
            },
          ],
          linkLabel: { en: "Link", ko: "링크" },
          linkUrl: "https://shorturl.at/LnqHA",
          processSteps: [
            { en: "Service Analysis", ko: "Service Analysis" },
            { en: "User Interview", ko: "User Interview" },
            { en: "Insight", ko: "Insight" },
            { en: "Design", ko: "Design" },
            { en: "Usability Test", ko: "Usability Test" },
            { en: "Expert Validation", ko: "Expert Validation" },
            { en: "App Outcome", ko: "App Outcome" },
          ],
          loopBetween: [3, 4],
          heroImageCaption: { en: "App screenshot hero image", ko: "앱 스크린샷 히어로 이미지" },
        },
        {
          type: "infoCards",
          eyebrow: { en: "1. Service Introduction", ko: "1. 프로젝트 서비스 소개" },
          heading: {
            en: "Selling products used on digital devices",
            ko: "디지털 기기에서 사용하는 상품 판매",
          },
          cards: [
            {
              eyebrow: { en: "Service", ko: "서비스" },
              title: { en: "What is Webudding?", ko: "위버딩은 어떤 서비스인가요?" },
              body: [
                {
                  en: "The largest platform in Asia selling digital stationery for use on digital devices. It's a C2C service where creators sell their products directly to users.",
                  ko: "디지털 기기에서 활용되는 디지털 문구류를 판매하는 아시아 최대 규모의 글로벌 플랫폼입니다. 작가가 제작한 상품을 사용자에게 판매하는 C2C 서비스입니다.",
                },
                {
                  en: "It was already running as a web service, but needed a dedicated app to support further growth and expand the user experience.",
                  ko: "웹 서비스를 운영하고 있었으나, 서비스 성장과 사용자 경험 확장을 위해 전용 앱 구축이 필요한 상황이었습니다.",
                },
              ],
              imageCaption: { en: "AS-IS PC web screenshot", ko: "AS-IS PC 웹 화면 스크린샷" },
            },
            {
              eyebrow: { en: "Product", ko: "상품" },
              title: {
                en: "What are the digital products?",
                ko: "디지털 상품이 무엇인가요?",
              },
              body: [
                {
                  en: "Digital stationery content usable in note-taking apps like GoodNotes and Notability.",
                  ko: "Goodnotes, Notability 등 디지털 필기 앱에서 활용할 수 있는 디지털 문구 콘텐츠입니다.",
                },
                {
                  en: "It offers stickers, templates, fonts, brushes, and more — recreating the paper experience in a digital environment.",
                  ko: "스티커, 템플릿, 폰트, 브러시 등 다양한 상품을 제공하며, 종이를 사용하는 경험을 디지털 환경에서 구현합니다.",
                },
              ],
              imageCaption: { en: "Product example grid", ko: "상품 예시 그리드" },
              imageGrid: true,
            },
            {
              eyebrow: { en: "User", ko: "사용자" },
              title: { en: "Who buys them?", ko: "누가 구매하나요?" },
              body: [
                {
                  en: "The core audience is women in their 20s–40s who enjoy digital diary decorating culture.",
                  ko: "다이어리 꾸미기(다꾸) 문화를 즐기는 20–40대 여성이 주요 사용자층입니다.",
                },
                {
                  en: "They manage schedules, diaries, and note-taking on tablets, and actively invest time and money in this hobby.",
                  ko: "일정 관리, 다이어리, 필기를 태블릿으로 관리하며, 취미 활동에 시간과 비용을 적극적으로 투자하는 특성을 보입니다.",
                },
              ],
              imageCaption: {
                en: "Photo of a user writing on a tablet",
                ko: "태블릿으로 필기하는 사용자 사진",
              },
            },
          ],
        },
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors (the array literal is still incomplete — Step 3 below continues it — so this is a syntax checkpoint; if lint reports an unterminated array/object, re-check the trailing comma after the `infoCards` section object).

- [ ] **Step 3: Continue the `sections` array — problem discovery and direction-setting**

Insert directly after the `infoCards` section object from Step 1 (still inside the same `sections: [...]` array):

```ts
        {
          type: "problemDiscovery",
          eyebrow: { en: "2. Problem Discovery", ko: "2. 문제 발견" },
          heading: {
            en: "The current structure loses users' motivation to return once they've bought something",
            ko: "상품을 사고 나면, 재방문 동기가 사라지는 현재 구조",
          },
          lead: {
            en: "Because users only engage with the service when purchasing, there's little reason to keep coming back — and revisit rates are dropping.",
            ko: "사용자가 물건을 살 때만 서비스를 이용하다 보니, 서비스에 계속 머물러야 하는 이유가 부족해 재방문율이 떨어지고 있습니다.",
          },
          bigQuote: {
            en: "To raise the purchase rate, we can't just be a place people buy once and leave — we need to become a sustainable platform people habitually return to every time they write.",
            ko: "구매율 상승을 위해 한 번 사면 끝나는 곳이 아닌, 필기 때마다 습관적으로 찾는 지속 가능 플랫폼이 되어야 합니다",
          },
          hypotheses: [
            {
              tag: { en: "Problem hypothesis 1", ko: "문제 가설 1" },
              title: { en: "Once you buy, you're done!", ko: "상품 구매하면 끝!" },
              body: {
                en: "The flow from browsing to purchase converts quickly, but right after buying, users lose any reason to come back. Revisit share stayed flat at 10% over three months.",
                ko: "사용 흐름상 탐색에서 구매까지의 전환은 빠르나, 구매 직후 다시 접속할 명분이 사라지는 현상을 발견했습니다. 3개월간 재방문 비중이 10%에서 정체되었습니다.",
              },
              source: {
                en: "Hypothesis based on service data, Apr–Jun 2023",
                ko: "2023년 4–6월 서비스 데이터 기반 가설",
              },
              quote: {
                en: '"Returning customers convert at 60% vs. 3% for new customers — driving repeat purchases is more cost-effective."',
                ko: '"기존 고객의 구매 전환율은 60%, 신규 고객은 3%로 단골의 구매를 유도하는 것이 비용적으로 이득이에요."',
              },
            },
            {
              tag: { en: "Problem hypothesis 2", ko: "문제 가설 2" },
              title: {
                en: "3 weeks on average before writing a review",
                ko: "후기 작성까지 평균 3주",
              },
              body: {
                en: "The 21-day average gap between purchase and review is long enough for the service to be forgotten — users only write reviews when explicitly prompted to remember.",
                ko: "구매 이후 후기 작성까지의 평균 기간인 21일은 서비스가 잊혀지는 시간으로, 후기 작성을 유도해야만 기억하고 작성하는 상황입니다.",
              },
              source: {
                en: "Hypothesis based on service data, Apr–Jun 2023",
                ko: "2023년 4–6월 서비스 데이터 기반 가설",
              },
              quote: {
                en: '"For a digital product with no shipping involved, 3 weeks is way too long!"',
                ko: '"이커머스 중 배송이 없는 디지털 상품의 특성상, 3주는 너무 길어요!"',
              },
            },
            {
              tag: { en: "Problem hypothesis 3", ko: "문제 가설 3" },
              title: {
                en: "The hassle of switching between web and app",
                ko: "웹과 앱을 오가는 불편함",
              },
              body: {
                en: "87% of users buy on mobile web but have to unzip files on PC — forcing them to shuttle between multiple devices.",
                ko: "사용자 87%는 모바일 웹에서 상품을 구매하고 PC에서 압축을 푸는 번거로운 과정을 겪고 있어, 여러 기기를 억지로 오가는 상황입니다.",
              },
              source: {
                en: "Hypothesis based on service data, Apr–Jun 2023: purchase-device and download-device data",
                ko: "2023년 4–6월 서비스 데이터 기반 가설: 구매 기기, 다운 기기 데이터",
              },
              quote: {
                en: '"The As-Is service doesn\'t support unzipping products at all."',
                ko: '"As-Is 서비스에서는 상품 압축 해제가 불가해요."',
              },
            },
          ],
        },
        {
          type: "cycle",
          variant: "light",
          eyebrow: { en: "3. Direction Setting", ko: "3. 방향성 설정" },
          heading: {
            en: "Restructure around a creation-support lifecycle to become a habitually-visited service",
            ko: "창작 보조 라이프사이클 구조로 개편해서 습관적으로 찾는 서비스가 되자",
          },
          lead: {
            en: "We expand the current purchase-focused business model into a 'creation lifecycle' that supports users across the full creative process — purchase, discovery, management, and use.",
            ko: "구매 단계에 집중한 현재의 비즈니스 모델을, 사용자가 전제 창작 과정(구매–탐색–관리–사용)에서 필요로 하는 UX를 제공하는 '창작 라이프사이클'로 확장합니다.",
          },
          steps: [
            {
              badge: { en: "Fast product discovery →", ko: "빠른 상품 탐색 →" },
              title: { en: "Strengthen personalization", ko: "개인 맞춤 기능 강화" },
              body: {
                en: "Strengthen product-discovery features tailored to individual taste",
                ko: "개인 취향에 맞춘 상품 탐색 기능 강화",
              },
            },
            {
              badge: { en: "Purchase confidence →", ko: "상품 구매 확신 →" },
              title: { en: "Provide community features", ko: "커뮤니티 기능 제공" },
              body: {
                en: "New features for communicating with creator-sellers and sharing info between users",
                ko: "판매자인 작가와의 소통, 사용자 간 정보 공유 신규 기능",
              },
            },
            {
              badge: { en: "In-use recommendations →", ko: "사용 중 추천 →" },
              title: { en: "Provide utility features", ko: "유틸리티 기능 제공" },
              body: {
                en: "New management features such as unzipping products after purchase",
                ko: "구매 후 상품 압축 해제 등의 관리 기능 신규 제공",
              },
            },
          ],
          impactCards: [
            {
              eyebrow: { en: "Business impact", ko: "비즈니스 임팩트" },
              title: { en: "Increased repurchase rate", ko: "재구매율 증가" },
              body: {
                en: "Raising product-use convenience builds a retention loop and drives repurchases from returning users, who already have a lower psychological barrier to buying.",
                ko: "상품 사용 편의성을 높여 리텐션 루프를 형성하고, 구매 심리적 허들이 낮은 재방문자의 재구매를 유도합니다.",
              },
            },
            {
              eyebrow: { en: "UX impact", ko: "사용자 경험 임팩트" },
              title: { en: "Seamless experience", ko: "심리스 경험" },
              body: {
                en: "Provides an uninterrupted experience from discovery to use, so everything can be handled within a single app.",
                ko: "탐색부터 사용까지 끊김 없는 사용성을 제공하여, 하나의 앱에서 모든 기능을 해결하는 편리성을 제공합니다.",
              },
            },
          ],
        },
```

- [ ] **Step 4: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 5: Commit progress so far**

```bash
uv run git-commit src/lib/projects.ts -m "feat(projects): 위버딩 케이스 스터디 히어로·소개·문제·방향성 섹션 데이터 추가"
```

---

### Task 18: `project-01` data — user interview and solution definition

**Files:**
- Modify: `src/lib/projects.ts`

- [ ] **Step 1: Append two more sections to the same `sections` array**

Insert directly after the `cycle` section object added in Task 17 (still inside `sections: [...]`):

```ts
        {
          type: "userInterview",
          eyebrow: { en: "4. User Interviews", ko: "4. 사용자 인터뷰" },
          heading: {
            en: "We need to reflect how users carry offline habits into the online experience",
            ko: "오프라인 습관을 온라인으로 가져오는 사용자의 행태를 반영해야 한다",
          },
          lead: {
            en: "To translate user pain points into a concrete app direction, we ran 14 user IDIs plus 2 seller interviews, and captured where users' unconscious habits clash with the digital environment.",
            ko: "사용자 페인포인트 기반으로 앱 구축 방향성을 구체화하기 위해 사용자 IDI 14건 + 판매자 2건을 진행했으며, 사용자의 무의식적 습관이 디지털 환경과 충돌하는 지점을 포착했습니다.",
          },
          methodSummary: {
            en: "14 users from beginner to advanced (screened by usage duration, purchase count, visit frequency, age, and services used) + 2 sellers (added to see both the user and supplier sides)",
            ko: "초보~고급 14명(이용 기간·구매 횟수·접속 횟수·연령·사용 서비스 기준) + 판매자 2명(사용자·공급자 양면을 보기 위해 추가 진행)",
          },
          methodSteps: [
            {
              title: { en: "Intro · 15min", ko: "유입 15min" },
              body: { en: "Why they use us, brand strengths/weaknesses", ko: "자사 사용 이유, 브랜드 장단점 파악" },
            },
            {
              title: { en: "Walkthrough · 60min", ko: "시연 60min" },
              body: {
                en: "Observe actual use, capture behavior and mental models",
                ko: "실제 사용 모습 관찰, 사용 행태·멘탈모델 파악",
              },
            },
            {
              title: { en: "Satisfaction · 15min", ko: "만족도 15min" },
              body: { en: "Overall service evaluation, pain points", ko: "서비스 전반적 평가, 불만족 사항" },
            },
          ],
          findings: [
            {
              label: { en: "Mental model", ko: "멘탈모델" },
              title: {
                en: "They use it like a sticker book next to a diary",
                ko: "일기장 옆 스티커북처럼 사용해요",
              },
              body: {
                en: 'Because emotion and a sense of accomplishment drive this hobby, understanding the mental model mattered. "Just to use one sticker, I\'m switching between apps 3–4 times with one hand." — Female, 36',
                ko: '취미는 감정과 성취가 원동력이 되기에 멘탈모델 파악이 중요했습니다. "스티커 하나 쓰려고 한 손으로 여러 앱을 3–4번 왔다 갔다 해요." — 여성, 36세',
              },
            },
            {
              label: { en: "Pain point", ko: "페인포인트" },
              title: {
                en: "A hobby that turned into file-management labor",
                ko: "파일 관리 노동이 된 취미 활동",
              },
              body: {
                en: '"Unzipping, sorting into folders, cropping after buying — it\'s such a hassle." — Female, 24',
                ko: '"상품 구매 후 압축 해제, 폴더 분류, 자르기 등 귀찮아요." — 여성, 24세',
              },
            },
            {
              label: { en: "Strategy shift", ko: "전략 수정" },
              title: {
                en: "Building my own sticker book matters more than community",
                ko: "커뮤니티보다, 나만의 스티커북 구축이 중요",
              },
              body: {
                en: '"I\'d rather request or ask about products for my own taste than socialize." (mentioned by 12 of 14) — this finding shifted our strategy from community-first to personalization-first.',
                ko: '"소통보다는 나의 취향을 위한 제작 요청이나 문의를 원해요." (12/14 언급) — 이 발견으로 커뮤니티 강조에서 개인 중심 전략으로 방향을 수정했습니다.',
              },
              pivot: true,
            },
          ],
        },
        {
          type: "darkTransition",
          eyebrow: { en: "5. Solution Definition", ko: "5. 해결방안 구체화" },
          heading: {
            en: 'From the voice "I switch apps 3–4 times just to use one sticker" — building around a library that keeps the writing flow unbroken',
            ko: '"스티커 하나 쓰려고 3–4번 앱을 오가요" 보이스에서, 필기 흐름을 잇는 보관함을 축으로 제공',
          },
          lead: {
            en: "Beyond focusing purely on sales, we designed the creation-lifecycle service to center on the use–management stage, where users actually spend the most time.",
            ko: "판매에만 집중하는 것을 넘어, 사용자들이 가장 많은 시간을 보내는 사용–관리 단계로부터 집중하는 비즈니스 모델의 형태로 창작 라이프사이클 서비스를 설계했습니다.",
          },
          insights: [
            {
              en: "We need to support users' purchasing behavior across the many different platforms they buy from based on taste.",
              ko: "취향에 따라 다양한 플랫폼에서 구매하는 사용자의 구매 행태를 보조해야 합니다.",
            },
            {
              en: "We need to account for the tablet's physical characteristics based on how it's actually used.",
              ko: "태블릿 기기의 물리적 특징을 사용 행태에 따라 고려해야 합니다.",
            },
            {
              en: "We need to be part of the enjoyable moment during the average 70-minute writing session.",
              ko: "평균 70분 동안 필기하는 즐거운 순간에 우리 서비스도 동참해야 합니다.",
            },
          ],
          cycleSteps: [
            {
              badge: { en: "Manage", ko: "관리" },
              title: { en: "Manage products in one place", ko: "상품 관리는 한 곳에서" },
              body: {
                en: "Provide management/editing features that cover even third-party products, acting as a hub",
                ko: "타사 제품까지 아우르는 관리·편집 기능을 제공하여 허브로서의 역할을 수행",
              },
            },
            {
              badge: { en: "Use", ko: "사용" },
              title: { en: "Optimize the physical setup", ko: "물리적 환경 최적화" },
              body: {
                en: "Maximize convenience by letting it sit side-by-side with the writing app for drag-and-drop use",
                ko: "필기앱과 나란히 두고 Drag&Drop으로 사용하게 하여 사용 편의성 극대화",
              },
            },
            {
              badge: { en: "Buy", ko: "구매" },
              title: { en: "Buy products while writing", ko: "필기하다가 상품 구매" },
              body: {
                en: "Recommend related products based on usage data, strengthening both revisit motivation and revenue",
                ko: "사용 데이터 기반 관련 상품을 맞춤으로 추천하여 재방문 명분 및 매출 강화",
              },
            },
          ],
        },
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/lib/projects.ts -m "feat(projects): 위버딩 케이스 스터디 사용자 인터뷰·해결방안 섹션 데이터 추가"
```

---

### Task 19: `project-01` data — feature showcase (3 deliverables)

**Files:**
- Modify: `src/lib/projects.ts`

- [ ] **Step 1: Append the `featureShowcase` section**

Insert directly after the `darkTransition` section object added in Task 18 (still inside `sections: [...]`):

```ts
        {
          type: "featureShowcase",
          eyebrow: { en: "6. Deliverables", ko: "6. 결과물" },
          heading: {
            en: "Three new features that support product use and management",
            ko: "상품 사용과 관리를 보조하는 신규 기능 3가지",
          },
          features: [
            {
              tag: {
                en: "01 · Environment optimization + unified management",
                ko: "01 · 환경 최적화 + 통합 관리",
              },
              title: { en: "Split-screen drag & drop", ko: "분할화면 Drag&Drop" },
              body: {
                en: "A split-screen feature that lets users drag stickers straight into use, supporting writing without the hassle of switching apps. The old split view required edit→crop→copy→paste across separate screens; the new feature does all of this in one screen.",
                ko: "스티커를 바로 끌어다 쓸 수 있는 분할 화면 기능으로, 앱을 오가는 번거로움 없이 필기를 보조합니다. 기존 Split view는 편집→자르기→복사→붙이기를 각 화면에서 진행했지만, 신규 기능은 이 모든 단계를 한 화면에서 진행합니다.",
              },
              bullets: [
                {
                  en: "Environment optimization — used side-by-side with the writing app via drag-and-drop, no screen switching needed",
                  ko: "환경 최적화 — 필기앱과 나란히 두고 Drag&Drop으로 사용, 화면 전환 불필요",
                },
                {
                  en: "Unified management — products bought outside the platform are managed inside the app too (import from Files, Photos, or purchase history)",
                  ko: "통합 관리 — 플랫폼 외 구매 상품도 앱 내 함께 관리 (내 파일·사진·구매내역에서 가져오기)",
                },
                {
                  en: "Unified management — per-item editing (cropping) shortens the time from purchase to use",
                  ko: "통합 관리 — 상품 개별 편집(자르기) 기능으로 구매 이후 사용까지의 시간 단축",
                },
              ],
              imageCaption: {
                en: "Split-screen drag & drop screenshot",
                ko: "분할화면 Drag&Drop 스크린샷",
              },
              reverse: false,
            },
            {
              tag: { en: "02 · Personalized recommendations", ko: "02 · 맞춤 추천" },
              title: {
                en: "Personalized product recommendations while using the library screen",
                ko: "보관함 화면에서 상품 사용 중에 맞춤 상품 추천",
              },
              body: {
                en: "No need to leave your writing to go find products — we analyze library and usage data to recommend what's needed. Third-party products can be saved in the library too, letting us finely analyze taste and recommend our own products to grow revenue.",
                ko: "필기를 하다가 상품을 찾으러 멀리 나갈 필요 없이, 보관함 내 상품 데이터와 사용 데이터를 분석해 필요한 아이템을 추천해 줍니다. 보관함에 타사 상품도 저장할 수 있도록 하여, 사용자의 취향을 세밀히 분석한 후 자사 상품을 추천해주어 매출을 확대합니다.",
              },
              bullets: [
                {
                  en: "Taste match — recommends a specific creator's work based on frequently-used items in the library",
                  ko: "취향 맞춤 — 보관함 내 자주 사용하는 상품 데이터 기반으로 특정 작가의 작품 추천",
                },
                {
                  en: "In-library recommendations — recommends similarly-styled products from the purchased list",
                  ko: "보관함 내 추천 — 구매한 상품 목록 내에서 비슷한 스타일 상품 추천",
                },
              ],
              imageCaption: {
                en: "Library personalized recommendation screenshot",
                ko: "보관함 맞춤 추천 스크린샷",
              },
              reverse: true,
            },
            {
              tag: { en: "03 · Discovery support", ko: "03 · 탐색 보조" },
              title: {
                en: "Home-screen support for quickly finding products that match your taste",
                ko: "홈 화면에서 빠른 취향 찾기를 위한 취향 상품 탐색 보조",
              },
              body: {
                en: "Combines past purchase history and interest keywords to build a personal collection, and references shopping-bag groups from users with similar taste to cut down discovery time.",
                ko: "과거 구매 이력과 관심 키워드를 조합해 나를 위한 컬렉션을 완성하고, 유사한 취향을 가진 사용자들의 쇼핑백 그룹을 참고해 탐색 시간을 줄여줍니다.",
              },
              bullets: [
                {
                  en: "My collection — recommends products that pair well based on past purchase data (purchase-based recommendation)",
                  ko: "나만의 컬렉션 — 과거 구매 데이터 기반 함께 사용할 수 있는 상품 추천 (구매 기반 추천)",
                },
                {
                  en: "My collection — uses other users' data as recommendations for me (similar-bundle recommendation)",
                  ko: "나만의 컬렉션 — 타인의 데이터를 나를 위한 추천으로 활용 (유사 묶음 추천)",
                },
                {
                  en: "Discovery support — select keywords matching your interests for one-page discovery (fast taste discovery)",
                  ko: "탐색 보조 — 관심사에 부합하는 키워드를 선택해 원페이지 탐색 (빠른 취향 탐색)",
                },
              ],
              imageCaption: {
                en: "Home screen personalized recommendation screenshot",
                ko: "홈 화면 맞춤 추천 스크린샷",
              },
              reverse: false,
            },
          ],
        },
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/lib/projects.ts -m "feat(projects): 위버딩 케이스 스터디 결과물 섹션 데이터 추가"
```

---

### Task 20: `project-01` data — UT validation and results summary

**Files:**
- Modify: `src/lib/projects.ts`

- [ ] **Step 1: Append the `utResults` and `resultsSummary` sections**

Insert directly after the `featureShowcase` section object added in Task 19 (still inside `sections: [...]`):

```ts
        {
          type: "utResults",
          eyebrow: { en: "6. Validation", ko: "6. 결과 검증" },
          heading: {
            en: "Running usability testing to validate the improved UX and revisit rate",
            ko: "개선한 UX와 재방문율을 검증하는 UT 진행",
          },
          lead: {
            en: "Goal: validate the new features' usefulness and reduced revisit friction · Method: task-based think-aloud observation + 1:1 interviews with 6 people · Participants: 6 existing Webudding users",
            ko: "목적: 신규 기능 유용성 및 재방문 장벽 감소 검증 · 방식: 테스크 기반 Think Aloud 관찰 + 1:1 인터뷰 6명 · 대상: 기존 Webudding 사용자 6명",
          },
          journeys: [
            {
              category: { en: "Discovery journey", ko: "탐색 여정" },
              title: {
                en: "Does home-screen recommendation reduce discovery fatigue?",
                ko: "홈 추천이 탐색 피로도를 줄이는가?",
              },
              hypothesis: {
                en: "Hypothesis: lower discovery fatigue will lower the barrier to revisiting.",
                ko: "가설: 낮은 탐색 피로도는 재방문 장벽을 낮출 것이다.",
              },
              quote: {
                en: '"The home screen is all recommendations. I can see them right away, so it\'s easy to find things."',
                ko: '"홈은 추천이네요. 홈에서 바로 볼 수 있어서 찾기가 쉬워요."',
              },
              checks: [
                {
                  en: "3 fewer clicks → validates a simplified discovery flow",
                  ko: "클릭 3회 감소 → 탐색 단계 간소화 검증",
                },
                {
                  en: "Revisit intent scored 4.5/5 → validates reduced fatigue and revisit intent",
                  ko: "재방문 의향 4.5/5점 → 피로도 감소와 재방문 의향 검증",
                },
              ],
              chart: {
                type: "bar",
                fromLabel: { en: "AS-IS", ko: "AS-IS" },
                fromValue: { en: "5 clicks", ko: "5회" },
                toValue: { en: "2 clicks", ko: "2회" },
                fromHeight: 70,
                toHeight: 26,
              },
            },
            {
              category: { en: "Purchase journey", ko: "구매 여정" },
              title: {
                en: "Can users naturally buy products while writing?",
                ko: "필기 중 자연스럽게 상품을 구매할 수 있는가?",
              },
              hypothesis: {
                en: "Hypothesis: in-library recommendations let users buy while staying in their writing flow.",
                ko: "가설: 보관함 내 추천으로, 필기 흐름을 유지하며 구매할 것이다.",
              },
              quote: {
                en: '"I normally buy stickers I need while writing, so buying mid-writing feels natural."',
                ko: '"원래 필기하다가 필요한 스티커 구매해서, 필기 중 구매 편해요."',
              },
              checks: [
                {
                  en: "Returns to the library after checkout → preserves writing context",
                  ko: "결제 후 보관함으로 돌아오는 흐름 → 필기 맥락 유지",
                },
                {
                  en: "No stress from extra clicks or visiting the service to buy",
                  ko: "구매를 위한 클릭 및 서비스 방문 스트레스 없음",
                },
              ],
              chart: {
                type: "ring",
                percent: 83,
                value: { en: "5/6 users", ko: "5/6명" },
                label: { en: "Completed without dropout", ko: "무이탈 완주" },
              },
            },
            {
              category: { en: "Usage journey", ko: "사용 여정" },
              title: {
                en: "Do users keep it open side-by-side with their writing app?",
                ko: "필기 앱과 나란히 띄워두고 사용하는가?",
              },
              hypothesis: {
                en: "Hypothesis: users will form the intent to open it alongside every writing session.",
                ko: "가설: 필기할 때마다 함께 켜는 의향이 형성될 것이다.",
              },
              quote: {
                en: '"I don\'t have to switch apps to copy-paste anymore — it\'s instant."',
                ko: '"앱들을 이동하면서 복붙을 할 필요가 없어서, 순식간이네요."',
              },
              checks: [
                {
                  en: "Shortened from 2 copy-paste steps to a single step",
                  ko: "기존 복붙 2단계 대비, 사용 과정 1단계로 단축",
                },
                {
                  en: "Positive response to unified third-party management → no need to leave the app",
                  ko: "타사 상품 통합 관리 긍정적 → 앱 이탈 불필요",
                },
              ],
              chart: {
                type: "ring",
                percent: 90,
                value: { en: "4.5/5", ko: "4.5/5" },
                label: { en: "Positive on reuse", ko: "재사용 긍정" },
              },
            },
          ],
        },
        {
          type: "resultsSummary",
          eyebrow: { en: "7. Outcomes", ko: "7. 결과 성과" },
          heading: {
            en: "How did the service perform after launch, having had 5 of 6 UT participants complete without dropping out?",
            ko: "UT에서 5/6명이 이탈 없이 완주한 서비스의 출시 이후 반응은 어땠는가?",
          },
          cards: [
            {
              chart: {
                type: "bar",
                fromLabel: { en: "AS-IS", ko: "AS-IS" },
                fromValue: { en: "21 days", ko: "21일" },
                toValue: { en: "3 days", ko: "3일" },
                fromHeight: 70,
                toHeight: 12,
              },
              headline: {
                en: "Average time to write a review shortened to 3 days",
                ko: "후기 작성까지 걸리는 평균 기간 3일로 단축",
              },
              blocks: [
                {
                  label: { en: "Result", ko: "결과" },
                  text: {
                    en: "Among users who write reviews, the average time to do so dropped from 21 days to 3",
                    ko: "후기를 작성하는 사용자들의 후기 작성까지 걸리는 평균 시간이 21일에서 3일로 단축",
                  },
                },
                {
                  label: { en: "Takeaway", ko: "기대사항" },
                  text: {
                    en: "A shorter gap between using a product and reviewing it suggests the barrier to actually using the product has come down",
                    ko: "상품을 사용하고 후기를 작성하기까지의 기간이 짧아졌다는 것은 상품을 사용할 때의 장벽이 허물어졌음을 의미",
                  },
                },
              ],
            },
            {
              chart: {
                type: "bar",
                fromLabel: { en: "AS-IS", ko: "AS-IS" },
                fromValue: { en: "10%", ko: "10%" },
                toValue: { en: "27%", ko: "27%" },
                fromHeight: 26,
                toHeight: 70,
              },
              headline: {
                en: "Revisit rate rose about 2.7x three months after launch",
                ko: "구축 3개월 이후 재방문 비율 약 2.7배 상승",
              },
              blocks: [
                {
                  label: { en: "Result", ko: "결과" },
                  text: {
                    en: "Revisit rate versus new visitors had been a weak 10%, but rose to 27% after the new features shipped",
                    ko: "신규 방문자 대비 재방문 비율이 10%로 저조했지만, 신규 기능 추가 및 구축 이후 재방문 비율이 27%로 상승",
                  },
                },
                {
                  label: { en: "Takeaway", ko: "기대사항" },
                  text: {
                    en: "Raising visits from returning users — who already have a lower purchase barrier — drives revenue while cutting the cost of acquiring new signups",
                    ko: "구매 심리적 장벽이 낮은 재방문자의 방문율을 높임으로 수익을 창출하며 신규 가입 유도에 드는 비용 절감",
                  },
                },
              ],
            },
            {
              chart: {
                type: "ring",
                percent: 80,
                value: { en: "80%", ko: "80%" },
                label: { en: "Satisfaction 3+", ko: "만족도 3점↑" },
              },
              headline: {
                en: "Lowered the barrier to creating and reached 80% satisfaction with the experience",
                ko: "창작의 장벽을 낮추고 사용 경험 만족도 80% 달성",
              },
              blocks: [
                {
                  label: { en: "Key feedback", ko: "주요 피드백" },
                  text: {
                    en: '"It covers everything I need for digital diary decorating on my tablet — it\'s so convenient I use it more often now."',
                    ko: '"태블릿에서 디지털 다꾸에 필요한 기능을 다 해결할 수 있어서 너무 편하고 더 자주 쓰게 돼요."',
                  },
                },
              ],
            },
          ],
          limitationNote: {
            en: "* Limitation: these result metrics are also influenced by UX changes, new features, notifications, and marketing variables",
            ko: "* 한계: 결과 지표는 UX 개선, 신규 기능, 알림, 마케팅 변수의 영향을 받음",
          },
        },
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
uv run git-commit src/lib/projects.ts -m "feat(projects): 위버딩 케이스 스터디 UT 검증·결과 성과 섹션 데이터 추가"
```

---

### Task 21: `project-01` data — retrospective, and closing the array/object

**Files:**
- Modify: `src/lib/projects.ts`

- [ ] **Step 1: Append the final `retrospective` section and close out the structure**

Insert directly after the `resultsSummary` section object added in Task 20. This closes `sections: [...]`, `caseStudy: {...}`, and the `project-01` object itself — end with the same comma and `project-02` entry that already follows it in the file (unchanged):

```ts
        {
          type: "retrospective",
          eyebrow: { en: "8. Retrospective", ko: "8. 결과 회고" },
          heading: { en: "What did the experts think?", ko: "전문가의 평가는 어떤가?" },
          cards: [
            {
              who: {
                en: "Expert panel review (3 groups of digital product platform UX experts, 5 people)",
                ko: "전문가 3그룹 리뷰 (디지털 상품 판매 플랫폼 UX 전문가 3그룹, 5명)",
              },
              headline: {
                en: "Strategic caution about the business model's sustainability",
                ko: "비즈니스 모델의 지속성에 대한 전략적 주의",
              },
              blocks: [
                {
                  label: { en: "Key feedback", ko: "핵심 피드백" },
                  text: {
                    en: "Convenience was achieved, but caution is needed around the 'buy elsewhere, manage here' pattern that unified third-party management could enable",
                    ko: "편의성은 확보했으나, 타사 제품 통합 관리 기능으로 인해 발생할 수 있는 '타사 구매 + 자사 관리'에 대한 주의 필요",
                  },
                },
                {
                  label: { en: "Response strategy", ko: "대응 전략" },
                  text: {
                    en: "Strengthen in-house product management convenience and content tie-ins to sharpen the retention/revenue strategy (linking downloads right after in-house purchases, surfacing not-yet-downloaded works in the library, prompting related new-product purchases from the library)",
                    ko: "자사 제품 관리 편의성과 자사 콘텐츠 연계 기능을 강화하여 서비스 리텐션 및 매출 확보 전략 고도화 (구매 직후 자사 작품 다운로드 연계, 보관함 내 미다운로드 작품 안내, 보관함 내 관련 신상품 구매 유도)",
                  },
                },
              ],
              imageCaptions: [
                {
                  en: '"Downloaded to your library" notice UI',
                  ko: '"보관함에 작품을 다운로드했어요" 안내 UI',
                },
                {
                  en: '"Stickers from a creator you use often" recommendation toast UI',
                  ko: '"자주 쓰는 작가님의 스티커도 있어요" 추천 토스트 UI',
                },
              ],
            },
            {
              who: { en: "Personal review", ko: "개인적 리뷰" },
              headline: {
                en: "Regret at not accounting for the many variables that affect the metrics",
                ko: "지표에 영향을 주는 다양한 변수를 파악하지 못한 아쉬움",
              },
              blocks: [
                {
                  label: { en: "What I learned", ko: "배운 점" },
                  text: {
                    en: "To prove causality between the solution and the outcome, I learned I need to control for or isolate other variables affecting revisit rate up front. With marketing, notifications, and other factors all in play, it's hard to claim the UX improvement alone was responsible.",
                    ko: "솔루션과 성과의 인과관계를 증명하려면, 재방문율에 영향을 주는 다른 변수들을 사전에 통제하거나 분리해야 함을 배웠습니다. 마케팅과 알림 등 다양한 요인들이 개입해 UX 개선의 단독 기여도를 주장하기 어렵습니다.",
                  },
                },
                {
                  label: { en: "Principle for next time", ko: "다음 프로젝트 원칙" },
                  text: {
                    en: "Right after launch, I'll split new-feature users and non-users into cohorts to compare revisit rates. I'll make it a principle to design the measurement plan alongside the solution itself.",
                    ko: "출시 직후 신규 기능 사용자와 미사용자를 코호트로 분리하여 재방문율을 비교할 것입니다. 솔루션 설계와 성과 측정 방식을 함께 기획하는 것을 원칙으로 삼겠습니다.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  },
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Run build**

Run: `npm run build`
Expected: succeeds, `/projects/project-01` is listed among the statically generated routes (from `generateStaticParams` in `src/app/projects/[id]/page.tsx`).

- [ ] **Step 4: Manual verification in a real browser**

Per [[feedback_verify_in_real_browser]], confirm which real browser to check in first (not the IDE's simple browser — it can render false visual bugs).

Run: `npm run dev`, then open `/projects/project-01`:

- Scroll the full page; confirm all 10 sections render in order (hero → info cards → problem discovery → direction cycle → user interview → dark solution-definition transition → 3 feature blocks → UT results → results summary → retrospective) with no missing/undefined text.
- Check the "역할" meta row and the external app link render and the link opens in a new tab.
- Compare the hero process-loop diagram and the two cycle-loop diagrams against the user's reference images side by side; adjust `ProcessLoopDiagram`/`CycleLoopDiagram`'s SVG coordinates directly (both components, Tasks 4–5) until dash rhythm, arrow placement, and the loop touching the neighboring circles/clearing the column text visually match.
- Toggle the language switch and confirm the English copy reads naturally end-to-end.
- Visit `/category/ux-design`, `/category/ux-research`, and `/category/ux-strategy` — confirm `project-01` now appears in all three (multi-category from Task 1) and the count badges on `/projects` are correct.
- Visit `/projects/project-02` and `/projects/project-03` — confirm they still render the old simple placeholder layout unchanged.

- [ ] **Step 5: Commit**

```bash
uv run git-commit src/lib/projects.ts -m "feat(projects): 위버딩 케이스 스터디 결과 회고 섹션 데이터 추가"
```

---
