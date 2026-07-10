import type { Bilingual } from "@/lib/i18n";

export type ArchiveEntry = {
  slug: string;
  year: string;
  title: Bilingual;
  description: Bilingual;
};

/**
 * Placeholder yearly archive data — replace with real career history.
 * Structure only: years, titles, and descriptions below are not real yet.
 */
export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    slug: "2024",
    year: "2024",
    title: { en: "[2024] Placeholder", ko: "[2024] 플레이스홀더" },
    description: {
      en: "[2024] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2024] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
  },
  {
    slug: "2023",
    year: "2023",
    title: { en: "[2023] Placeholder", ko: "[2023] 플레이스홀더" },
    description: {
      en: "[2023] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2023] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
  },
  {
    slug: "2022",
    year: "2022",
    title: { en: "[2022] Placeholder", ko: "[2022] 플레이스홀더" },
    description: {
      en: "[2022] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2022] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
  },
  {
    slug: "2021",
    year: "2021",
    title: { en: "[2021] Placeholder", ko: "[2021] 플레이스홀더" },
    description: {
      en: "[2021] Description placeholder — to be replaced with what actually happened this year.",
      ko: "[2021] 설명 플레이스홀더 — 실제로 이 해에 있었던 일로 교체 예정입니다.",
    },
  },
];

export function getArchiveEntryBySlug(slug: string): ArchiveEntry | undefined {
  return ARCHIVE_ENTRIES.find((entry) => entry.slug === slug);
}
