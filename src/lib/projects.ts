import type { Bilingual } from "@/lib/i18n";
import type { CaseStudyContent } from "@/lib/caseStudy";

export type Category = {
  slug: string;
  label: Bilingual;
};

export const CATEGORIES: Category[] = [
  { slug: "ux-design", label: { en: "UX Design", ko: "UX 디자인" } },
  { slug: "ux-research", label: { en: "UX Research", ko: "UX 리서치" } },
  { slug: "ux-strategy", label: { en: "UX Strategy", ko: "UX 전략" } },
  { slug: "design-systems", label: { en: "Design Systems", ko: "디자인 시스템" } },
  { slug: "product-design", label: { en: "Product Design", ko: "프로덕트 디자인" } },
];

export type Project = {
  id: string;
  number: string;
  categorySlugs: string[];
  title: Bilingual;
  problem: Bilingual;
  solution: Bilingual;
  caseStudy?: CaseStudyContent;
};

/**
 * Placeholder project data — replace with real case studies (M4).
 * Structure only: names, problem/solution copy, and banners below are
 * not real work yet.
 */
export const PROJECTS: Project[] = [
  {
    id: "project-01",
    number: "01",
    categorySlugs: ["ux-design"],
    title: {
      en: "[Project 01] Project name placeholder",
      ko: "[Project 01] 프로젝트명 플레이스홀더",
    },
    problem: {
      en: "[Project 01] Problem placeholder — to be replaced with the real problem statement.",
      ko: "[Project 01] Problem 플레이스홀더 — 실제 문제 정의 문장으로 교체 예정입니다.",
    },
    solution: {
      en: "[Project 01] Solution placeholder — to be replaced with the real solution statement.",
      ko: "[Project 01] Solution 플레이스홀더 — 실제 해결 방식 문장으로 교체 예정입니다.",
    },
  },
  {
    id: "project-02",
    number: "02",
    categorySlugs: ["ux-research"],
    title: {
      en: "[Project 02] Project name placeholder",
      ko: "[Project 02] 프로젝트명 플레이스홀더",
    },
    problem: {
      en: "[Project 02] Problem placeholder — to be replaced with the real problem statement.",
      ko: "[Project 02] Problem 플레이스홀더 — 실제 문제 정의 문장으로 교체 예정입니다.",
    },
    solution: {
      en: "[Project 02] Solution placeholder — to be replaced with the real solution statement.",
      ko: "[Project 02] Solution 플레이스홀더 — 실제 해결 방식 문장으로 교체 예정입니다.",
    },
  },
  {
    id: "project-03",
    number: "03",
    categorySlugs: ["ux-strategy"],
    title: {
      en: "[Project 03] Project name placeholder",
      ko: "[Project 03] 프로젝트명 플레이스홀더",
    },
    problem: {
      en: "[Project 03] Problem placeholder — to be replaced with the real problem statement.",
      ko: "[Project 03] Problem 플레이스홀더 — 실제 문제 정의 문장으로 교체 예정입니다.",
    },
    solution: {
      en: "[Project 03] Solution placeholder — to be replaced with the real solution statement.",
      ko: "[Project 03] Solution 플레이스홀더 — 실제 해결 방식 문장으로 교체 예정입니다.",
    },
  },
];

export function getCategoryCount(slug: string): number {
  return PROJECTS.filter((project) => project.categorySlugs.includes(slug)).length;
}

export function getProjectsByCategory(slug: string): Project[] {
  return PROJECTS.filter((project) => project.categorySlugs.includes(slug));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
