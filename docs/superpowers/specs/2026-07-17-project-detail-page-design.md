# Project Detail Page — Design

## Problem

The homepage renders each project's case-study block (`ProjectCaseStudy`) — gray-background banner, Problem column, Solution column — but clicking it does nothing. The smaller `ProjectCard` (used on `/projects` and `/category/[category]`) links to `#${project.id}`, a dead fragment anchor. Neither leads anywhere.

## Goal

Selecting a project's case-study block or card navigates to a dedicated detail page for that project.

## Scope

Project data (`src/lib/projects.ts`) is still placeholder — `title`/`problem`/`solution` are stand-in copy, real case-study content lands later (M4). This design only wires navigation and stands up a minimal detail page skeleton that displays the same placeholder fields already on record. No new content model, no new visual design system for the detail page itself.

Out of scope: `ProjectGrid` and `ProjectDeepDive` sections were not identified as matching the "gray background, problem/solution" description and are untouched.

## Design

### Route

`src/app/projects/[id]/page.tsx` — follows the existing `archive/[slug]/page.tsx` pattern:

- `generateStaticParams()` returns `PROJECTS.map((p) => ({ id: p.id }))`
- Looks up the project by `id` (new helper `getProjectById` in `src/lib/projects.ts`, mirroring `getCategoryBySlug`)
- Calls `notFound()` if no match
- Renders `<ProjectDetailContent project={project} />`

### `ProjectDetailContent.tsx` (new component)

Client component, structurally modeled on `ArchivePageContent.tsx`:

- "← Back to projects" link → `/projects`
- Project number/title header
- Banner placeholder (same treatment as `ProjectCaseStudy`'s `bg-surface-secondary` block)
- Problem / Solution two-column grid (same copy/labels as `ProjectCaseStudy`, via `PROJECT_CASE_STUDY` content keys)

No new copy keys needed beyond a "back to projects" label (add to `PROJECT_CASE_STUDY` or a new small content block, matching how `ArchivePageContent` defines its own local `COPY.back`).

### `ProjectCaseStudy.tsx` changes

- Wrap the existing `<article className="bg-surface-primary">` in `next/link`'s `<Link href={`/projects/${project.id}`}>` (Link renders as a block-level anchor; `<article>` nests inside it).
- Add a hover cue since none exists today: border/shadow transition consistent with `ProjectCard`'s `transition-[border-color,box-shadow] duration-400 hover:border-content-primary hover:shadow-card-hover`, plus `cursor-pointer`.

### `ProjectCard.tsx` changes

- Replace `<a href={`#${project.id}`}>` with `next/link`'s `<Link href={`/projects/${project.id}`}>`. Same classes/behavior otherwise; this just fixes the dead link to point at the same detail page.

## Data flow

No changes to `Project` type or `PROJECTS` data — only a new lookup helper (`getProjectById`) and two new/changed components consuming existing fields.

## Testing / verification

- `next build` / lint pass.
- Manual: click a homepage case-study block → lands on `/projects/project-01` (etc.) with correct title/problem/solution shown; back link returns to `/projects`. Click a `ProjectCard` on `/projects` → same destination. Per [[feedback_verify_in_real_browser]], ask which real browser to check in rather than relying on the IDE's simple browser.
