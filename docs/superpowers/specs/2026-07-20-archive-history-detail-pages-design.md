# Archive & History Detail Pages — Design

## Problem

The site currently has two unrelated concepts that both got named "archive," and neither has a working detail page:

- **Homepage year timeline** (`FeatureTimeline.tsx`, `id="archive"`) — a scroll-driven, year-by-year record of what the author worked on. Cards link to `/archive/[slug]`, which renders `ArchivePageContent` showing only `year` + `title` + `description` — too thin to be "자세히 볼 수 있는 페이지."
- **Navbar `/archive` page** (`ArchiveListContent.tsx`) — a list of saved articles/images/links the author wants to bookmark, each with a `type` and a short `note`. Cards render as plain `<div>`s with no `Link`/`onClick` — clicking does nothing.

Both use hardcoded placeholder arrays (`src/lib/archive.ts`, `src/lib/savedArchive.ts`) edited directly in code — there is no CMS or in-app save flow, and this design does not add one.

## Goal

1. Clicking a year on the homepage timeline opens a detail page with a long-form retrospective plus a list of highlights from that year/period.
2. Clicking a saved item on `/archive` opens a detail page showing the author's own write-up, followed by the original image or a linked thumbnail to the source.
3. Resolve the naming collision: the two concepts stop sharing the word "archive." The homepage timeline becomes **History** (route, internal names, and on-screen copy). `/archive` keeps the word "Archive" exclusively for the saved-content concept.

## Scope

Placeholder data stays placeholder — this only extends the two data shapes with the new fields needed for detail pages and wires navigation + rendering. No CMS, no upload flow, no image hosting: images are referenced by external URL, entered by hand in the data files, same as today's editing model. No changes to `/projects` or `/play`.

## Design

### Naming & route split

| Concept                      | List                              | Detail            | On-screen copy                                                                                        |
| ----------------------------- | ---------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------ |
| History (homepage timeline)  | Homepage `id="history"` section   | `/history/[year]` | "02 History" / "02 히스토리" (eyebrow), "history visual" / "히스토리 비주얼" (placeholder)              |
| Archive (saved items)        | `/archive`                        | `/archive/[id]`   | unchanged — "Archive" / "아카이브"                                                                     |

Renames (functionality unchanged, names only):

- `src/lib/archive.ts` → `src/lib/history.ts`: `ArchiveEntry` → `HistoryEntry`, `ARCHIVE_ENTRIES` → `HISTORY_ENTRIES`, `getArchiveEntryBySlug` → `getHistoryEntryBySlug`
- `src/app/archive/[slug]/page.tsx` → `src/app/history/[slug]/page.tsx`
- `src/components/ArchivePageContent.tsx` → `src/components/HistoryDetailContent.tsx`
- `src/lib/content.ts`: `ARCHIVE_TIMELINE` → `HISTORY_TIMELINE`; `eyebrow` copy `"02 Archive"/"02 아카이브"` → `"02 History"/"02 히스토리"`; `visualPlaceholder` copy `"archive visual"/"아카이브 비주얼"` → `"history visual"/"히스토리 비주얼"`
- `FeatureTimeline.tsx`: `id="archive"` → `id="history"`; the `Link href` it builds moves from `/archive/${slug}` to `/history/${slug}`
- `HistoryDetailContent.tsx`'s back link: `href="/#archive"` → `href="/#history"`; copy `"Back to archive"/"아카이브로 돌아가기"` → `"Back to history"/"히스토리로 돌아가기"`

This removes the routing collision the current single `/archive/[slug]` pattern would create once saved items also need `/archive/[id]`.

### History detail page (`/history/[year]`)

`HistoryEntry` gains two fields; `description` (short summary used on the homepage timeline card) is unchanged:

```ts
export type HistoryEntry = {
  slug: string;
  year: string;
  title: Bilingual;
  description: Bilingual;   // unchanged — homepage timeline card summary
  body: Bilingual;          // new — long-form retrospective for the detail page
  highlights: {
    period: Bilingual;      // e.g. "3월" / "March"
    title: Bilingual;
    description: Bilingual;
  }[];                       // new — notable items within that year/period
};
```

`HistoryDetailContent.tsx` layout, top to bottom: back link (`/#history`) → year + title (existing) → `body` (long-form text) → highlights list below it, each highlight rendered as a bordered card (`rounded-card border border-border p-6`, matching `ArchiveListContent`'s card style) showing period, title, description.

### Archive detail page (`/archive/[id]`)

`SavedArchiveEntry` gains three fields; `note` (short summary used on the `/archive` list card) is unchanged:

```ts
export type SavedArchiveEntry = {
  id: string;
  type: SavedArchiveEntryType;  // "image" | "article" | "link"
  title: Bilingual;
  note: Bilingual;    // unchanged — /archive list card summary
  body: Bilingual;    // new — medium-length personal write-up for the detail page
  imageUrl: string;   // new — external URL; full image for type "image", thumbnail for "article"/"link"
  sourceUrl?: string; // new — external link to the original; required for "article"/"link", omitted for "image"
};
```

New route `src/app/archive/[id]/page.tsx` follows the existing `[slug]`-pattern: `generateStaticParams()` from `SAVED_ARCHIVE_ENTRIES`, `getSavedArchiveEntryById` lookup helper in `savedArchive.ts`, `notFound()` on miss.

New component `SavedItemDetailContent.tsx`, layout top to bottom: back link (`/archive`) → type label + title → `body` (write-up) → full-width `imageUrl` block (`aspect-[2/1]`, `rounded-3xl`, matching `ProjectDetailContent`'s banner treatment). If `sourceUrl` is present, overlay a small pill badge bottom-right reading "원문 보기 ↗" / "View original ↗" linking out (`target="_blank" rel="noopener noreferrer"`); if absent (type `"image"`), no badge — the image is the content itself.

`ArchiveListContent.tsx` cards: wrap each card in `next/link`'s `Link` to `/archive/${entry.id}`, matching the hover-cue pattern already used on `ProjectCard`/`ProjectCaseStudy` (border/shadow transition on hover).

### Data entry

No change to the editing model: new content is still added by hand-editing the arrays in `src/lib/history.ts` and `src/lib/savedArchive.ts`. The new fields (`body`, `highlights`, `imageUrl`, `sourceUrl`) are filled in the same way the existing placeholder fields are today.

## Data flow

No shared state between the two features. Each detail route does a static lookup (`generateStaticParams` + find-by-key) against its own array, identical in shape to the existing `/projects/[id]` and (pre-rename) `/archive/[slug]` patterns already in the codebase.

## Testing / verification

No automated test framework in this project (same as prior Archive/Project detail work). Verify via:
- `npm run build` — confirms `/history/[year]` and `/archive/[id]` static params generate without error, and the `archive.ts`→`history.ts` rename didn't break any import.
- `npm run lint` — no errors.
- Manual, in a real browser (per [[feedback_verify_in_real_browser]], confirm which browser before checking):
  1. Homepage → scroll the timeline, click a year → lands on `/history/[year]` with back link, long-form body, and highlight cards.
  2. `/archive` → click a saved card → lands on `/archive/[id]`; for `type: "article"/"link"` items, the "원문 보기" badge opens `sourceUrl` in a new tab; for `type: "image"` items, no badge, image shown full-width.
  3. Language toggle (EN/KO) updates all new copy correctly, including the "02 History" eyebrow and back-link labels.
  4. `/history/not-a-real-slug` and `/archive/not-a-real-id` both 404.
