# 프로젝트 카드 호버 테두리 색상 고정값 변경 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 프로젝트 카드(`ProjectCard`) 호버 테두리 색상을 `content-primary/50`에서 고정값 `#B9B9B9`로 바꾼다.

**Architecture:** `ProjectCard.tsx`의 Tailwind 클래스 한 곳(`hover:border-content-primary/50` → `hover:border-[#B9B9B9]`)만 수정한다. 공용 컴포넌트라 홈/`/projects`/`/category/[category]` 세 화면 모두에 반영된다.

**Tech Stack:** Next.js, Tailwind CSS v4 (arbitrary value 문법 `border-[#B9B9B9]`)

**참고 스펙:** `docs/superpowers/specs/2026-07-18-project-card-hover-border-color-design.md`

---

### Task 1: 호버 테두리 색상 변경

**Files:**
- Modify: `src/components/ProjectCard.tsx:16`

- [ ] **Step 1: 클래스 문자열 수정**

변경 전:
```tsx
className="group block overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary/50 hover:shadow-card-hover"
```

변경 후:
```tsx
className="group block overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-[#B9B9B9] hover:shadow-card-hover"
```

- [ ] **Step 2: dev 서버 렌더링 결과로 확인**

Run: `curl -s http://localhost:3000/projects | grep -o 'hover:border-\[#B9B9B9\][^"]*'`
Expected: 카드 클래스에 `hover:border-[#B9B9B9] hover:shadow-card-hover` 출력됨

동일하게 `/`(홈), `/category/ux-design`도 확인한다.

- [ ] **Step 3: 커밋**

```bash
uv run git-commit src/components/ProjectCard.tsx -m "style(projects): 프로젝트 카드 호버 테두리 색상을 #B9B9B9로 변경"
```
