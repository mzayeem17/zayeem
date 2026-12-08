# Content review notes

Drafts written from the "My knowledge" doc. Every file has `draft: true`, so nothing goes live until you flip it to `false`.
Preview drafts locally with `npm run dev:drafts`.

Rules followed: no client, company or person names; question-led headings; a direct answer first; FAQ in frontmatter (rendered on the page and emitted as FAQPage schema); sources linked.

For each piece: **Numbers to approve** lists every figure taken from your doc. Confirm each one is OK to publish in anonymised form, or tell me to swap it for a synthetic example.

## Theme 1: floors and pricing rules

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 1 | writing/how-many-pricing-rules.md | Article | Thresholds (10%/20%/90% traffic, <50 / 75–125 / 150 rules) are your doc's guidance | — |
| 2 | work/floor-groups-by-site.md | Case study | House 19→10%, 7→5%, 1.3→1.7%; eCPM $0.76→0.80, $1.05→1.17, $0.94→1.17 | The doc labels bucket 3 house as "-0.6%" but the values rise 1.3→1.7%. I used the values. |
| 3 | writing/target-cpm-vs-hard-floor.md | Article | Two-publisher year-end table (25→22%, −38%; 13→17%, −23%); "2 weeks vs 30+ days" | — |
| 4 | writing/how-often-to-update-price-floors.md | Article | 3–4% / 2–3% / 1–2% uplift per cadence; 5–10% year-end; third publisher 25→44% house, $1.27→0.60 | — |
| 5 | writing/testing-a-floor-change.md | Article | None (example plan is synthetic) | — |
| 6 | writing/google-optimized-floors-and-adx-multiplier.md | Article | None | Mentions the Dec 2025 rename to "pricing rules" and the court timeline; re-check before publishing |
| 7 | work/adx-sole-bidder-pricing-rules.md | Case study | $49k/month | The doc only had the summary. I wrote the method as "separate rule for requests with no header-bidding key-values". Confirm or correct how it was actually done. |
| 8 | writing/floor-adjustment-matrix.md | Article | None (tier lists are generic) | — |
