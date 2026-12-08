---
title: "Closing the CPM gap on refreshed ad inventory"
description: "Refreshed impressions were earning far less than first loads, mostly because one buyer priced them down. Opening them up to more header-bidding competition narrowed the gap."
category: "Page experience"
topics: ["Yield", "Display", "GAM"]
kind: "Case study"
order: 15
draft: true
faq:
  - q: "Why do refreshed ad impressions earn lower CPMs?"
    a: "Buyers know a refreshed slot has already shown an ad to the same reader, frequency caps on premium campaigns run out faster, and some buyers apply their own discounts or restrictions to declared refresh inventory."
  - q: "How can a publisher raise CPMs on refreshed inventory?"
    a: "Label refreshed requests with a key-value, report on them separately, make sure every header-bidding partner can bid on them, and price them with their own rules instead of reusing first-load floors."
---
## The problem

A publisher had a large share of impressions coming from ad refresh, and those impressions earned noticeably less than first loads. Most of the gap sat with **Ad Exchange demand**, which bid much lower on refreshed requests. With Ad Exchange weak there, the refresh auctions had less competition, and every partner's price followed it down.

## What I looked at

1. **Split refreshed from non-refreshed requests** with a refresh key-value, so CPM, fill and win rate could be compared per demand source.
2. **Compared each source's CPM on refresh vs first load.** The drop was steepest for Ad Exchange; several header-bidding partners held their prices far better.
3. **Checked whether those partners were actually eligible on refresh**: slot configs, sizes and line items.

## What we changed

We made refreshed inventory **fully open to the header-bidding partners that valued it**, and priced it on its own instead of borrowing first-load settings. Refreshed requests got their own competition rather than leaning on the buyer that discounted them most.

## The result

The CPM gap between refreshed and non-refreshed inventory narrowed, Prebid partners won more of the refresh auctions, and overall competition on those requests improved.

## What I took from it

Refresh inventory isn't one thing. Different buyers treat it very differently, so report on it separately, make sure the buyers who value it can bid, and declare it correctly in Ad Manager so buyers trust it.

Related: [When does ad refresh actually help?](/writing/when-ad-refresh-helps/) · [Bid caching](/writing/bid-caching/)
