# Play Detail Page — Design

## Problem

`/play` lists personal-project entries as rows (`PlayEntryRow.tsx`), but each row is a plain `<div>` — no `Link`, no `onClick`. Clicking a card does nothing, and there is no detail route to land on. The thumbnail is also a text label (`thumbnailLabel`) centered in a colored box, not a real image.

Unlike Archive/History, Play content isn't a single write-up plus one hero image — the author wants a body that freely interleaves text and images (sometimes several short paragraphs and photos, sometimes a single very tall image exported as one long Figma scroll capture).

## Goal

Clicking a Play card opens `/play/[id]`, a detail page showing the entry's title/date/description (unchanged summary fields) followed by the author's own write-up, rendered as an ordered sequence of text and image blocks in any mix and order.

## Scope

Structure only, same placeholder-data model used throughout this codebase: `PLAY_ENTRIES` stays hardcoded in `src/lib/play.ts`, images are external placeholder URLs (`picsum.photos`, matching `savedArchive.ts`'s convention), no CMS or upload flow. No changes to `/archive`, `/history`, or `/projects`.

## Design

### Data model (`src/lib/play.ts`)

`PlayEntry` keeps `title`, `description`, `date` (unchanged — used by both the list card and the detail page header). `thumbnailLabel` is removed (no more text-in-box thumbnail) and replaced by two new fields:

```ts
export type PlayContentBlock =
  | { type: "text"; text: Bilingual }
  | { type: "image"; imageUrl: string };

export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: Bilingual;
  thumbnailImageUrl: string;   // list-card thumbnail
  blocks: PlayContentBlock[];  // detail-page body, rendered in array order
};
```

`blocks` is a flat ordered array so text and image blocks can be mixed in any sequence and count — including a single `[{ type: "image", imageUrl: "..." }]` for the tall-scroll-capture case. `thumbnailImageUrl` is a separate field rather than "use the first image block," since the first block isn't guaranteed to be an image and the author may want a different crop for the list thumbnail than whatever appears first in the body.

New helper, matching `getProjectById`/`getSavedArchiveEntryById`:

```ts
export function getPlayEntryById(id: string): PlayEntry | undefined {
  return PLAY_ENTRIES.find((entry) => entry.id === id);
}
```

Placeholder data covers both shapes the author described: at least one entry with several interleaved text/image blocks, and at least one entry with a single tall image block (to prove the no-crop layout doesn't break on a long image).

### Route (`src/app/play/[id]/page.tsx`)

Same pattern as `/projects/[id]`:

```tsx
export function generateStaticParams() {
  return PLAY_ENTRIES.map((entry) => ({ id: entry.id }));
}

export default async function PlayDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = getPlayEntryById(id);
  if (!entry) notFound();
  return <PlayDetailContent entry={entry} />;
}
```

### `PlayDetailContent.tsx`

Client component, `bg-surface-primary` wrapper / `max-w-(--container-page)` container matching every other detail page. Top to bottom:

1. Back link → `/play`, copy "Back to play" / "플레이로 돌아가기" (same `ArrowLeft` + `text-body font-semibold text-content-secondary hover:text-content-primary` treatment as the other three detail pages).
2. `date` — small eyebrow line above the title, `text-body font-semibold text-content-secondary` (History's un-uppercased date style, since Play's date is a full formatted date, not a short category tag like Archive's `type`).
3. `title` — `text-h1 font-semibold font-sans text-content-primary text-balance`.
4. `description` — intro paragraph, `mt-6 max-w-xl text-body font-regular font-sans text-content-secondary text-balance` (unchanged summary field, same treatment as Archive/History's body intro).
5. `blocks.map(...)`, each spaced `mt-10` from the previous element:
   - `type: "text"` → `<p className="mt-10 max-w-xl text-body font-regular font-sans text-content-secondary text-balance">{t(block.text)}</p>`
   - `type: "image"` → `<div className="relative mt-10 overflow-hidden rounded-3xl bg-surface-secondary"><img src={block.imageUrl} className="h-auto w-full" alt="" /></div>` — no `aspect-[2/1]`/`object-cover` crop like Archive's banner; width-constrained, natural height, so a tall scroll-capture image renders in full instead of being cropped.

### List card (`PlayEntryRow.tsx`)

- Whole row wrapped in `next/link`'s `Link` to `/play/${entry.id}`, matching `ProjectCard`'s click-through pattern. Existing `hover:bg-surface-secondary` transition on the row stays as the click affordance (same as today, just now it goes somewhere).
- Thumbnail box: same `aspect-[2/1] rounded-3xl bg-thumbnail` container, but the centered `<span>{thumbnailLabel}</span>` is replaced with `<img src={entry.thumbnailImageUrl} className="h-full w-full object-cover" alt="" />`.

## Data flow

No shared state. `/play/[id]` does a static lookup (`generateStaticParams` + `getPlayEntryById`) against `PLAY_ENTRIES`, identical in shape to `/projects/[id]`, `/archive/[id]`, and `/history/[slug]`.

## Testing / verification

No automated test framework in this project (same as prior detail-page work). Verify via:
- `npm run build` — confirms `/play/[id]` static params generate without error and the `play.ts` field changes don't break any import.
- `npm run lint` — no errors.
- Manual, in a real browser (per [[feedback_verify_in_real_browser]], confirm which browser before checking):
  1. `/play` → list card thumbnails show images, not text labels.
  2. Click a card → lands on `/play/[id]` with back link, date/title/description, then blocks rendered in order.
  3. The tall-image entry renders its image uncropped (no forced 2:1 box cutting off content).
  4. Language toggle (EN/KO) updates all copy, including back-link label and every text block.
  5. `/play/not-a-real-id` 404s.
