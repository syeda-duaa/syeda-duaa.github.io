# syeda-duaa.github.io

Source for my portfolio — **[syeda-duaa.github.io](https://syeda-duaa.github.io)**.

ML systems with honest metrics. Five case studies, each linking every number to the file that produced it.

## Stack

Astro 5 (static) · TypeScript strict · Tailwind CSS v4 · vanilla-TS islands · no framework runtime.

## Structure

```
src/
├── pages/              # 11 routes: home, 5 case studies, research, credentials, about, contact, 404
├── content/projects/   # case studies as MDX
├── components/         # CostSlider, ModelTimeline, PipelineDiagram, CertCard, sidebar…
├── data/               # cost-scenarios.json, models.json, credentials.json, site.ts
└── styles/global.css   # the single stylesheet
public/
├── tools/              # static utility pages served alongside the app
├── certs/              # certificate PDFs
└── img/
```

## Build

```bash
bun install
bun run build        # → dist/
bun run check        # astro check, 0 errors
bun run build:preview && bun run preview:serve   # base-less build on :8080
```

## Deploy

GitHub Actions builds and publishes to Pages on every push to `main`
(`.github/workflows/deploy.yml`). `site` and `base` are derived from
`GITHUB_REPOSITORY`, so the build stays correct regardless of repo name.

## Notes

- **Two builds.** `astro.config.preview.mjs` emits a base-less build for local preview; the deploy config applies the Pages base.
- **Quality budget.** Lighthouse 100 on all four categories for home and a case study, mobile and desktop; CLS 0; JS 14 KB gzip.
- **No analytics.** Nothing tracks a visitor.

---

[Syeda Dua Bukhari](https://github.com/syeda-duaa) · [LinkedIn](https://www.linkedin.com/in/syeda-duaa-bukhari-783911352/) · syedaduaabukhari@gmail.com
