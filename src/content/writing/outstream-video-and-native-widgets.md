---
title: "Outstream video and native widgets: two extra revenue lines"
description: "An outstream player brings video budgets to text pages; a native widget at the end of articles fills a slot that display rarely sells well. How each works and how to estimate the revenue."
category: "Formats"
kind: "Explainer"
order: 33
draft: true
faq:
  - q: "What is outstream video?"
    a: "A video ad that plays in its own player inside the article, without any video content around it. It usually starts when it scrolls into view and is muted by default."
  - q: "Is outstream video worth adding?"
    a: "Often, because it opens text pages to video budgets at higher CPMs than display. Check the effect on page speed and reader experience, and keep autoplay muted."
  - q: "What is a native widget?"
    a: "A block of sponsored content recommendations, usually at the end of an article, supplied by a native advertising partner who fills it and pays per click or impression."
  - q: "Where should a native widget go?"
    a: "Usually below the article, a slot where display ads often have low fill and CPM. It adds revenue without competing with your main display slots."
---
**Short answer:** **outstream video** lets text pages earn from video budgets, usually at higher CPMs than display. A **native widget** turns the space below an article, where display tends to fill poorly, into a separate revenue line. Estimate both before adding them, and test their effect on page RPM.

## Outstream video

### How it works

A video player appears inside the article (often between paragraphs). It plays when it scrolls into view, muted, and collapses or stays as a small unit when finished. No editorial video is needed.

### How to estimate revenue

> Monthly revenue ≈ page views × share of pages with the player × player fill × video CPM ÷ 1,000

Synthetic example: 20 million page views, player on 60% of them, 40% fill, $6 CPM → 20M × 0.6 × 0.4 × 6 ÷ 1,000 ≈ **$28,800 a month**.

### What to watch

- **Page speed.** Players are heavy. Load the player lazily.
- **Reader experience.** Keep it muted; avoid a sticky player combined with a large inline ad, which the [Better Ads Standards](https://support.google.com/webtools/answer/7073774?hl=en) flag.
- **Cannibalisation.** The player may take attention from the display slot beside it; judge by page RPM.
- **VAST errors and fill.** Many players fill poorly at first; compare partners with a test. See [choosing a video player with a partner test](/work/video-player-partner-test/).

## Native widgets

### How it works

A native partner supplies a block of sponsored recommendations, usually at the bottom of the article. The partner fills it, and pays per click or per thousand impressions.

### Why it helps

The bottom of an article is often a low-fill, low-CPM display slot. A widget there gives a dedicated revenue line that doesn't compete with your main display units.

### How to estimate revenue

> Monthly revenue ≈ page views × share reaching the widget × widget RPM ÷ 1,000

Use scroll depth data for "share reaching the widget"; on many sites only half of readers get that far.

### What to watch

- **Content quality.** Some sponsored content is low quality and can hurt your brand. Use the partner's category controls.
- **Revenue model.** Per-click deals depend heavily on your audience; compare RPM, not CPC.
- **Partner fit.** Partners differ widely by region and audience, so test before committing. One switch I worked on [tripled native revenue](/work/switching-native-partners/).

Related: [Ad density, multi-size slots and sticky units](/writing/ad-density-and-multisize/)

Source: [Better Ads Standards: mobile](https://support.google.com/webtools/answer/7073774?hl=en)
