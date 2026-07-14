# Navbar 브랜딩/언어토글/헤더높이 개편 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/components/Navbar.tsx` 하나를 수정해 (1) 로고 아이콘을 이니셜 모노그램("YP")으로 교체하고, (2) 언어 토글 버튼이 목적지 언어 대신 현재 언어를 표시하도록 바꾸고, (3) 스크롤 전 헤더 상단 여백을 1.5배로 키운다.

**Architecture:** 세 항목 모두 `Navbar.tsx` 내부의 JSX/클래스 변경으로 끝나는 순수 프레젠테이션 수정이며, 상태 관리(`isMenuOpen`, `isScrolled`, `useLanguage`)나 이벤트 핸들러 로직은 건드리지 않는다. `Gem` 아이콘을 Tailwind `<span>` 배지로 교체하고, 데스크톱/모바일 두 곳에 중복된 언어 토글 조건문을 동일하게 수정하고, 헤더 컨테이너의 `py-6` 클래스만 `py-9`로 바꾼다.

**Tech Stack:** Next.js 16 (Client Component), React 19, Tailwind CSS v4. 프로젝트에 자동화 테스트 프레임워크가 없으므로(이전 Testimonials 작업과 동일한 상황), 각 단계는 `npm run lint` / `npm run build` 타입 체크와 개발 서버 기반 시각 확인으로 검증한다.

---

### Task 1: 로고 아이콘 → 이니셜 모노그램

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: `Gem` import 제거**

변경 전:
```tsx
import { Gem, Menu, X } from "lucide-react";
```

변경 후:
```tsx
import { Menu, X } from "lucide-react";
```

- [ ] **Step 2: 로고 자리의 `<Gem size={20} />`를 이니셜 배지로 교체**

변경 전:
```tsx
        <a
          href="#"
          className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all duration-300 ${
            isScrolled ? "gap-0" : "gap-2"
          }`}
        >
          <Gem size={20} />
          <span
```

변경 후:
```tsx
        <a
          href="#"
          className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all duration-300 ${
            isScrolled ? "gap-0" : "gap-2"
          }`}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-content-primary text-[11px] font-semibold tracking-tight text-content-invert-primary">
            YP
          </span>
          <span
```

(주의: 이 뒤에 이어지는 "YeYoung Paeng" 텍스트를 감싸는 기존 `<span>`은 그대로 둔다 — 같은 태그 이름이라 편집 시 헷갈리지 않도록 앞뒤 문맥으로 구분할 것.)

- [ ] **Step 3: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음 (미사용 `Gem` import로 인한 경고도 없어야 함)

---

### Task 2: 언어 토글 표기를 현재 언어 기준으로 변경

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: 데스크톱 nav의 토글 버튼 텍스트 변경**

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
            {locale === "ko" ? "EN" : "한글"}
          </button>
        </nav>
```

변경 후:
```tsx
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className={`font-semibold text-content-secondary transition-all duration-300 hover:text-content-primary ${
              isScrolled ? "px-1.5 text-xs" : "px-2 text-nav"
            }`}
          >
            {locale === "ko" ? "한글" : "Eng"}
          </button>
        </nav>
```

- [ ] **Step 2: 모바일 메뉴의 토글 버튼 텍스트 변경**

변경 전:
```tsx
          <button
            type="button"
            onClick={() => {
              toggleLocale();
              setIsMenuOpen(false);
            }}
            className="rounded-lg px-2 py-3 text-left text-nav font-semibold text-content-secondary"
          >
            {locale === "ko" ? "EN" : "한글"}
          </button>
        </nav>
      )}
```

변경 후:
```tsx
          <button
            type="button"
            onClick={() => {
              toggleLocale();
              setIsMenuOpen(false);
            }}
            className="rounded-lg px-2 py-3 text-left text-nav font-semibold text-content-secondary"
          >
            {locale === "ko" ? "한글" : "Eng"}
          </button>
        </nav>
      )}
```

- [ ] **Step 3: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음

---

### Task 3: 헤더 상단 여백 1.5배

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: 스크롤 전 패딩을 `py-6`에서 `py-9`로 변경**

변경 전:
```tsx
      <div
        className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] duration-300 md:px-20 ${
          isScrolled ? "py-3" : "py-6"
        }`}
      >
```

변경 후:
```tsx
      <div
        className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] duration-300 md:px-20 ${
          isScrolled ? "py-3" : "py-9"
        }`}
      >
```

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 3: 빌드 타입 체크**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공

- [ ] **Step 4: 개발 서버로 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

실제 브라우저(VSCode 내장 미리보기가 아닌 Chrome/Safari)에서 `http://localhost:3000/`을 열어:
- 로고 자리에 "YP" 배지가 보이고 텍스트가 잘리지 않는지.
- 페이지 최상단에서 한국어일 때 토글 버튼이 "한글", 영어로 전환 시 "Eng"로 보이는지(데스크톱 nav + 모바일 폭에서 햄버거 메뉴 열어 확인).
- 스크롤 전 헤더 높이가 이전보다 눈에 띄게 커졌고, 스크롤하면 기존과 동일하게 `py-3`로 줄어드는지.

(자동화 테스트 프레임워크가 없어 이 시각 확인은 수동 브라우저 확인으로 대체한다.)

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/components/Navbar.tsx -m "feat(navbar): 이니셜 모노그램, 현재언어 토글 표기, 헤더 여백 확대"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 3개 요구사항(아이콘 모노그램 / 언어 표기 / 헤더 여백) 모두 Task 1~3에서 다룸.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** 데스크톱·모바일 두 토글 버튼 모두 동일한 삼항식(`locale === "ko" ? "한글" : "Eng"`)으로 통일. 모노그램 배지 클래스(`size-7`, `bg-content-primary`, `text-content-invert-primary`)는 사이트에서 이미 쓰이는 색상 토큰과 동일해 새 토큰을 추가하지 않음.
