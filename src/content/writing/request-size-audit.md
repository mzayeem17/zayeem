---
title: "Are your bidders bidding on the sizes you request?"
description: "A request-size audit finds sizes with no header-bidding demand and partners returning the wrong size. Here's how to run one in Google Ad Manager."
category: "Header bidding"
topics: ["Ad ops", "Display", "GAM"]
kind: "How-to"
order: 24
draft: false
faq:
  - q: "What is a request-size audit?"
    a: "A check that every ad size your pages request has demand from every channel you expect (direct, Ad Exchange, Prebid, Amazon, Open Bidding), and that header bidders return bids in sizes the slot can actually show."
  - q: "Why would a header bid fail to serve?"
    a: "If a partner bids with a size the slot didn't request, or that no header-bidding line item targets, the bid can't render and the impression goes to someone else or stays unfilled."
  - q: "Can I see hb_size by requested size in a normal Ad Manager report?"
    a: "Not reliably. The key-value and the requested sizes don't combine well in standard reports. Log-level data (Data Transfer files) is the dependable way to compare them."
---
**Short answer:** pull impressions and revenue by **requested ad size × demand channel**, and look for sizes where Prebid or Amazon never appear. Then use **log-level data** to compare each header bid's `hb_size` with the sizes the slot requested. Missing code on a size and bids in the wrong size are both common, and both are cheap to fix.

## What problems does it find?

1. **A size with no header-bidding demand.** A slot requests 300×600, but the Prebid and Amazon configs only list 300×250. Every 300×600 impression goes to Ad Exchange or house ads without header-bid competition.
2. **A partner bidding the wrong size.** The partner returns 728×90 for a slot that requested 970×250. The bid can't render in that slot, so it's wasted.
3. **Line items missing a size.** Header-bidding line items don't target every size, or creatives aren't set up for it, so a valid bid has nothing to match.

## How do I check demand by size?

In Google Ad Manager, run two reports:

- **Requested ad unit sizes × Demand channel × Programmatic channel**, with impressions and revenue.
- The same report **with Advertiser**, so you can map header-bidding advertisers (each Prebid partner usually has its own advertiser) to a channel.

Pivot sizes against channels. Any expected channel with zero impressions on a high-volume size is a lead.

| Requested size | Ad Exchange | Prebid | Amazon | Direct |
| --- | --- | --- | --- | --- |
| 300×250 | ✓ | ✓ | ✓ | ✓ |
| 728×90 | ✓ | ✓ | ✓ | – |
| **300×600** | ✓ | **–** | **–** | – |

(Synthetic example.) Here 300×600 is missing both header-bidding integrations.

## How do I check bids are in the right size?

Standard reports don't line up `hb_size` with requested sizes well. Use log-level data (Ad Manager Data Transfer):

1. Pull requested sizes and the custom targeting string for each impression.
2. Extract `hb_size` (and `hb_bidder`) from the targeting.
3. Flag rows where `hb_size` isn't among the requested sizes.
4. Group by bidder.

## What do I do with the results?

- **Missing channel on a size:** confirm with the site team whether that's intended (some sizes are direct-only). If not, add the size to the Prebid ad unit and Amazon slot config, and make sure line items and creatives cover it.
- **Partner bidding the wrong size:** send the partner examples and ask them to remap. Remove the size from their config until it's fixed.
- **Line item gaps:** add the size to the header-bidding line items and creatives.

## When should I run it?

After any layout change, after adding a partner, and quarterly otherwise. It's one of the quickest audits that regularly finds money.

Related: [Prebid vs TAM vs Open Bidding](/writing/prebid-vs-tam-vs-open-bidding/) · [Prebid price granularity](/writing/prebid-price-granularity/)

Sources: [Prebid: ad server key-values](https://docs.prebid.org/features/adServerKvps.html) · [Prebid: line item considerations](https://docs.prebid.org/adops/line-item-creation.html)
