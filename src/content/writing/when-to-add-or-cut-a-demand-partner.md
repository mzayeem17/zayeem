---
title: "When to add a demand partner, and when to cut one"
description: "Every partner adds requests, latency and admin. How to judge a new partner's value in its first weeks, and the signs that an existing one should go."
category: "Partner ops"
topics: ["Ad ops", "Yield"]
kind: "Field note"
order: 81
draft: false
faq:
  - q: "How do you measure a demand partner's value?"
    a: "By its unique contribution: revenue it wins that other partners wouldn't have won at a similar price. With log-level data you can measure it directly; without it, compare its revenue, CPM and share of impressions with others on the same inventory."
  - q: "When should a publisher remove a demand partner?"
    a: "When it adds little unique revenue, slows pages with timeouts, causes persistent discrepancies or quality problems, or only duplicates demand you already get through other partners."
  - q: "Why do publishers keep too many partners?"
    a: "Fear of losing revenue, sales relationships, and no clear measure of unique contribution. Removing one partner at a time with a revenue check removes the fear."
---
**Short answer:** add a partner when it brings **demand you don't already reach** (a region, format or buyer set). Keep it when its **unique contribution** beats the cost in latency and admin. Cut it when it mostly **duplicates** others, **times out**, or causes **persistent discrepancies or quality flags**.

## Before adding: three questions

1. **What will it bring that we don't have?** A region, format (video, CTV, native), or buyers that our current partners don't carry.
2. **Can we support it?** Integration type, QPS, page weight, reporting.
3. **How will we judge it?** Agree the metrics and a review date before it goes live.

## Judging a new partner

Two things matter in the first weeks:

**Performance**
- Share of impressions it takes versus others.
- CPM versus others on the same inventory.
- Revenue generated.
- If it's weak, first check it's getting the **same requests** as others. Then look at bid rate, win rate, timeout rate, revenue per ad request and average bid.
- Inventory effects: viewability, unrendered rate, house-ad rate.

**Discrepancy**
- Compare its numbers with your ad server by day, then by site, device and ad unit.
- Expect a high gap for the first four or five days. It should settle to a **small, stable gap** within a week or two, compared in the same time zone. Agree the acceptable gap in the contract.
- If it doesn't, raise it with the partner.

## Judging unique contribution

- **With log-level data:** for each impression the partner won, what was the next-best bid? Its unique contribution is roughly the sum of (its price − next best).
- **Without it:** compare average revenue and CPM on the same inventory group, and test removing it on a share of traffic.

## Signs a partner should go

- Wins only when several others also bid, at similar prices.
- High timeout rate that slows the auction for everyone.
- Discrepancies that never settle.
- Invalid-traffic flags, bad creatives or policy issues.
- Duplicates a path you already have (same buyers through a reseller).

## How to cut safely

Remove **one partner at a time**, ideally on a share of traffic first, and watch revenue per request for two weeks. If revenue holds, remove it everywhere. If it drops, you've learned what it was worth.

Related: [How many Prebid partners?](/writing/prebid-timeout-and-partner-count/) · [Supply path optimisation from the publisher's side](/writing/spo-from-the-publisher-side/)
