# Portfolio

UX 디자이너 포트폴리오. Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react.

Design system: **Semaloop / Obsidian Meadow** — colors, type scale, spacing, and radii are defined as Tailwind v4 theme tokens in `src/app/globals.css` (`@theme` block).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/app/layout.tsx` — root layout, font loading (Hanken Grotesk + Geist)
- `src/app/globals.css` — design tokens (`@theme`)
- `src/components/` — `Navbar`, `Hero`, `Features`, `Footer`

## Roadmap

M0 setup → M1 design tokens → **M2 home page static skeleton (current)** → M3 home page motion → M4 content model → M5 project listing → M6 project detail template → M7 confidential project gating → M8 bilingual toggle → M9 polish & deploy.
