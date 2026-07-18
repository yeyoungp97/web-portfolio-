# Nav 구조 개편 v2 — 홈 유지, Project/Play/Archive/About Me 페이지 추가

## 배경

2026-07-18에 같은 목표로 한 차례 구현했다가(`docs/superpowers/specs/2026-07-18-nav-restructure-design.md`, `docs/superpowers/plans/2026-07-18-nav-restructure.md`) 되돌렸다. 그 설계는 홈페이지(`/`)를 Hero만 남기고 나머지 섹션을 전부 삭제/이관하는 방식이었는데, 실제 렌더링 결과를 보니 홈에서 사라지는 콘텐츠가 너무 많아 사용자가 원치 않는 결과였다.

이번 v2는 **홈페이지를 전혀 건드리지 않고**, nav 4개 항목만 각각 독립된 페이지로 연결한다. 기존 spec/plan 문서는 참고용으로 남겨두되, 이번 구현은 이 문서를 기준으로 한다.

## 범위

- 네비바 라벨·순서·링크를 실제 라우트로 변경
- `/play`, `/archive`, `/about` 페이지 신규 생성 (콘텐츠는 플레이스홀더, 실제 디자인은 후속 작업)
- `/projects`는 기존 페이지를 그대로 재사용 (변경 없음)

**범위 밖 (변경하지 않음)**:
- 홈페이지(`/`)의 구조·컴포넌트·콘텐츠 — `Hero`, `WorkCategories`, `ProjectCaseStudy` 목록, `FeatureTimeline`(연도별 타임라인 아카이브), `ProjectGrid`, `ProjectDeepDive`, `Testimonials` 전부 지금 그대로 유지
- Play/Archive의 실제 콘텐츠 디자인 (자유로운 레이아웃, 북마크 큐레이션 UI) — 후속 별도 브레인스토밍

## 1. 네비바 (`Navbar.tsx`, `content.ts`)

`NAV_LINKS`를 아래로 교체 (라벨 순서 Project → Play → Archive → About Me, href를 앵커에서 실제 라우트로):

| 라벨 (ko/en) | 기존 href | 신규 href |
|---|---|---|
| Project / 프로젝트 | `#project` | `/projects` |
| Play / 플레이 | (신규, 기존 `Work` 대체) | `/play` |
| Archive / 아카이브 | `#archive` | `/archive` |
| About Me / 소개 | `#about` | `/about` |

- `Work / 작업` 라벨 제거 (Play가 자리를 대체하되 콘텐츠는 무관)
- `<a>` → Next.js `Link`로 교체 (로고, 데스크톱 nav, 모바일 nav 3곳)
- 로고는 `href="#"` → `href="/"`로 변경 (nav가 실제 페이지 이동이므로 로고도 홈으로 실제 이동해야 함)
- Eng/한글 토글은 순서상 마지막, 동작 변경 없음

**홈페이지 컴포넌트는 일절 수정하지 않는다.** `WorkCategories`, `ProjectCaseStudy`, `FeatureTimeline`, `ProjectGrid`, `ProjectDeepDive`, `Testimonials`와 이들이 쓰는 `content.ts`의 `PROJECT_CASE_STUDY`, `ARCHIVE_TIMELINE`, `PROJECT_GRID`, `PROJECT_DEEP_DIVE`, `TESTIMONIALS`, `TESTIMONIAL_ITEMS`는 전부 그대로 둔다. `src/app/page.tsx`도 변경하지 않는다.

## 2. `/projects` — 변경 없음

기존 `ProjectListPageContent` 페이지를 그대로 사용한다. nav의 "Project"가 여기로 연결된다. 카테고리 필터 이관 같은 추가 작업은 하지 않는다 (홈의 `WorkCategories`가 그대로 남아있으므로 마이그레이션 필요 없음).

## 3. `/play` (신규)

- `lib/play.ts` 신설: `PlayEntry = {id, title, description}` (bilingual), placeholder 엔트리 2개, 기존 `PROJECTS`/`ARCHIVE_ENTRIES` placeholder 주석 컨벤션 따름
- `PlayListContent.tsx`: 뒤로가기(`/`) 링크 + 헤딩 + 카드 그리드, 심플한 스캐폴드
- `app/play/page.tsx`: 위 둘을 연결하는 얇은 라우트 파일

