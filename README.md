# syedadua.dev — Syeda Dua Bukhari

A static, multi-page portfolio built with **Astro 5**, **TypeScript (strict)**,
**Tailwind CSS v4** via `@tailwindcss/vite`, and vanilla TS islands. Design system:
*The Honest Lab Notebook* — warm paper, ink, one deep-teal accent, serif display,
mono for every number.

## Quick start

```bash
bun install

# --- LOCAL PREVIEW (serve at the domain root, e.g. localhost:8080) ---
bun run build:preview     # base-less build → dist-preview/
bun run preview:serve     # serve dist-preview on :8080
# or, for live reload:
bun run preview:dev

# --- PRODUCTION / DEPLOY (GitHub Pages project page) ---
bun run build             # /portfolio-prefixed build → dist/
```

> **Why two builds?** The deploy target is a GitHub Pages *project* page, so it
> lives under `/portfolio/` and needs `base: '/portfolio'`. A preview served at a
> domain root (localhost, sandbox, Cloudflare, custom domain) must have **no**
> base, or every CSS/JS asset 404s and you get unstyled HTML.
> `astro.config.preview.mjs` handles the base-less case — never preview `dist/`.

## Routes

| Route | Page |
|---|---|
| `/` | Home — hero, proof bar, selected work, research teaser, builds, credentials, about, contact |
| `/work/fraud-detection` | Case study + interactive cost-threshold slider + SHAP gallery |
| `/work/guardher-pakistan` | Case study + features + 11-feature table + synthetic-data disclosure |
| `/work/agrisense` | Case study + role callout + architecture SVG + NASA parameters |
| `/work/esp32-smart-lighting` | Short case |
| `/work/weather-detector` | Short case |
| `/research` | Pipeline, leakage story, model timeline (6 public HF models) |
| `/credentials` | Featured programs → internships → leadership → art & sport |
| `/about` | Bio, education, skills, beyond code |
| `/contact` | Email-first contact card |
| `/404` | On-brand not-found |

## Navigation: the sidebar

The site header is a **left sidebar** (`src/components/MobileNav.astro`).

- **Desktop (≥1024px)** — 268px sidebar. The **⌃** button collapses it to a 64px
  icon rail; the same button (**⌄**) expands it. State persists in
  `localStorage` (`sb=collapsed`) and is applied **before first paint** by an
  inline script in `Base.astro`, so there is no flash. Collapsed nav items keep
  their accessible names (`aria-label`), and the content column reflows via
  `--sb-w`.
- **Mobile (<1024px)** — the sidebar becomes an off-canvas drawer opened by the
  fixed hamburger. Closes on **Esc**, on backdrop click, and after any nav
  click; body scroll is locked while open and focus moves into the drawer.
- Pages with in-page sections (`research`, `credentials`, `about`, and every
  case study) pass their `sections` straight into `<MobileNav>`, which renders
  the "On this page" list with scroll-spy. `Rail.astro` was removed — there is
  exactly one navigation surface.

## Content & data

- `src/content/projects/*.mdx` — one file per case study (typed frontmatter schema in `src/content.config.ts`).
- `src/data/site.ts` — identity, links, nav, project cards.
- `src/data/cost-scenarios.json` — the 4 real rows behind the cost slider (no interpolation).
- `src/data/models.json` — the 6 public Hugging Face models.
- `src/data/credentials.json` — every credential with its document.
- Every displayed metric links to its source: repo README, model card, or CSV.

## Assets

- `public/certs/` — self-hosted certificates & offer letters (14 files).
- `src/assets/img/shap/` — real SHAP outputs from the fraud repo, optimized by `astro:assets` (AVIF/WebP).
- `public/Syeda_Dua_Bukhari_CV.pdf` — corrected CV (errors from the source doc removed).
- `public/img/og.png` — 1200×630 social card.

## Deployment

Primary target is **GitHub Pages** via the official `withastro/action`
(`.github/workflows/deploy.yml`). `astro.config.mjs` sets:

```js
site: 'https://syeda-duaa.github.io',
base: '/portfolio',
```

- **Custom domain** (e.g. `dua.is-a.dev`): set `site: 'https://dua.is-a.dev'`, delete `base`,
  add `public/CNAME` containing `dua.is-a.dev`, then register the domain via an
  [is-a.dev](https://github.com/is-a-dev/register) PR.
- **Cloudflare Pages**: build command `bun run build:preview`, output `dist-preview` (already base-less).

## Quality gates (verified)

- Lighthouse (mobile + desktop): **100 Performance / 100 Accessibility / 100 Best Practices / 100 SEO**
- LCP < 1s · CLS 0 · TBT 0 ms
- Total JS ≈ 13 KB gzip (ClientRouter + islands)
- axe-core WCAG 2.1 AA: zero violations on all routes
- No horizontal overflow at 360 / 768 / 1024 / 1440 px
- No-JS: all content visible · reduced-motion: no animation anywhere
