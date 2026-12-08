---
title: "Before changing a price floor"
description: "Higher eCPM, lower revenue? Check how much demand you lost before raising the floor again."
category: "Yield"
topics: ["Yield"]
kind: "Field note"
reviewedAt: 2026-12-01
socialImage: "/images/social/before-changing-a-price-floor.webp"
order: 1
---
**The problem:** impression eCPM improves after a pricing change, but the publisher earns less. The remaining impressions are worth more; too few requests may be turning into paid impressions.

## Start with revenue per request

Compare the same inventory and period. Read impression eCPM alongside revenue, requests, and rendered impressions. Here, “fill” means rendered impressions divided by requests. Platform reports may define it differently.

## A 30-second example

Synthetic values, with **one million requests** in each scenario:

| | Before | After |
| --- | --- | --- |
| Fill | 75% | 60% |
| Impression eCPM | $2.00 | $2.40 |
| Revenue | $1,500 | $1,440 |
| Revenue per 1,000 requests | $1.50 | $1.44 |

Impression eCPM rose **20%**. Revenue fell **4%**.

At $2.40, break-even fill is **75% × $2.00 ÷ $2.40 = 62.5%**. This checks the arithmetic at equal request volume; it does not predict how buyers respond to a floor change.

## What I would check next

1. **Locate the loss.** Split results by placement, device, geography, and demand source. Separate unfilled requests from failures after an ad response.
2. **Inspect the rule.** Confirm targeting, overlaps, and whether it uses a fixed floor or target CPM. These behave differently.
3. **Test one change.** Record the baseline, comparison group, review window, and rollback condition. Check revenue per request alongside delivery before expanding.

Use impression-based eCPM in this calculation. Multiplying request-based eCPM by fill would count the fill effect twice.

[Try the calculator](/tools/) · [Google’s pricing-rule documentation](https://support.google.com/admanager/answer/9298008?hl=en)

<details class="reading-context"><summary>Why this question comes up</summary><p>AdOps practitioners ask whether a higher floor can raise CPM without losing fill. <a href="https://www.reddit.com/r/adops/comments/13rt1b9/">This discussion</a> captures the tradeoff. The example above is synthetic; it does not reproduce a commenter’s results.</p></details>
