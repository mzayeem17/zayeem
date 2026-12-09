---
title: "The daily CTV supply review: a morning routine for video ad ops"
description: "A repeatable before-standup routine for CTV and video supply: the four reports to pull, tags to chase, bundles to block, buyers to scale, and what to bring to the call."
category: "CTV"
topics: ["CTV", "Ad ops"]
kind: "How-to"
order: 65
featured: 7
draft: false
faq:
  - q: "What should a CTV ad ops team check every day?"
    a: "Today versus the last seven days for supply sources and buyers, at both source and app-bundle level; new tags or endpoints that haven't gone live; top and dropped buyers; and bundles with no fill."
  - q: "When should you block a CTV app bundle?"
    a: "When it has shown 0% fill over a reasonable lookback, such as seven days, and you've checked it isn't a targeting or pricing mismatch you can fix."
  - q: "How do you keep testing blocked supply?"
    a: "Duplicate the tag or endpoint at a low QPS cap and keep it open, so new activity on blocked bundles can still show up."
---
**Short answer:** before the morning call, compare **today against the last seven days** for supply and buyers, **chase tags that haven't gone live**, **block bundles with no fill**, and arrive with **three to five specific ideas**. The routine takes about an hour once the reports are saved.

## 1. Pull four reports (today vs 7-day lookback)

| Report | Level | What you're looking for |
| --- | --- | --- |
| Supply | Source | Sources up or down sharply |
| Supply | Source + app bundle / domain | Which bundles drove the change |
| Demand | Buyer | Top buyers, new buyers, buyers who dropped |
| Demand | Buyer + app bundle / domain | Where each buyer is (or isn't) spending |

Flag any serving problem first (a source at zero, a buyer gone), then opportunities.

## 2. Chase tags and endpoints sent in the last three days

- List every tag or endpoint sent to partners recently.
- Mark which have gone live.
- Follow up on anything not live after **a couple of days**.

## 3. Review buyers

- **Top buyers:** who's spending most, and where.
- **Scaling opportunities:** campaigns clearing well with room to grow (more supply, lower floors on matched inventory).
- **Dropped campaigns:** write down why (budget ended, blocked bundle, floor change, creative errors) so it's not rediscovered next week.

## 4. Review supply

- **Sources producing impressions:** is all applicable demand targeting them?
- **Sources not producing:** check demand targeting and floor alignment first, then raise it with the publisher with concrete suggestions.

## 5. Block dead bundles, carefully

- Block bundles with **0% fill over the last seven days**.
- **Duplicate the tag or endpoint at a low QPS cap** without the block, so new activity can still prove itself.
- **Edit existing lists** instead of stacking new block and allow lists on top of each other.
- **Name lists clearly**: `Source – BL – date`, `Source – WL – date`.
- Review blocked bundles **weekly**.

## 6. Bring three to five ideas to the call

Each with the data behind it, for example: "Buyer X spends on bundle Y on source A but isn't targeting source B, which has the same bundle. Ask to add it." Aim the list at a concrete goal, such as a revenue target for the month.

## 7. After the call

- Cross-check publishers that exist on more than one platform.
- Recommend next steps per source: new tags or endpoints, pricing to offer in outreach.

## Why the routine matters

Most CTV revenue loss is quiet: a tag that never went live, a bundle that stopped filling, a buyer who left without anyone noticing. A short daily routine catches these in a day instead of a month.

Related: [CTV ad pods explained](/writing/ctv-ad-pods-explained/) · [How a CTV ad request flows](/writing/ctv-ad-request-flow-tiers/)
