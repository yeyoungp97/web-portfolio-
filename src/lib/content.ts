import type { Bilingual } from "@/lib/i18n";

export const NAV_LINKS: { label: Bilingual; href: string }[] = [
  { label: { en: "Project", ko: "프로젝트" }, href: "/projects" },
  { label: { en: "Play", ko: "플레이" }, href: "/play" },
  { label: { en: "Archive", ko: "아카이브" }, href: "/archive" },
  { label: { en: "About Me", ko: "소개" }, href: "/about" },
];

export const HERO = {
  intro: {
    en: "Hi, I work across UX research and product design, turning complex problems into simple experiences.",
    ko: "안녕하세요, 사용자 리서치와 프로덕트 디자인을 넘나들며 복잡한 문제를 단순한 경험으로 바꾸는 작업을 합니다.",
  },
  searchPlaceholder: {
    en: "What do you want to know about me?",
    ko: "저에 대해 무엇이 궁금하세요?",
  },
  searchAria: { en: "Search", ko: "검색" },
} satisfies Record<string, Bilingual>;

export const PROJECT_CASE_STUDY = {
  problemLabel: { en: "00 Problem", ko: "00 문제" },
  solutionLabel: { en: "01 Solution", ko: "01 해결" },
  bannerPlaceholder: { en: "banner placeholder", ko: "배너 플레이스홀더" },
  backToProjects: { en: "Back to projects", ko: "프로젝트 목록 보기" },
} satisfies Record<string, Bilingual>;

export const HISTORY_TIMELINE = {
  eyebrow: { en: "02 History", ko: "02 히스토리" },
  heading: {
    en: "A year-by-year record of what I've worked on.",
    ko: "연도별로 걸어온 과정을 기록합니다.",
  },
  visualPlaceholder: { en: "history visual", ko: "히스토리 비주얼" },
} satisfies Record<string, Bilingual>;

export const TESTIMONIALS = {
  eyebrow: { en: "Colleagues", ko: "동료 평가" },
} satisfies Record<string, Bilingual>;

export const TESTIMONIAL_ITEMS: { quote: Bilingual; attribution: Bilingual }[] = [1, 2, 3, 4].map(
  (index) => ({
    quote: {
      en: `"[Colleague quote ${index}] Placeholder — to be replaced with a real comment from someone I've worked with."`,
      ko: `"[동료 평가 ${index}] 실제 인용문 플레이스홀더 — 함께 일한 동료의 실제 코멘트로 교체 예정입니다."`,
    },
    attribution: {
      en: `[Colleague name ${index}], [role placeholder]`,
      ko: `[동료 이름 ${index}], [직책 플레이스홀더]`,
    },
  }),
);

export const PROJECT_GRID = {
  eyebrow: { en: "03 Selected work", ko: "03 선정 작업" },
  heading: {
    en: "A few projects worth a closer look.",
    ko: "자세히 살펴볼 만한 프로젝트들입니다.",
  },
  viewCaseStudy: { en: "View case study", ko: "자세히 보기" },
  viewAllProjects: { en: "View all projects", ko: "전체 프로젝트 보기" },
} satisfies Record<string, Bilingual>;

export const ALL_PROJECTS = {
  heading: { en: "All projects", ko: "전체 프로젝트" },
} satisfies Record<string, Bilingual>;

export const PROJECT_DEEP_DIVE = {
  eyebrowPrefix: { en: "04 Key learnings —", ko: "04 배운 점 —" },
  heading: {
    en: "What I keep is the process, not just the result.",
    ko: "결과보다 과정에서 배운 것을 남깁니다.",
  },
  visualPlaceholder: { en: "detail visual", ko: "디테일 비주얼" },
} satisfies Record<string, Bilingual>;

export const CASE_STUDY_LABELS = {
  method: { en: "Method", ko: "진행 방식" },
} satisfies Record<string, Bilingual>;

export const METHOD_COLUMNS: Bilingual[][] = [
  [
    { en: "User interviews", ko: "사용자 인터뷰" },
    { en: "Usability testing", ko: "사용성 테스트" },
    { en: "Design iterations", ko: "디자인 반복 개선" },
    { en: "Stakeholder review", ko: "이해관계자 리뷰" },
  ],
  [
    { en: "Journey mapping", ko: "여정 매핑" },
    { en: "Prototype testing", ko: "프로토타입 테스트" },
    { en: "A/B testing", ko: "A/B 테스트" },
    { en: "Metrics tracking", ko: "지표 추적" },
  ],
];

export const ABOUT_ME = {
  heading: { en: "About Me", ko: "저에 대해" },
  intro: {
    en: "[About intro placeholder] — to be replaced with a real self-introduction.",
    ko: "[소개 인트로 플레이스홀더] — 실제 자기소개 문장으로 교체 예정입니다.",
  },
} satisfies Record<string, Bilingual>;

export const FOOTER = {
  eyebrow: { en: "05 Get in touch", ko: "05 연락하기" },
  heading: {
    en: "Let's build something clear together.",
    ko: "함께 명확한 것을 만들어봐요.",
  },
  subcopy: {
    en: "New projects and collaboration proposals are always welcome.",
    ko: "새로운 프로젝트나 협업 제안은 언제든 환영합니다.",
  },
  cta: { en: "Get in touch", ko: "연락하기" },
  location: { en: "Seoul, South Korea", ko: "서울, 대한민국" },
} satisfies Record<string, Bilingual>;

export const SOCIAL_LINKS: { label: Bilingual; href: string }[] = [
  { label: { en: "Email", ko: "이메일" }, href: "mailto:hello@example.com" },
  { label: { en: "LinkedIn", ko: "링크드인" }, href: "https://linkedin.com" },
  { label: { en: "GitHub", ko: "깃허브" }, href: "https://github.com" },
];
