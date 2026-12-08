---
title: "When Ad Exchange was the only bidder and still lost"
description: "On requests where no header bidder showed up, the floor was set for a crowded auction. Giving those requests their own price added about $49k a month."
category: "Yield"
topics: ["Yield", "GAM"]
kind: "Case study"
order: 11
draft: true
outcome: "About $49k more revenue per month"
faq:
  - q: "Why would Ad Exchange lose when it is the only bidder?"
    a: "Because the pricing rule floor still applies. If Ad Exchange's bid is below the floor, the impression goes to a house ad or stays unfilled even though no one else competed."
  - q: "How can a publisher price requests with no header bids differently?"
    a: "Header bidding sets key-values on the ad request when a bid arrives. A pricing rule can target requests where those key-values are absent and give them their own floor."
  - q: "Does lowering a floor on these requests hurt CPMs elsewhere?"
    a: "It shouldn't if the rule only targets requests without header-bidding key-values. Requests with competition keep their existing floors."
---
## The problem

A publisher's floors were tuned for a full auction: Prebid partners, Amazon's TAM and Google's Ad Exchange all competing. But on a meaningful share of requests, **Prebid and TAM didn't bid at all**. Ad Exchange was the only buyer left, and its bid often fell under the floor. Those impressions went to house ads or went unfilled.

Floors are there to push competitors against each other. On a request with one bidder, they mostly turn a lower-priced sale into no sale.

## How we found it

1. **Split requests by whether header bidding responded.** Prebid and TAM write key-values on the ad request when they return a bid. Requests without them are the ones where Ad Exchange is effectively alone.
2. **Compared outcomes for the two groups.** The "no header bid" group had a much higher house and unfilled rate, and Ad Exchange's losing bids on it were close to, but under, the floor.
3. **Checked the TAM side first.** A drop in TAM requests can look the same; we ruled out a broken integration before treating it as a pricing problem.

## What we changed

- Created a **separate pricing rule for requests with no header-bidding key-values**, with a floor set from what Ad Exchange was actually bidding there.
- **Excluded** that segment from the main rule so the higher overlapping price wouldn't apply.
- Left floors on competitive requests untouched, so CPMs where bidders did compete were protected.
- Monitored house rate, unfilled rate and Ad Exchange CPM on both groups weekly.

## The result

Fill rose on the previously lost requests, and the publisher earned **about $49,000 more per month**, without lowering prices on the auctions where header bidders competed.

## What I took from it

A floor is a negotiating position, and it only works when there is someone to negotiate against. Look at **who is actually in the auction** before deciding what the price should be. The same thinking applies to [bidder-specific floors](/writing/google-optimized-floors-and-adx-multiplier/), which can now set different prices per buyer directly.
