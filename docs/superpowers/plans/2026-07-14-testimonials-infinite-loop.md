# Testimonials 무한 루프 & 스타일 개편 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/components/Testimonials.tsx` 하나를 수정해 (1) 첫 카드가 항상 화면 좌측 마진에 스냅되고, (2) 인용문 행간이 넓어지고, (3) 카드를 드래그해 좌우로 계속 스크롤하면 4개 카드가 끊김 없이 무한 반복되도록 만든다.

**Architecture:** `TESTIMONIAL_ITEMS`(4개)를 3세트([이전][현재][다음])로 렌더링하고, 각 카드에 콜백 ref를 달아 세트 경계 위치를 실측한다. 마운트 시 `scrollIntoView`로 가운데 세트의 시작 카드에 정렬시키고(브라우저가 `scroll-padding-inline-start` 규칙을 그대로 적용해 마진 정렬이 저절로 맞음), `scroll` 이벤트에서 스크롤 위치가 세트 경계를 절반 이상 넘으면 애니메이션 없이 `scrollLeft`를 한 세트 너비만큼 되돌려 무한 루프처럼 보이게 한다. 세트 너비(`step`)는 스크롤할 때마다 실제 DOM `offsetLeft` 차이로 다시 계산하므로 리사이즈에도 별도 리스너 없이 자연히 대응한다.

**Tech Stack:** Next.js 16 (App Router, Client Component), React 19, Tailwind CSS v4 (scroll-snap 유틸리티: `scroll-pl-*`, `snap-x`, `snap-start`). 프로젝트에 자동화 테스트 프레임워크가 구성되어 있지 않으므로(TDD용 jest/vitest/playwright 없음), 이 계획은 자동화 테스트 작성 대신 `npm run lint`, `next build` 타입 체크, 그리고 개발 서버 기반 수동/시각 확인으로 각 단계를 검증한다. 새 테스트 프레임워크 도입은 이 작업의 범위 밖(YAGNI)이다.

---

### Task 1: 첫 카드 좌측 마진 정렬 (scroll-padding)

**Files:**
- Modify: `src/components/Testimonials.tsx`

- [ ] **Step 1: 스크롤 트랙의 패딩을 `scroll-padding`으로 교체**

`src/components/Testimonials.tsx`의 스크롤 트랙 `<div>`에서 아래처럼 변경한다.

변경 전:
```tsx
<div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:px-20 [&::-webkit-scrollbar]:hidden">
```

변경 후:
```tsx
<div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-6 pb-4 md:scroll-pl-20 [&::-webkit-scrollbar]:hidden">
```

(`px-6 md:px-20` 제거, `scroll-pl-6 md:scroll-pl-20` 추가. 이 시점에는 아직 카드가 1세트뿐이라 `px` 제거로 카드가 화면 끝까지 붙어 보일 수 있음 — Task 3에서 3세트 렌더링과 `scrollIntoView` 정렬이 들어가면 다시 마진에 맞게 정렬된다. 중간 상태를 커밋하지 않도록 Task 1~4를 하나의 커밋으로 묶는다.)

- [ ] **Step 2: 다음 태스크로 계속 진행 (아직 커밋하지 않음)**

이 변경은 Task 4까지 끝난 뒤 한 번에 커밋한다 (아래 Task 4 Step 참고). 지금 단계에서 `next dev`가 정상 컴파일되는지만 확인한다.

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200` (dev 서버가 이미 떠 있지 않다면 `npm run dev`를 백그라운드로 먼저 실행)

---

### Task 2: 인용문 행간 넓히기

**Files:**
- Modify: `src/components/Testimonials.tsx`

- [ ] **Step 1: 인용문 `<p>`에 `leading-relaxed` 추가**

변경 전:
```tsx
<p className="text-h3 font-semibold font-sans text-content-primary text-balance">
  {t(item.quote)}
</p>
```

변경 후:
```tsx
<p className="text-h3 font-semibold font-sans leading-relaxed text-content-primary text-balance">
  {t(item.quote)}
</p>
```

(`text-h3` 토큰의 기본 `line-height: 1.3`을 `leading-relaxed`(1.625)로 오버라이드. Tailwind는 같은 유틸리티 레이어 안에서 나중에 선언된 클래스가 우선하므로, 소스에 `leading-relaxed`를 `text-h3` 뒤에 쓰면 `line-height`는 1.625가 적용된다.)

- [ ] **Step 2: 컴파일 확인**

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

---

### Task 3: 카드 3세트 렌더링 + 위치 측정용 ref

**Files:**
- Modify: `src/components/Testimonials.tsx`

- [ ] **Step 1: import 및 상수, ref 추가**

파일 상단 import를 아래로 교체:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n";
import { TESTIMONIALS, TESTIMONIAL_ITEMS } from "@/lib/content";

const SET_COUNT = 3;
const MIDDLE_SET = 1;
const ITEM_COUNT = TESTIMONIAL_ITEMS.length;
```

