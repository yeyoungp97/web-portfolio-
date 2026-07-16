# GNB 방향별 모션 속도 개편 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/components/Navbar.tsx` 하나를 수정해 (1) 아래로 스크롤할 때 GNB 축소 애니메이션을 더 빠르게(0.3초 → 0.15초), (2) 위로 스크롤할 때 최상단까지 가지 않아도 즉시 원래 디자인으로 돌아오게 한다.

**Architecture:** 스크롤 이벤트 핸들러가 마지막 스크롤 위치(`lastY`)를 기억해 방향을 판정하도록 바꾸고(위로 이동 시 즉시 `isScrolled=false`), `isScrolled`에 따라 갈리는 7곳의 `transition-* duration-300` 정적 클래스를 각 삼항식 분기 안으로 옮겨 축소 방향은 `duration-150`, 확장 방향은 `duration-300`을 쓰도록 바꾼다. 상태 관리 구조(`isMenuOpen`, `useLanguage`)나 임계값(`8px`)은 그대로 둔다.

**Tech Stack:** Next.js 16 (Client Component), React 19, Tailwind CSS v4. 프로젝트에 자동화 테스트 프레임워크가 없으므로(이전 Navbar/Testimonials 작업과 동일한 상황), 각 단계는 `npm run lint` / `npm run build` 타입 체크와 개발 서버 기반 실제 브라우저 확인으로 검증한다.

---

### Task 1: 스크롤 방향 감지 로직 교체

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: `useEffect` 스크롤 핸들러를 방향 인지 버전으로 교체**

변경 전:
```tsx
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
```

변경 후:
```tsx
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 8) {
        setIsScrolled(false);
      } else if (currentY < lastY) {
        setIsScrolled(false); // 위로 스크롤: 즉시 원래 크기로 복귀
      } else if (currentY > lastY) {
        setIsScrolled(true); // 아래로 스크롤: 축소
      }
      lastY = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
```

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

---

### Task 2: 방향별 트랜지션 속도 적용

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: 헤더(배경/블러) — `transition-colors`**

변경 전:
```tsx
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-surface-primary/40 backdrop-blur-lg"
          : "bg-surface-primary/80 backdrop-blur-md"
      }`}
    >
```

변경 후:
```tsx
    <header
      className={`sticky top-0 z-50 transition-colors ${
        isScrolled
          ? "duration-150 bg-surface-primary/40 backdrop-blur-lg"
          : "duration-300 bg-surface-primary/80 backdrop-blur-md"
      }`}
    >
```

- [ ] **Step 2: 헤더 내부 컨테이너(상하 여백) — `transition-[padding]`**

변경 전:
```tsx
      <div
        className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] duration-300 md:px-20 ${
          isScrolled ? "py-3" : "py-9"
        }`}
      >
```

변경 후:
```tsx
      <div
        className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] md:px-20 ${
          isScrolled ? "duration-150 py-3" : "duration-300 py-9"
        }`}
      >
```

- [ ] **Step 3: 로고 링크(아이콘-텍스트 간격) — `transition-all`**

변경 전:
```tsx
        <a
          href="#"
          className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all duration-300 ${
            isScrolled ? "gap-0" : "gap-2"
          }`}
        >
```

변경 후:
```tsx
        <a
          href="#"
          className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all ${
            isScrolled ? "duration-150 gap-0" : "duration-300 gap-2"
          }`}
        >
```

- [ ] **Step 4: 로고 옆 "YeYoung Paeng" 텍스트 — `transition-all`**

변경 전:
```tsx
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
              isScrolled ? "max-w-0 opacity-0" : "max-w-[220px] opacity-100"
            }`}
          >
```

변경 후:
```tsx
          <span
            className={`overflow-hidden whitespace-nowrap transition-all ${
              isScrolled
                ? "duration-150 max-w-0 opacity-0"
                : "duration-300 max-w-[220px] opacity-100"
            }`}
          >
```

- [ ] **Step 5: 데스크톱 nav 컨테이너(링크 간 간격) — `transition-all`**

변경 전:
```tsx
        <nav
          className={`hidden items-center transition-all duration-300 md:flex ${
            isScrolled ? "gap-1.5" : "gap-3"
          }`}
        >
```

변경 후:
```tsx
        <nav
          className={`hidden items-center transition-all md:flex ${
            isScrolled ? "duration-150 gap-1.5" : "duration-300 gap-3"
          }`}
        >
```

- [ ] **Step 6: 각 nav 링크(높이/패딩/글자 크기) — `transition-all`**

변경 전:
```tsx
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center justify-center rounded-full border border-border bg-surface-primary font-semibold text-content-primary transition-all duration-300 hover:bg-surface-secondary ${
                isScrolled ? "h-7 px-3 text-xs" : "h-9 px-4 text-nav"
              }`}
            >
```

변경 후:
```tsx
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center justify-center rounded-full border border-border bg-surface-primary font-semibold text-content-primary transition-all hover:bg-surface-secondary ${
                isScrolled ? "duration-150 h-7 px-3 text-xs" : "duration-300 h-9 px-4 text-nav"
              }`}
            >
```

- [ ] **Step 7: 언어 토글 버튼(데스크톱, 패딩/글자 크기) — `transition-all`**

변경 전:
```tsx
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className={`font-semibold text-content-secondary transition-all duration-300 hover:text-content-primary ${
              isScrolled ? "px-1.5 text-xs" : "px-2 text-nav"
            }`}
          >
```

변경 후:
```tsx
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className={`font-semibold text-content-secondary transition-all hover:text-content-primary ${
              isScrolled ? "duration-150 px-1.5 text-xs" : "duration-300 px-2 text-nav"
            }`}
          >
```

(모바일 메뉴의 언어 토글 버튼과 링크 목록은 스크롤 연동 크기 변화가 없으므로 수정하지 않는다.)

- [ ] **Step 8: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 9: 빌드 타입 체크**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공

- [ ] **Step 10: 개발 서버로 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

실제 브라우저(Chrome)에서 `http://localhost:3000/`을 열어:
- 아래로 스크롤 → 헤더가 이전보다 눈에 띄게 빠르게(체감상 절반 속도로) 축소되는지.
- 스크롤을 내린 상태에서 위로 살짝만 스크롤 → 최상단까지 가지 않아도 즉시 원래 크기(로고 텍스트, nav 링크 크기, 헤더 여백 모두)로 돌아오는지.
- 위로 돌아오는 애니메이션 자체가 뚝 끊기지 않고 0.3초 동안 자연스럽게 진행되는지(발동 시점만 빨라졌는지 확인).
- 데스크톱 폭과 모바일 폭(햄버거 메뉴) 모두에서 레이아웃이 깨지지 않는지.

(자동화 테스트 프레임워크가 없어 이 시각 확인은 수동 브라우저 확인으로 대체한다.)

- [ ] **Step 11: 커밋**

```bash
uv run git-commit src/components/Navbar.tsx -m "feat(navbar): 스크롤 방향별 GNB 모션 속도 차등 적용"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 두 요구사항(방향 감지 로직 교체 / 방향별 duration 차등) 모두 Task 1·2에서 다룸. 스펙에 나열된 7개 트랜지션 대상 전부 Task 2 Step 1~7에서 개별 처리.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** `isScrolled ? "duration-150 ..." : "duration-300 ..."` 패턴을 7곳 모두 동일하게 사용. `lastY`/`currentY` 변수명은 스펙 문서 및 과거 `288d5f6` 커밋과 동일하게 유지.
