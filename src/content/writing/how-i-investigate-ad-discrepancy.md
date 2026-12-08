---
title: "When two ad reports disagree"
description: "Align the counts, isolate the gap, and send an escalation someone can reproduce."
category: "Campaign operations"
topics: ["Ad ops", "GAM"]
kind: "Field note"
reviewedAt: 2026-12-01
socialImage: "/images/social/how-i-investigate-ad-discrepancy.webp"
order: 3
---
**The problem:** the ad server reports delivery, but another platform counts fewer impressions. Changing tags immediately can make the investigation harder.

## First, compare the same thing

Match dates, time zones, line items, creatives, and event definitions. Exclude unfilled requests from an impression comparison. Save both original exports before transforming them.

**Synthetic example:** 100,000 impressions in Ad Manager versus 82,000 in a third-party report is an **18% gap using Ad Manager as the denominator**. That number alone does not identify the cause.

## Find where the gap starts

| Pattern | Next check |
| --- | --- |
| One creative or device | Inspect the tag, macros, and network calls on a live test page. |
| A sudden change on one day | Compare configuration changes and platform incidents. |
| A similar gap everywhere | Check counting methods, filtering, and reporting scope. |
| Requests appear, tracking does not | Trace the response, creative load, and measurement call separately. |

Investigate while the campaign is running when possible. Live delivery gives you evidence that may disappear after it ends.

## Make the handoff useful

Send the aligned daily reports, affected line item and creative IDs, first affected date, a test URL, and the checks already completed. State which event differs and what remains unknown.

The resolution might be a configuration correction, an explained counting difference, or a platform investigation. Recheck the same report slice after any fix; do not close the issue just because the overall percentage fell.

[Google’s discrepancy guide](https://support.google.com/admanager/answer/6160380?hl=en)

<details class="reading-context"><summary>Why this question comes up</summary><p><a href="https://www.reddit.com/r/adops/comments/y7ydra/">One practitioner reported a much larger desktop gap than mobile</a>. That is a useful reason to segment the data, not evidence of a particular cause. This guide is a diagnostic approach, not a retelling of their campaign.</p></details>
