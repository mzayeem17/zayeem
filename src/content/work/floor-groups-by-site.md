---
title: "One floor for every site was costing money both ways"
description: "Grouping a multi-site publisher's sites into three pricing buckets cut house rates where floors were too high and lifted eCPM where they were too low."
category: "Yield"
topics: ["Yield", "GAM"]
kind: "Case study"
order: 10
draft: true
outcome: "eCPM up 5%, 11% and 24% across the three site groups"
faq:
  - q: "What is inventory slicing for price floors?"
    a: "It means splitting inventory into segments that buyers value differently, such as sites, devices or ad types, and pricing each segment with its own rule instead of one shared floor."
  - q: "How do you decide which sites go in the same bucket?"
    a: "Compare viewability and click-through rate first, then house and unfilled rates, then eCPM. Sites that look alike on all three can share a floor."
  - q: "What is the minimum split a publisher should price separately?"
    a: "At least site (or site group), ad type, and device category. Browser or OS, slot position, geography and key-values come next."
---
## The problem

A publisher ran many sites in one Google Ad Manager network, and every site sat under the same pricing-rule floors. The sites did not perform alike. Some carried far more unmonetised requests than others; some cleared well above the floor every day.

One floor for all of them caused two losses at once:

- **Where the floor was too high**, requests went to house ads or unfilled.
- **Where the floor was too low**, buyers who would have paid more didn't have to.

## What we did

We grouped the sites by how they actually performed, rather than by owner or vertical, and gave each group its own rule.

1. **Pulled six months of history per site**: viewability, CTR, house rate, unfilled rate and remnant eCPM (programmatic revenue × 1,000 ÷ programmatic, house and unfilled impressions combined).
2. **Bucketed by similarity, in order of weight:** viewability and CTR, then house and unfilled rates, then eCPM. That produced three groups.
3. **Priced each bucket from its own data.** The group with high house rates got a lower floor. The two groups clearing comfortably got higher ones.
4. **Excluded the new buckets from the old shared rule**, so the higher of two overlapping prices could not quietly apply.

## The result

| Site group | House rate | Remnant eCPM |
| --- | --- | --- |
| Bucket 1 (floor was too high) | 19% → 10% | $0.76 → $0.80 (+5%) |
| Bucket 2 (floor was too low) | 7% → 5% | $1.05 → $1.17 (+11%) |
| Bucket 3 (floor was too low) | 1.3% → 1.7% | $0.94 → $1.17 (+24%) |

Bucket 1 filled more and still earned slightly more per impression. Buckets 2 and 3 were being sold below what buyers were willing to pay; raising their floors lifted eCPM with little or no cost to fill.

## What I took from it

A shared floor is a compromise that is wrong for almost every segment it covers. When sites, devices or formats behave differently, they need different prices. If a team wants the least maintenance possible, I still recommend separate rules for **site (or site group), ad type and device**. That alone captures most of the gap.

Read more: [How many pricing rules does a publisher need?](/writing/how-many-pricing-rules/)
