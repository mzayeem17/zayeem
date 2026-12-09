---
title: "Why did CPM go up but revenue go down?"
description: "Break revenue into requests, fill and CPM, and most 'mysterious' revenue changes explain themselves. A worked decomposition and the questions to ask next."
category: "Reporting"
topics: ["Yield", "Ad ops"]
kind: "Explainer"
order: 51
featured: 2
draft: false
faq:
  - q: "How can CPM increase while revenue decreases?"
    a: "If fewer impressions are sold, a higher price per impression can still mean less money overall. That happens when floors rise, demand drops out, traffic falls or fill falls."
  - q: "What is revenue decomposition in ad operations?"
    a: "Splitting revenue into its drivers, usually ad requests × fill rate × CPM ÷ 1,000, and measuring how much each one contributed to a change."
  - q: "What is the difference between eCPM and RPM?"
    a: "eCPM is revenue per thousand impressions. RPM is revenue per thousand page views (or sessions, or requests). RPM captures fill and ad density; eCPM doesn't."
  - q: "Which metric should a publisher watch most?"
    a: "Revenue per thousand requests or page views, because it combines volume, fill and price. Watch CPM and fill underneath it to explain changes."
---
**Short answer:** **revenue = requests × fill × CPM ÷ 1,000.** If CPM rises but fill or requests fall by more, revenue drops. Split every revenue change into those three parts before deciding what to fix.

## The formula

> **Revenue = ad requests × fill rate × eCPM ÷ 1,000**

- **Ad requests** move with traffic, layout, refresh and lazy loading.
- **Fill rate** (impressions ÷ requests) moves with floors, demand and setup errors.
- **eCPM** (revenue × 1,000 ÷ impressions) moves with demand, seasonality, viewability and floors.

**RPM** (revenue per thousand page views) wraps all three together, which is why it's the better headline number.

## A worked example

Synthetic month-on-month numbers:

| | Last month | This month | Change |
| --- | --- | --- | --- |
| Ad requests | 100M | 95M | −5% |
| Fill rate | 70% | 60% | −14% |
| Impressions | 70M | 57M | −19% |
| eCPM | $1.50 | $1.70 | **+13%** |
| Revenue | $105,000 | $96,900 | **−8%** |

CPM rose 13%, but revenue fell 8%. How much did each part contribute? Change one factor at a time, in order:

1. **Requests:** 95M × 70% × $1.50 = $99,750 → **−$5,250**
2. **Fill:** 95M × 60% × $1.50 = $85,500 → **−$14,250**
3. **CPM:** 95M × 60% × $1.70 = $96,900 → **+$11,400**

Fill did the damage. A floor increase is the classic cause: fewer, pricier impressions. See [Before changing a price floor](/writing/before-changing-a-price-floor/).

(The order you apply the changes in shifts the split slightly. For a fairer split, average both orders or use a log-based method.)

## Where to look for each driver

| Driver fell | Usual suspects |
| --- | --- |
| **Requests** | Traffic drop, template change, lazy-load offset, refresh setting, slots removed, consent rate |
| **Fill** | Floors raised, partner outage, timeouts, ads.txt issue, sizes missing, seasonality |
| **eCPM** | Seasonality (January), viewability drop, traffic mix (country/device), buyer blocks, identity signal loss |

Then split by **country, device, ad unit and demand source**. A mix shift (for example more traffic from lower-CPM countries) can move eCPM with no change in any single segment.

## A diagnosis checklist

- [ ] Same dates, same time zone, same definitions?
- [ ] Which of requests, fill or eCPM moved most?
- [ ] Is it one segment, or a mix shift across segments?
- [ ] Any change on the site or in the ad stack on the day it started?
- [ ] Is it seasonal? Compare with the same weeks last year.

Related: [Should you raise or lower the floor?](/writing/floor-adjustment-matrix/) · [SQL for programmatic analysis](/writing/sql-for-programmatic-analysis/)
