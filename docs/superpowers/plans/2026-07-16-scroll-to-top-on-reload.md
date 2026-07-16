# 새로고침 시 최상단 스크롤 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 새로고침(F5) 시 모든 페이지가 이전 스크롤 위치가 아닌 최상단에서 시작하도록 한다. 링크 클릭으로 인한 페이지 이동(이미 Next.js가 최상단으로 처리)과 브라우저 뒤로/앞으로가기(기존 위치 복원 유지)는 건드리지 않는다.

**Architecture:** `src/app/layout.tsx`에 마운트되는 신규 클라이언트 컴포넌트 `ScrollToTopOnReload.tsx`를 추가한다. 마운트 시 `performance.getEntriesByType("navigation")`으로 이번 로드가 `"reload"` 타입인지 확인하고, 맞을 때만 `window.scrollTo(0, 0)`을 호출한다. `history.scrollRestoration`은 건드리지 않아 뒤로/앞으로가기의 기존 복원 동작을 그대로 보존한다. 루트 레이아웃 한 곳에만 마운트하므로 사이트의 모든 라우트(홈, `/projects`, `/category/[category]`, `/archive`, `/archive/[slug]`)에 자동 적용된다.

**Tech Stack:** Next.js 16 (Client Component), React 19. 프로젝트에 자동화 테스트 프레임워크가 없으므로(이전 Navbar/Testimonials 작업과 동일한 상황), 각 단계는 `npm run lint` / `npm run build` 타입 체크와 개발 서버 기반 실제 브라우저 확인으로 검증한다.

---

### Task 1: `ScrollToTopOnReload` 컴포넌트 생성

**Files:**
- Create: `src/components/ScrollToTopOnReload.tsx`

- [ ] **Step 1: 컴포넌트 파일 작성**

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

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 3: 빌드 타입 체크**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공 (`PerformanceNavigationTiming`은 표준 DOM lib 타입이라 별도 타입 선언 불필요)

---

### Task 2: 루트 레이아웃에 마운트

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: import 추가**

변경 전:
```tsx
import { LanguageProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
```

변경 후:
```tsx
import { LanguageProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTopOnReload from "@/components/ScrollToTopOnReload";
import "./globals.css";
```

- [ ] **Step 2: `<body>` 안에 컴포넌트 마운트**

변경 전:
```tsx
      <body className="flex min-h-full flex-col font-sans text-content-primary bg-surface-primary">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
```

변경 후:
```tsx
      <body className="flex min-h-full flex-col font-sans text-content-primary bg-surface-primary">
        <ScrollToTopOnReload />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
```

(`LanguageProvider` 내부가 아닌 바깥에 두는 이유: 이 컴포넌트는 언어 상태와 무관하게 항상 동일하게 동작해야 하므로 `LanguageProvider`에 종속시킬 이유가 없다.)

- [ ] **Step 3: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 4: 빌드 타입 체크**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공

- [ ] **Step 5: 개발 서버로 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

실제 브라우저(VSCode 내장 미리보기가 아닌 Chrome/Safari)에서 확인:
- 아무 페이지에서나(예: `/`, `/projects`, `/archive`) 스크롤을 내린 뒤 새로고침(F5/Cmd+R) → 최상단에서 시작하는지.
- 홈에서 프로젝트 상세로 링크 클릭 이동 → 최상단에서 시작하는지(기존 Next.js 동작 유지 확인).
- 프로젝트 상세에서 스크롤을 내린 뒤 브라우저 뒤로가기로 이전 페이지로 돌아왔을 때 → 이전 스크롤 위치가 유지되는지.

(자동화 테스트 프레임워크가 없어 이 시각 확인은 수동 브라우저 확인으로 대체한다. 새로고침 직후 브라우저 네이티브 복원으로 인해 아주 짧은 깜빡임이 있을 수 있음 — 스펙 문서에 명시된 알려진 트레이드오프.)

- [ ] **Step 6: 커밋**

```bash
uv run git-commit src/components/ScrollToTopOnReload.tsx src/app/layout.tsx -m "feat(layout): 새로고침 시 최상단 스크롤 적용"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 핵심 요구사항(새로고침만 최상단, 뒤/앞은 기존 유지, 사이트 전체 적용, 링크 이동은 기존 Next.js 동작에 위임)을 Task 1(로직)·Task 2(전역 마운트)가 모두 다룸. 알려진 깜빡임 트레이드오프는 Task 2 Step 5 검증 항목에 명시.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** 컴포넌트명 `ScrollToTopOnReload`을 import·파일명·커밋 메시지 전체에서 동일하게 사용.
