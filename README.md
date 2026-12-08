# Zayeem — Curiosity, under the surface.

A personal portfolio and ad-tech journal for Mohttashim Zayeem Chekan. Astro static pages with small browser-side interactions, self-hosted DM Sans, and Phosphor icons.

## Develop and check

Use Node 24 (or a current Node version with native TypeScript type stripping).

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 4173
npm run build
npm run test:sites
npm run test:experiments
```

Local preview: http://127.0.0.1:4173/. `dist/` is the root-path static build. `design-qa.md` records visual and interaction checks; QA screenshots are kept locally and not committed.

## Deploying

This repository holds the Astro source. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site, packages `dist-github/` with `/zayeem/` paths, checks every internal link and the experiment maths, and publishes the result to GitHub Pages at https://mzayeem17.github.io/zayeem/. Pull requests run the same build and checks without publishing. The repository's Pages source must be set to **GitHub Actions** (Settings → Pages).

To check the Pages package locally:

```sh
npm run build:github
```

Canonical, social, and sitemap URLs target https://mzayeem17.github.io/zayeem/.

## Add a case study or journal entry

Add a Markdown file under `src/content/work/` or `src/content/writing/`. Copy frontmatter from a sibling entry. Its filename becomes the URL. `draft: true` excludes unfinished entries; `order` sets archive order. Insights groups Articles and Case studies, with the original `/writing/` and `/work/` URLs retained. The homepage carousel combines both collections. Add a real `publishedAt: YYYY-MM-DD` to sort new entries ahead of undated items; without dates, it interleaves the curated article/case-study order. Rotation advances every six seconds while visible, pauses for hover/focus, and starts paused for reduced-motion preferences. Shared layouts are in `src/layouts/`, and styles are in `src/styles/site.css`.

The homepage journey uses résumé dates and does not fill undocumented career gaps. The content review is in `docs/content-review-2026-11-30.md`. Client names remain withheld. Case-study measurement limitations are retained. Interactive examples use synthetic data: the price slider is arithmetic, and the campaign QA example uses fixed comparison rules. Neither represents a live AI model or client data.

## Design assets

`public/images/curiosity-hero.webp` is generated artwork made for the selected concept (76 KB). It explains a publisher page and ad request; it is not a screenshot of a client system. Icons in `public/icons/` come from `@phosphor-icons/core` (MIT). Existing résumé and content assets are preserved.
