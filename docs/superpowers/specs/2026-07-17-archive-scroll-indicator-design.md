# 아카이브 섹션 오른쪽 스크롤 인디케이터

## 배경

홈페이지의 "02 아카이브" 섹션(`FeatureTimeline.tsx`, 초록 배경)은 스크롤에 따라 연도별 콘텐츠(2024 → 2023 → 2022 → 2021)를 전환한다. 현재는 사용자가 이 섹션 안에서 얼마나 스크롤했는지, 몇 개의 연도가 더 남았는지 시각적으로 알 수 있는 단서가 없다. 참고 이미지(semaloop.com)의 오른쪽 세로 스크롤 인디케이터(알약 + 다이아몬드/점) 스타일을 참고해, 아카이브 섹션 전용 진행 표시를 추가한다.

## 요구사항

- 표시 위치: 아카이브 섹션의 sticky 컨테이너 안, 오른쪽 끝 · 세로 중앙.
- 반응형: `md`(Tailwind 기준) 이상 화면에서만 표시. 그보다 좁은 화면에서는 숨김.
- 구조: `ARCHIVE_ENTRIES` 순서(2024→2021) 그대로 고정된 세로 슬롯 4개.
  - 현재 활성 연도(`activeIndex`)에 해당하는 슬롯 → 알약(캡슐) 모양으로 확장.
  - 나머지 슬롯 → 작은 원(점)으로 축소 표시.
- 마커 움직임: 알약 안의 원형 마커는 현재 연도 구간 내 스크롤 진행률(0~1)에 정확히 비례해 위→아래로 이동한다. 연도가 바뀌는 순간에만 스냅하지 않고, 그 연도 구간 안에서의 세부 스크롤 위치까지 부드럽게 반영한다.
- 상호작용 없음 — 클릭/호버 등 어떤 인터랙션도 없는 순수 표시용 컴포넌트.
- 스타일: 기존 섹션의 반투명 흰색 톤과 통일 — 활성 알약 테두리는 더 진하게(불투명도 높게), 비활성 점은 옅게, 마커 자체는 불투명한 흰색.

## 설계

### 데이터 흐름

`FeatureTimeline.tsx`는 이미 `useScroll`로 얻은 `scrollYProgress`(framer-motion `MotionValue`)와, 그로부터 계산한 `activeIndex`(state)를 갖고 있다. 인디케이터는 이 둘을 그대로 재사용한다:

1. **어느 슬롯이 알약인가** → `activeIndex` (기존 state, 변경 없음).
2. **알약 안 마커의 세로 위치** → `scrollYProgress`에서 파생한 새로운 `MotionValue`. `useTransform(scrollYProgress, (p) => { const scaled = p * ARCHIVE_ENTRIES.length; return scaled - Math.floor(scaled); })`로 "현재 연도 구간 내 진행률(0~1)"을 계산하고, 이를 다시 `useTransform`으로 마커의 픽셀 오프셋에 매핑해 `motion.div`의 `style`에 직접 바인딩한다. 이렇게 하면 매 프레임 React 리렌더 없이 부드럽게 움직인다.

`activeIndex` 계산 로직이나 연도 전환 애니메이션([2026-07-17-archive-scroll-direction-design.md](2026-07-17-archive-scroll-direction-design.md)에서 구현한 방향 반전 포함)은 건드리지 않는다.

### 컴포넌트 구조

새 프레젠테이션 컴포넌트(예: `ArchiveScrollIndicator`)를 `FeatureTimeline.tsx` 내부 sticky 컨테이너 안에 렌더링한다. props로 `entryCount`(고정값, `ARCHIVE_ENTRIES.length`), `activeIndex`, `scrollYProgress`를 받는다. 구현 세부 파일 분리 여부(같은 파일 내 하위 컴포넌트 vs 별도 파일)는 구현 계획 단계에서 결정한다.

### 레이아웃

- 세로로 나열된 4개 슬롯, 슬롯 간 일정한 간격(gap).
- 비활성 슬롯: 작은 원 (지름 ~6px 상당).
- 활성 슬롯: 세로로 긴 알약(캡슐, `rounded-full` 테두리) — 안에 원형 마커가 슬라이드.
- 전체 인디케이터는 `absolute` 포지션으로 sticky 컨테이너의 오른쪽 끝에 붙고, `top-1/2 -translate-y-1/2`로 세로 중앙 정렬.
- `hidden md:flex`로 반응형 처리.

## 범위 밖

- 클릭/호버로 특정 연도로 스크롤 이동하는 기능은 포함하지 않는다.
- 아카이브 섹션 외 다른 섹션에는 적용하지 않는다.
- 연도 데이터, 기존 콘텐츠 전환 애니메이션(방향 반전 포함)은 변경하지 않는다.

## 업데이트: 표시 기준 breakpoint 확장

모바일 레이아웃(비주얼 중앙 정렬 등, [2026-07-17-archive-mobile-visual-center-design.md](2026-07-17-archive-mobile-visual-center-design.md))이 자리잡은 후, 인디케이터를 더 좁은 화면에서도 보여달라는 요청에 따라 표시 기준을 `md`(768px)에서 `460px`로 낮췄다. `hidden md:flex` → `hidden min-[460px]:flex`(위치 오프셋 `md:right-10`은 그대로 유지, 460~767px 구간은 기존 `right-6` 사용).
