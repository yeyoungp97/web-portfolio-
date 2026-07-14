# 02 아카이브: Playbook.dev 스타일 Scroll Story 재설계

## 배경

직전 두 번의 아카이브 작업(`59a058b`, `16d4a17`)에서 만든 "리스트 자체 스크롤 + IntersectionObserver 기반 활성 연도 감지" 구조를 전부 폐기한다. 사용자가 지향하는 결과물은 Playbook.dev의 Schematics Section과 같은 **scroll story**: 리스트가 아니라, 페이지 스크롤에 따라 화면에 entry(연도) 하나만 보이며 슬라이드처럼 전환되는 형태다.

## 명시적으로 금지된 것 (직전 구조에서 제거)

- 리스트(`<ol>`/`<li>`) — 어떤 형태로든 여러 연도가 동시에 화면에 보이는 구조 자체를 금지.
- `overflow-y-auto` 내부 스크롤 박스.
- `scrollbar`(내부 스크롤이 없으므로 자연히 없음).
- `IntersectionObserver` (활성 연도 감지, sentinel 감지 둘 다).
- `scrollAreaRef`, `itemRefs`, `sentinelRef`, `scrollTop` 조작.
- "타임라인" 느낌의 UI 전반(점/도트 인디케이터, 세로선 등).

## 범위

- 수정 대상은 `src/components/FeatureTimeline.tsx` 단일 파일. 기존 구조를 부분 수정하는 게 아니라 사실상 전면 재작성.
- `src/lib/archive.ts`(`ARCHIVE_ENTRIES` 데이터 구조)는 변경하지 않음 — `slug`/`year`/`title`/`description` 그대로 사용.

## 구조

```
<section id="archive" style={{ height: `${ARCHIVE_ENTRIES.length * 100}vh` }}>
  <div className="sticky top-20 h-[calc(100vh-80px)] overflow-hidden">
    <container (px-6 md:px-20, 기존 컨테이너 패딩 유지)>
      <p>eyebrow "02 아카이브"</p>   ← 항상 고정, entry 전환과 무관하게 항상 보임
      <h2>제목</h2>                  ← 항상 고정
      <div className="relative flex-1">
        <AnimatePresence>
          <motion.div key={activeEntry.slug} className="absolute inset-0 grid md:grid-cols-[360px_1fr]">
            <이미지 (좌)>
            <Year/Title/Description (우)>
          </motion.div>
        </AnimatePresence>
      </div>
    </container>
  </div>
</section>
```

- eyebrow/제목은 초록 배경 안에서 sticky 블록에 포함되어 있고, entry가 바뀌어도 계속 같은 자리를 지킨다(사용자 확인 사항).
- `relative` 컨테이너 + `motion.div`에 `absolute inset-0`을 줘서, 전환 중인 두 entry(나가는 것/들어오는 것)가 같은 자리에 겹쳐 크로스페이드되도록 한다 — 이게 없으면 두 entry가 순간적으로 세로로 쌓여 컨테이너 높이가 튄다.
- `overflow-hidden`이 sticky 블록에 있어 슬라이드 애니메이션(y: ±80px) 중 잠깐 밖으로 삐져나오는 부분을 잘라낸다.

## 스크롤 → activeIndex 연동

```tsx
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
```

- `useScroll`의 `target`을 섹션 자신으로 지정하고 `offset: ["start start", "end end"]`를 쓰면, 섹션 전체(`entries.length * 100vh`) 높이를 스크롤하는 동안 `scrollYProgress`가 0→1로 매끄럽게 움직인다. 이 진행률을 `entries.length`로 나눠 정수 인덱스로 변환.
- `framer-motion`은 이미 프로젝트 의존성에 있고(`^12.42.2`) `useScroll`/`useMotionValueEvent`는 해당 버전에 포함되어 있음(v11부터 존재).

## 전환 애니메이션

```tsx
<motion.div
  key={activeEntry.slug}
  initial={{ opacity: 0, y: 80, scale: 0.96 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: -80, scale: 0.98 }}
  transition={{ duration: 0.5, ease: "easeInOut" }}
  className="absolute inset-0 ..."
>
```

- `initial`/`animate`/`exit` 세 상태가 각각 사용자가 지정한 "다음(진입)"/"현재"/"이전(퇴장)" 값과 정확히 일치.
- `transform`(opacity, y, scale)만 사용 — layout 애니메이션(framer-motion의 `layout` prop) 사용하지 않음.
- `AnimatePresence`(기본 모드, 이전 커밋에서 쓰던 `mode="wait"`가 아님 — 여기서는 이전/다음이 겹쳐서 크로스페이드되어야 하므로 동시 진행이 맞음)로 감싼다.

## 유지되는 것

- `Link href="/archive/${entry.slug}"` + hover 시 나타나는 `ArrowUpRight` 아이콘 — 기존 아카이브 상세 페이지 내비게이션 기능을 그대로 유지(요청 범위에 명시되진 않았으나 기존 기능 제거는 아님).
- 이미지 자리의 텍스트 플레이스홀더 패턴(`{year} — {아카이브 비주얼}`) — 실제 이미지 에셋이 없으므로 유지.
- Typography(`text-h2`, `text-h3`, `text-body` 등), 컨테이너 패딩(`px-6 md:px-20`), 색상(`bg-brand-primary`, `text-content-invert-primary`), 반응형(`md:` 분기)은 기존 그대로.

## 에러 처리 / 엣지 케이스

- 모바일(`md` 미만)에서도 sticky/스크롤 스토리 자체는 동작한다(이전 구현처럼 `md:` 전용으로 숨기지 않음 — 리스트 내부 스크롤이 없어지므로 모바일에서 굳이 다른 레이아웃을 쓸 이유가 없음). 다만 좌우 그리드는 `md:grid-cols-[360px_1fr]`이므로 모바일에서는 이미지가 위, 텍스트가 아래로 자연 스택.
- `ARCHIVE_ENTRIES`가 빈 배열인 극단적 상황은 현재 발생하지 않음(4개 고정) — 별도 방어 로직 불필요.

## 테스트 관점

- 아래로 스크롤하면 2024 → 2023 → 2022 → 2021 순서로 한 번에 하나씩 슬라이드 크로스페이드되는지, 두 연도가 동시에 보이는 순간이 없는지.
- 전환 중 이전 entry가 위로 사라지고(opacity/scale 감소) 다음 entry가 아래에서 올라오며(opacity/scale 증가) 나타나는지.
- eyebrow/제목이 entry 전환과 무관하게 항상 같은 자리에 고정되어 있는지.
- 스크롤을 끝까지 하면 sticky가 자연스럽게 풀리며 다음 섹션으로 넘어가는지.
- 위로 다시 스크롤하면 역순(2021→2022→2023→2024)으로 자연스럽게 되감기는지.
