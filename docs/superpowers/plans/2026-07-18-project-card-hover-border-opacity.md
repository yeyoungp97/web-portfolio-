# 프로젝트 카드 호버 테두리 투명도 조정 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 프로젝트 카드(`ProjectCard`) 호버 시 테두리 색상의 불투명도를 100%에서 50%로 낮춘다.

**Architecture:** `ProjectCard.tsx`의 Tailwind 클래스 한 곳(`hover:border-content-primary` → `hover:border-content-primary/50`)만 수정한다. `ProjectCard`는 홈 화면 그리드, `/projects` 전체 목록, `/category/[category]` 분야별 목록에서 공용으로 쓰이므로 이 한 곳 수정으로 세 화면 모두에 반영된다.

**Tech Stack:** Next.js, Tailwind CSS v4 (색상 opacity modifier `/50`)

**참고 스펙:** `docs/superpowers/specs/2026-07-18-project-card-hover-border-opacity-design.md`

---

### Task 1: 호버 테두리 투명도 변경

**Files:**
- Modify: `src/components/ProjectCard.tsx:16`

- [ ] **Step 1: 클래스 문자열 수정**

`src/components/ProjectCard.tsx`의 `Link` 컴포넌트 `className`에서 다음과 같이 한 부분만 바꾼다.

변경 전:
```tsx
className="group block overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary hover:shadow-card-hover"
```

변경 후:
```tsx
className="group block overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary/50 hover:shadow-card-hover"
```

- [ ] **Step 2: 개발 서버에서 육안 확인**

Run: `npm run dev` (이미 실행 중이 아니라면)

브라우저에서 아래 세 화면을 열어 카드에 마우스를 올렸을 때 테두리가 기존보다 옅게(50% 투명도) 보이는지 확인한다:
- 홈 화면(`/`) 프로젝트 그리드 섹션
- `/projects` 전체 목록
- `/category/<임의 슬러그>` 분야별 목록 (예: `/category/ux-design` 등 `src/lib/projects.ts`에 정의된 실제 슬러그 사용)

Expected: 세 화면 모두 호버 시 테두리가 이전보다 연하게 보임. 카드 그림자·배경·텍스트 등 다른 호버 효과는 기존과 동일.

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/ProjectCard.tsx -m "style(projects): 프로젝트 카드 호버 테두리 투명도 50%로 조정"
```
