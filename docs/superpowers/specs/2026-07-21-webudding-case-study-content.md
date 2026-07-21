# Webudding Case Study Content — Design

## Problem

`ProjectDetailContent.tsx` currently renders only placeholder `title`/`problem`/`solution` text plus one banner. The user has a real, finished case study (PDF, 12 slides: cover, service intro, problem discovery, direction, user interview, solution detail ×3, UT verification, results, retrospective) for their Webudding project and wants it live on `/projects/project-01` as real text and components — not screenshots of the PDF slides.

## Goal

Replace `project-01`'s placeholder data with the full Webudding case study, rendered through new reusable section/chart components that match the site's existing design tokens (brand-primary green, card radius, type scale), and preserve the specific diagrams the user designed (7-step process loop, 3-step cycle loops, bar/ring charts) as real SVG/CSS components rather than dropping them for plain text.

## Scope

In scope:
- `project-01` becomes real content. `project-02`/`project-03` are untouched (still placeholder, unaffected by this change).
- `Project.categorySlug: string` → `categorySlugs: string[]` (Webudding spans ux-design/ux-research/ux-strategy). All three call sites (`getCategoryCount`, `getProjectsByCategory`, `ProjectCard`) update to array-aware checks.
- New case-study content model + section-renderer components, added to `ProjectDetailContent.tsx`'s render path.
- English translations for all new Korean copy (site is bilingual via `Bilingual`/`t()`).
- Image slots are placeholders (labeled gray boxes) for every image the original slides used; real image files are swapped in later when the user provides them — not part of this pass.
- Diagram/chart pixel-fidelity (exact dash rhythm, arrow shape, spacing) is finalized during implementation by running the dev server and comparing real screenshots against the user's reference images — not fully nailed down in this spec.

Out of scope: `project-02`/`project-03` real content (future work), image asset sourcing, any change to `ProjectCaseStudy.tsx`'s homepage summary block beyond what multi-category already requires.

## Data model

`src/lib/projects.ts`:

```ts
export type Project = {
  id: string;
  number: string;
  categorySlugs: string[]; // was categorySlug: string
  title: Bilingual;
  problem: Bilingual;
  solution: Bilingual;
  caseStudy?: CaseStudyContent; // optional — only project-01 has it for now
};
```

`getCategoryCount`/`getProjectsByCategory` switch from `=== slug` to `.includes(slug)`. `ProjectCard` renders all matching category labels (small stacked badges) instead of one.

`ProjectDetailContent` branches: if `project.caseStudy` is present, render the new section-based layout; otherwise keep today's simple banner + problem/solution grid (so `project-02`/`03` keep working unchanged).

## Content model (`caseStudy`)

A new file `src/lib/caseStudy.ts` (or a `caseStudy/` subfolder if it grows large) defines a discriminated union `CaseStudySection`, sized to exactly what this case study needs — not an open-ended page-builder:

- `hero` — badge/goal, lead, meta rows (기간/멤버/결과/역할/링크), `processSteps: Bilingual[]` with a `loopBetween: [number, number]` index pair for the iteration loop, hero image slot.
- `infoCards` — eyebrow, heading, 3 cards (`eyebrow`, `title`, `body: Bilingual[]`, `image` slot — single image or a 6-tile product grid).
- `problemDiscovery` — eyebrow, heading, lead, big pull-quote, hypothesis cards (`tag`, `title`, `body`, `source`, `quote`).
- `cycle` — eyebrow, heading, lead, 3 steps (`badge`, `title`, `body`), optional impact cards, light or dark variant.
- `userInterview` — eyebrow, heading, lead, method summary (participant breakdown + 3-phase steps), finding cards (`label`, `title`, `body`, `pivot?: boolean` for the strategy-change callout).
- `darkTransition` — eyebrow, heading, lead, 3 insight statements, embedded `cycle` (dark variant, 관리/사용/구매).
- `featureShowcase` — eyebrow, heading, features (`tag`, `title`, `body`, `bullets: Bilingual[]`, `image` slot, `reverse: boolean`).
- `utResults` — eyebrow, heading, lead, journeys (`category`, `title`, `hypothesis`, `quote`, `checks: Bilingual[]`, `chart: { type: "bar"; from; to } | { type: "ring"; percent; value }`).
- `resultsSummary` — eyebrow, heading, result cards (`chart`, `headline`, `blocks: { label; text }[]`), limitation note.
- `retrospective` — eyebrow, heading, review cards (`who`, `headline`, `blocks: { label; text }[]`, `images?: string[]` slots).

`ProjectDetailContent` maps `caseStudy.sections` to a `CaseStudySectionRenderer` that switches on `type` and delegates to one presentational component per section type.

## New components

All under `src/components/case-study/` (new folder), pure/presentational, taking typed props — no data fetching:

- `ProcessLoopDiagram` — row of circles with a stadium-shaped dashed loop (+ 2 arrowheads) wrapping the two circles at `loopBetween`.
- `CycleLoopDiagram` — 3 columns with a large dashed loop (+ 4 arrowheads: top/bottom/left/right) around them; light and dark variants via a prop, not a separate component.
- `BarCompareChart` — two bars (from/to) with value labels, used in `utResults`/`resultsSummary`.
- `RingChart` — CSS conic-gradient progress ring with center label.
- `DarkFeatureBlock` — dark card, tag/title/body/bullets + image slot, `reverse` prop flips image side.
- Section components (`HeroSection`, `InfoCardsSection`, `ProblemDiscoverySection`, `CycleSection`, `UserInterviewSection`, `DarkTransitionSection`, `FeatureShowcaseSection`, `UtResultsSection`, `ResultsSummarySection`, `RetrospectiveSection`) compose the above into each section type.

## Images

Every image slot from the original slides gets a placeholder (labeled gray box, matching what `ProjectDetailContent`'s existing banner placeholder already looks like) so nothing is silently dropped: hero app screenshot, AS-IS web screenshot, product grid, user photo, 3 feature screenshots, 2 retrospective UI mockups. Each slot is a named field on its section's data (e.g. `heroImageUrl?: string`) so real files can be dropped in later by editing `caseStudy.ts` alone — no component changes needed.

## Translation

Source copy is Korean-only. Claude fills in the `en` side of every new `Bilingual` value with a natural translation at data-entry time — same convention as existing `PROJECTS`/`PLAY_ENTRIES` placeholder data.

## Testing / verification

- `next build` / lint pass.
- Manual, in a real browser (per [[feedback_verify_in_real_browser]] — confirm which browser first): visit `/projects/project-01`, scroll the full page, and compare each diagram (process loop, both cycle loops, bar charts, ring charts) against the user's reference images/screenshots side by side. Iterate CSS/SVG until they match, using actual rendered screenshots rather than static mockup approximation.
- Confirm `project-02`/`project-03` and their category pages are unaffected (still render the old simple layout, counts/filters still correct with the new `categorySlugs` array).
