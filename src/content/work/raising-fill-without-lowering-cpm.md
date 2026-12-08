---
title: "Raising fill without giving up CPM"
description: "A publisher had strong open-market CPMs but too many unsold impressions. A Prebid setup change captured them without lowering prices."
category: "Header bidding"
topics: ["Yield", "Display"]
kind: "Case study"
order: 14
draft: true
faq:
  - q: "How can a publisher raise fill without lowering CPM?"
    a: "Find impressions that go unsold for setup reasons, such as missing sizes, slots without header-bidding code or bids lost to timeouts, and fix those, instead of lowering floors across the board."
  - q: "Why not just lower floors to increase fill?"
    a: "Lower floors fill more but reprice every impression, including ones buyers would have paid more for. Fixing setup gaps adds impressions without touching price."
---
## The problem

The publisher already cleared good CPMs in the open market. The goal was more filled impressions **without** dragging those CPMs down. Lowering floors would have filled more, but it would have repriced every impression to do it.

## What I looked for

Instead of touching price, I looked for impressions going unsold for **setup** reasons:

1. **Sizes and slots without header-bidding demand**, using a [request-size audit](/writing/request-size-audit/).
2. **Bids lost to timing**, using Prebid analytics and the [TAM 0/1/2 split](/writing/reading-tam-0-1-2/).
3. **Bids that couldn't match a line item**, because of price granularity or missing line-item sizes. See [price granularity](/writing/prebid-price-granularity/).

## What we changed

We adjusted the Prebid setup so that impressions which had been going unsold were exposed to header-bidding demand, while floors stayed where they were.

## The result

The publisher filled impressions that would otherwise have gone unsold, and fill rate and overall ad performance improved without a CPM trade-off.

## What I took from it

Before lowering a floor to fix fill, rule out the unsold impressions that have nothing to do with price. They're usually cheaper to fix, and they don't cost you anything on the impressions you already sell well.
