# 02 아카이브: Playbook.dev 스타일 Scroll Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/components/FeatureTimeline.tsx`를 리스트/내부스크롤/IntersectionObserver 기반 구조에서, 페이지 스크롤이 곧 슬라이드 전환이 되는 `useScroll` 기반 scroll story로 전면 재작성한다. 화면엔 항상 entry(연도) 1개만 보이고, `AnimatePresence`로 크로스페이드 전환한다.

**Architecture:** 이전 두 번의 아카이브 작업(`59a058b`, `16d4a17`)에서 쌓은 리스트/`scrollAreaRef`/`itemRefs`/`sentinelRef`/`IntersectionObserver` 전부를 제거하고, `framer-motion`의 `useScroll`(target=섹션 자신, offset `["start start", "end end"]`)로 얻은 `scrollYProgress`를 `useMotionValueEvent`로 구독해 `activeIndex`(0~3)를 계산한다. 섹션 자체 높이를 `entries.length * 100vh`로 늘려 스크롤 여유를 만들고, 그 안의 `sticky top-20 h-[calc(100vh-80px)] overflow-hidden` 블록에 eyebrow+제목(고정)과 entry 1개(`AnimatePresence` + `motion.div`, `absolute inset-0`으로 겹쳐서 크로스페이드)를 배치한다.

**Tech Stack:** Next.js 16, React 19, `framer-motion` ^12(`useScroll`, `useMotionValueEvent`, `AnimatePresence`, `motion.div`는 모두 이 버전에 포함), Tailwind CSS v4. 자동화 테스트가 없으므로 `npm run lint` / `npm run build` + 실제 브라우저(Chrome/Safari) 수동 확인으로 검증한다. 이 파일은 사실상 전면 재작성이라, 작은 diff보다 전체 파일 교체가 더 안전하고 명확함 — Task를 "임포트/훅 로직"과 "JSX 마크업" 두 덩어리로 나눠 순서대로 교체한다.

---

### Task 1: 임포트 및 상태/훅 로직 교체

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 파일 상단(임포트~`activeEntry` 선언까지)을 교체**

변경 전 (1~79번 줄 전체):
```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ARCHIVE_TIMELINE } from "@/lib/content";
import { ARCHIVE_ENTRIES } from "@/lib/archive";

export default function FeatureTimeline() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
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

  useEffect(() => {
    const root = scrollAreaRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) {
          const index = itemRefs.current.findIndex((el) => el === mostVisible.target);
          if (index !== -1) setActiveIndex(index);
        }
      },
      { root, threshold: 0.5, rootMargin: "-35% 0px -35% 0px" },
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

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

  const activeEntry = ARCHIVE_ENTRIES[activeIndex];
```

변경 후:
```tsx
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ARCHIVE_TIMELINE } from "@/lib/content";
import { ARCHIVE_ENTRIES } from "@/lib/archive";

export default function FeatureTimeline() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.min(
      ARCHIVE_ENTRIES.length - 1,
      Math.floor(progress * ARCHIVE_ENTRIES.length),
    );
    setActiveIndex((current) => (current === index ? current : index));
  });

  const activeEntry = ARCHIVE_ENTRIES[activeIndex];
```

(`useEffect`가 더는 필요 없어져 `react` 임포트에서 제거됨. `useRef`의 제네릭 타입이 `HTMLElement`로 바뀐 것에 주의 — `<section>` 엘리먼트에 다는 ref이기 때문.)

- [ ] **Step 2: 컴파일 확인 (JSX는 아직 안 고쳐서 에러 나는 게 정상)**

Run: `npm run lint`
Expected: `sectionRef`가 아직 JSX에서 안 쓰였다는 미사용 변수 경고, 그리고 아래쪽 JSX가 옛 변수(`scrollAreaRef`, `itemRefs`, `sentinelRef` 등)를 참조하는 에러들 — Task 2에서 해결. 지금은 이 예상된 에러/경고 외 다른 문제가 없는지만 확인.

---

### Task 2: JSX 마크업을 scroll story 구조로 교체

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: `return (...)` 전체를 교체**

