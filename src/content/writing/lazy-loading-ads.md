---
title: "Lazy loading ads: what it changes and how to set the distance"
description: "Lazy loading waits to request an ad until the reader is close to it. How the fetch distance trades impressions against viewability, which slots need it, and how to check a live page."
category: "Page experience"
kind: "Explainer"
order: 30
draft: true
faq:
  - q: "What is lazy loading for ads?"
    a: "Delaying an ad request until the reader is close to the slot, measured in pixels or viewports, instead of requesting every ad when the page loads."
  - q: "Does lazy loading increase viewability?"
    a: "Yes. Ads load closer to when they'll be seen, so a larger share of served impressions become viewable, and buyers usually pay more for them."
  - q: "What happens if the lazy load distance is increased?"
    a: "Ads load earlier, so you get slightly more impressions, but some load for readers who never reach them, so viewability dips a little. A shorter distance does the opposite."
  - q: "Which ad slots don't need lazy loading?"
    a: "Slots that are in the first screen, slots within about half a scroll of it, and sticky or anchor slots. They're seen almost immediately anyway."
---
**Short answer:** lazy loading requests an ad only when the reader gets close to the slot. **A longer fetch distance means more impressions but slightly lower viewability; a shorter one means fewer impressions but higher viewability.** Use it on slots further down the page, not on the first screen or on sticky units.

## How does it work?

You set a distance. When the reader scrolls within that distance of a slot, the ad request goes out. Two common styles:

- **Pixel offset:** load when the reader is, say, 800 px from the slot.
- **Viewport-based:** load when the slot is within a number of screen-heights. Google Publisher Tag uses percentages of the viewport (`fetchMarginPercent`, `renderMarginPercent`) and can scale them up on mobile.

```js
googletag.setConfig({
  lazyLoad: {
    fetchMarginPercent: 500,  // fetch within 5 viewports
    renderMarginPercent: 200, // render within 2 viewports
    mobileScaling: 2.0,       // double both on mobile
  },
});
```

These are Google's example values, not recommendations ([Google](https://developers.google.com/publisher-tag/guides/config-migration)). Note that with [SRA](/writing/sra-vs-non-sra/), all slots load together once the first one comes into range.

## What changes when you change the distance?

| Metric | Longer distance (load earlier) | Shorter distance (load later) |
| --- | --- | --- |
| Requests and impressions | Up | Down |
| Viewability | Slightly down | Up |
| CPM | Can dip with viewability | Can rise with viewability |
| Ad ready when reader arrives | More often | Sometimes late on fast scrolls |
| Page weight at load | Higher | Lower |

Going from no lazy loading to lazy loading usually **cuts requests** (slots the reader never reaches stop asking) and **raises viewability and CPM**.

## Which slots need it?

- **Don't lazy load:** the top leaderboard, anything in the first screen or within about half a scroll, and sticky/anchor units.
- **Do lazy load:** in-content slots two or more scrolls down, end-of-article units, infinite-scroll units.
- **Watch long and short articles separately.** On short articles, a far slot may never be reached at all.

## How do I check what a live page does?

1. Open the page with a Prebid or ad debugging extension (or the browser's network panel filtered to the ad server).
2. Scroll slowly and note when each slot's request fires.
3. Measure the distance from that point to the slot with a page ruler extension. That's the effective offset.
4. Check whether the page is SRA (one request for all slots); if so, per-slot lazy loading isn't happening.

## A worked audit example

A content site had a top leaderboard, a sticky right rail and three in-content slots. In-content 2 and 3 loaded at about **800 px**. The top slot and rail didn't need lazy loading. Readers scrolled quickly on that template, and in-content 2 and 3 were often not ready when they arrived. Raising the offset to **1,000 px** for those two slots was estimated at roughly **$4,600 a month per slot**. That was a forecast to test, not a measured result.

## What to watch after a change

- Viewability and CPM by slot.
- Unfilled and house rate (more requests can mean more unsold ones).
- Impressions per page view.
- Core Web Vitals, if you load more ads earlier.

Related: [When does ad refresh actually help?](/writing/when-ad-refresh-helps/) · [SRA or non-SRA?](/writing/sra-vs-non-sra/)

Sources: [Google Publisher Tag: lazy loading](https://developers.google.com/publisher-tag/samples/lazy-loading) · [GPT config migration](https://developers.google.com/publisher-tag/guides/config-migration)
