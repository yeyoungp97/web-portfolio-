# Archive & History Polish — Design

## Problem

After building the History (`/history/[year]`) and Archive (`/archive/[id]`) detail pages, real-browser review surfaced four issues:

1. `ArchiveListContent`'s card hover border doesn't match `ProjectCard`'s — it uses `hover:border-content-primary` instead of `ProjectCard`'s `hover:border-[#B9B9B9]`. A plan-authoring error copied the wrong hex/token when Task 10 was written.
2. `SavedItemDetailContent`'s "원문 보기"/"View original" badge sits bottom-right on the banner image and is too small.
3. `ArchiveListContent` renders every saved item as a text-only card, even `type: "image"` items that have no `sourceUrl` — those should show their `imageUrl` as a thumbnail instead of type/note text.
4. `HistoryDetailContent`'s highlights render as a 3-column card grid, which doesn't read as "sequential things that happened this year." A chronological vertical timeline is a better fit for a history/retrospective page.

## Scope

Four isolated, low-risk visual fixes across three existing components — no data model changes, no new routes.

## Design

### 1. Card hover border fix

`src/components/ArchiveListContent.tsx`: change the card `Link`'s `hover:border-content-primary` to `hover:border-[#B9B9B9]`, matching `ProjectCard.tsx` exactly (same class list otherwise — `transition-[border-color,box-shadow] duration-400 ease-in-out ... hover:shadow-card-hover`, which was already correct).

### 2. Badge position/size

`src/components/SavedItemDetailContent.tsx`: move the conditional `sourceUrl` badge from `absolute bottom-4 right-4` to `absolute top-4 right-4`. Increase its size: padding `px-3 py-1.5` → `px-4 py-2`, text `text-xs` → `text-sm`, icon `size={12}` → `size={16}`.

### 3. Image-type cards become thumbnails on `/archive`

`src/components/ArchiveListContent.tsx`: branch each card's inner content on `entry.sourceUrl` (same signal `SavedItemDetailContent` already uses to decide badge visibility, so the rule is consistent site-wide: no `sourceUrl` = "this item *is* the image"):

- **No `sourceUrl`** (image-type): render `entry.imageUrl` as a thumbnail filling the top of the card (`aspect-[4/3]` or similar, `object-cover`, `rounded-t-card` to match the card's rounded corners minus the padding edge), with only the title shown below in a short line. No type label, no note text.
- **Has `sourceUrl`** (article/link): unchanged — today's text-only layout (type label, title, note).

Both variants stay inside the same `Link` wrapper with the same hover treatment from fix #1.

### 4. History highlights: vertical timeline

`src/components/HistoryDetailContent.tsx`: replace the `grid grid-cols-1 gap-4 md:grid-cols-3` card grid with a single-column vertical timeline:

- A thin vertical connector line (`bg-border`, 1px wide) runs down the left side, spanning the full list.
- Each highlight gets a small dot marker (circle, bordered, positioned on the line) at its top-left.
- To the right of the dot: period (small label) → title (semibold) → description (secondary text), stacked, in the same order `entry.highlights` is defined in the data (authors are expected to enter it chronologically already — no runtime sorting).

## Testing / verification

`npm run build` / `npm run lint`, then manual check in a real browser (per [[feedback_verify_in_real_browser]]):
- `/archive`: image-type card (`saved-archive-02`) shows as a thumbnail+title only; article-type card (`saved-archive-01`) unchanged text card; both cards' hover border now visually matches `/projects`.
- `/archive/saved-archive-01`: badge now top-right, visibly larger.
- `/history/2024` (etc.): highlights render as a connected vertical timeline, not a card grid.
