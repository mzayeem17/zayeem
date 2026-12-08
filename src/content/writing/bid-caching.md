---
title: "Bid caching in Prebid: what it is and what it's worth"
description: "Bid caching lets a losing header bid compete again on the next refresh of the same slot. When it's appropriate, how to switch it on, and how to estimate the revenue."
category: "Header bidding"
topics: ["Yield", "Display"]
kind: "Explainer"
order: 25
draft: false
faq:
  - q: "What is bid caching in Prebid?"
    a: "Reusing a bid that lost one auction in a later auction for the same ad unit, until the bid's time-to-live runs out or it wins."
  - q: "Is bid caching on by default in Prebid.js?"
    a: "No. useBidCache has been off by default since Prebid.js 2.0. You switch it on with setConfig and can filter which cached bids are allowed."
  - q: "When is bid caching appropriate?"
    a: "When the same ad unit is shown again to the same user soon after: auto-refresh, infinite scroll that re-creates the same unit, and ad slots inside galleries or carousels."
  - q: "How much does bid caching add?"
    a: "It depends on refresh frequency and how many good bids lose. In my audit models I used about a 15% CPM uplift on refreshed inventory, based on internal data; treat that as a starting assumption to test."
---
**Short answer:** bid caching lets a bid that **lost** one auction compete again in the **next auction for the same ad unit**, until its time-to-live (TTL) expires. It helps most on pages that refresh or re-create the same slot. In Prebid.js it's **off by default**; you turn it on with `useBidCache: true`.

## When is it appropriate?

Only when the same unit is shown again to the same user shortly after:

- **Auto-refresh:** a slot reloads on an interval. The previous bids can be reconsidered on the next refresh.
- **Infinite scroll:** the same ad unit is created again as the reader scrolls.
- **Galleries and carousels:** a unit refreshes as the reader moves through slides.

It's not meant for reusing a bid on a different unit or different page context.

## How do I switch it on?

```js
pbjs.setConfig({
  useBidCache: true,
  // optional: decide which cached bids may be reused
  bidCacheFilterFunction: bid => bid.mediaType !== 'video',
});
```

`bidCacheFilterFunction` runs only on cached bids from earlier auctions ([Prebid](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html)). Excluding video is a common choice.

## How do I estimate the revenue before switching it on?

Use a simple model, then test:

| Input | Where it comes from |
| --- | --- |
| Monthly page views | Analytics (or a traffic estimate for an audit) |
| Ad slots per page and refresh interval | The page itself |
| Average time on page | Analytics |
| Refresh and non-refresh CPM | Prebid analytics or the bids in a debugger |
| Expected CPM uplift on refreshed impressions | Start with a conservative assumption, then replace it with your own test result |

**Extra revenue per month** ≈ refreshed impressions × refresh CPM × uplift ÷ 1,000.

Synthetic example: 40 million refreshed impressions a month at a $0.80 CPM with an assumed 10% uplift ≈ **$3,200 a month**.

## How do I check whether it's on?

Open the page with a Prebid debugging extension (such as Professor Prebid) and look at the config for **Use Bid Cache**. If it's `false` on a site that refreshes, that's an opportunity.

## What should I watch after enabling it?

- Refresh CPM and revenue per refreshed impression versus the period before (or a control group).
- Discrepancies with partners: a cached bid that wins later should still be counted correctly.
- Bid TTLs: partners set them; very short TTLs reduce the benefit.

Related: [When does ad refresh actually help?](/writing/when-ad-refresh-helps/)

Source: [Prebid.js setConfig reference](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html)
