# Nav 구조 개편 — Project / Play / Archive / About Me

## 배경

기존 nav(`Work / Project / Archive / About Me`)는 하나의 긴 홈페이지(`/`) 안의 섹션으로 앵커 이동하는 구조였다. 요청에 따라 nav 4개 항목(`Project / Play / Archive / About Me`)이 모두 독립된 페이지로 이동하는 구조로 바뀐다. 이는 라벨 변경이 아니라 정보구조(IA) 개편이다.

## 범위

이 spec은 **라우팅/구조 개편**만 다룬다:
- 네비바 라벨·순서·링크 변경
- 홈페이지(`/`) 정리
- `/play`, `/archive`, `/about` 페이지 뼈대(스캐폴드) 생성 — 톤은 사이트와 맞추되 콘텐츠는 플레이스홀더
- 기존 콘텐츠의 이관/삭제

**범위 밖 (후속 별도 브레인스토밍)**:
- Play 페이지의 실제 "자유롭고 재미있는" 레이아웃 디자인
- Archive 페이지의 실제 북마크/관심사 큐레이션 UI·데이터 모델
- About Me 페이지의 실제 자기소개 콘텐츠

## 1. 네비바 (`Navbar.tsx`, `content.ts`)

`NAV_LINKS` 순서 및 링크:

| 라벨 (ko/en) | 기존 href | 신규 href |
|---|---|---|
| Project / 프로젝트 | `#project` | `/projects` |
| Play / 플레이 | (신규, 기존 `Work` 대체) | `/play` |
| Archive / 아카이브 | `#archive` | `/archive` |
| About Me / 소개 | `#about` | `/about` |

- 기존 `Work / 작업` 라벨은 제거된다 (Play가 자리를 대체하되 콘텐츠는 다름).
- Eng/한글 토글은 순서상 마지막, 동작 변경 없음.
- 모바일 메뉴도 동일한 링크 세트를 사용 (기존 구조 유지).
- 클릭 시 앵커 스크롤이 아닌 실제 페이지 이동이므로 `<a href="#...">` → Next.js `Link`로 교체.

## 2. 홈페이지 (`/`, `page.tsx`)

`Hero`만 남긴다. 제거되는 것: `WorkCategories`, `ProjectCaseStudy` 반복 렌더, `FeatureTimeline`, `ProjectGrid`, `ProjectDeepDive`, `Testimonials`.

`id="work"` 래퍼 div는 의미가 없어지므로 제거.

## 3. 콘텐츠 이관/삭제 매핑

| 기존 컴포넌트 | 처리 | 비고 |
|---|---|---|
| `ProjectCaseStudy` | **삭제** | 링크 대상(`/projects/[id]`)에 이미 전용 상세 페이지(`ProjectDetailContent`)가 있어 완전히 중복 |
| `WorkCategories` | **`/projects` 페이지로 이관** | 카테고리 필터 링크 행을 그리드 상단에 배치. `/category/[slug]` 라우트는 그대로 유지 |
| `FeatureTimeline` + `ArchiveScrollIndicator` | **삭제** | 연도별 타임라인 컨셉 자체가 폐기. 새 `/archive`는 다른 개념(저장한 이미지/글/아티클) |
| `/archive/[slug]` 라우트 + `lib/archive.ts`(기존) | **삭제 후 재정의** | 새 `/archive` 데이터 모델로 교체 |
| `ProjectDeepDive` | **삭제, `METHOD_COLUMNS`만 `/about`로 이관** | 배너/프로젝트 스포트라이트 부분은 폐기, 방법론 리스트만 자기소개에 어울려 재사용 |
| `Testimonials` | **`/about` 페이지로 이관** | 개인 브랜딩 내러티브로 자기소개 페이지에 더 적합 |

`PROJECTS` 데이터(`lib/projects.ts`)는 `/projects`, `/projects/[id]`, `/category/[slug]`에서 계속 쓰이므로 그대로 유지.

## 4. 신규 페이지 스캐폴드

