---
title: "When does ad refresh actually help?"
description: "More impressions are only useful if the page earns more without weakening the reading experience."
category: "Publisher monetization"
topics: ["Yield", "Display"]
kind: "Field note"
reviewedAt: 2026-12-01
socialImage: "/images/social/when-ad-refresh-helps.webp"
order: 2
---
**The problem:** a shorter refresh interval creates more impressions, but it is unclear whether those extra impressions are worth serving.

## Compare the page, not just the ad

Start with **page RPM: revenue ÷ page views × 1,000**. Read it alongside viewability, impressions per page view, and page performance. Keep traffic comparable by placement, device, geography, and period.

## What a mixed result looks like

A synthetic test with **100,000 page views per group**:

| | Control | Refresh group |
| --- | --- | --- |
| Revenue | $600 | $660 |
| Page RPM | $6.00 | $6.60 |
| Viewability | 70% | 54% |

Revenue per page view is up **10%**, while viewability is down **16 percentage points**. I would inspect where the additional impressions occurred and whether buyer demand or the reading experience weakened before expanding the change.

## Three checks before rollout

1. **Watch the page.** Test visible and out-of-view slots, background tabs, and long sessions. Check layout shifts and loading behavior on mobile too.
2. **Match the declaration.** In Ad Manager, declare the inventory, trigger, and minimum interval accurately. The declaration does not implement refresh on the page. Check the applicable platform and buyer requirements.
3. **Keep a comparison.** Test eligible placements against a control where feasible. Record concurrent changes and define when to pause or roll back.

There is no universal winning interval. Start with the placement and how people use the page.

[Refresh project note](/work/ad-refresh/) · [Google’s refresh requirements](https://support.google.com/admanager/answer/6286179?hl=en)

<details class="reading-context"><summary>Why this question comes up</summary><p><a href="https://www.reddit.com/r/adops/comments/1ra5gyw/optimal_ad_refresh_rate/">Practitioners debating 30 versus 60 seconds</a> illustrate the practical choice. Their preferences are not controlled evidence. The figures above are an explanatory example.</p></details>
