# "전체 프로젝트 보기" 버튼 + 전체 프로젝트 페이지 설계

## 배경

홈 화면의 "03. 선정 작업"(`ProjectGrid`, id="project") 섹션에 전체 프로젝트를 보러 갈 수 있는 버튼을 추가한다. 현재 `ProjectGrid`는 `PROJECTS` 배열 전체(현재 3개, 플레이스홀더 데이터)를 이미 다 보여주고 있어 "전체 프로젝트"를 볼 수 있는 별도 목적지가 없었다.

**결정된 방향**: 홈의 `ProjectGrid`는 지금처럼 `PROJECTS` 전체를 계속 보여주는 "선정 작업" 섹션으로 유지하고, 새로 만드는 `/projects` 페이지가 향후 프로젝트가 늘어났을 때의 "전체 목록" 역할을 맡는다. 지금은 두 곳이 동일한 3개 항목을 보여주지만, 실제 케이스 스터디가 추가되는 M4 이후에도 홈 섹션 구조를 바꿀 필요 없이 자연스럽게 확장되는 구조를 미리 마련한다.

## 범위

- `src/components/CategoryPageContent.tsx` → `src/components/ProjectListPageContent.tsx`로 이름 변경 및 일반화(카테고리 전용 → 범용 프로젝트 목록 페이지 컴포넌트).
- `src/app/category/[category]/page.tsx` — 위 컴포넌트를 새 prop 이름으로 호출하도록 수정(동작 변화 없음).
- `src/app/projects/page.tsx` — 신규 라우트, `PROJECTS` 전체를 나열.
- `src/components/ProjectGrid.tsx` — "전체 프로젝트 보기" 버튼 추가.
- `src/lib/content.ts` — 관련 카피 추가/일반화.

## 1. 컴포넌트 일반화: `ProjectListPageContent`

기존 `CategoryPageContent`는 `category: Category`를 받아 `category.label`을 제목으로 쓴다. `/category/[category]`와 `/projects` 두 라우트가 "뒤로가기 링크 + 제목 + 프로젝트 그리드 + 빈 상태" 구조를 그대로 공유하므로, prop을 `heading: Bilingual`로 일반화해 두 라우트가 같은 컴포넌트를 쓴다.

```tsx
export default function ProjectListPageContent({
  heading,
  projects,
}: {
  heading: Bilingual;
  projects: Project[];
}) {
  // ...
  <h1 ...>{t(heading)}</h1>
  // ...
}
```

빈 상태 문구도 카테고리 한정 표현("아직 이 분류에 등록된 프로젝트가 없습니다")에서 범용 표현("아직 등록된 프로젝트가 없습니다")으로 바꿔 두 라우트 모두에 자연스럽게 맞도록 한다.

`/category/[category]/page.tsx`는 `<ProjectListPageContent heading={category.label} projects={projects} />`로 호출부만 바뀐다 — 시각적 동작은 기존과 동일하게 유지된다.

## 2. 새 라우트 `/projects`

`src/app/projects/page.tsx`: `PROJECTS` 전체와 "전체 프로젝트" 제목을 `ProjectListPageContent`에 전달하는 서버 컴포넌트. 동적 세그먼트가 없는 정적 페이지라 `generateStaticParams`가 필요 없다.

## 3. 홈 버튼

`ProjectGrid.tsx`의 eyebrow/heading 블록과 같은 행, 우측에 텍스트 링크 버튼을 추가한다. `CategoryPageContent`의 "작업으로 돌아가기" 링크(`ArrowLeft` 아이콘 + `text-body font-semibold text-content-secondary hover:text-content-primary`)와 톤을 맞추되, 방향은 진입을 뜻하는 `ArrowRight`로 바꾼다. `/projects`로 이동하는 Next.js `Link`.

## 4. 카피 추가 (`src/lib/content.ts`)

- `PROJECT_GRID.viewAllProjects`: `{ en: "View all projects", ko: "전체 프로젝트 보기" }`
- 전체 프로젝트 페이지 제목(새 상수, 예: `ALL_PROJECTS.heading`): `{ en: "All projects", ko: "전체 프로젝트" }`
- `ProjectListPageContent`의 빈 상태 문구를 범용 표현으로 일반화.

## 에러 처리 / 엣지 케이스

- `PROJECTS`가 비어 있는 극단적 상황(현재는 발생하지 않음)에도 `ProjectListPageContent`의 빈 상태 분기가 이미 처리하므로 `/projects` 페이지에서도 동일하게 동작한다.
- 기존 `/category/[category]` 라우트의 `generateStaticParams`, `notFound()` 처리 등은 변경하지 않는다.

## 테스트 관점

- 홈 "03. 선정 작업" 섹션에서 "전체 프로젝트 보기" 버튼 클릭 시 `/projects`로 이동하고, `PROJECTS` 전체가 보이는지.
- `/category/ux-design` 등 기존 카테고리 페이지가 이전과 동일하게 렌더링되는지(제목이 카테고리명으로 정확히 나오는지) — 회귀 확인.
- 두 페이지 모두 "작업으로 돌아가기" 링크가 홈으로 정상 이동하는지.
