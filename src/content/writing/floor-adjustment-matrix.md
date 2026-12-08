---
title: "Should you raise or lower the floor? A simple decision matrix"
description: "Read fill, CPM, bid rate and win rate together to decide the next floor move, by device, format and region."
category: "Yield"
topics: ["Yield", "Video"]
kind: "Field note"
order: 15
draft: false
faq:
  - q: "When should a publisher raise its price floor?"
    a: "When fill is high and CPM is low on the same inventory. Buyers are winning easily at low prices, so there is room to ask for more."
  - q: "When should a publisher lower its price floor?"
    a: "When fill is low but the bids that do win are priced high. The floor is likely cutting off buyers who would pay a little less."
  - q: "What does a high bid rate with a low win rate mean?"
    a: "Partners are bidding, but losing. Either the floor is above most of their bids, or stronger demand is beating them. Check where their bids land relative to the floor."
  - q: "Should video and CTV have higher floors than display?"
    a: "Usually yes. Video and CTV draw larger budgets, so start their floors higher, and test skippable and non-skippable video separately."
---
**Short answer:** **high fill with low CPM → raise the floor. Low fill with high CPM → lower it.** Low fill with low CPM is not a floor problem; fix demand or setup first. And when partners bid often but rarely win, check whether the floor sits above their bids.

## The matrix

Read these on the same inventory and the same dates, weekly:

| What you see | What it usually means | Move |
| --- | --- | --- |
| **High fill + low CPM** | Buyers win easily at low prices | Raise the floor a step |
| **Low fill + high CPM** | The floor cuts off buyers just below it | Lower the floor a step |
| **Low fill + low CPM** | Weak demand, or a setup issue | Don't touch the floor yet: check integration, sizes, ads.txt, and talk to the partner |
| **High bid rate + low win rate** | Bids arrive but lose | Floor too high for that partner, or stronger competition |
| **High fill + high CPM** | Healthy | Leave it; test a small increase on a share of traffic |

"A step" means a small move you can measure: 5–10% of the current floor is a sensible size.

## Which numbers do I track?

- **Bid rate** (also called match rate): bids ÷ bid requests sent to a partner.
- **Win rate**: impressions won ÷ bids.
- **Fill rate**: impressions ÷ ad requests (or by your platform's definition; keep it consistent).
- **eCPM**: revenue × 1,000 ÷ impressions.
- **Revenue per 1,000 requests**: the number that settles arguments.
- **VAST error rate** for video, so you don't mistake player failures for weak demand.

## Where should floors start?

When onboarding a partner or opening new inventory, I start low and climb:

- **By region:** set tiers, for example Tier 1 (US, UK, Canada, Australia), Tier 2 (Western Europe, Gulf states), Tier 3 (rest of world). Open with low floors and raise them as demand proves itself.
- **By device:** desktop and CTV can start higher (better viewability, premium screens). Mobile web starts lower to build bid density.
- **By format:** video and CTV get higher floors than banner and native. Test **skippable and non-skippable** video separately.

## Three traps

1. **Reading eCPM alone.** A higher floor almost always raises eCPM. It is revenue per request that tells you whether it paid. See [Before changing a price floor](/writing/before-changing-a-price-floor/).
2. **Moving several things at once.** If you add a partner and change the floor in the same week, you won't know which did what.
3. **Ignoring the calendar.** Late December through mid-January, every metric looks bad. Don't "fix" floors upward then. See [testing a floor change](/writing/testing-a-floor-change/).

Related: [Testing a floor change](/writing/testing-a-floor-change/) · [Optimized floors and bidder-specific floors](/writing/google-optimized-floors-and-adx-multiplier/)
