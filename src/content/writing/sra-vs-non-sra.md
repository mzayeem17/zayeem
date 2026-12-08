---
title: "SRA or non-SRA in Google Ad Manager?"
description: "Single Request Architecture sends every slot in one call and guarantees roadblocks. Non-SRA requests slots one by one and pairs better with lazy loading. How to choose, with real viewability data."
category: "Ad stack"
topics: ["GAM", "Display"]
kind: "Explainer"
order: 22
draft: true
faq:
  - q: "What is SRA in Google Ad Manager?"
    a: "Single Request Architecture: Google Publisher Tag requests every ad slot on the page in one call to Ad Manager, instead of one call per slot."
  - q: "When should a publisher use SRA?"
    a: "When direct-sold roadblocks or competitive exclusions matter. Ad Manager can only guarantee those when all slots are requested together."
  - q: "Can you use lazy loading with SRA?"
    a: "Yes, but it behaves differently. With SRA, when the first slot nears the viewport, GPT requests that slot and all the others together. Below-the-fold slots aren't lazy loaded individually."
  - q: "Does SRA lower viewability?"
    a: "It can. Every slot is requested up front, so slots far down the page are bought before the reader gets there, and many are never seen. Buyers price that in."
---
**Short answer:** use **SRA** if your revenue depends on direct-sold **roadblocks or competitive exclusions**, because only SRA guarantees them. Otherwise **non-SRA** (multi-request) usually fits a programmatic-heavy site better: each slot can be requested as the reader approaches it, which keeps viewability up.

## What is the difference?

- **SRA (Single Request Architecture):** one call to Ad Manager for every slot on the page. Enable it with `googletag.pubads().enableSingleRequest()`.
- **Non-SRA (multi-request):** each slot sends its own request. This is GPT's default.

## SRA vs non-SRA at a glance

| | SRA | Non-SRA |
| --- | --- | --- |
| Roadblocks and competitive exclusions | **Guaranteed** | Not guaranteed |
| Requests to the ad server | One per page view | One per slot |
| Lazy loading | All slots load together once the first nears the viewport | Each slot loads as it nears the viewport |
| Viewability of lower slots | Often lower (bought before they're seen) | Usually higher |
| Unrendered/unviewed impressions | Higher | Lower |
| Implementation pitfalls | All slot targeting must be set **before** the first `display()` call | Simpler |

## How does lazy loading change the picture?

GPT's lazy loading works with both modes, but with SRA, once the first slot reaches the fetch margin, **"the call for that ad and all other ad slots is made"** ([Google](https://developers.google.com/publisher-tag/samples/lazy-loading)). So a bottom-of-article slot is requested when the reader is still near the top. With non-SRA, each slot waits for its own turn.

## What did real sites show?

I compared two large news sites, one on SRA and one on non-SRA, using page-level ad timing data:

| | Non-SRA site | SRA site |
| --- | --- | --- |
| Slot never entered the viewport | **7.4%** | **56.9%** |
| Reader scrolled past before the ad filled | 4.3% | 7.0% |
| Reader left before the ad loaded | 2.1% | 1.9% |
| Fill rate | 74% | 74% |
| CPM | **$2.80** | **$1.90** |

Same fill, but on the SRA site more than half of the slots were never seen, and its CPM was about a third lower. These are two different sites with different audiences and layouts, so this is not a controlled test. It does match what you'd expect: buyers pay less for impressions that are rarely viewed.

## Which should I choose?

- **Mostly direct-sold with roadblocks or sponsorships:** SRA. If you only need exclusions on a few templates, consider SRA there and non-SRA elsewhere.
- **Mostly programmatic, long article pages, infinite scroll:** non-SRA with lazy loading. Use key-values to approximate roadblocks where needed.
- **Unsure:** test both on one template with an A/B split and compare revenue per page view and viewability.

## Common SRA mistake

With SRA, anything you configure **after** the first `display()` call is ignored, because the single request has already gone out. Define every slot and its targeting in the page head, before any `display()`.

```js
googletag.cmd.push(() => {
  slot1 = googletag.defineSlot('/1234/site/article', [728, 90], 'ad-1').addService(googletag.pubads());
  slot2 = googletag.defineSlot('/1234/site/article', [300, 250], 'ad-2')
    .setTargeting('pos', 'mid') // set before the first display()
    .addService(googletag.pubads());
  googletag.pubads().enableSingleRequest();
  googletag.enableServices();
});
```

## Two related settings

- **Collapse empty divs** (`collapseEmptyDivs()`), so an unfilled slot doesn't leave a blank gap.
- **A clear ad unit hierarchy**, such as site › page type › section › position. It makes every later analysis easier.

Sources: [Google Publisher Tag: lazy loading](https://developers.google.com/publisher-tag/samples/lazy-loading) · [Google Ad Manager: roadblock creatives](https://support.google.com/admanager/answer/177277?hl=en) · [GPT: control SRA batching](https://developers.google.com/publisher-tag/samples/control-sra-batching)
