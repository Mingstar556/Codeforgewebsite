# CodeForge Website

Web development studio site for **CodeForge** ("Fast. Modern. Built to Scale.").

## Stack & Commands

- Vite 6 + React 19 + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger) + Lucide React
- `npm run dev` — local dev server
- `npm run build` — typecheck (`tsc -b`) + production build (`vite build`)
- `npm run preview` — preview production build

## Project Layout

- `asset/` — original brand uploads (keep untouched)
- `referances/` — visual & motion references for the upcoming build (keep untouched)
- `public/brand/` — web-ready brand assets (`codeforge-logo.jpg`, `codeforge-banner.jpg`)
- `src/styles/tokens.css` — CodeForge CSS custom properties sampled from brand assets
- `src/styles/index.css` — Tailwind v4 entry, base theme, `prefers-reduced-motion` guard
- `docs/brand-guidelines.md` — identity, palette, typography, motion rules, reference list

## Agent skills

### Issue tracker

GitHub Issues (`Mingstar556/Codeforgewebsite`) via `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context (`GLOSSARY.md` + `docs/adr/` created lazily when needed). See `docs/agents/domain.md`.