### `/projects` (기존 페이지 확장)
- 공유 컴포넌트 `ProjectListPageContent.tsx`에 카테고리 필터 링크 행을 추가 (`WorkCategories`의 마크업 이관). `/category/[slug]`도 같은 컴포넌트를 쓰므로 두 라우트 모두에서 필터 행이 보임 — 카테고리 페이지 안에서도 다른 카테고리로 바로 전환 가능해지는 부수 효과이며 의도한 동작
- "Back to work" 링크 문구는 더 이상 맞지 않으므로 "Back to home"/"홈으로 돌아가기"로 수정 (href는 `/` 그대로)

### `/play` (신규)
- `lib/play.ts` 신설: 플레이스홀더 엔트리 2~3개 (title/description bilingual), 기존 `PROJECTS`/`ARCHIVE_ENTRIES` placeholder 주석 컨벤션 따름
- 페이지는 심플한 리스트/카드 스캐폴드로 시작 (자유로운 레이아웃은 후속 spec)
- nav에서 진입 가능하도록 라우트만 실제로 동작

### `/archive` (신규, 기존 개념 대체)
- `lib/archive.ts` 재작성: 저장 아이템(이미지/글/아티클 + 메모) 구조로 placeholder 엔트리
- "본인만 등록 가능, 타인은 열람만"은 로그인 시스템이 아니라 — 이 사이트가 정적 콘텐츠이므로 코드로 직접 편집하는 방식 그대로 유지 (별도 인증 불필요)
- 페이지는 심플한 리스트 스캐폴드로 시작

### `/about` (신규)
- 소개 카피 placeholder
- `METHOD_COLUMNS` (기존 방법론 리스트) 이관
- `Testimonials` 컴포넌트 이관 (컴포넌트 자체는 그대로 재사용, import 위치만 변경)

## 5. 삭제 대상 파일 정리

- `src/components/ProjectCaseStudy.tsx`
- `src/components/FeatureTimeline.tsx`
- `src/components/ArchiveScrollIndicator.tsx`
- `src/components/ProjectDeepDive.tsx`
- `src/components/ProjectGrid.tsx` — 홈에서 제거되면 다른 사용처 없음. `/projects`가 이미 동일 목적의 전체 목록 페이지로 존재
- `src/components/WorkCategories.tsx` — 마크업은 `ProjectListPageContent.tsx`로 이관되므로 원본 컴포넌트는 중복
- `src/app/archive/` (기존 `[slug]` 라우트 전체) — `/archive`는 신규 페이지로 재생성

`content.ts` 상수 정리 (사용처 확인 완료):
- 삭제: `ARCHIVE_TIMELINE` (FeatureTimeline 전용), `PROJECT_DEEP_DIVE`의 `eyebrowPrefix`/`heading`/`visualPlaceholder` (ProjectDeepDive 전용)
- 유지: `PROJECT_CASE_STUDY` — `ProjectCaseStudy.tsx`는 삭제되지만 `bannerPlaceholder`/`problemLabel`/`solutionLabel`/`backToProjects` 필드는 `ProjectCard.tsx`와 `ProjectDetailContent.tsx`(둘 다 계속 사용됨)가 참조하므로 상수 자체는 남긴다
- 유지: `PROJECT_GRID` — `ProjectGrid.tsx`는 삭제되지만 `viewCaseStudy` 필드는 `ProjectCard.tsx`(계속 사용됨, `/projects`·`/category` 등에서 재사용)가 참조하므로 상수 자체는 남긴다
- 유지 + 이관: `METHOD_COLUMNS` (독립 export, `/about`에서 계속 사용), `TESTIMONIALS`/`TESTIMONIAL_ITEMS` (`/about`으로 이관)
- 변경 없음: `HERO`, `ALL_PROJECTS`, `FOOTER`, `SOCIAL_LINKS`, `NAV_LINKS`(내용만 개편, §1 참조)

## 6. 검증

- `npm run lint`, `npm run build`
- 브라우저에서 nav 4개 버튼 클릭 → 각 페이지 정상 이동 확인
- 홈페이지가 Hero만 보이는지 확인
- `/projects`에 카테고리 필터가 정상 동작하는지 확인
- `/about`에 Testimonials·방법론 리스트가 정상 렌더되는지 확인
