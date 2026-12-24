# CodeForge — Brand Guidelines

Source of truth for the CodeForge website design system, extracted directly from `asset/`.

## Identity

- **Name:** CodeForge
- **Eyebrow:** Web Development Studio
- **Tagline:** Fast. Modern. Built to Scale.
- **Logo mark:** Hexagon ribbon wrapping a dark obsidian core with a white terminal prompt (`>_`).

## Assets

- Original uploads (preserve untouched): `asset/`
  - `933324633_122131468041491473_1469489752481173406_n.jpg` — Logo (1024×1024)
  - `934361373_122131468209491473_2283925296303032082_n.jpg` — Banner (1344×756)
- Web-ready copies: `public/brand/`
  - `codeforge-logo.jpg`
  - `codeforge-banner.jpg`

## Palette (sampled from logo & banner)

Defined as CSS custom properties in `src/styles/tokens.css`.

| Role | Token | Hex |
| --- | --- | --- |
| Primary canvas | `--cf-bg` | `#0b1216` |
| Core dark | `--cf-bg-core` | `#0c0f14` |
| Ambient teal | `--cf-surface-teal` | `#143b43` |
| Glow teal | `--cf-surface-glow` | `#1e5150` |
| Deep moss | `--cf-surface-moss` | `#204a38` |
| Cyan | `--cf-cyan` | `#0cc0ed` |
| Teal | `--cf-teal` | `#1caa98` |
| Emerald | `--cf-emerald` | `#26cf8c` |
| Lime | `--cf-lime` | `#a1e149` |
| Chartreuse | `--cf-yellow` | `#f5ed4a` |
| Light ink / surface | `--cf-ink` / `--cf-surface-light` | `#f0f3f8` |
| Soft ink | `--cf-ink-soft` | `#d4d6d7` |
| Muted ink | `--cf-ink-muted` | `#9ca1a2` |
| Hairline / grid | `--cf-line` | `#52635d` |

## Typography

- **Display:** `Space Grotesk` (weights 500, 600, 700), tight tracking (`-0.02em`).
- **Body:** `Inter` (weights 400, 500, 600, 700).

## Motion Principles

- Animate `transform` and `opacity` only (compositor-safe, 60fps).
- Use GSAP + `ScrollTrigger` wrapped in `gsap.context()` inside React `useEffect`, with `ctx.revert()` on cleanup.
- Respect `prefers-reduced-motion: reduce` globally and inside JS motion hooks.
- Favor crisp easing (`power3.out` / `cubic-bezier(0.22, 1, 0.36, 1)`); no bouncy clutter.

## References Queue (`referances/`)

Do not modify originals. Currently awaiting build phase:
- `Fintra website by Taras Migulko for Emote Agency on Dribbble - Brave 2026-12-24 11-20-13.mp4`
- `Trend Forecasting Web by Emote Agency on Dribbble - Brave 2026-12-24 11-22-15.mp4`
- `macbook-air-m5-product-card-source-Luke-Larsen.webp`
- `360_F_2191651256_0PwzODqu5mapyQlTyiNi13mCJs6AW0qM.webp`
