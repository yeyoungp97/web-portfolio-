# 02 아카이브: sticky 헤더/비주얼 + 방향별 진입 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/components/FeatureTimeline.tsx`의 eyebrow+제목+비주얼을 하나의 sticky 블록으로 묶어 화면에 고정시키고, bullet 리스트만 그 안에서 스크롤되게 하며, 섹션 진입 방향(위→아래 / 아래→위)에 따라 리스트가 첫 bullet 또는 마지막 bullet부터 시작하도록 만든다.

**Architecture:** 기존에 구현된 `activeIndex`/리스트 내부 스크롤/`IntersectionObserver` 기반 연도 전환 로직(커밋 `59a058b`)은 그대로 재사용한다. 새로 추가하는 것은 (1) `window.scrollY`를 비교해 스크롤 방향을 추적하는 가벼운 리스너, (2) 레이아웃을 감싸는 sticky wrapper, (3) sticky 진입 지점 바로 앞에 둔 얇은 sentinel 엘리먼트를 관찰하는 두 번째 `IntersectionObserver` — sentinel이 뷰포트의 `top: 80px` 지점을 지나가는 순간(스크롤 방향과 조합해) 리스트의 `scrollTop`을 0 또는 끝으로 강제 설정한다. sentinel 기법은 "sticky 엘리먼트가 고정되기 시작하는 순간"을 감지하는 표준적인 방법으로, 뷰포트 높이를 알아야 하는 `rootMargin` 퍼센트 계산 없이 정확하게 동작한다.

**Tech Stack:** Next.js 16 (Client Component), React 19, Tailwind CSS v4, `framer-motion`. 자동화 테스트가 없으므로 `npm run lint` / `npm run build` + 실제 브라우저(Chrome/Safari, VSCode 내장 미리보기 아님) 수동 확인으로 검증한다.

---

### Task 1: 스크롤 방향 추적

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 방향 추적용 ref와 리스너 추가**

`itemRefs` 선언 다음 줄에 추가:

```tsx
  const scrollDirectionRef = useRef<"down" | "up">("down");
  const lastScrollYRef = useRef(0);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollDirectionRef.current = currentY > lastScrollYRef.current ? "down" : "up";
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
```

(`window.scrollY`를 읽는 것만으로는 레이아웃을 강제로 재계산하지 않으므로 — Testimonials 작업 때 문제됐던 `offsetLeft` 강제 리플로우와는 다름 — 매 스크롤 이벤트마다 실행해도 성능에 영향 없음.)

- [ ] **Step 2: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음

---

### Task 2: 레이아웃을 sticky 블록으로 재구성

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 컨테이너 구조 변경 — sticky wrapper, sentinel, spacer 추가**

변경 전:
```tsx
  return (
    <section id="archive" className="bg-brand-primary text-content-invert-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-24 md:px-20 md:py-36">
        <p className="text-body font-semibold opacity-70">{t(ARCHIVE_TIMELINE.eyebrow)}</p>
        <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
          {t(ARCHIVE_TIMELINE.heading)}
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:gap-16">
```

변경 후:
```tsx
  return (
    <section id="archive" className="bg-brand-primary text-content-invert-primary">
      <div className="mx-auto max-w-(--container-page) px-6 md:px-20">
        <div ref={sentinelRef} aria-hidden />
        <div className="py-24 md:sticky md:top-20 md:py-36">
          <p className="text-body font-semibold opacity-70">{t(ARCHIVE_TIMELINE.eyebrow)}</p>
          <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
            {t(ARCHIVE_TIMELINE.heading)}
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:items-center md:gap-16">
```

(들여쓰기가 한 단계 깊어짐 — 이후 두 스텝에서 나머지 내부 콘텐츠도 같은 깊이로 맞춘다.)

- [ ] **Step 2: 비주얼 패널 — 고정 슬롯 트릭 제거**

변경 전:
```tsx
            <div className="hidden md:block">
              <div className="flex h-[560px] items-center">
                <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-card border border-white/20">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeEntry.slug}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-body font-semibold opacity-60"
                    >
                      {activeEntry.year} — {t(ARCHIVE_TIMELINE.visualPlaceholder)}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>
```

변경 후:
```tsx
            <div className="hidden md:block">
              <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-card border border-white/20">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeEntry.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-body font-semibold opacity-60"
                  >
                    {activeEntry.year} — {t(ARCHIVE_TIMELINE.visualPlaceholder)}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
```

(`h-[560px] flex items-center`로 감싸던 바깥 div 제거 — 그리드 자체에 `md:items-center`를 줬으므로 비주얼이 리스트와 같은 높이 기준으로 자동 중앙 정렬됨.)

- [ ] **Step 3: 닫는 태그 정리 + spacer 추가**

