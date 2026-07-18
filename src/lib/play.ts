import type { Bilingual } from "@/lib/i18n";

export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: Bilingual;
  thumbnailLabel: Bilingual;
};

/**
 * Placeholder play data — replace with real personal projects.
 * Structure only: titles, descriptions, dates, and thumbnail labels below are not real yet.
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
    thumbnailLabel: {
      en: "[Play 01] Illustration placeholder",
      ko: "[Play 01] 일러스트 플레이스홀더",
    },
  },
  {
    id: "play-02",
    title: { en: "[Play 02] Title placeholder", ko: "[Play 02] 제목 플레이스홀더" },
    description: {
      en: "[Play 02] Description placeholder — to be replaced with a real personal project.",
      ko: "[Play 02] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.",
    },
    date: { en: "May 2, 2026", ko: "2026년 5월 2일" },
    thumbnailLabel: {
      en: "[Play 02] Illustration placeholder",
      ko: "[Play 02] 일러스트 플레이스홀더",
    },
  },
];
