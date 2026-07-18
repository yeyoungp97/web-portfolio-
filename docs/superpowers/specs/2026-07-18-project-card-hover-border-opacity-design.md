# 프로젝트 카드 호버 테두리 색상 투명도 조정

## 배경

`ProjectCard` 컴포넌트는 홈 화면 프로젝트 그리드(`ProjectGrid.tsx`), 전체 프로젝트 목록 페이지(`/projects`, `ProjectListPageContent.tsx`), 분야별 카테고리 페이지(`/category/[category]`, 역시 `ProjectListPageContent.tsx` 재사용)에서 공용으로 쓰인다.

현재 카드 호버 시 테두리 색상이 `hover:border-content-primary` (`#1a1a1a`, 불투명)로 적용되어 있다. 이 라인 색상을 더 은은하게 만들기 위해 투명도를 50%로 낮춘다.

## 변경 범위

- 파일: `src/components/ProjectCard.tsx`
- 변경: 카드 최상위 `Link`의 클래스에서 `hover:border-content-primary`를 `hover:border-content-primary/50`로 교체
- 테두리 색상 값(`--color-content-primary`) 자체는 변경하지 않는다. Tailwind v4의 opacity modifier(`/50`)만 추가한다.
- `ProjectCard`가 공용 컴포넌트이므로 이 한 곳만 수정하면 다음 화면에 모두 동일하게 반영된다:
  - 홈 화면 프로젝트 그리드
  - `/projects` 전체 프로젝트 목록 페이지
  - `/category/[category]` 분야별 프로젝트 목록 페이지 (예: UX design 등)

## 범위 밖

- 카드 그림자(`hover:shadow-card-hover`), 배경, 텍스트 등 다른 호버 효과는 변경하지 않는다.
- `Footer.tsx`의 `hover:border-content-primary` (버튼 스타일)는 프로젝트 카드가 아니므로 이번 변경 대상이 아니다.

## 검증

- `/projects`, `/category/<임의 슬러그>`, 홈 화면에서 카드에 마우스를 올려 테두리가 기존보다 옅게(50% 투명도) 보이는지 브라우저에서 육안으로 확인한다.
