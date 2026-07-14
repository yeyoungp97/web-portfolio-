# 02 아카이브 섹션 개편 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `src/components/FeatureTimeline.tsx`의 세로 여백을 1.5배로 넓히고, 연도 리스트를 자체 고정 높이 스크롤 영역으로 만들고, 리스트 중앙에 있는 연도에 맞춰 비주얼 패널의 텍스트가 부드럽게 전환되도록 만든다.

**Architecture:** 2026-07-10에 커밋됐다가 이후 통째로 revert된 `288d5f6` 커밋의 구조(내부 스크롤 박스 + `IntersectionObserver` 기반 `activeIndex` 추적)를 되살린다. 리스트를 `overflow-y-auto` 고정 높이(`560px`) 박스로 감싸고, 각 `<li>`에 ref를 달아 `IntersectionObserver`(root=그 박스 자신, `rootMargin: "-35% 0px -35% 0px"`)로 중앙에 있는 항목을 감지해 `activeIndex` state에 반영한다. 비주얼 패널은 같은 높이(`560px`)의 슬롯 안에 `items-center`로 고정 배치(스크롤에 영향받지 않음)하고, 텍스트만 `activeIndex`에 따라 바뀐다 — 이전 커밋과 달리 이번에는 `framer-motion`(이미 의존성에 있으나 프로젝트에서 미사용)의 `AnimatePresence`로 즉시 전환 대신 부드러운 크로스페이드를 적용한다.

**Tech Stack:** Next.js 16 (Client Component), React 19, Tailwind CSS v4, `framer-motion` ^12, lucide-react. 자동화 테스트 프레임워크가 없으므로(이전 작업들과 동일한 상황) `npm run lint` / `npm run build` 및 개발 서버 기반 시각 확인으로 검증한다. `IntersectionObserver` 기반 스크롤 연동 인터랙션은 실제 브라우저에서만 확인 가능 — VSCode 내장 미리보기가 아닌 Chrome/Safari로 확인할 것(이전 세션에서 VSCode 내장 브라우저의 렌더링 한계로 오탐이 있었던 전례 있음).

---

### Task 1: 세로 여백 1.5배

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 컨테이너 패딩 변경**

변경 전:
```tsx
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
```

변경 후:
```tsx
      <div className="mx-auto max-w-(--container-page) px-6 py-24 md:px-20 md:py-36">
```

- [ ] **Step 2: 컴파일 확인**

Run: `npm run lint`
Expected: 에러 없음

---

### Task 2: 연도 리스트를 자체 스크롤 영역으로 + 활성 연도 추적

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: import 및 state/ref 추가**

변경 전:
```tsx
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ARCHIVE_TIMELINE } from "@/lib/content";
import { ARCHIVE_ENTRIES } from "@/lib/archive";

export default function FeatureTimeline() {
  const { t } = useLanguage();

  return (
```

변경 후:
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

  const activeEntry = ARCHIVE_ENTRIES[activeIndex];

  return (
```

- [ ] **Step 2: 리스트를 스크롤 박스로 감싸고 각 항목에 ref + 활성 상태 연결**

변경 전:
```tsx
          <ol className="relative border-l border-white/20 pl-10">
            {ARCHIVE_ENTRIES.map((entry) => (
              <li key={entry.slug} className="relative pb-14 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full bg-white"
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
```

변경 후:
```tsx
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
```

- [ ] **Step 3: 컴파일 확인 (비주얼 패널은 Task 3에서 고침 — 지금은 그대로 둬도 컴파일은 됨)**

Run: `npm run lint`
Expected: 에러 없음

---

### Task 3: 비주얼 패널 — 고정 슬롯 + 부드러운 연도 전환

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 비주얼 패널을 고정 높이 슬롯 + `AnimatePresence` 크로스페이드로 교체**

변경 전:
```tsx
          <div className="hidden md:block">
            <div className="sticky top-[calc(50vh+1.75rem)] -translate-y-1/2 flex aspect-[3/4] items-center justify-center rounded-card border border-white/20">
              <span className="text-body font-semibold opacity-60">
                {t(ARCHIVE_TIMELINE.visualPlaceholder)}
              </span>
            </div>
          </div>
```

변경 후:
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

- [ ] **Step 2: 린트 확인**

Run: `npm run lint`
Expected: 에러 없음

- [ ] **Step 3: 빌드 확인**

Run: `npm run build`
Expected: 타입 에러 없이 빌드 성공 (`framer-motion`은 이미 의존성에 있으므로 추가 설치 불필요)

- [ ] **Step 4: 개발 서버로 동작 확인**

`npm run dev`가 background로 떠 있지 않다면 실행 후:

Run: `curl -sS -o /dev/null -w "%{http_code}\n" http://localhost:3000/`
Expected: `200`

실제 브라우저(VSCode 내장 미리보기 아닌 Chrome/Safari, 데스크톱 폭)에서 `http://localhost:3000/#archive`까지 스크롤해:
- 초록 배경 위/아래 여백이 이전보다 확연히 넓어졌는지.
- 연도 리스트 영역에 마우스를 올리고 스크롤하면 리스트만 그 박스 안에서 스크롤되고 페이지 전체 스크롤은 그대로인지.
- 다른 연도가 리스트 중앙에 오면 비주얼 텍스트가 "2023 — 아카이브 비주얼" 등으로 부드럽게 페이드 전환되는지, 타임라인의 점(dot)도 활성 연도만 밝게 표시되는지.
- 모바일 폭(또는 브라우저 창을 좁혀서)에서는 비주얼 패널이 안 보이고 리스트가 페이지 스크롤에 자연스럽게 포함되는 기존 동작이 유지되는지.

(자동화 테스트 프레임워크가 없어 이 스크롤 연동 확인은 수동 브라우저 확인으로 대체한다.)

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/components/FeatureTimeline.tsx -m "feat(archive): 리스트 자체 스크롤과 연동된 비주얼 전환, 여백 확대"
```

---

## Self-Review Notes

- **Spec coverage:** 스펙의 요구사항 1(여백), 3(중앙 정렬 슬롯), 4(자체 스크롤 + 연도별 전환)를 Task 1~3에서 다룸. 요구사항 2는 스펙에서 이미 범위 제외로 합의됨.
- **Placeholder scan:** 없음 — 모든 스텝에 실제 코드/명령 포함.
- **Type consistency:** `activeIndex`, `activeEntry`, `scrollAreaRef`, `itemRefs` 네이밍이 Task 2~3에 걸쳐 동일하게 유지됨. `activeEntry.slug`(Task 3의 `key` prop)는 `activeEntry = ARCHIVE_ENTRIES[activeIndex]`(Task 2 Step 1)에서 파생되므로 `ArchiveEntry` 타입(`src/lib/archive.ts`)의 `slug` 필드와 일치.
- **되살리는 코드 검증:** 이 구조는 2026-07-10에 이미 한 번 구현되어 동작이 확인된 바 있음(`288d5f6`) — 이번 계획은 그 코드에 Task 1(여백)과 Task 3의 `framer-motion` 크로스페이드만 추가한 것이라 신규 로직의 범위가 작음.
