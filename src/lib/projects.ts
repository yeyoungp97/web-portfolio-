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
    categorySlugs: ["ux-design", "ux-research", "ux-strategy"],
    title: {
      en: "Redesigning a Global Digital Product Marketplace Into a Dedicated App",
      ko: "글로벌 디지털 상품 판매 플랫폼 개선 및 앱 구축",
    },
    problem: {
      en: "Once users bought something, they had no reason to come back — revisit share was stuck at 10%.",
      ko: "상품을 사고 나면 재방문 동기가 사라져, 재방문 비중이 10%에서 정체되고 있었습니다.",
    },
    solution: {
      en: "Centered the experience on a library that keeps the writing flow unbroken, connecting discovery, purchase, and use into one creation lifecycle.",
      ko: "필기 흐름을 잇는 보관함을 축으로, 탐색·구매·사용을 하나의 창작 라이프사이클로 연결했습니다.",
    },
    caseStudy: {
      sections: [
        {
          type: "hero",
          badge: { en: "GOAL · Increase service revisit rate", ko: "GOAL · 서비스 재방문율 향상" },
          lead: {
            en: "A project that analyzed web service usage behavior to propose features that resolve user pain points, improved the UX, and built it into a dedicated app.",
            ko: "웹 서비스의 사용 행태 분석을 기반으로 사용자의 불편함을 해소하는 기능을 제안하고 UX를 개선하여 전용 앱으로 구축한 프로젝트입니다.",
          },
          meta: [
            {
              label: { en: "Period", ko: "기간" },
              value: { en: "Aug 2023 – Feb 2024 (7 months)", ko: "2023.08 – 2024.02 (7개월)" },
            },
            {
              label: { en: "Team", ko: "멤버" },
              value: { en: "2 UX designers (PL)", ko: "2 UX 디자이너 (PL)" },
            },
            {
              label: { en: "Outcome", ko: "결과" },
              value: { en: "App launched", ko: "앱 구축" },
            },
            {
              label: { en: "Role", ko: "역할" },
              value: {
                en: "In-house & competitor analysis 60% · User IDI design & facilitation 70% · Prototype UT design & facilitation 60% · Design concept & screen production 50% · Expert IDI design & facilitation 60%",
                ko: "자사 및 타사 서비스 분석 60% · User IDI 설계 및 진행 70% · 프로토타입 UT 설계 및 진행 60% · 디자인 컨셉 및 화면 제작 50% · 전문가 IDI 설계 및 진행 60%",
              },
            },
          ],
          linkLabel: { en: "Link", ko: "링크" },
          linkUrl: "https://shorturl.at/LnqHA",
          processSteps: [
            { en: "Service Analysis", ko: "Service Analysis" },
            { en: "User Interview", ko: "User Interview" },
            { en: "Insight", ko: "Insight" },
            { en: "Design", ko: "Design" },
            { en: "Usability Test", ko: "Usability Test" },
            { en: "Expert Validation", ko: "Expert Validation" },
            { en: "App Outcome", ko: "App Outcome" },
          ],
          loopBetween: [3, 4],
          heroImageCaption: { en: "App screenshot hero image", ko: "앱 스크린샷 히어로 이미지" },
        },
        {
          type: "infoCards",
          eyebrow: { en: "1. Service Introduction", ko: "1. 프로젝트 서비스 소개" },
          heading: {
            en: "Selling products used on digital devices",
            ko: "디지털 기기에서 사용하는 상품 판매",
          },
          cards: [
            {
              eyebrow: { en: "Service", ko: "서비스" },
              title: { en: "What is Webudding?", ko: "위버딩은 어떤 서비스인가요?" },
              body: [
                {
                  en: "The largest platform in Asia selling digital stationery for use on digital devices. It's a C2C service where creators sell their products directly to users.",
                  ko: "디지털 기기에서 활용되는 디지털 문구류를 판매하는 아시아 최대 규모의 글로벌 플랫폼입니다. 작가가 제작한 상품을 사용자에게 판매하는 C2C 서비스입니다.",
                },
                {
                  en: "It was already running as a web service, but needed a dedicated app to support further growth and expand the user experience.",
                  ko: "웹 서비스를 운영하고 있었으나, 서비스 성장과 사용자 경험 확장을 위해 전용 앱 구축이 필요한 상황이었습니다.",
                },
              ],
              imageCaption: { en: "AS-IS PC web screenshot", ko: "AS-IS PC 웹 화면 스크린샷" },
            },
            {
              eyebrow: { en: "Product", ko: "상품" },
              title: {
                en: "What are the digital products?",
                ko: "디지털 상품이 무엇인가요?",
              },
              body: [
                {
                  en: "Digital stationery content usable in note-taking apps like GoodNotes and Notability.",
                  ko: "Goodnotes, Notability 등 디지털 필기 앱에서 활용할 수 있는 디지털 문구 콘텐츠입니다.",
                },
                {
                  en: "It offers stickers, templates, fonts, brushes, and more — recreating the paper experience in a digital environment.",
                  ko: "스티커, 템플릿, 폰트, 브러시 등 다양한 상품을 제공하며, 종이를 사용하는 경험을 디지털 환경에서 구현합니다.",
                },
              ],
              imageCaption: { en: "Product example grid", ko: "상품 예시 그리드" },
              imageGrid: true,
            },
            {
              eyebrow: { en: "User", ko: "사용자" },
              title: { en: "Who buys them?", ko: "누가 구매하나요?" },
              body: [
                {
                  en: "The core audience is women in their 20s–40s who enjoy digital diary decorating culture.",
                  ko: "다이어리 꾸미기(다꾸) 문화를 즐기는 20–40대 여성이 주요 사용자층입니다.",
                },
                {
                  en: "They manage schedules, diaries, and note-taking on tablets, and actively invest time and money in this hobby.",
                  ko: "일정 관리, 다이어리, 필기를 태블릿으로 관리하며, 취미 활동에 시간과 비용을 적극적으로 투자하는 특성을 보입니다.",
                },
              ],
              imageCaption: {
                en: "Photo of a user writing on a tablet",
                ko: "태블릿으로 필기하는 사용자 사진",
              },
            },
          ],
        },
        {
          type: "problemDiscovery",
          eyebrow: { en: "2. Problem Discovery", ko: "2. 문제 발견" },
          heading: {
            en: "The current structure loses users' motivation to return once they've bought something",
            ko: "상품을 사고 나면, 재방문 동기가 사라지는 현재 구조",
          },
          lead: {
            en: "Because users only engage with the service when purchasing, there's little reason to keep coming back — and revisit rates are dropping.",
            ko: "사용자가 물건을 살 때만 서비스를 이용하다 보니, 서비스에 계속 머물러야 하는 이유가 부족해 재방문율이 떨어지고 있습니다.",
          },
          bigQuote: {
            en: "To raise the purchase rate, we can't just be a place people buy once and leave — we need to become a sustainable platform people habitually return to every time they write.",
            ko: "구매율 상승을 위해 한 번 사면 끝나는 곳이 아닌, 필기 때마다 습관적으로 찾는 지속 가능 플랫폼이 되어야 합니다",
          },
          hypotheses: [
            {
              tag: { en: "Problem hypothesis 1", ko: "문제 가설 1" },
              title: { en: "Once you buy, you're done!", ko: "상품 구매하면 끝!" },
              body: {
                en: "The flow from browsing to purchase converts quickly, but right after buying, users lose any reason to come back. Revisit share stayed flat at 10% over three months.",
                ko: "사용 흐름상 탐색에서 구매까지의 전환은 빠르나, 구매 직후 다시 접속할 명분이 사라지는 현상을 발견했습니다. 3개월간 재방문 비중이 10%에서 정체되었습니다.",
              },
              source: {
                en: "Hypothesis based on service data, Apr–Jun 2023",
                ko: "2023년 4–6월 서비스 데이터 기반 가설",
              },
              quote: {
                en: '"Returning customers convert at 60% vs. 3% for new customers — driving repeat purchases is more cost-effective."',
                ko: '"기존 고객의 구매 전환율은 60%, 신규 고객은 3%로 단골의 구매를 유도하는 것이 비용적으로 이득이에요."',
              },
            },
            {
              tag: { en: "Problem hypothesis 2", ko: "문제 가설 2" },
              title: {
                en: "3 weeks on average before writing a review",
                ko: "후기 작성까지 평균 3주",
              },
              body: {
                en: "The 21-day average gap between purchase and review is long enough for the service to be forgotten — users only write reviews when explicitly prompted to remember.",
                ko: "구매 이후 후기 작성까지의 평균 기간인 21일은 서비스가 잊혀지는 시간으로, 후기 작성을 유도해야만 기억하고 작성하는 상황입니다.",
              },
              source: {
                en: "Hypothesis based on service data, Apr–Jun 2023",
                ko: "2023년 4–6월 서비스 데이터 기반 가설",
              },
              quote: {
                en: '"For a digital product with no shipping involved, 3 weeks is way too long!"',
                ko: '"이커머스 중 배송이 없는 디지털 상품의 특성상, 3주는 너무 길어요!"',
              },
            },
            {
              tag: { en: "Problem hypothesis 3", ko: "문제 가설 3" },
              title: {
                en: "The hassle of switching between web and app",
                ko: "웹과 앱을 오가는 불편함",
              },
              body: {
                en: "87% of users buy on mobile web but have to unzip files on PC — forcing them to shuttle between multiple devices.",
                ko: "사용자 87%는 모바일 웹에서 상품을 구매하고 PC에서 압축을 푸는 번거로운 과정을 겪고 있어, 여러 기기를 억지로 오가는 상황입니다.",
              },
              source: {
                en: "Hypothesis based on service data, Apr–Jun 2023: purchase-device and download-device data",
                ko: "2023년 4–6월 서비스 데이터 기반 가설: 구매 기기, 다운 기기 데이터",
              },
              quote: {
                en: "\"The As-Is service doesn't support unzipping products at all.\"",
                ko: '"As-Is 서비스에서는 상품 압축 해제가 불가해요."',
              },
            },
          ],
        },
        {
          type: "cycle",
          variant: "light",
          eyebrow: { en: "3. Direction Setting", ko: "3. 방향성 설정" },
          heading: {
            en: "Restructure around a creation-support lifecycle to become a habitually-visited service",
            ko: "창작 보조 라이프사이클 구조로 개편해서 습관적으로 찾는 서비스가 되자",
          },
          lead: {
            en: "We expand the current purchase-focused business model into a 'creation lifecycle' that supports users across the full creative process — purchase, discovery, management, and use.",
            ko: "구매 단계에 집중한 현재의 비즈니스 모델을, 사용자가 전제 창작 과정(구매–탐색–관리–사용)에서 필요로 하는 UX를 제공하는 '창작 라이프사이클'로 확장합니다.",
          },
          steps: [
            {
              badge: { en: "Fast product discovery →", ko: "빠른 상품 탐색 →" },
              title: { en: "Strengthen personalization", ko: "개인 맞춤 기능 강화" },
              body: {
                en: "Strengthen product-discovery features tailored to individual taste",
                ko: "개인 취향에 맞춘 상품 탐색 기능 강화",
              },
            },
            {
              badge: { en: "Purchase confidence →", ko: "상품 구매 확신 →" },
              title: { en: "Provide community features", ko: "커뮤니티 기능 제공" },
              body: {
                en: "New features for communicating with creator-sellers and sharing info between users",
                ko: "판매자인 작가와의 소통, 사용자 간 정보 공유 신규 기능",
              },
            },
            {
              badge: { en: "In-use recommendations →", ko: "사용 중 추천 →" },
              title: { en: "Provide utility features", ko: "유틸리티 기능 제공" },
              body: {
                en: "New management features such as unzipping products after purchase",
                ko: "구매 후 상품 압축 해제 등의 관리 기능 신규 제공",
              },
            },
          ],
          impactCards: [
            {
              eyebrow: { en: "Business impact", ko: "비즈니스 임팩트" },
              title: { en: "Increased repurchase rate", ko: "재구매율 증가" },
              body: {
                en: "Raising product-use convenience builds a retention loop and drives repurchases from returning users, who already have a lower psychological barrier to buying.",
                ko: "상품 사용 편의성을 높여 리텐션 루프를 형성하고, 구매 심리적 허들이 낮은 재방문자의 재구매를 유도합니다.",
              },
            },
            {
              eyebrow: { en: "UX impact", ko: "사용자 경험 임팩트" },
              title: { en: "Seamless experience", ko: "심리스 경험" },
              body: {
                en: "Provides an uninterrupted experience from discovery to use, so everything can be handled within a single app.",
                ko: "탐색부터 사용까지 끊김 없는 사용성을 제공하여, 하나의 앱에서 모든 기능을 해결하는 편리성을 제공합니다.",
              },
            },
          ],
        },
        {
          type: "userInterview",
          eyebrow: { en: "4. User Interviews", ko: "4. 사용자 인터뷰" },
          heading: {
            en: "We need to reflect how users carry offline habits into the online experience",
            ko: "오프라인 습관을 온라인으로 가져오는 사용자의 행태를 반영해야 한다",
          },
          lead: {
            en: "To translate user pain points into a concrete app direction, we ran 14 user IDIs plus 2 seller interviews, and captured where users' unconscious habits clash with the digital environment.",
            ko: "사용자 페인포인트 기반으로 앱 구축 방향성을 구체화하기 위해 사용자 IDI 14건 + 판매자 2건을 진행했으며, 사용자의 무의식적 습관이 디지털 환경과 충돌하는 지점을 포착했습니다.",
          },
          methodSummary: {
            en: "14 users from beginner to advanced (screened by usage duration, purchase count, visit frequency, age, and services used) + 2 sellers (added to see both the user and supplier sides)",
            ko: "초보~고급 14명(이용 기간·구매 횟수·접속 횟수·연령·사용 서비스 기준) + 판매자 2명(사용자·공급자 양면을 보기 위해 추가 진행)",
          },
          methodSteps: [
            {
              title: { en: "Intro · 15min", ko: "유입 15min" },
              body: { en: "Why they use us, brand strengths/weaknesses", ko: "자사 사용 이유, 브랜드 장단점 파악" },
            },
            {
              title: { en: "Walkthrough · 60min", ko: "시연 60min" },
              body: {
                en: "Observe actual use, capture behavior and mental models",
                ko: "실제 사용 모습 관찰, 사용 행태·멘탈모델 파악",
              },
            },
            {
              title: { en: "Satisfaction · 15min", ko: "만족도 15min" },
              body: { en: "Overall service evaluation, pain points", ko: "서비스 전반적 평가, 불만족 사항" },
            },
          ],
          findings: [
            {
              label: { en: "Mental model", ko: "멘탈모델" },
              title: {
                en: "They use it like a sticker book next to a diary",
                ko: "일기장 옆 스티커북처럼 사용해요",
              },
              body: {
                en: "Because emotion and a sense of accomplishment drive this hobby, understanding the mental model mattered. \"Just to use one sticker, I'm switching between apps 3–4 times with one hand.\" — Female, 36",
                ko: "취미는 감정과 성취가 원동력이 되기에 멘탈모델 파악이 중요했습니다. \"스티커 하나 쓰려고 한 손으로 여러 앱을 3–4번 왔다 갔다 해요.\" — 여성, 36세",
              },
            },
            {
              label: { en: "Pain point", ko: "페인포인트" },
              title: {
                en: "A hobby that turned into file-management labor",
                ko: "파일 관리 노동이 된 취미 활동",
              },
              body: {
                en: "\"Unzipping, sorting into folders, cropping after buying — it's such a hassle.\" — Female, 24",
                ko: "\"상품 구매 후 압축 해제, 폴더 분류, 자르기 등 귀찮아요.\" — 여성, 24세",
              },
            },
            {
              label: { en: "Strategy shift", ko: "전략 수정" },
              title: {
                en: "Building my own sticker book matters more than community",
                ko: "커뮤니티보다, 나만의 스티커북 구축이 중요",
              },
              body: {
                en: "\"I'd rather request or ask about products for my own taste than socialize.\" (mentioned by 12 of 14) — this finding shifted our strategy from community-first to personalization-first.",
                ko: "\"소통보다는 나의 취향을 위한 제작 요청이나 문의를 원해요.\" (12/14 언급) — 이 발견으로 커뮤니티 강조에서 개인 중심 전략으로 방향을 수정했습니다.",
              },
              pivot: true,
            },
          ],
        },
        {
          type: "darkTransition",
          eyebrow: { en: "5. Solution Definition", ko: "5. 해결방안 구체화" },
          heading: {
            en: "From the voice \"I switch apps 3–4 times just to use one sticker\" — building around a library that keeps the writing flow unbroken",
            ko: "\"스티커 하나 쓰려고 3–4번 앱을 오가요\" 보이스에서, 필기 흐름을 잇는 보관함을 축으로 제공",
          },
          lead: {
            en: "Beyond focusing purely on sales, we designed the creation-lifecycle service to center on the use–management stage, where users actually spend the most time.",
            ko: "판매에만 집중하는 것을 넘어, 사용자들이 가장 많은 시간을 보내는 사용–관리 단계로부터 집중하는 비즈니스 모델의 형태로 창작 라이프사이클 서비스를 설계했습니다.",
          },
          insights: [
            {
              en: "We need to support users' purchasing behavior across the many different platforms they buy from based on taste.",
              ko: "취향에 따라 다양한 플랫폼에서 구매하는 사용자의 구매 행태를 보조해야 합니다.",
            },
            {
              en: "We need to account for the tablet's physical characteristics based on how it's actually used.",
              ko: "태블릿 기기의 물리적 특징을 사용 행태에 따라 고려해야 합니다.",
            },
            {
              en: "We need to be part of the enjoyable moment during the average 70-minute writing session.",
              ko: "평균 70분 동안 필기하는 즐거운 순간에 우리 서비스도 동참해야 합니다.",
            },
          ],
          cycleSteps: [
            {
              badge: { en: "Manage", ko: "관리" },
              title: { en: "Manage products in one place", ko: "상품 관리는 한 곳에서" },
              body: {
                en: "Provide management/editing features that cover even third-party products, acting as a hub",
                ko: "타사 제품까지 아우르는 관리·편집 기능을 제공하여 허브로서의 역할을 수행",
              },
            },
            {
              badge: { en: "Use", ko: "사용" },
              title: { en: "Optimize the physical setup", ko: "물리적 환경 최적화" },
              body: {
                en: "Maximize convenience by letting it sit side-by-side with the writing app for drag-and-drop use",
                ko: "필기앱과 나란히 두고 Drag&Drop으로 사용하게 하여 사용 편의성 극대화",
              },
            },
            {
              badge: { en: "Buy", ko: "구매" },
              title: { en: "Buy products while writing", ko: "필기하다가 상품 구매" },
              body: {
                en: "Recommend related products based on usage data, strengthening both revisit motivation and revenue",
                ko: "사용 데이터 기반 관련 상품을 맞춤으로 추천하여 재방문 명분 및 매출 강화",
              },
            },
          ],
        },
        {
          type: "featureShowcase",
          eyebrow: { en: "6. Deliverables", ko: "6. 결과물" },
          heading: {
            en: "Three new features that support product use and management",
            ko: "상품 사용과 관리를 보조하는 신규 기능 3가지",
          },
          features: [
            {
              tag: {
                en: "01 · Environment optimization + unified management",
                ko: "01 · 환경 최적화 + 통합 관리",
              },
              title: { en: "Split-screen drag & drop", ko: "분할화면 Drag&Drop" },
              body: {
                en: "A split-screen feature that lets users drag stickers straight into use, supporting writing without the hassle of switching apps. The old split view required edit→crop→copy→paste across separate screens; the new feature does all of this in one screen.",
                ko: "스티커를 바로 끌어다 쓸 수 있는 분할 화면 기능으로, 앱을 오가는 번거로움 없이 필기를 보조합니다. 기존 Split view는 편집→자르기→복사→붙이기를 각 화면에서 진행했지만, 신규 기능은 이 모든 단계를 한 화면에서 진행합니다.",
              },
              bullets: [
                {
                  en: "Environment optimization — used side-by-side with the writing app via drag-and-drop, no screen switching needed",
                  ko: "환경 최적화 — 필기앱과 나란히 두고 Drag&Drop으로 사용, 화면 전환 불필요",
                },
                {
                  en: "Unified management — products bought outside the platform are managed inside the app too (import from Files, Photos, or purchase history)",
                  ko: "통합 관리 — 플랫폼 외 구매 상품도 앱 내 함께 관리 (내 파일·사진·구매내역에서 가져오기)",
                },
                {
                  en: "Unified management — per-item editing (cropping) shortens the time from purchase to use",
                  ko: "통합 관리 — 상품 개별 편집(자르기) 기능으로 구매 이후 사용까지의 시간 단축",
                },
              ],
              imageCaption: {
                en: "Split-screen drag & drop screenshot",
                ko: "분할화면 Drag&Drop 스크린샷",
              },
              reverse: false,
            },
            {
              tag: { en: "02 · Personalized recommendations", ko: "02 · 맞춤 추천" },
              title: {
                en: "Personalized product recommendations while using the library screen",
                ko: "보관함 화면에서 상품 사용 중에 맞춤 상품 추천",
              },
              body: {
                en: "No need to leave your writing to go find products — we analyze library and usage data to recommend what's needed. Third-party products can be saved in the library too, letting us finely analyze taste and recommend our own products to grow revenue.",
                ko: "필기를 하다가 상품을 찾으러 멀리 나갈 필요 없이, 보관함 내 상품 데이터와 사용 데이터를 분석해 필요한 아이템을 추천해 줍니다. 보관함에 타사 상품도 저장할 수 있도록 하여, 사용자의 취향을 세밀히 분석한 후 자사 상품을 추천해주어 매출을 확대합니다.",
              },
              bullets: [
                {
                  en: "Taste match — recommends a specific creator's work based on frequently-used items in the library",
                  ko: "취향 맞춤 — 보관함 내 자주 사용하는 상품 데이터 기반으로 특정 작가의 작품 추천",
                },
                {
                  en: "In-library recommendations — recommends similarly-styled products from the purchased list",
                  ko: "보관함 내 추천 — 구매한 상품 목록 내에서 비슷한 스타일 상품 추천",
                },
              ],
              imageCaption: {
                en: "Library personalized recommendation screenshot",
                ko: "보관함 맞춤 추천 스크린샷",
              },
              reverse: true,
            },
            {
              tag: { en: "03 · Discovery support", ko: "03 · 탐색 보조" },
              title: {
                en: "Home-screen support for quickly finding products that match your taste",
                ko: "홈 화면에서 빠른 취향 찾기를 위한 취향 상품 탐색 보조",
              },
              body: {
                en: "Combines past purchase history and interest keywords to build a personal collection, and references shopping-bag groups from users with similar taste to cut down discovery time.",
                ko: "과거 구매 이력과 관심 키워드를 조합해 나를 위한 컬렉션을 완성하고, 유사한 취향을 가진 사용자들의 쇼핑백 그룹을 참고해 탐색 시간을 줄여줍니다.",
              },
              bullets: [
                {
                  en: "My collection — recommends products that pair well based on past purchase data (purchase-based recommendation)",
                  ko: "나만의 컬렉션 — 과거 구매 데이터 기반 함께 사용할 수 있는 상품 추천 (구매 기반 추천)",
                },
                {
                  en: "My collection — uses other users' data as recommendations for me (similar-bundle recommendation)",
                  ko: "나만의 컬렉션 — 타인의 데이터를 나를 위한 추천으로 활용 (유사 묶음 추천)",
                },
                {
                  en: "Discovery support — select keywords matching your interests for one-page discovery (fast taste discovery)",
                  ko: "탐색 보조 — 관심사에 부합하는 키워드를 선택해 원페이지 탐색 (빠른 취향 탐색)",
                },
              ],
              imageCaption: {
                en: "Home screen personalized recommendation screenshot",
                ko: "홈 화면 맞춤 추천 스크린샷",
              },
              reverse: false,
            },
          ],
        },
        {
          type: "utResults",
          eyebrow: { en: "6. Validation", ko: "6. 결과 검증" },
          heading: {
            en: "Running usability testing to validate the improved UX and revisit rate",
            ko: "개선한 UX와 재방문율을 검증하는 UT 진행",
          },
          lead: {
            en: "Goal: validate the new features' usefulness and reduced revisit friction · Method: task-based think-aloud observation + 1:1 interviews with 6 people · Participants: 6 existing Webudding users",
            ko: "목적: 신규 기능 유용성 및 재방문 장벽 감소 검증 · 방식: 테스크 기반 Think Aloud 관찰 + 1:1 인터뷰 6명 · 대상: 기존 Webudding 사용자 6명",
          },
          journeys: [
            {
              category: { en: "Discovery journey", ko: "탐색 여정" },
              title: {
                en: "Does home-screen recommendation reduce discovery fatigue?",
                ko: "홈 추천이 탐색 피로도를 줄이는가?",
              },
              hypothesis: {
                en: "Hypothesis: lower discovery fatigue will lower the barrier to revisiting.",
                ko: "가설: 낮은 탐색 피로도는 재방문 장벽을 낮출 것이다.",
              },
              quote: {
                en: "\"The home screen is all recommendations. I can see them right away, so it's easy to find things.\"",
                ko: "\"홈은 추천이네요. 홈에서 바로 볼 수 있어서 찾기가 쉬워요.\"",
              },
              checks: [
                {
                  en: "3 fewer clicks → validates a simplified discovery flow",
                  ko: "클릭 3회 감소 → 탐색 단계 간소화 검증",
                },
                {
                  en: "Revisit intent scored 4.5/5 → validates reduced fatigue and revisit intent",
                  ko: "재방문 의향 4.5/5점 → 피로도 감소와 재방문 의향 검증",
                },
              ],
              chart: {
                type: "bar",
                fromLabel: { en: "AS-IS", ko: "AS-IS" },
                fromValue: { en: "5 clicks", ko: "5회" },
                toValue: { en: "2 clicks", ko: "2회" },
                fromHeight: 70,
                toHeight: 26,
              },
            },
            {
              category: { en: "Purchase journey", ko: "구매 여정" },
              title: {
                en: "Can users naturally buy products while writing?",
                ko: "필기 중 자연스럽게 상품을 구매할 수 있는가?",
              },
              hypothesis: {
                en: "Hypothesis: in-library recommendations let users buy while staying in their writing flow.",
                ko: "가설: 보관함 내 추천으로, 필기 흐름을 유지하며 구매할 것이다.",
              },
              quote: {
                en: "\"I normally buy stickers I need while writing, so buying mid-writing feels natural.\"",
                ko: "\"원래 필기하다가 필요한 스티커 구매해서, 필기 중 구매 편해요.\"",
              },
              checks: [
                {
                  en: "Returns to the library after checkout → preserves writing context",
                  ko: "결제 후 보관함으로 돌아오는 흐름 → 필기 맥락 유지",
                },
                {
                  en: "No stress from extra clicks or visiting the service to buy",
                  ko: "구매를 위한 클릭 및 서비스 방문 스트레스 없음",
                },
              ],
              chart: {
                type: "ring",
                percent: 83,
                value: { en: "5/6 users", ko: "5/6명" },
                label: { en: "Completed without dropout", ko: "무이탈 완주" },
              },
            },
            {
              category: { en: "Usage journey", ko: "사용 여정" },
              title: {
                en: "Do users keep it open side-by-side with their writing app?",
                ko: "필기 앱과 나란히 띄워두고 사용하는가?",
              },
              hypothesis: {
                en: "Hypothesis: users will form the intent to open it alongside every writing session.",
                ko: "가설: 필기할 때마다 함께 켜는 의향이 형성될 것이다.",
              },
              quote: {
                en: "\"I don't have to switch apps to copy-paste anymore — it's instant.\"",
                ko: "\"앱들을 이동하면서 복붙을 할 필요가 없어서, 순식간이네요.\"",
              },
              checks: [
                {
                  en: "Shortened from 2 copy-paste steps to a single step",
                  ko: "기존 복붙 2단계 대비, 사용 과정 1단계로 단축",
                },
                {
                  en: "Positive response to unified third-party management → no need to leave the app",
                  ko: "타사 상품 통합 관리 긍정적 → 앱 이탈 불필요",
                },
              ],
              chart: {
                type: "ring",
                percent: 90,
                value: { en: "4.5/5", ko: "4.5/5" },
                label: { en: "Positive on reuse", ko: "재사용 긍정" },
              },
            },
          ],
        },
        {
          type: "resultsSummary",
          eyebrow: { en: "7. Outcomes", ko: "7. 결과 성과" },
          heading: {
            en: "How did the service perform after launch, having had 5 of 6 UT participants complete without dropping out?",
            ko: "UT에서 5/6명이 이탈 없이 완주한 서비스의 출시 이후 반응은 어땠는가?",
          },
          cards: [
            {
              chart: {
                type: "bar",
                fromLabel: { en: "AS-IS", ko: "AS-IS" },
                fromValue: { en: "21 days", ko: "21일" },
                toValue: { en: "3 days", ko: "3일" },
                fromHeight: 70,
                toHeight: 12,
              },
              headline: {
                en: "Average time to write a review shortened to 3 days",
                ko: "후기 작성까지 걸리는 평균 기간 3일로 단축",
              },
              blocks: [
                {
                  label: { en: "Result", ko: "결과" },
                  text: {
                    en: "Among users who write reviews, the average time to do so dropped from 21 days to 3",
                    ko: "후기를 작성하는 사용자들의 후기 작성까지 걸리는 평균 시간이 21일에서 3일로 단축",
                  },
                },
                {
                  label: { en: "Takeaway", ko: "기대사항" },
                  text: {
                    en: "A shorter gap between using a product and reviewing it suggests the barrier to actually using the product has come down",
                    ko: "상품을 사용하고 후기를 작성하기까지의 기간이 짧아졌다는 것은 상품을 사용할 때의 장벽이 허물어졌음을 의미",
                  },
                },
              ],
            },
            {
              chart: {
                type: "bar",
                fromLabel: { en: "AS-IS", ko: "AS-IS" },
                fromValue: { en: "10%", ko: "10%" },
                toValue: { en: "27%", ko: "27%" },
                fromHeight: 26,
                toHeight: 70,
              },
              headline: {
                en: "Revisit rate rose about 2.7x three months after launch",
                ko: "구축 3개월 이후 재방문 비율 약 2.7배 상승",
              },
              blocks: [
                {
                  label: { en: "Result", ko: "결과" },
                  text: {
                    en: "Revisit rate versus new visitors had been a weak 10%, but rose to 27% after the new features shipped",
                    ko: "신규 방문자 대비 재방문 비율이 10%로 저조했지만, 신규 기능 추가 및 구축 이후 재방문 비율이 27%로 상승",
                  },
                },
                {
                  label: { en: "Takeaway", ko: "기대사항" },
                  text: {
                    en: "Raising visits from returning users — who already have a lower purchase barrier — drives revenue while cutting the cost of acquiring new signups",
                    ko: "구매 심리적 장벽이 낮은 재방문자의 방문율을 높임으로 수익을 창출하며 신규 가입 유도에 드는 비용 절감",
                  },
                },
              ],
            },
            {
              chart: {
                type: "ring",
                percent: 80,
                value: { en: "80%", ko: "80%" },
                label: { en: "Satisfaction 3+", ko: "만족도 3점↑" },
              },
              headline: {
                en: "Lowered the barrier to creating and reached 80% satisfaction with the experience",
                ko: "창작의 장벽을 낮추고 사용 경험 만족도 80% 달성",
              },
              blocks: [
                {
                  label: { en: "Key feedback", ko: "주요 피드백" },
                  text: {
                    en: "\"It covers everything I need for digital diary decorating on my tablet — it's so convenient I use it more often now.\"",
                    ko: "\"태블릿에서 디지털 다꾸에 필요한 기능을 다 해결할 수 있어서 너무 편하고 더 자주 쓰게 돼요.\"",
                  },
                },
              ],
            },
          ],
          limitationNote: {
            en: "* Limitation: these result metrics are also influenced by UX changes, new features, notifications, and marketing variables",
            ko: "* 한계: 결과 지표는 UX 개선, 신규 기능, 알림, 마케팅 변수의 영향을 받음",
          },
        },
        {
          type: "retrospective",
          eyebrow: { en: "8. Retrospective", ko: "8. 결과 회고" },
          heading: { en: "What did the experts think?", ko: "전문가의 평가는 어떤가?" },
          cards: [
            {
              who: {
                en: "Expert panel review (3 groups of digital product platform UX experts, 5 people)",
                ko: "전문가 3그룹 리뷰 (디지털 상품 판매 플랫폼 UX 전문가 3그룹, 5명)",
              },
              headline: {
                en: "Strategic caution about the business model's sustainability",
                ko: "비즈니스 모델의 지속성에 대한 전략적 주의",
              },
              blocks: [
                {
                  label: { en: "Key feedback", ko: "핵심 피드백" },
                  text: {
                    en: "Convenience was achieved, but caution is needed around the 'buy elsewhere, manage here' pattern that unified third-party management could enable",
                    ko: "편의성은 확보했으나, 타사 제품 통합 관리 기능으로 인해 발생할 수 있는 '타사 구매 + 자사 관리'에 대한 주의 필요",
                  },
                },
                {
                  label: { en: "Response strategy", ko: "대응 전략" },
                  text: {
                    en: "Strengthen in-house product management convenience and content tie-ins to sharpen the retention/revenue strategy (linking downloads right after in-house purchases, surfacing not-yet-downloaded works in the library, prompting related new-product purchases from the library)",
                    ko: "자사 제품 관리 편의성과 자사 콘텐츠 연계 기능을 강화하여 서비스 리텐션 및 매출 확보 전략 고도화 (구매 직후 자사 작품 다운로드 연계, 보관함 내 미다운로드 작품 안내, 보관함 내 관련 신상품 구매 유도)",
                  },
                },
              ],
              imageCaptions: [
                {
                  en: "\"Downloaded to your library\" notice UI",
                  ko: "\"보관함에 작품을 다운로드했어요\" 안내 UI",
                },
                {
                  en: "\"Stickers from a creator you use often\" recommendation toast UI",
                  ko: "\"자주 쓰는 작가님의 스티커도 있어요\" 추천 토스트 UI",
                },
              ],
            },
            {
              who: { en: "Personal review", ko: "개인적 리뷰" },
              headline: {
                en: "Regret at not accounting for the many variables that affect the metrics",
                ko: "지표에 영향을 주는 다양한 변수를 파악하지 못한 아쉬움",
              },
              blocks: [
                {
                  label: { en: "What I learned", ko: "배운 점" },
                  text: {
                    en: "To prove causality between the solution and the outcome, I learned I need to control for or isolate other variables affecting revisit rate up front. With marketing, notifications, and other factors all in play, it's hard to claim the UX improvement alone was responsible.",
                    ko: "솔루션과 성과의 인과관계를 증명하려면, 재방문율에 영향을 주는 다른 변수들을 사전에 통제하거나 분리해야 함을 배웠습니다. 마케팅과 알림 등 다양한 요인들이 개입해 UX 개선의 단독 기여도를 주장하기 어렵습니다.",
                  },
                },
                {
                  label: { en: "Principle for next time", ko: "다음 프로젝트 원칙" },
                  text: {
                    en: "Right after launch, I'll split new-feature users and non-users into cohorts to compare revisit rates. I'll make it a principle to design the measurement plan alongside the solution itself.",
                    ko: "출시 직후 신규 기능 사용자와 미사용자를 코호트로 분리하여 재방문율을 비교할 것입니다. 솔루션 설계와 성과 측정 방식을 함께 기획하는 것을 원칙으로 삼겠습니다.",
                  },
                },
              ],
            },
          ],
        },
      ],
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
