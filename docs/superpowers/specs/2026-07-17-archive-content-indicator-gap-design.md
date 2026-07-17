# 아카이브 섹션 콘텐츠-인디케이터 간격 확대

## 배경

방금 추가한 아카이브 섹션 스크롤 인디케이터([2026-07-17-archive-scroll-indicator-design.md](2026-07-17-archive-scroll-indicator-design.md))와 연도별 콘텐츠(제목/설명 텍스트) 사이의 최소 간격이 실제 화면에서 너무 좁다는 피드백을 받았다.

## 요구사항

- 콘텐츠 오른쪽 여백과 인디케이터 사이의 최소 간격을 현재(약 18px)의 1.5배(약 27px)로 늘린다.
- 인디케이터 자체의 위치(`right-6`/`md:right-10`)는 변경하지 않는다 — 콘텐츠 쪽 오른쪽 padding만 늘려서 간격을 확보한다.
- 모바일(인디케이터가 숨겨지는 `md` 미만) 레이아웃은 변경하지 않는다.

## 설계

`FeatureTimeline.tsx`의 콘텐츠 wrapper(`mx-auto flex h-full max-w-(--container-page) flex-col px-6 py-24 md:px-20 md:py-36`)에서, `md:px-20`(좌우 대칭 80px)을 `md:pl-20`(80px, 왼쪽 유지) + `md:pr-[89px]`(오른쪽만 89px, +9px)로 분리한다.

계산 근거: 현재 콘텐츠 오른쪽 padding 80px, 인디케이터 왼쪽 가장자리는 뷰포트 오른쪽 끝에서 `md:right-10`(40px) + 인디케이터 너비(22px) = 62px 지점. 최소 간격 = 80 - 62 = 18px. 목표(1.5배) = 27px → 필요한 오른쪽 padding = 62 + 27 = 89px.

## 범위 밖

- 인디케이터 자체의 위치/크기는 변경하지 않는다.
- 모바일 패딩은 변경하지 않는다.
