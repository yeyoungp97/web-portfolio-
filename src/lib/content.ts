import type { Bilingual } from "@/lib/i18n";

export const NAV_LINKS: { label: Bilingual; href: string }[] = [
  { label: { en: "Work", ko: "작업" }, href: "#work" },
  { label: { en: "Project", ko: "프로젝트" }, href: "#project" },
  { label: { en: "Archive", ko: "아카이브" }, href: "#archive" },
  { label: { en: "About Me", ko: "소개" }, href: "#about" },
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
} satisfies Record<string, Bilingual>;

export const FEATURE_TIMELINE = {
  eyebrowPrefix: { en: "02 Deep dive —", ko: "02 딥다이브 —" },
  heading: {
    en: "Breaking down one project from start to finish.",
    ko: "한 프로젝트를 처음부터 끝까지 뜯어봅니다.",
  },
  visualPlaceholder: { en: "process visual", ko: "프로세스 비주얼" },
} satisfies Record<string, Bilingual>;

export const PROCESS_STEPS: { number: string; title: Bilingual; description: Bilingual }[] = [
  {
    number: "02a",
    title: { en: "Discover", ko: "발견" },
    description: { en: "Research to define the real problem.", ko: "리서치로 진짜 문제를 정의합니다." },
  },
  {
    number: "02b",
    title: { en: "Define", ko: "정의" },
    description: {
      en: "Prioritize based on what was defined.",
      ko: "정의된 문제를 기준으로 우선순위를 정합니다.",
    },
  },
  {
    number: "02c",
    title: { en: "Design", ko: "설계" },
    description: {
      en: "Design user flows and interfaces in detail.",
      ko: "사용자 흐름과 인터페이스를 촘촘하게 설계합니다.",
    },
  },
  {
    number: "02d",
    title: { en: "Validate", ko: "검증" },
    description: {
      en: "Test hypotheses quickly with prototypes.",
      ko: "프로토타입으로 가설을 빠르게 검증합니다.",
    },
  },
  {
    number: "02e",
    title: { en: "Ship", ko: "출시" },
    description: {
      en: "Polish, release, and reflect on the results together.",
      ko: "완성도 있게 다듬어 릴리즈하고, 결과를 함께 돌아봅니다.",
    },
  },
];

export const TESTIMONIALS = {
  quote: (index: number): Bilingual => ({
    en: `"[Colleague quote ${index}] Placeholder — to be replaced with a real comment from someone I've worked with."`,
    ko: `"[동료 평가 ${index}] 실제 인용문 플레이스홀더 — 함께 일한 동료의 실제 코멘트로 교체 예정입니다."`,
  }),
  attribution: (index: number): Bilingual => ({
    en: `[Colleague name ${index}], [role placeholder]`,
    ko: `[동료 이름 ${index}], [직책 플레이스홀더]`,
  }),
} as const;

export const PROJECT_GRID = {
  eyebrow: { en: "03 Selected work", ko: "03 선정 작업" },
  heading: {
    en: "A few projects worth a closer look.",
    ko: "자세히 살펴볼 만한 프로젝트들입니다.",
  },
  viewCaseStudy: { en: "View case study", ko: "케이스 스터디 보기" },
} satisfies Record<string, Bilingual>;

export const PROJECT_DEEP_DIVE = {
  eyebrowPrefix: { en: "04 Key learnings —", ko: "04 배운 점 —" },
  heading: {
    en: "What I keep is the process, not just the result.",
    ko: "결과보다 과정에서 배운 것을 남깁니다.",
  },
  visualPlaceholder: { en: "detail visual", ko: "디테일 비주얼" },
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
