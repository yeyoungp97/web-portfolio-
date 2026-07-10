export type Project = {
  id: string;
  number: string;
  category: string;
  title: string;
  problem: string;
  solution: string;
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
    category: "UX Design",
    title: "[Project 01] 프로젝트명 플레이스홀더",
    problem:
      "[Project 01] Problem 플레이스홀더 — 실제 문제 정의 문장으로 교체 예정입니다.",
    solution:
      "[Project 01] Solution 플레이스홀더 — 실제 해결 방식 문장으로 교체 예정입니다.",
  },
  {
    id: "project-02",
    number: "02",
    category: "UX Research",
    title: "[Project 02] 프로젝트명 플레이스홀더",
    problem:
      "[Project 02] Problem 플레이스홀더 — 실제 문제 정의 문장으로 교체 예정입니다.",
    solution:
      "[Project 02] Solution 플레이스홀더 — 실제 해결 방식 문장으로 교체 예정입니다.",
  },
  {
    id: "project-03",
    number: "03",
    category: "UX Strategy",
    title: "[Project 03] 프로젝트명 플레이스홀더",
    problem:
      "[Project 03] Problem 플레이스홀더 — 실제 문제 정의 문장으로 교체 예정입니다.",
    solution:
      "[Project 03] Solution 플레이스홀더 — 실제 해결 방식 문장으로 교체 예정입니다.",
  },
];

export const WORK_CATEGORIES = [
  "UX Design",
  "UX Research",
  "UX Strategy",
  "Design Systems",
  "Product Design",
];
