# 프로젝트 목록 카드 — 썸네일/제목 강조 설계

## 배경

`/projects` (전체 프로젝트 목록) 페이지의 `ProjectCard`에는 현재 이미지가 전혀 없다. 카테고리 라벨(12px) → 제목(12px) → 설명문(11px) → 호버 시 CTA 순으로, 모든 텍스트가 비슷하게 작아 시각적 위계가 없다. 목표는 각 프로젝트 카드에서 **이미지와 제목이 가장 먼저 눈에 들어오도록** 카드를 재구성하는 것이다.

현재 프로젝트 데이터(`src/lib/projects.ts`)는 전부 플레이스홀더 상태이고 실제 썸네일 이미지 파일이 없다. 이번 작업은 플레이스홀더 이미지 박스를 우선 적용하고, 실제 이미지는 추후 교체한다.

## 범위

- `src/components/ProjectCard.tsx` — 카드 구조 재작성
- `src/components/ProjectListPageContent.tsx` — 그리드 컬럼 수 변경

홈페이지의 `ProjectCaseStudy.tsx`(케이스 스터디 배너 블록)는 이번 작업 대상이 아니다. 단, 시각적 톤(플레이스홀더 배너 스타일, 2:1 비율)을 그대로 참조한다.

## 카드 구조

### 컨테이너

- 기존: 카드 전체에 `p-8` 패딩, 텍스트만 존재.
- 변경: 카드 최상위 `<Link>` 요소에 `overflow-hidden`을 추가해 내부 이미지가 카드 모서리(`rounded-card`, 12px)까지 꽉 차게 클리핑되도록 한다. `p-8` 패딩은 하단 텍스트 영역으로 이동한다.

### 상단 — 썸네일 (가장 도드라지는 요소)

- `aspect-[2/1]` 비율의 플레이스홀더 박스. 홈 케이스 스터디 블록(`ProjectCaseStudy.tsx`)과 동일한 시각 톤을 사용:
  - 배경: `bg-surface-secondary`
  - 내용: 가운데 정렬된 텍스트, `PROJECT_CASE_STUDY.bannerPlaceholder` 카피 재사용 (`{title} — 배너 플레이스홀더`)
- 실제 이미지가 준비되면 이 박스를 `<Image>`로 교체하면 되는 구조로 남겨둔다 (이번 작업 범위 아님, 구조만 대비).
- `overflow-hidden` wrapper 안에 위치해 호버 확대 시 카드 밖으로 넘치지 않는다.

### 하단 — 텍스트 영역 (`p-6` 패딩)

1. **카테고리 라벨**: 기존 그대로 유지 — `text-nav`(12px), `font-semibold`, `text-content-secondary`.
2. **제목**: `text-nav`(12px) → `text-h3`(15px)로 확대, `font-semibold`, `text-content-primary`. 이미지 다음으로 가장 강조되는 요소.
3. **설명문(problem 텍스트)**: 완전히 제거.
4. **"View case study" CTA**: 기존 그대로 유지 — 평소엔 `opacity-0`, 호버 시 `group-hover:opacity-100`.

## 그리드 레이아웃 변경

- `ProjectListPageContent.tsx`의 그리드를 `md:grid-cols-3` → `md:grid-cols-2`로 변경.
- 이유: 이미지 비율이 2:1로 넓어지므로 한 줄에 2개씩 배치해야 카드 비율이 자연스럽다.
- `gap-4`, `grid-cols-1`(모바일)은 그대로 유지.

## 호버 인터랙션

- 카드 테두리/그림자 호버: 기존 그대로 유지 — `hover:border-content-primary hover:shadow-card-hover`.
- **이미지 확대 효과 추가**: `group-hover:scale-[1.03]`, `transition-transform duration-400 ease-in-out` (다른 곳과 동일한 트랜지션 값). 이미지를 감싸는 `overflow-hidden` 컨테이너 덕분에 확대되어도 카드 밖으로 삐져나오지 않는다.
- CTA 호버 노출: 기존 그대로 유지.

## 비영향 범위

- `src/lib/projects.ts`의 `Project` 타입에는 이미지 필드를 추가하지 않는다 (플레이스홀더 박스는 데이터가 아닌 UI 요소로 렌더링).
- 다국어 카피(`useLanguage`)는 기존 `PROJECT_CASE_STUDY.bannerPlaceholder`를 재사용하므로 `content.ts`에 새 카피 추가 불필요.
- 프로젝트 상세 페이지(`ProjectDetailContent.tsx`)는 이번 작업과 무관.
