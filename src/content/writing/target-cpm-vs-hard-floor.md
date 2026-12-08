---
title: "Target CPM or hard floor: which should you use?"
description: "A hard floor protects price; target CPM protects fill. How each behaves, how fast buyers react, and when I pick one over the other."
category: "Yield"
topics: ["GAM", "Yield"]
kind: "Explainer"
order: 11
draft: true
faq:
  - q: "What is the difference between a hard floor and target CPM in Google Ad Manager?"
    a: "A hard floor rejects every bid below the price. Target CPM lets Ad Manager move the floor up or down per request so that the average CPM lands at or above your target, which usually raises fill at a slightly lower eCPM."
  - q: "Does target CPM increase revenue?"
    a: "It can, mainly by filling requests a hard floor would have lost. Google's own example shows more revenue at a lower eCPM. It is less reliable on new rules, thin data, or traffic that swings a lot."
  - q: "How long does it take buyers to adjust to a floor change?"
    a: "Google's demand sees the new floor immediately. Other header-bidding SSPs only learn it by being rejected, so a hard-floor change usually settles within about two weeks, while target CPM changes can take more than 30 days."
  - q: "Should I raise the price when switching from a floor to target CPM?"
    a: "No. Google recommends keeping the same value when switching, then measuring the change."
---
**Short answer:** use a **hard floor** when protecting price is the priority and the segment fills well. Use **target CPM** when house or unfilled rates are the bigger problem and you can accept a lower average price to fill more. Don't switch the whole account at once. Test one segment.

## How does each one work?

- **Hard floor:** every bid below the price loses. Fill tends to fall and eCPM tends to rise.
- **Target CPM:** Ad Manager sets a floor per request, sometimes above and sometimes below your number, aiming for an average at or above it. More low bids win, so fill rises and eCPM usually dips a little.

Target CPM is the default option in Google Ad Manager pricing rules. You choose per rule.

## A simple example

Synthetic numbers, 1,000 requests on one segment, best bid shown per request band:

| Requests | Best bid | Hard floor $2.00 | Target CPM $2.00 |
| --- | --- | --- | --- |
| 500 | $2.60 | Wins at $2.60 | Wins (floor may sit near $2.00) |
| 300 | $1.70 | Lost | Can win if the average holds |
| 200 | $0.90 | Lost | Lost (too far below) |
| **Revenue** | | **$1.30** | **up to $1.81** |
| **eCPM** | | **$2.60** | **about $2.26** |

The target-CPM column is the best case: it assumes Ad Manager can admit all 300 middle bids and still average above $2.00. Real results depend on bid density.

## How fast do buyers react to each?

This is the part that rarely makes it into documentation. When a pricing rule changes, Google's own demand (Ad Exchange and Open Bidding) sees the new floor immediately. Other header-bidding partners only discover it by losing auctions at certain prices, so their response is slower.

With a hard floor, partners learn a single, stable line. In my experience performance settles within about **two weeks**. With target CPM the effective floor keeps moving, so partners take longer to find it, and recovery after a floor set too low can take **more than 30 days**.

## What I saw in practice

Two patterns from publisher work (anonymised):

- **Video, start of a year.** A publisher with high video house rates switched to target CPM. House rates dropped, as intended. eCPM took several months to recover, even after switching back to a hard floor.
- **Year-end, two publishers.** From December to January, both lowered floors. The one on target CPM kept fill steady (house 25% → 22%) but eCPM fell 38%. The one on hard floors gave up some fill (house 13% → 17%) and eCPM fell 23%.

Neither is a controlled test, and January always drops. Together they suggest target CPM holds fill but can undervalue inventory when demand is weak.

## Which should you choose?

| Situation | My default |
| --- | --- |
| Stable, well-filled display segment | Hard floor |
| High house or unfilled rate, price less critical | Target CPM, tested on one segment |
| New rule or very little history | Hard floor until there's data |
| Traffic that swings sharply by day or season | Hard floor, updated on a schedule |
| You want Google to set it | [Optimized floors](/writing/google-optimized-floors-and-adx-multiplier/), A/B tested first |

## How to set the first value

- **Hard floor:** find the partner winning the most impressions at the lowest CPM (often Ad Exchange) and set the floor slightly above that partner's CPM. Iterate.
- **Target CPM:** start at your current programmatic CPM. Nudge about $0.10 down if house rate is high (over ~25%), or up if it is very low (under ~10%).

Then measure revenue per request, not just eCPM. See [Before changing a price floor](/writing/before-changing-a-price-floor/).

Sources: [Google: understand target CPM](https://support.google.com/admanager/answer/10357452?hl=en) · [Google: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en)
