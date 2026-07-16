# 새로고침 시 최상단 스크롤 설계

## 배경

`http://localhost:3000` 사이트를 열거나 새로고침할 때, 브라우저가 이전 스크롤 위치를 복원해 최상단이 아닌 곳에서 시작되는 문제를 개선한다.

사용자와 확인한 재현 시나리오/요구사항:

1. 새로고침(F5)했을 때 → 항상 최상단에서 시작해야 한다.
2. 다른 페이지에서 홈(또는 다른 페이지)으로 돌아올 때 → 이미 Next.js App Router가 기본으로 처리 중(링크 클릭으로 새 페이지 진입 시 자동으로 최상단 스크롤). 별도 조치 불필요.
3. 브라우저 뒤로가기/앞으로가기 → 기존 동작(이전 스크롤 위치 복원) 그대로 유지해야 한다. 이 부분은 건드리지 않는다.
4. 적용 범위: 홈 페이지뿐 아니라 사이트 전체(프로젝트, 카테고리, 아카이브 등 모든 페이지)에 동일하게 적용한다.

## 범위

- 루트 레이아웃(`src/app/layout.tsx`)에 마운트되는 클라이언트 컴포넌트를 하나 신규 추가한다.
- 다른 페이지/컴포넌트의 스크롤 관련 로직(아카이브의 `useScroll` 기반 scroll story 등)은 건드리지 않는다.
- `history.scrollRestoration` 값 자체는 변경하지 않는다(기본값 `auto` 유지) — 뒤로/앞으로가기 시 브라우저 및 Next.js의 기존 스크롤 복원 동작을 그대로 보존하기 위함.

## 구현 방향

새 클라이언트 컴포넌트 `src/components/ScrollToTopOnReload.tsx`를 추가하고 `src/app/layout.tsx`의 `<body>` 안(예: `<Navbar />` 앞)에 마운트한다.

컴포넌트 로직:

```tsx
"use client";

import { useEffect } from "react";

export default function ScrollToTopOnReload() {
  useEffect(() => {
    const [entry] = performance.getEntriesByType("navigation");
    const navEntry = entry as PerformanceNavigationTiming | undefined;

    if (navEntry?.type === "reload") {
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}
```

- `PerformanceNavigationTiming.type`이 `"reload"`일 때만 `window.scrollTo(0, 0)`을 호출한다. `"navigate"`(첫 진입/링크 클릭 등)나 `"back_forward"`(뒤로/앞으로가기) 타입에는 아무 동작도 하지 않는다.
- 루트 레이아웃에 한 번만 마운트되므로 모든 라우트(홈, `/projects`, `/category/[category]`, `/archive`, `/archive/[slug]`)에 공통 적용된다.

## 알려진 트레이드오프

- 브라우저의 네이티브 스크롤 복원은 우리 React 코드가 실행되기 전(페이지 로드 초기)에 이미 이전 위치로 스크롤을 옮겨 놓을 수 있다. 이 컴포넌트의 `useEffect`는 그 이후에 실행되므로, 새로고침 직후 아주 짧게(수십 ms) 이전 위치가 보였다가 최상단으로 이동하는 미세한 깜빡임이 있을 수 있다.
- 이를 완전히 없애려면 `history.scrollRestoration = "manual"`로 바꾸고 뒤로/앞으로가기 복원까지 직접 구현해야 하는데, 이는 요구사항(새로고침만 최상단, 뒤/앞은 기존 유지) 대비 과도한 복잡도이므로 채택하지 않는다.

## 에러 처리 / 엣지 케이스

- `performance.getEntriesByType("navigation")`이 빈 배열을 반환하는 구형 브라우저 환경에서는 `navEntry`가 `undefined`가 되어 아무 동작도 하지 않는다(기존 브라우저 기본 동작 그대로) — 크래시 없이 안전하게 무시된다.
- 서버 사이드 렌더링 시점에는 `window`/`performance`에 접근하지 않도록 `useEffect` 내부(클라이언트 전용 실행 시점)에서만 호출한다.

## 테스트 관점

- 아무 페이지에서나 스크롤을 내린 뒤 새로고침(F5) → 최상단에서 시작하는지 육안 확인.
- 홈 → 프로젝트 상세로 이동(링크 클릭) → 최상단에서 시작하는지 확인(기존 Next.js 동작이 유지되는지).
- 프로젝트 상세에서 스크롤을 내린 뒤 브라우저 뒤로가기로 홈에 돌아왔을 때 → 이전에 보던 홈 스크롤 위치가 유지되는지 확인.
- 이 항목은 실제 브라우저(사용자가 사용 중인 브라우저)에서 직접 확인이 필요하다 — 에이전트 환경에는 헤드리스 브라우저 도구가 없어 curl/HTTP 상태 코드로는 스크롤 동작 자체를 검증할 수 없다.
