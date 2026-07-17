# 아카이브 섹션 비주얼 화면 정중앙 배치 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 데스크톱(`md` 이상)에서 아카이브 섹션의 이미지+텍스트 그리드가 헤딩과 무관하게 sticky 스크롤 영역 전체 높이 기준 정중앙에 오도록 만든다. 모바일은 변경하지 않는다.

**Architecture:** `FeatureTimeline.tsx` 세 곳의 className 수정(`relative` 추가, `md:absolute md:inset-0 md:mt-0` 추가, `md:pl-20 md:pr-[112px]` 추가) — 자세한 근거는 `docs/superpowers/specs/2026-07-17-archive-visual-center-design.md` 참고.

**Tech Stack:** Next.js 16, Tailwind CSS. 테스트 프레임워크 없음 — `tsc --noEmit` + `eslint` + 실제 브라우저 확인(데스크톱 너비 + 모바일 너비 둘 다)으로 검증.

---

### Task 1: 비주얼 정중앙 배치 적용

**Files:**
- Modify: `src/components/FeatureTimeline.tsx`

- [ ] **Step 1: 콘텐츠 wrapper에 `relative` 추가**

기존:

```tsx
        <div className="mx-auto flex h-full max-w-(--container-page) flex-col px-6 pt-16 pb-24 md:pl-20 md:pr-[112px] md:pt-24 md:pb-36">
```

아래로 교체:

```tsx
        <div className="relative mx-auto flex h-full max-w-(--container-page) flex-col px-6 pt-16 pb-24 md:pl-20 md:pr-[112px] md:pt-24 md:pb-36">
```

- [ ] **Step 2: 그리드 영역 wrapper를 `md:` 에서 절대 위치로 전환**

기존:

```tsx
          <div className="relative mt-16 flex-1">
```

아래로 교체:

```tsx
          <div className="relative mt-16 flex-1 md:absolute md:inset-0 md:mt-0">
```

- [ ] **Step 3: `motion.div`에 `md:` 좌우 padding 추가**

기존:

```tsx
                className="absolute inset-0 grid gap-12 md:grid-cols-[360px_1fr] md:items-center md:gap-16"
```

아래로 교체:

```tsx
                className="absolute inset-0 grid gap-12 md:grid-cols-[360px_1fr] md:items-center md:gap-16 md:pl-20 md:pr-[112px]"
```

- [ ] **Step 4: 타입 체크 + 린트**

Run: `npx tsc --noEmit && npm run lint`
Expected: 에러 없이 종료

- [ ] **Step 5: 커밋**

```bash
uv run git-commit src/components/FeatureTimeline.tsx -m "feat(archive): 데스크톱에서 비주얼을 화면 정중앙에 배치"
```

- [ ] **Step 6: 실제 브라우저에서 확인**

`http://localhost:3000/#archive`에서:
- 데스크톱 너비(≥768px): 스크롤하면서 이미지+텍스트가 헤딩과 무관하게 화면(sticky 영역) 세로 정중앙 부근에 오는지 확인. 헤딩과 살짝 겹치더라도(설계상 감수한 트레이드오프) 전반적으로 자연스러운지 확인.
- 모바일 너비(<768px): 기존과 동일하게 헤딩 아래 순서대로 쌓이는지, 레이아웃 변화가 없는지 확인.
- 좌우 정렬이 헤딩과 잘 맞는지(이미지+텍스트가 헤딩과 같은 좌우 여백에서 시작하는지) 확인.

---

## Self-Review 메모

- **스펙 커버리지:** "데스크톱만 정중앙, 모바일 유지" → `md:` 접두사로만 위치 전환 클래스를 추가해 충족. "헤딩 위치/스타일 불변" → 헤딩 관련 JSX/className 변경 없음. "좌우 정렬 유지" → motion.div에 `md:pl-20 md:pr-[112px]` 추가로 충족.
- **플레이스홀더 스캔:** 없음.
