# 프로젝트 카드 호버 테두리 색상을 고정값으로 변경

## 배경

직전 작업([[2026-07-18-project-card-hover-border-opacity-design]])에서 `ProjectCard` 호버 테두리를 `hover:border-content-primary/50`(토큰 `content-primary` #1a1a1a에 50% 투명도)로 바꿨다. 이번엔 투명도 기반이 아니라 고정 색상값 `#B9B9B9`로 직접 지정한다.

기존 디자인 토큰(`content-primary` #1a1a1a, `border` #1a1a1a1a 등) 중 `#B9B9B9`와 일치하는 값이 없어, 이 한 곳에만 쓰이는 일회성 값이므로 새 토큰을 추가하지 않고 Tailwind arbitrary value(`hover:border-[#B9B9B9]`)로 직접 지정하기로 한다.

## 변경 범위

- 파일: `src/components/ProjectCard.tsx`
- 변경: `hover:border-content-primary/50` → `hover:border-[#B9B9B9]`
- `ProjectCard`는 홈 화면 그리드, `/projects` 전체 목록, `/category/[category]` 분야별 목록에서 공용으로 쓰이므로 이 한 곳 수정으로 세 화면 모두에 반영된다.

## 범위 밖

- 카드 그림자(`hover:shadow-card-hover`), 배경, 텍스트 등 다른 호버 효과는 변경하지 않는다.
- 새 디자인 토큰(`globals.css`)을 추가하지 않는다 — 재사용 계획이 생기면 그때 토큰화한다.

## 검증

- 개발 서버 렌더링 결과(`curl`)로 홈/`/projects`/`/category/<slug>` 세 화면 모두에서 클래스가 반영됐는지 확인한다.
- 최종 색감 확인은 사용자가 실제 브라우저에서 눈으로 확인한다 (이 환경엔 스크린샷 도구 없음).
