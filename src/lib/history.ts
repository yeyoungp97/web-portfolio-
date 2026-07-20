import type { Bilingual } from "@/lib/i18n";

export type HistoryHighlight = {
  period: Bilingual;
  title: Bilingual;
  description: Bilingual;
};

export type HistoryEntry = {
  slug: string;
  year: string;
  title: Bilingual;
  description: Bilingual;
  body: Bilingual;
  highlights: HistoryHighlight[];
};

/**
 * Placeholder yearly history data — replace with real career history.
 * Structure only: years, titles, descriptions, and highlights below are not real yet.
 */
export const HISTORY_ENTRIES: HistoryEntry[] = [
  {
    slug: "2024",
    year: "2024",
    title: { en: "[2024] Placeholder", ko: "[2024] 플레이스홀더" },
    description: {
      en: "[2024] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2024] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
    body: {
      en: "[2024] Body placeholder — a longer retrospective of this year goes here.",
      ko: "[2024] 본문 플레이스홀더 — 이 해를 돌아보는 긴 글이 들어갈 자리입니다.",
    },
    highlights: [
      {
        period: { en: "[Month]", ko: "[월]" },
        title: {
          en: "[2024] Highlight 1 title placeholder",
          ko: "[2024] 하이라이트 1 제목 플레이스홀더",
        },
        description: {
          en: "[2024] Highlight 1 description placeholder.",
          ko: "[2024] 하이라이트 1 설명 플레이스홀더.",
        },
      },
    ],
  },
  {
    slug: "2023",
    year: "2023",
    title: { en: "[2023] Placeholder", ko: "[2023] 플레이스홀더" },
    description: {
      en: "[2023] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2023] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
    body: {
      en: "[2023] Body placeholder — a longer retrospective of this year goes here.",
      ko: "[2023] 본문 플레이스홀더 — 이 해를 돌아보는 긴 글이 들어갈 자리입니다.",
    },
    highlights: [
      {
        period: { en: "[Month]", ko: "[월]" },
        title: {
          en: "[2023] Highlight 1 title placeholder",
          ko: "[2023] 하이라이트 1 제목 플레이스홀더",
        },
        description: {
          en: "[2023] Highlight 1 description placeholder.",
          ko: "[2023] 하이라이트 1 설명 플레이스홀더.",
        },
      },
    ],
  },
  {
    slug: "2022",
    year: "2022",
    title: { en: "[2022] Placeholder", ko: "[2022] 플레이스홀더" },
    description: {
      en: "[2022] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2022] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
    body: {
      en: "[2022] Body placeholder — a longer retrospective of this year goes here.",
      ko: "[2022] 본문 플레이스홀더 — 이 해를 돌아보는 긴 글이 들어갈 자리입니다.",
    },
    highlights: [
      {
        period: { en: "[Month]", ko: "[월]" },
        title: {
          en: "[2022] Highlight 1 title placeholder",
          ko: "[2022] 하이라이트 1 제목 플레이스홀더",
        },
        description: {
          en: "[2022] Highlight 1 description placeholder.",
          ko: "[2022] 하이라이트 1 설명 플레이스홀더.",
        },
      },
    ],
  },
  {
    slug: "2021",
    year: "2021",
    title: { en: "[2021] Placeholder", ko: "[2021] 플레이스홀더" },
    description: {
      en: "[2021] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2021] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
    body: {
      en: "[2021] Body placeholder — a longer retrospective of this year goes here.",
      ko: "[2021] 본문 플레이스홀더 — 이 해를 돌아보는 긴 글이 들어갈 자리입니다.",
    },
    highlights: [
      {
        period: { en: "[Month]", ko: "[월]" },
        title: {
          en: "[2021] Highlight 1 title placeholder",
          ko: "[2021] 하이라이트 1 제목 플레이스홀더",
        },
        description: {
          en: "[2021] Highlight 1 description placeholder.",
          ko: "[2021] 하이라이트 1 설명 플레이스홀더.",
        },
      },
    ],
  },
];

export function getHistoryEntryBySlug(slug: string): HistoryEntry | undefined {
  return HISTORY_ENTRIES.find((entry) => entry.slug === slug);
}