## 4. `/archive` (신규 개념, 홈의 기존 Archive 섹션과는 무관)

- `lib/archive.ts` **새 파일**(홈이 쓰는 기존 `lib/archive.ts`의 연도-타임라인 모델과 이름이 충돌하므로 아래 "이름 충돌" 절 참조): `ArchiveEntryType = "image"|"article"|"link"`, `ArchiveEntry = {id, type, title, note}`, placeholder 엔트리 2개
- `ArchiveListContent.tsx`: 뒤로가기(`/`) 링크 + 헤딩 + 타입 라벨이 있는 카드 그리드
- `app/archive/page.tsx`: 얇은 라우트 파일

### 이름 충돌 처리

현재 `src/lib/archive.ts`는 홈의 `FeatureTimeline`이 쓰는 연도별 타임라인 데이터(`ArchiveEntry = {slug, year, title, description}`, `getArchiveEntryBySlug`)이고, `src/app/archive/[slug]/page.tsx` 라우트도 이미 존재한다. 새 "저장 아이템" 개념의 `/archive` 페이지는 **다른 파일 경로**를 써서 기존 것과 절대 겹치지 않게 한다:

- 데이터: `src/lib/savedArchive.ts` (새 파일, `SavedArchiveEntry`/`SAVED_ARCHIVE_ENTRIES`로 명명해 기존 `ArchiveEntry`/`ARCHIVE_ENTRIES`와 타입/변수명 충돌 방지)
- 페이지: `src/app/archive/page.tsx` — Next.js App Router에서 `src/app/archive/page.tsx`(정적 인덱스)와 `src/app/archive/[slug]/page.tsx`(동적 상세)는 같은 디렉터리에 공존 가능하므로 기존 `/archive/[slug]` 라우트와 충돌하지 않는다. `/archive`로 접속하면 새 인덱스 페이지가, `/archive/2024`처럼 접속하면 기존 동적 라우트가 응답한다.

즉 사이트 안에 "Archive"라는 이름이 두 군데서 다른 의미로 쓰이게 된다 — 홈을 스크롤하면 보이는 연도별 타임라인(`/archive/2024` 등 상세 페이지 포함)과, nav를 눌러서 가는 새 저장 아이템 목록(`/archive`). 사용자가 확인 후 동의한 사항.

## 5. `/about` (신규)

- `content.ts`에 `ABOUT_ME` 상수 추가 (`heading`, `intro` bilingual, placeholder 카피)
- `AboutContent.tsx`: 뒤로가기(`/`) 링크 + `ABOUT_ME.heading`/`intro` + **홈에서도 쓰이는** `METHOD_COLUMNS`(방법론 리스트)를 그대로 렌더링 + **홈에서도 쓰이는** `Testimonials` 컴포넌트를 그대로 렌더링. 홈의 `ProjectDeepDive`/`Testimonials` 섹션은 손대지 않는다 — 같은 데이터/컴포넌트를 두 곳(홈, `/about`)에서 각각 import해서 쓰는 것으로, 콘텐츠 중복은 의도된 것이다.
- `app/about/page.tsx`: 얇은 라우트 파일

`content.ts`에서 삭제하는 것은 없다. `ARCHIVE_TIMELINE`, `PROJECT_DEEP_DIVE`, `PROJECT_CASE_STUDY`, `PROJECT_GRID`, `TESTIMONIALS`, `TESTIMONIAL_ITEMS` 전부 홈이 계속 쓰므로 그대로 둔다.

## 6. 검증

- `npm run lint`, `npm run build`
- 빌드 라우트 출력에서 `/`, `/play`, `/archive`, `/about`, `/archive/[slug]`, `/projects`, `/projects/[id]`, `/category/[category]`가 모두 존재하는지 확인 (기존 `/archive/[slug]`가 살아있어야 함 — v1과 달리 이번엔 삭제하지 않음)
- 브라우저에서 홈이 기존과 완전히 동일하게 보이는지 확인 (섹션 개수, 순서, 스타일 전부 그대로)
- nav 4개 버튼 클릭 시 각 신규/기존 페이지로 정상 이동하는지 확인
- `/archive/2024` 같은 기존 상세 페이지가 여전히 정상 동작하는지 확인 (새 `/archive` 인덱스와 공존 확인)
- `/about`에서 방법론 리스트와 Testimonials가 홈과 동일하게 정상 렌더되는지 확인
