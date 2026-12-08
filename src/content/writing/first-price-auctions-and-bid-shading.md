---
title: "First-price auctions and bid shading: what publishers need to know"
description: "In a first-price auction the winner pays what they bid, so buyers bid less than the impression is worth to them. Why that happens, when it hurts publishers, and what you can actually do."
category: "Auctions"
topics: ["Yield", "General"]
kind: "Explainer"
order: 28
draft: false
faq:
  - q: "What is a first-price auction in programmatic advertising?"
    a: "An auction where the highest bidder wins and pays exactly what they bid. Google Ad Manager moved to a unified first-price auction in 2019."
  - q: "What is bid shading?"
    a: "A buyer-side technique that lowers a bid toward the price needed to win, rather than bidding the full value of the impression. DSPs use models trained on past auction outcomes."
  - q: "Does bid shading hurt publishers?"
    a: "It lowers clearing prices compared with full-value bids, especially where there's little competition. It's a rational response to first-price auctions, not cheating, and its effect shrinks as real competition grows."
  - q: "How can publishers protect revenue against bid shading?"
    a: "Increase genuine competition, send clean signals, set floors from the inventory's real value rather than to game second-price closes, and watch revenue per request rather than win rate."
---
**Short answer:** in a **first-price auction**, the winner pays what they bid. So buyers **shade**: they bid closer to what they think it takes to win, not what the impression is worth to them. Shading isn't a trick played on publishers; it's the rational response to first-price rules. The publisher's best defence is **real competition** and **honest floors**.

## First-price vs second-price in one table

| | Second-price | First-price |
| --- | --- | --- |
| Winner pays | Second-highest bid (plus a cent) | Own bid |
| Buyer's best strategy | Bid full value | Bid less than full value (shade) |
| What floors used to do | Lift the clearing price toward the top bid | Mainly reject bids below the floor |
| Who adopted it | The old default | Header bidding pushed the market here; Google Ad Manager moved in 2019 |

Google's 2019 move created one first-price auction across guaranteed campaigns and all non-guaranteed demand, with floor rules applied to everyone ([Google](https://blog.google/products/admanager/update-first-price-auctions-google-ad-manager/)).

## A five-bidder example

Synthetic values a buyer places on one impression: $4.00, $3.20, $3.00, $2.40, $1.80.

- **Second-price, truthful bids:** the $4.00 buyer wins and pays **$3.21**.
- **First-price, no shading:** the $4.00 buyer wins and pays **$4.00**. The publisher looks better off, but buyers won't keep overpaying.
- **First-price, with shading:** the top buyer learns that about $3.30 usually wins and bids that. The publisher earns **$3.30**, close to the second-price outcome.

Shading tends to land the market near where a second-price auction would have. The difference shows up where competition is thin: with one or two serious bidders, a shaded bid can sit well below the value.

## When does shading hurt most?

- **Few real bidders** on the impression, so the "price to win" is low.
- **Duplicate paths** to the same buyer. Ten SSPs carrying one DSP isn't ten competitors.
- **Floors that are too low**, which tell the model a low bid is enough.
- **Win-rate-driven decisions**, where a partner winning more at lower prices looks like success. See [why win rate misleads](/writing/win-rate-is-a-dangerous-metric/).

## What can a publisher actually do?

1. **Grow genuine competition.** Add partners that bring different demand, not the same demand again. Review [Prebid vs TAM vs Open Bidding](/writing/prebid-vs-tam-vs-open-bidding/).
2. **Set floors from value.** Base floors on what the inventory is worth and on your deals, not on tricks designed for second-price auctions.
3. **Use the tools you now have.** Bidder-specific floors are back in Ad Manager. See [optimized and bidder-specific floors](/writing/google-optimized-floors-and-adx-multiplier/).
4. **Send good signals.** Clear ad unit structure, accurate sizes and viewability make the impression easier to value.
5. **Judge by revenue per request**, not CPM or win rate alone.

## Glossary

- **Clearing price:** what the winner actually pays.
- **Bid density:** how many bids arrive near the top price. More density means less room to shade.

Sources: [Google: first-price auctions in Ad Manager](https://blog.google/products/admanager/update-first-price-auctions-google-ad-manager/) · [Publift: guide to bid shading](https://www.publift.com/blog/your-guide-to-bid-shading)