변경 전 (기존 81~152번 줄, `return (` 부터 파일 끝까지):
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
            <div
              ref={scrollAreaRef}
              className="md:h-[560px] md:overflow-y-auto md:pr-4 [&::-webkit-scrollbar]:hidden"
            >
              <ol className="relative border-l border-white/20 pl-10">
                {ARCHIVE_ENTRIES.map((entry, index) => (
                  <li
                    key={entry.slug}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="relative pb-14 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className={`absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full transition-colors duration-300 ${
                        index === activeIndex ? "bg-white" : "bg-white/30"
                      }`}
                    />
                    <Link href={`/archive/${entry.slug}`} className="group block">
                      <p className="text-body font-semibold opacity-60">{entry.year}</p>
                      <h3 className="mt-3 flex items-center gap-1.5 text-h3 font-semibold font-sans text-balance">
                        {t(entry.title)}
                        <ArrowUpRight
                          size={16}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </h3>
                      <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                        {t(entry.description)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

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
          </div>
        </div>

        <div className="h-24 md:h-36" aria-hidden />
      </div>
    </section>
  );
}
```

변경 후:
```tsx
  return (
    <section
      ref={sectionRef}
      id="archive"
      className="bg-brand-primary text-content-invert-primary"
      style={{ height: `${ARCHIVE_ENTRIES.length * 100}vh` }}
    >
      <div className="sticky top-20 h-[calc(100vh-80px)] overflow-hidden">
        <div className="mx-auto flex h-full max-w-(--container-page) flex-col px-6 py-24 md:px-20 md:py-36">
          <p className="text-body font-semibold opacity-70">{t(ARCHIVE_TIMELINE.eyebrow)}</p>
          <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
            {t(ARCHIVE_TIMELINE.heading)}
          </h2>

          <div className="relative mt-16 flex-1">
            <AnimatePresence>
              <motion.div
                key={activeEntry.slug}
                initial={{ opacity: 0, y: 80, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -80, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 grid gap-12 md:grid-cols-[360px_1fr] md:items-center md:gap-16"
              >
                <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-card border border-white/20">
                  <span className="text-body font-semibold opacity-60">
                    {activeEntry.year} — {t(ARCHIVE_TIMELINE.visualPlaceholder)}
                  </span>
                </div>

                <Link href={`/archive/${activeEntry.slug}`} className="group block">
                  <p className="text-body font-semibold opacity-60">{activeEntry.year}</p>
                  <h3 className="mt-3 flex items-center gap-1.5 text-h3 font-semibold font-sans text-balance">
                    {t(activeEntry.title)}
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                    {t(activeEntry.description)}
                  </p>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음 (Task 1에서 예상됐던 미사용 변수/참조 에러가 모두 해소됨)

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공

---

### Task 3: 최종 검증 + 커밋

**Files:**
- (읽기 전용 검증)

- [ ] **Step 1: 개발 서버 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

- [ ] **Step 2: 실제 브라우저로 확인 (VSCode 내장 미리보기 아닌 Chrome/Safari)**

`http://localhost:3000/`에서 아카이브 섹션까지 스크롤:
- 화면에 연도가 항상 1개만 보이는지(여러 연도가 동시에 보이는 순간이 없는지).
- 아래로 스크롤하면 2024 → 2023 → 2022 → 2021 순서로, 이전 entry가 위로 사라지며 다음 entry가 아래에서 올라오는 크로스페이드로 전환되는지.
- eyebrow("02 아카이브")와 제목이 entry 전환과 무관하게 항상 같은 자리에 있는지.
- 내부 스크롤바가 전혀 보이지 않는지(리스트 자체가 없으므로).
- 스크롤을 끝까지 하면 sticky가 자연스럽게 풀리며 다음 섹션으로 넘어가는지.
- 위로 다시 스크롤하면 2021 → 2022 → 2023 → 2024 역순으로 되감기는지.
- `/archive/2024` 등 링크 클릭이 여전히 되는지(디테일 페이지로 이동).

(자동화 테스트가 없어 이 인터랙션 확인은 수동 브라우저 확인으로 대체한다.)

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/FeatureTimeline.tsx -m "refactor(archive): 리스트/IntersectionObserver 구조를 useScroll 기반 scroll story로 전면 교체"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 금지 목록(리스트, overflow-y-auto, scrollbar, IntersectionObserver, scrollAreaRef, itemRefs, sentinelRef, scrollTop) 전부 Task 1~2에서 제거됨. 구조(sticky, height 계산, 좌우 레이아웃), 스크롤 연동(`useScroll`/`useMotionValueEvent`), 애니메이션(opacity/y/scale, initial/animate/exit 값)이 스펙과 정확히 일치.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** `sectionRef`(Task 1에서 선언, `HTMLElement` 타입)가 Task 2의 `<section ref={sectionRef}>`와 일치. `activeEntry`/`activeIndex`는 이전 구현과 이름 유지.
- **회귀 위험:** 이 파일 외 다른 컴포넌트가 `scrollAreaRef`/`itemRefs`/`sentinelRef`를 참조하지 않음(전부 `FeatureTimeline.tsx` 내부 전용) — 외부 영향 없음. `id="archive"`는 유지되므로 Navbar의 `#archive` 앵커 링크는 계속 정상 동작.
