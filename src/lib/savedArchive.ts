import type { Bilingual } from "@/lib/i18n";

export type SavedArchiveEntryType = "image" | "article" | "link";

export type SavedArchiveEntry = {
  id: string;
  type: SavedArchiveEntryType;
  title: Bilingual;
  note: Bilingual;
};

/**
 * Placeholder saved-items data — replace with real bookmarked images/articles/links.
 * Structure only: titles and notes below are not real yet.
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
  },
  {
    id: "saved-archive-02",
    type: "image",
    title: { en: "[Archive 02] Title placeholder", ko: "[Archive 02] 제목 플레이스홀더" },
    note: {
      en: "[Archive 02] Note placeholder — why this was saved.",
      ko: "[Archive 02] 메모 플레이스홀더 — 저장한 이유 설명 예정입니다.",
    },
  },
];
