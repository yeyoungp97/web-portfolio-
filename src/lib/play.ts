import type { Bilingual } from "@/lib/i18n";

export type PlayContentBlock =
  | { type: "text"; text: Bilingual }
  | { type: "image"; imageUrl: string };

export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: Bilingual;
  thumbnailImageUrl: string;
  blocks: PlayContentBlock[];
};

/**
 * Placeholder play data — replace with real personal projects.
 * Structure only: titles, descriptions, dates, and blocks below are not real yet.
 */
export const PLAY_ENTRIES: PlayEntry[] = [
  {
    id: "play-01",
    title: { en: "[Play 01] Title placeholder", ko: "[Play 01] 제목 플레이스홀더" },
    description: {
      en: "[Play 01] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 01] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
    date: { en: "June 19, 2026", ko: "2026년 6월 19일" },
    thumbnailImageUrl: "https://picsum.photos/seed/play-01-thumb/1200/600",
    blocks: [
      {
        type: "text",
        text: {
          en: "[Play 01] Body placeholder — the first paragraph of the write-up goes here.",
          ko: "[Play 01] 본문 플레이스홀더 — 글의 첫 문단이 들어갈 자리입니다.",
        },
      },
      { type: "image", imageUrl: "https://picsum.photos/seed/play-01-a/1200/700" },
      {
        type: "text",
        text: {
          en: "[Play 01] Body placeholder — a second paragraph continuing the write-up.",
          ko: "[Play 01] 본문 플레이스홀더 — 글을 이어가는 두 번째 문단입니다.",
        },
      },
      { type: "image", imageUrl: "https://picsum.photos/seed/play-01-b/1200/700" },
    ],
  },
  {
    id: "play-02",
    title: { en: "[Play 02] Title placeholder", ko: "[Play 02] 제목 플레이스홀더" },
    description: {
      en: "[Play 02] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 02] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
    date: { en: "May 2, 2026", ko: "2026년 5월 2일" },
    thumbnailImageUrl: "https://picsum.photos/seed/play-02-thumb/1200/600",
    blocks: [
      { type: "image", imageUrl: "https://picsum.photos/seed/play-02-scroll/1200/3600" },
    ],
  },
];

export function getPlayEntryById(id: string): PlayEntry | undefined {
  return PLAY_ENTRIES.find((entry) => entry.id === id);
}
