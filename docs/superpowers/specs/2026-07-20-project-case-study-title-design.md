# Project Case Study Title — Design

## Problem

`ProjectCaseStudy.tsx` (the homepage's per-project case-study block, "03 Selected work" section) shows a gray banner placeholder and, below it, a Problem/Solution two-column grid — but the project's actual title is never shown as its own heading, only buried as small text inside the banner placeholder (`{title} — banner placeholder`).

## Goal

Add the project title as a real heading between the banner and the Problem/Solution grid, sized per the existing type scale.

## Design

In `src/components/ProjectCaseStudy.tsx`, insert directly after the banner `<div>` and before the `mt-16 grid ...` Problem/Solution block:

```tsx
<h2 className="mt-10 text-h2 font-semibold font-sans text-content-primary text-balance">
  {t(project.title)}
</h2>
```

`text-h2` (23px) matches the size already used for other per-section headings on this page (e.g. `HISTORY_TIMELINE.heading`, `PROJECT_GRID.heading`) — bigger than the `text-body` (15px) Problem/Solution labels, smaller than a page-level `text-h1`. No new copy key needed; `project.title` already exists on the `Project` type and is already rendered (inside the banner placeholder text, unchanged).

The Problem/Solution grid's top margin changes from `mt-16` to `mt-10` so the banner→title→grid spacing reads as one consistent rhythm instead of the grid keeping its old banner-relative gap.

## Verification

This change will be implemented and checked in a real browser before committing — the user wants to see the rendered result and decide whether to commit, rather than committing automatically once lint/build pass. Per [[feedback_verify_in_real_browser]], confirm which real browser to check in.
