---
title: "Prebid price granularity, explained"
description: "Price granularity decides how finely header bids are rounded before they reach your ad server. Pick it badly and you round away revenue or drown in line items."
category: "Header bidding"
topics: ["Display", "GAM", "Yield"]
kind: "Explainer"
order: 26
draft: false
faq:
  - q: "What is price granularity in Prebid?"
    a: "The set of price buckets that header bids are rounded down to before they are passed to the ad server as hb_pb. Each bucket needs a matching line item."
  - q: "What is Prebid's default price granularity?"
    a: "Medium: $0.10 increments, capped at $20 CPM."
  - q: "Which price granularity should I use?"
    a: "Use dense or a custom setup for most display. Fine steps where most bids land (usually under $3–$5) and wider steps above that keep revenue close to the real bid without thousands of line items."
  - q: "Does rounding lose money?"
    a: "Yes. Bids are rounded down, so the gap between the real bid and its bucket is lost when the line item wins at the bucket price. Coarse buckets in the busy price range lose the most."
---
**Short answer:** Prebid **rounds every bid down** to a price bucket and sends that bucket to the ad server as `hb_pb`, where a line item at that price competes. Fine buckets keep more of each bid but need more line items. For most display, **"dense" or a custom setup** with fine steps under about $3–$5 is the sensible middle.

## The standard options

| Setting | Steps | Cap |
| --- | --- | --- |
| low | $0.50 | $5 |
| medium (default) | $0.10 | $20 |
| high | $0.01 | $20 |
| auto | $0.05 to $5, $0.10 to $10, $0.50 to $20 | $20 |
| dense | $0.01 to $3, $0.05 to $8, $0.50 to $20 | $20 |

Source: [Prebid setConfig reference](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html).

## How much does rounding cost?

A $1.27 bid under **low** granularity becomes $1.00, losing 21% of that bid's value if the line item wins at $1.00. Under **dense** it stays $1.27. Above the cap, every bid is reported at the cap, so a $25 video bid under "medium" competes as $20.

The loss is largest where most of your bids fall. If 70% of display bids land between $0.20 and $2.00, that's where you need fine steps.

## How do I choose?

1. **Look at where bids land.** Use Prebid analytics or a sample of bid responses. Find the range that holds most bids and most revenue.
2. **Put fine steps there** ($0.01–$0.05), and wider ones above.
3. **Use a separate, higher-capped setup for video**, where CPMs often exceed $20. Prebid supports per-media-type granularity.
4. **Check line item count.** Each bucket needs a line item (per bidder if you don't use a single set). Make sure your line item setup matches the buckets exactly.

## How do I estimate the loss from the current setup?

For an audit, I estimate it like this:

1. Read the price buckets from the page with a Prebid debugger.
2. Estimate the share of impressions in each bucket range.
3. For each range, the average loss is about half the step size (a bid lands anywhere inside the step).
4. Loss ≈ Σ (impressions in range × half step) ÷ 1,000.

Synthetic example: 20 million monthly header-bid impressions on "low" ($0.50 steps) lose about $0.25 per 1,000 on average, or **about $5,000 a month**, compared with near-zero under dense.

## Common mistakes

- Granularity in Prebid doesn't match the line items in Ad Manager, so some buckets have nothing to target.
- The cap is too low for video or high-value inventory.
- Different partners on different granularity without line items to match.

Related: [Request-size audit](/writing/request-size-audit/) · [Prebid vs TAM vs Open Bidding](/writing/prebid-vs-tam-vs-open-bidding/)

Sources: [Prebid: price granularity](https://docs.prebid.org/adops/price-granularity.html) · [Prebid: line item considerations](https://docs.prebid.org/adops/line-item-creation.html)
