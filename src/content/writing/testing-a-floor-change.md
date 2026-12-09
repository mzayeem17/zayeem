---
title: "How do you test a price floor change?"
description: "Pre/post analysis versus a true A/B split: how each works, where each misleads, and a test plan I would trust."
category: "Yield"
topics: ["Yield", "GAM"]
kind: "Explainer"
order: 13
featured: 3
draft: false
faq:
  - q: "What is the best way to test a new price floor?"
    a: "An A/B split of the same inventory over the same dates, so market swings hit both groups equally. In Google Ad Manager, a manual pricing-rule experiment does this without site changes."
  - q: "What is wrong with a pre/post floor analysis?"
    a: "The before and after periods sit in different markets. Seasonality, budget changes and news cycles move CPMs on their own, so part of the change you see has nothing to do with the floor."
  - q: "How long should a floor test run?"
    a: "At least 7 days to cover a full weekly cycle. Two weeks is safer for header-bidding partners, who learn a new floor slowly. Google Ad Manager experiments allow 7 to 31 days per trial."
  - q: "What split should a floor test use?"
    a: "80:20 or 70:30 is usually enough, with the larger share on the current floor. Very small test groups may not be large enough to change how buyers bid."
---
**Short answer:** an **A/B split** on the same inventory over the same dates is the test to trust. A **pre/post comparison** is quicker but mixes the floor's effect with everything else that changed in the market. If you use Google Ad Manager, a **manual pricing-rule experiment** gives you an A/B split without touching the site.

## How does a pre/post analysis work?

You measure a period before the change, make the change, and measure a period after.

- Use date ranges of equal length. If you can't, compare daily averages.
- Match days of the week. A Monday-to-Sunday "before" against a Thursday-to-Wednesday "after" adds noise.
- Compare **revenue per 1,000 requests**, house rate and unfilled rate, not only eCPM.

**Where it misleads:** the two periods sit in different markets. A floor raised on 20 November and measured against early November will look brilliant because Q4 budgets were rising anyway. To correct for that, compare against a control segment that didn't change, or against last year's movement for the same weeks.

## How does an A/B floor test work?

You split the same inventory into two groups and give each a different price.

1. **Split the traffic.** 80:20 or 70:30 works well, with the larger share (A) on the current floor and the smaller share (B) on the test price. Publishers often do this with a key-value set on the page, which needs developer work.
2. **Create two rules**, one targeting A and one targeting B.
3. **Run both over the same dates.** Market swings now hit both groups equally.
4. **Compare remnant eCPM** and revenue per request. If B wins, move A to B's price and push B further next cycle.

### Using Google Ad Manager experiments instead

Ad Manager's manual experiments include a **pricing rule** type that changes the floor for a share of traffic and compares it against control ([Google](https://support.google.com/admanager/answer/9799933)). Things to know:

- Each trial runs **7 to 31 days**.
- You can set **auto-pause** if revenue loss crosses a threshold.
- Overlapping traffic is included, so reported CPM can fall below the test floor.
- Very small test shares may not move buyer behaviour, so results can understate a full rollout.
- Check total network revenue too, not only the variation versus control.

## How long should a floor test run?

At least **seven days**, to cover the weekly cycle. I prefer **two weeks** for hard floors. Ad Exchange and Open Bidding see a new floor immediately, but other header-bidding partners only learn it by being rejected, and that takes time. Target-CPM rules settle more slowly still. Avoid the last week of December and the first week of January; nothing measured then is typical.

## A test plan I would trust

| Item | Write it down before starting |
| --- | --- |
| Hypothesis | "Raising the mobile US floor from $0.80 to $0.95 increases revenue per request." |
| Inventory | Exact rule, targeting and exclusions |
| Split | 80:20, control on current floor |
| Primary metric | Revenue per 1,000 requests |
| Guardrails | House rate, unfilled rate, viewability |
| Duration | 14 days, no other changes on this inventory |
| Stop rule | Revenue per request down more than 5% after 72 hours |
| Decision | Adopt, reverse, or test the next price |

Write the result down even when the test fails. Floor history is the most useful input the next time you set a price.

Related: [Before changing a price floor](/writing/before-changing-a-price-floor/) · [Should you raise or lower the floor?](/writing/floor-adjustment-matrix/)

Sources: [Google Ad Manager: manual experiments](https://support.google.com/admanager/answer/9799933) · [Google: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en)
