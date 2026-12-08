---
title: "How many pricing rules does a publisher need?"
description: "Most publishers can run a clean, effective Google Ad Manager pricing-rule setup in under 50 rules. Here is how to decide what earns its own rule."
category: "Yield"
topics: ["GAM", "Yield"]
kind: "Explainer"
order: 10
draft: true
faq:
  - q: "How many unified pricing rules can a Google Ad Manager network have?"
    a: "Google Ad Manager allows up to 200 pricing rules per network. Planning to stay under about 150 leaves room for new inventory and tests."
  - q: "What happens when two pricing rules overlap?"
    a: "When two rules cover the same impression, Ad Manager applies the higher price. That is why overlapping rules quietly raise floors and need regular checks with the overlap tool."
  - q: "Should every site get its own pricing rule?"
    a: "Only if you have a handful of sites. With more than about ten, group sites into buckets that behave alike on viewability, house and unfilled rate, and eCPM, then give each bucket a rule."
  - q: "Do pricing rules block advertisers?"
    a: "No. Pricing rules only set prices. Blocking is done with protections."
---
**Short answer:** most publishers need **fewer than 50 pricing rules**. Large, varied networks can justify 75 to 125. Stay under about 150 so there is room for new inventory and tests. Google Ad Manager's hard limit is 200 rules per network.

A pricing rule (in Google Ad Manager, a *unified pricing rule*) sets the minimum or target price that non-guaranteed demand must meet on the inventory it targets. More rules let you price more precisely. They also cost more time every time you update floors, and they overlap in ways that are easy to miss.

## Which splits deserve their own rule?

Start with the splits buyers already price differently. Three are close to universal:

| Split | Why it matters | When to separate |
| --- | --- | --- |
| **Inventory type** (display vs video) | Video budgets and bids sit on a different scale. | Always. |
| **Device category** | Desktop and mobile are separate markets for buyers, even when today's CPMs look alike. | When either side carries more than about 10% of traffic. |
| **Site** | Audiences on a news site and an entertainment site engage differently, and bids follow. | Always, but bucket sites once you pass about ten. |

Then add the splits that only matter for some publishers:

- **Geography**, when international traffic is meaningful (roughly 10% or more). A region carrying 20% or more of traffic usually earns its own rule. If 90% of traffic is one country, group everything else as "international".
- **Operating system on mobile** (iOS vs everything else) and **browser on desktop** (Chrome vs the rest). Both are proxies for how much identity signal a bid request carries, which moves bids.
- **Key-values** for slot position, page type or a test group. Useful, but stop at the level buyers can see. Buyers price a placement; finer slices are hard to maintain and rarely priced differently.
- **Sizes, advertisers and brands** as additional targeting inside a rule rather than as new rules. A 970×250 attracts higher bids than a 728×90 in the same slot.

## How do I keep the number of rules down?

Work top-down first (the splits above), then bottom-up from data when the combinations multiply too fast.

1. **Bucket by performance.** Group sites, regions, browsers or devices that behave alike. Compare viewability and CTR first, house and unfilled rates second, and eCPM third.
2. **Use additional targeting.** Inside one rule, set separate prices for sizes, creative types or video duration instead of creating new rules.
3. **Fold in small segments.** A device category with under 10% of impressions and under 5% of revenue can sit with the device it most resembles.

For pricing analysis, I measure eCPM on the inventory the floor actually touches:

> **Remnant eCPM** = programmatic revenue × 1,000 ÷ (programmatic impressions + house impressions + unfilled impressions)

This counts the requests a high floor pushed to house ads or left unfilled, so a floor that "raises CPM" but loses fill shows up as the loss it is.

## How much effort does each size of setup take?

| Setup | Rules | Good for | Maintenance |
| --- | --- | --- | --- |
| Minimal | 10–25 | One or two sites, one main market | Site × ad type × device. Quick quarterly updates. |
| Standard | 25–50 | Most publishers | Adds geography, OS or browser buckets. Monthly updates are realistic. |
| Detailed | 75–125 | Large, varied networks | Needs reporting templates and a person who owns floors. |

Above roughly 75 rules, setup, changes and seasonal updates take noticeably longer, and the risk of an overlap you didn't intend goes up.

## When should I change the rule structure?

Treat the structure as mostly stable. Change it when the inventory changes:

- **A slot changes size** (for example a 970×250 becomes a 728×90): update the rule targeting that size.
- **New inventory arrives** (for example outstream video for the first time): give it its own rule.
- **You split something out:** exclude the new segment from the older rules that still target it, or the higher of the two prices will apply.

Prices change far more often than structure. See [how often to update floors](/writing/how-often-to-update-price-floors/) for the cadence.

## A checklist before you add a rule

- Does this segment carry enough traffic or revenue to matter?
- Do buyers price it differently, in the data, over at least six months?
- Could additional targeting inside an existing rule do the job?
- Have you excluded it from older rules, and checked overlaps?
- Will someone actually update this rule's price each cycle?

Sources: [Google Ad Manager: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en) · [Google: target CPM](https://support.google.com/admanager/answer/10357452?hl=en)
