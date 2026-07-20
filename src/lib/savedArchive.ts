import type { Bilingual } from "@/lib/i18n";

export type SavedArchiveEntryType = "image" | "article" | "link";

export type SavedArchiveEntry = {
  id: string;
  type: SavedArchiveEntryType;
  title: Bilingual;
  note: Bilingual;
  body: Bilingual;
  imageUrl: string;
  sourceUrl?: string;
};

/**
 * Placeholder saved-items data — replace with real bookmarked images/articles/links.
 * Structure only: titles, notes, and URLs below are not real yet.
 */
export const SAVED_ARCHIVE_ENTRIES: SavedArchiveEntry[] = [
  {
    id: "saved-archive-01",
    type: "article",
    title: { en: "[Archive 01] Title placeholder", ko: "[Archive 01] 제목 플레이스홀더" },
    note: {
      en: "[Archive 01] Note placeholder — why this was saved.",
      ko: "[Archive 01] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
    body: {
      en: "[Archive 01] Body placeholder — the longer write-up for the detail page goes here.",
      ko: "[Archive 01] 본문 플레이스홀더 — 상세 페이지에 들어갈 긴 글이 들어갈 자리입니다.",
    },
    imageUrl: "https://picsum.photos/seed/saved-archive-01/1200/600",
    sourceUrl: "https://example.com/saved-archive-01",
  },
  {
    id: "saved-archive-02",
    type: "image",
    title: { en: "[Archive 02] Title placeholder", ko: "[Archive 02] 제목 플레이스홀더" },
    note: {
      en: "[Archive 02] Note placeholder — why this was saved.",
      ko: "[Archive 02] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
    body: {
      en: "[Archive 02] Body placeholder — the longer write-up for the detail page goes here.",
      ko: "[Archive 02] 본문 플레이스홀더 — 상세 페이지에 들어갈 긴 글이 들어갈 자리입니다.",
    },
    imageUrl: "https://picsum.photos/seed/saved-archive-02/1200/600",
  },
];

export function getSavedArchiveEntryById(id: string): SavedArchiveEntry | undefined {
  return SAVED_ARCHIVE_ENTRIES.find((entry) => entry.id === id);
}
