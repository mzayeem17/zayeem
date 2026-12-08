---
title: "Before you reconcile partner revenue: gross, net, time zone and currency"
description: "Most 'discrepancies' between your ad server and a demand partner are definitions, not missing money. The questions to settle with every partner before the first report arrives."
category: "Reporting"
topics: ["Ad ops"]
kind: "Checklist"
order: 50
draft: false
faq:
  - q: "What is the difference between gross and net revenue in ad reporting?"
    a: "Gross is what the buyer paid before the partner's revenue share. Net is what the publisher receives after it. Comparing one partner's gross with another's net makes a large false discrepancy."
  - q: "Why do time zones cause reporting discrepancies?"
    a: "A day in UTC and a day in New York time cover different hours. Daily totals won't match unless both sides report in the same time zone; weekly or monthly totals line up better."
  - q: "What fees can be deducted from partner revenue?"
    a: "Besides the revenue share, some partners deduct tech, data or invalid-traffic fees. Ask for a list in writing before go-live."
  - q: "What is an acceptable discrepancy between ad server and partner?"
    a: "Many teams treat up to about 5% as normal and investigate above that, once definitions, time zones and currencies are aligned."
---
**Short answer:** before comparing any partner's numbers with your ad server, agree on five things: **gross or net, the exact revenue share and fees, currency, time zone, and the breakdowns you'll get.** Most "missing revenue" disappears once those are aligned. What's left is a real discrepancy worth investigating.

## The questions to ask every partner

### Revenue structure
- Is revenue reported **gross** (before your revenue share) or **net** (after)?
- What is the **exact revenue share**?
- Are any **other fees** deducted: tech, data, invalid traffic (IVT)?
- In what **currency**? At what exchange rate, and on which date?

### Timing
- In what **time zone** are daily totals cut?
- How long until data is **final** (many partners adjust for IVT after a few days)?

### Granularity
Can you get the data broken down by:
- Country or region
- Device (desktop, mobile web, app, CTV)
- Format (display, video, native)
- Domain or app
- Ad unit or placement

### Metrics
- Bid requests, bids, impressions, fill rate, win rate, revenue, eCPM.

### Delivery
- **API** (preferred: automatic and repeatable), scheduled email reports, or dashboard only?

## A small example of a false discrepancy

Synthetic numbers for one day:

| Source | Reported revenue | Basis |
| --- | --- | --- |
| Ad server (header-bidding line items) | $1,000 | Net bid value, New York time |
| Partner dashboard | $1,250 | Gross, UTC |

On the face of it, a 25% gap. With a 20% revenue share, the partner's net is **$1,000**. The remaining daily noise comes from the five-hour time-zone offset, which mostly evens out over a week.

## A reconciliation routine

1. **Align definitions** (the list above) in writing at onboarding.
2. **Compare weekly or monthly**, not daily, unless time zones match.
3. **Compare impressions before revenue.** If impressions agree, the gap is pricing or fees; if not, it's counting.
4. **Investigate above your threshold** (around 5% is common). See [how I investigate a discrepancy](/writing/how-i-investigate-ad-discrepancy/).
5. **Record each partner's settings** in one sheet so the next person doesn't start over.

Related: [When two ad reports disagree](/writing/how-i-investigate-ad-discrepancy/)