컴포넌트 본문 최상단(`const { t } = useLanguage();` 다음 줄)에 ref 선언 추가:

```tsx
export default function Testimonials() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
```

- [ ] **Step 2: 스크롤 트랙에 `ref` 연결, 카드를 3세트로 렌더링**

기존:
```tsx
        <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-6 pb-4 md:scroll-pl-20 [&::-webkit-scrollbar]:hidden">
          {TESTIMONIAL_ITEMS.map((item, index) => (
            <div
              key={index}
              className="flex w-80 shrink-0 snap-start flex-col justify-between rounded-card bg-surface-secondary/50 p-8 md:w-96"
            >
              <p className="text-h3 font-semibold font-sans leading-relaxed text-content-primary text-balance">
                {t(item.quote)}
              </p>
              <p className="mt-8 text-xs font-semibold text-content-secondary">
                {t(item.attribution)}
              </p>
            </div>
          ))}
        </div>
```

변경 후:
```tsx
        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-6 pb-4 md:scroll-pl-20 [&::-webkit-scrollbar]:hidden"
        >
          {Array.from({ length: SET_COUNT }).map((_, setIndex) =>
            TESTIMONIAL_ITEMS.map((item, itemIndex) => (
              <div
                key={`${setIndex}-${itemIndex}`}
                ref={(el) => {
                  cardRefs.current[setIndex * ITEM_COUNT + itemIndex] = el;
                }}
                className="flex w-80 shrink-0 snap-start flex-col justify-between rounded-card bg-surface-secondary/50 p-8 md:w-96"
              >
                <p className="text-h3 font-semibold font-sans leading-relaxed text-content-primary text-balance">
                  {t(item.quote)}
                </p>
                <p className="mt-8 text-xs font-semibold text-content-secondary">
                  {t(item.attribution)}
                </p>
              </div>
            )),
          )}
        </div>
```

- [ ] **Step 3: 컴파일 확인 (아직 useEffect 없어 카드가 12개 나열된 상태 그대로 보임 — 정상)**

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

---

### Task 4: 무한 루프 스크롤 로직

**Files:**
- Modify: `src/components/Testimonials.tsx`

- [ ] **Step 1: 초기 정렬 + 스크롤 랩어라운드 `useEffect` 추가**

`cardRefs` 선언 다음 줄에 추가:

```tsx
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const firstCardOfSet = (setIndex: number) => cardRefs.current[setIndex * ITEM_COUNT];

    firstCardOfSet(MIDDLE_SET)?.scrollIntoView({
      inline: "start",
      block: "nearest",
      behavior: "instant",
    });

    const handleScroll = () => {
      const middleStart = firstCardOfSet(MIDDLE_SET)?.offsetLeft;
      const nextStart = firstCardOfSet(MIDDLE_SET + 1)?.offsetLeft;
      if (middleStart === undefined || nextStart === undefined) return;

      const step = nextStart - middleStart;
      if (step <= 0) return;

      if (track.scrollLeft < middleStart - step / 2) {
        track.scrollLeft += step;
      } else if (track.scrollLeft > nextStart - step / 2) {
        track.scrollLeft -= step;
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);
```

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음 (경고 0건, `Testimonials.tsx` 관련 에러 없음)

- [ ] **Step 3: 빌드 타입 체크**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공 (`✓ Compiled successfully` 계열 출력)

- [ ] **Step 4: 개발 서버로 동작 확인**

`npm run dev`가 이미 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

브라우저에서 `http://localhost:3000/#`(홈)로 접속해 Testimonials 섹션까지 스크롤 후:
- 첫 카드 좌측 끝이 다른 섹션들(Hero, ProjectGrid 등)의 좌측 텍스트와 동일한 선에서 시작하는지 육안 확인.
- 인용문 줄 간격이 이전보다 넓어졌는지 육안 확인.
- 카드 영역을 오른쪽으로 계속 드래그/스크롤 — 4개 카드를 넘어서도 카드가 끊기지 않고 계속 나오는지, 점프 시 눈에 띄는 튐이 없는지 확인. 왼쪽 방향도 동일하게 확인.

(자동화 테스트 프레임워크가 프로젝트에 없어 이 상호작용 확인은 수동 브라우저 확인으로 대체한다.)

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/components/Testimonials.tsx -m "feat(testimonials): 무한 루프 스크롤과 마진 정렬, 행간 확대"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 3개 요구사항(마진 정렬 / 행간 / 무한 루프) 모두 Task 1~4에서 다룸. 엣지 케이스(리사이즈)는 `step`을 스크롤마다 실측하는 방식으로 별도 리스너 없이 커버 — 스펙의 "리사이즈 시 재계산" 의도를 만족하되 구현은 더 단순화함(스펙 대비 구현 디테일 변경, 동작은 동일).
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** `trackRef`, `cardRefs`, `SET_COUNT`, `MIDDLE_SET`, `ITEM_COUNT` 네이밍이 Task 3~4에 걸쳐 동일하게 유지됨.
