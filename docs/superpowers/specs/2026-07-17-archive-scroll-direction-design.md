# 아카이브 섹션 스크롤 방향 반전 애니메이션

## 배경

홈페이지의 "02 아카이브" 섹션(`FeatureTimeline.tsx`, 초록 배경 `#28775c`)은 스크롤에 따라 연도별 콘텐츠(2024 → 2023 → 2022 → 2021)를 전환해서 보여준다. 현재는 스크롤 방향과 무관하게 항상 같은 애니메이션(새 콘텐츠는 아래에서 위로 등장, 기존 콘텐츠는 위로 사라지며 퇴장)만 재생한다. 그 결과 사용자가 위로 스크롤해 최신 연도로 되돌아갈 때도 콘텐츠가 계속 위로 빠져나가는 것처럼 보여 부자연스럽다.

## 요구사항

- 아래로 스크롤(정방향, 연도가 최신 → 과거로 진행)할 때: 기존 동작 유지 — 새 콘텐츠는 아래에서 등장, 기존 콘텐츠는 위로 퇴장.
- 위로 스크롤(역방향, 연도가 과거 → 최신으로 되돌아감)할 때: 애니메이션을 반전 — 새 콘텐츠는 위에서 내려오며 등장, 기존 콘텐츠는 아래로 퇴장.
- 연도별 `activeIndex` 계산 로직(스크롤 진행률 → 인덱스 매핑, clamp)은 변경하지 않는다.

## 설계

`FeatureTimeline.tsx`의 `useMotionValueEvent(scrollYProgress, "change", ...)` 콜백에서:

1. 새로 계산된 `index`를 기존 `activeIndex`와 비교해 스크롤 방향을 판단한다.
   - `index > activeIndex` → `direction = 1` (정방향, 아래로 스크롤)
   - `index < activeIndex` → `direction = -1` (역방향, 위로 스크롤)
   - 값이 같으면 기존 `direction`을 유지한다.
2. `direction`을 별도 state(또는 ref + state)로 저장한다.

`AnimatePresence`에 `custom={direction}`을 전달하고, `motion.div`의 `initial`/`exit`을 `direction`을 인자로 받는 함수형 variant로 변경한다:

```ts
const variants = {
  enter: (direction: number) => ({ opacity: 0, y: direction > 0 ? 80 : -80, scale: 0.96 }),
  center: { opacity: 1, y: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, y: direction > 0 ? -80 : 80, scale: 0.98 }),
};
```

- `animate` 상태(`center`)는 방향과 무관하게 동일.
- `transition`(duration, easing)은 기존 값 유지.

## 가장자리 케이스

- 마운트 직후 `direction`의 초기값은 `1`(정방향)로 두어, 최초 진입 애니메이션은 현재와 동일하게 유지된다.
- `activeIndex`가 바뀌지 않는 스크롤(같은 연도 구간 내 미세 스크롤)에서는 기존과 동일하게 리렌더가 발생하지 않는다(현재 `setActiveIndex`가 값이 같으면 갱신하지 않는 로직 유지).

## 범위 밖

- 다른 섹션의 스크롤 인터랙션은 변경하지 않는다.
- 연도 데이터, 레이아웃, 콘텐츠 자체는 변경하지 않는다.
