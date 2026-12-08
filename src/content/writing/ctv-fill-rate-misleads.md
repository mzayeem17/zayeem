---
title: "Why fill rate misleads in CTV, and what to measure instead"
description: "Two ad breaks can both be 90% filled and earn very different amounts. In CTV, measure seconds, not slots: revenue per 10,000 seconds requested, plus slot and impression rates per ad request."
category: "CTV"
topics: ["CTV", "Yield"]
kind: "Field note"
order: 63
draft: true
faq:
  - q: "Why is fill rate misleading for CTV ad pods?"
    a: "Because pods are measured in time. Two pods can fill the same share of seconds with different numbers and lengths of ads at different prices, and earn very different revenue."
  - q: "What is revenue per 10,000 seconds requested?"
    a: "Revenue divided by the seconds of ad time requested, times 10,000. It combines time fill rate, CPM and ad length into one number that compares pods fairly."
  - q: "Why is CPM alone not enough in CTV?"
    a: "A $10 CPM on a 10-second ad and on a 30-second ad use very different amounts of the break. CPM ignores how much of your inventory each impression consumed."
  - q: "Is revenue per second filled a good optimisation metric?"
    a: "Not on its own. It favours short ads with high per-second prices even when longer ads would fill more of the break and earn more overall."
---
**Short answer:** in CTV, an ad break is a block of **time**, so "percent filled" and CPM can both look healthy while revenue lags. The number that compares breaks fairly is **revenue per 10,000 seconds requested**. Pair it with **pod slots requested per ad request** and **impressions per ad request** to see whether demand is deep enough to keep filling the break.

## Same fill rate, different revenue

A 100-second break, repeated 1,000 times (synthetic numbers):

| | Ads filled | Seconds filled | Time fill rate | CPM | Revenue |
| --- | --- | --- | --- | --- | --- |
| Break A | 3 × 30 s | 90 | 90% | $14 | **$42** |
| Break B | 6 × 15 s | 90 | 90% | $10 | **$60** |

Identical fill rate. Break B earned 43% more, with a lower CPM.

## Same seconds, different slots

A 60-second break, 15-second ads at $10 CPM and 30-second ads at $14, 1,000 breaks:

| Combination | Slots | Time filled | Revenue |
| --- | --- | --- | --- |
| 4 × 15 s | 4 | 100% | **$40** |
| 1 × 30 s + 2 × 15 s | 3 | 100% | **$34** |
| 2 × 30 s | 2 | 100% | **$28** |

Every break is 100% filled. Revenue still varies by 43%.

## Why not optimise on revenue per second filled?

It sounds right but can mislead. Suppose a 15-second tag has a $10 floor and a 30-second tag a $13 floor. Per second, the 15-second tag looks better ($10 ÷ 15 ≈ 0.67 vs $13 ÷ 30 ≈ 0.43), so an optimiser keeps choosing it. But if there isn't enough 15-second demand to fill the break, the 30-second ads that would have filled it are pushed out, and the break goes partly empty.

## The metric that works: revenue per 10,000 seconds requested

> **RPS (requested)** = revenue ÷ pod seconds requested × 10,000

It equals **time fill rate × CPM ÷ average ad length × 10**, so it captures all three things that matter: how much of the break you filled, how much buyers paid, and how much of the break each impression used. Using the first example: Break A earns **$4.20** and Break B **$6.00** per 10,000 seconds requested.

## Two supporting rates

- **Slot rate** = pod slots requested ÷ ad requests. Shows how far into each break demand keeps going. A pod that fills 15 seconds, asks for another slot and gets nothing stops early, showing few slot requests even though the break had room for five or six.
- **Impression rate** = impressions ÷ ad requests. How many paid ads each break delivers.

On the platforms I worked with, healthy ranges were roughly **RPS above $1.40, slot rate above 2 and impression rate above 1.7**, but they differ a lot by device platform. Set your own baselines by platform.

## A CTV scorecard

| Metric | Tells you |
| --- | --- |
| Revenue per 10,000 seconds requested | Overall yield of the break |
| Time fill rate (seconds filled ÷ requested) | How much of the break sold |
| Slot rate | Demand depth through the break |
| Impression rate | Ads delivered per break |
| CPM by ad length | Price, read alongside length |
| Render rate | Ads returned that actually played |

Note that "seconds filled ÷ seconds **returned**" is a render rate, not a fill rate. Keep the two apart.

Related: [Ad pods explained](/writing/ctv-ad-pods-explained/) · [The daily CTV supply review](/writing/daily-ctv-supply-review/)

Source: [OpenRTB 2.6: pod fields](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/develop/2.6.md)