그리드/스티키 wrapper/컨테이너를 닫는 부분:

변경 전:
```tsx
          </div>
        </div>
      </div>
    </section>
  );
}
```

변경 후:
```tsx
            </div>
          </div>
        </div>

        <div className="h-24 md:h-36" aria-hidden />
      </div>
    </section>
  );
}
```

(그리드 닫는 `</div>`, sticky wrapper 닫는 `</div>` 뒤에 spacer `<div>` 추가, 마지막으로 최상위 컨테이너 닫는 `</div>`.)

- [ ] **Step 4: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음 (JSX 들여쓰기/태그 짝 확인 — 에러 나면 태그 중첩 다시 확인)

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공

---

### Task 3: sentinel 기반 방향별 리스트 리셋

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 세 번째 `useEffect` 추가**

두 번째 `useEffect`(리스트 내부 활성 연도 감지용) 바로 다음, `const activeEntry = ...` 줄 이전에 추가:

```tsx
  useEffect(() => {
    const sentinel = sentinelRef.current;
    const list = scrollAreaRef.current;
    if (!sentinel || !list) return;

    let wasIntersecting = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === wasIntersecting) return;

        if (!entry.isIntersecting && scrollDirectionRef.current === "down") {
          list.scrollTop = 0;
        } else if (entry.isIntersecting && scrollDirectionRef.current === "up") {
          list.scrollTop = list.scrollHeight - list.clientHeight;
        }
        wasIntersecting = entry.isIntersecting;
      },
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);
```

(sentinel은 sticky wrapper 바로 앞의 얇은(높이 0) 엘리먼트 — `rootMargin: "-80px 0px 0px 0px"`로 뷰포트 상단을 80px(= `md:top-20`과 동일한 값) 안쪽으로 좁혀서, sentinel이 정확히 그 지점을 지나는 순간에만 `isIntersecting`이 바뀐다. 아래로 스크롤해 sentinel이 그 선 위로 사라지면(`isIntersecting: false`) sticky가 막 고정된 것 — 리스트를 처음으로. 위로 스크롤해 sentinel이 다시 나타나면(`isIntersecting: true`) 아래에서 재진입한 것 — 리스트를 끝으로.)

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공

---

### Task 4: 최종 검증 + 커밋

**Files:**
- (읽기 전용 검증)

- [ ] **Step 1: 개발 서버 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

- [ ] **Step 2: 실제 브라우저로 인터랙션 확인 (VSCode 내장 미리보기 아닌 Chrome/Safari, 데스크톱 폭)**

`http://localhost:3000/`을 열고:
- 위에서 아래로 스크롤해 아카이브 섹션에 처음 진입 — eyebrow/제목/비주얼이 화면에 고정되고, 리스트가 2024(첫 bullet)부터 시작하는지.
- 리스트 위에 마우스를 올리고 계속 스크롤 — 리스트만 내부에서 스크롤되고 고정된 부분은 그대로인지, 연도가 바뀌며 비주얼 텍스트가 부드럽게 전환되는지.
- 리스트 끝까지 스크롤한 뒤 계속 스크롤 — sticky가 자연스럽게 풀리며 다음 섹션(프로젝트 그리드/테스티모니얼)으로 넘어가는지.
- 다시 위로 스크롤해 아카이브 섹션에 재진입 — 리스트가 2021(마지막 bullet)부터 시작하는지.
- 모바일 폭(브라우저 창을 좁혀서)에서는 sticky/내부 스크롤이 비활성화되고 기존처럼 페이지 스크롤에 자연스럽게 포함되는지.

(자동화 테스트가 없어 이 인터랙션 확인은 수동 브라우저 확인으로 대체한다.)

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/FeatureTimeline.tsx -m "feat(archive): 헤더/비주얼 sticky 고정과 진입 방향별 리스트 시작 위치"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 요구사항 1(방향별 시작), 2(sticky 헤더/비주얼 + 내부 스크롤), 3(연도별 비주얼 전환, 기존 로직 재사용)을 Task 1~3에서 다룸.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** `sentinelRef`, `scrollDirectionRef`, `lastScrollYRef`가 Task 1에서 선언되고 Task 3에서 그대로 사용됨. `scrollAreaRef`, `itemRefs`, `activeIndex`, `activeEntry`는 기존 구현(`59a058b`)에서 이름 변경 없이 재사용.
- **회귀 위험:** 리스트 내부 활성 연도 감지용 `IntersectionObserver`(기존 구현)와 sentinel용 `IntersectionObserver`(신규)는 서로 다른 인스턴스라 간섭하지 않음 — 각각 별도 `useEffect`로 분리되어 있어 회귀 리스크 낮음.
