---
title: "Why win rate is a misleading metric"
description: "A high win rate can mean a partner is buying your inventory cheaply. A low one can be perfectly healthy. What to read instead."
category: "Auctions"
topics: ["Yield"]
kind: "Field note"
order: 29
draft: false
faq:
  - q: "What is win rate in programmatic advertising?"
    a: "Impressions won divided by bids made. It describes how often a bidder's bids win, not whether those wins earned the publisher good money."
  - q: "Is a high win rate good for a publisher?"
    a: "Not necessarily. A partner can win often because competition and floors are weak, which means it's buying cheaply. Check CPM and revenue per request alongside it."
  - q: "Why do DSPs accept low win rates?"
    a: "Buyers bid on far more impressions than they need and only want the ones that meet their price and performance goals. A low win rate is often a sign they're being selective, not that something is broken."
  - q: "What should publishers track instead of win rate?"
    a: "Revenue per 1,000 requests, bid density near the top price, and each partner's unique contribution."
---
**Short answer:** win rate tells you how often a bidder wins, not how much you earned. **A high win rate can mean a partner is buying your inventory cheaply. A low win rate can be completely healthy.** Read it next to CPM, bid density and revenue per request.

## Where does win rate mislead?

| What you see | What it can mean |
| --- | --- |
| Partner's win rate rising | Competitors dropped out or floors fell, so it wins at lower prices |
| Partner's win rate falling | More competition, which usually raises your clearing prices |
| One SSP wins most auctions | The others aren't really competing, or they reach the same buyers |
| High win rate after a floor cut | You're selling more, but each impression for less |

## A quick example

Synthetic numbers for one SSP across two months, same inventory:

| | Month 1 | Month 2 |
| --- | --- | --- |
| Bids | 10M | 10M |
| Win rate | 20% | 32% |
| Impressions won | 2.0M | 3.2M |
| CPM | $2.10 | $1.15 |
| Revenue | $4,200 | $3,680 |

Win rate jumped by more than half. Revenue from that partner fell 12%, and other partners' prices probably fell too, because the auction got weaker.

## Why buyers live with low win rates

DSPs bid on far more impressions than they need and only want the ones that clear their price and performance goals. Under first-price rules they also [shade bids](/writing/first-price-auctions-and-bid-shading/) down toward what usually wins. A single-digit win rate on a bidder can be a sign of a healthy, competitive auction.

## What to track instead

- **Revenue per 1,000 requests** for the inventory as a whole.
- **CPM by partner** next to its win rate.
- **Bid density**: how many bids sit close to the winning price.
- **Unique contribution**: revenue a partner wins that no one else would have won at a similar price.
- **Bid rate**: if a partner stops bidding, that's a different problem from losing.

Related: [Should you raise or lower the floor?](/writing/floor-adjustment-matrix/) · [How many Prebid partners?](/writing/prebid-timeout-and-partner-count/)
