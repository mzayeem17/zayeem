# Zayeem portfolio

Personal portfolio ("Signal Studio"), served by GitHub Pages: https://mzayeem17.github.io/zayeem/

## What's in this repository

The **generated static site** only (Astro build output, adjusted for the `/zayeem/` path). GitHub Pages publishes `main` from the repository root, so any push to `main` goes live within a minute or two.

## Source

The editable Astro source (`zayeem-signal-studio`, Astro 5) is not in this repository yet. It currently lives in a local project folder. To publish a change from it:

```bash
npm ci
npm run build:github      # builds, packages to dist-github/ and checks links for /zayeem
```

Then copy `dist-github/` over this repository's root (keep `README.md`, `.gitignore`, `.gitattributes`), commit and push to `main`.
