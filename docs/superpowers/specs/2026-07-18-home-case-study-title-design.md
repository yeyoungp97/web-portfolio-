# 홈 화면 프로젝트 케이스 스터디 제목 추가

## 배경

홈 화면(`src/app/page.tsx`)의 각 프로젝트 케이스 스터디 섹션을 렌더링하는 [ProjectCaseStudy.tsx](/Users/young/Documents/coding/web%20portfolio/src/components/ProjectCaseStudy.tsx)는 배너 플레이스홀더 박스 다음 바로 문제/해결(00 문제/01 해결) 그리드로 이어져, 프로젝트 제목이 어디에도 보이지 않는다. (상세 페이지인 `ProjectDetailContent.tsx`는 배너 위에 뒤로가기 링크 + 번호 + `<h1>` 제목이 이미 있어 이번 변경 대상이 아니다.)

## 변경 사항

[ProjectCaseStudy.tsx:14-20](/Users/young/Documents/coding/web%20portfolio/src/components/ProjectCaseStudy.tsx#L14-L20)의 배너 `<div>`와 문제/해결 그리드 `<div>` 사이에 프로젝트 제목 `<h2>`를 추가한다.

- 텍스트 스타일: `text-h2 font-semibold font-sans text-content-primary text-balance`
- 배너 → 제목 간격: `mt-10`
- 제목 → 문제/해결 그리드 간격: 기존 `mt-16` → `mt-10`으로 변경 (제목이 그리드의 헤더 역할을 하도록 배너-제목 간격과 균형을 맞춤)
- 표시 내용: `{t(project.title)}` (기존 배너 안내 문구에 쓰이는 것과 동일한 title 필드)

## 범위 밖

- `ProjectDetailContent.tsx`(개별 프로젝트 상세 페이지)는 변경하지 않음 — 이미 배너 위에 제목이 있고, 사용자가 기존 유지를 원함
- `project.number`는 추가하지 않음 — 상세 페이지 전용 요소로 유지

## 검증

- 로컬 브라우저에서 홈 화면의 각 프로젝트 케이스 스터디 섹션을 확인해 배너와 문제/해결 그리드 사이에 제목이 적절한 간격으로 표시되는지 확인
- 여러 프로젝트(01, 02, 03)에서 모두 제목이 올바르게 표시되는지 확인
- 문제/해결 텍스트가 두 줄 이상인 프로젝트에서도 레이아웃이 깨지지 않는지 확인
