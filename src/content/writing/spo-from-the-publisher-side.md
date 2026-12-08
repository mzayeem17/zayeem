---
title: "Supply path optimisation from the publisher's side"
description: "Buyers cut redundant paths to your inventory. What SPO means for publishers, when trimming partners helps, and when it quietly reduces competition."
category: "Supply chain"
topics: ["Ad ops", "Yield"]
kind: "Explainer"
order: 43
draft: false
faq:
  - q: "What is supply path optimisation (SPO)?"
    a: "The practice, mostly by buyers, of choosing fewer, more direct and cheaper paths to the same inventory, instead of buying the same impression through many intermediaries."
  - q: "How does SPO affect publishers?"
    a: "Buyers concentrate spend on the paths they trust. Publishers whose inventory is mostly reached through resellers, or through partners buyers have cut, see less demand."
  - q: "Should publishers cut SSP partners?"
    a: "Cut partners that add cost or latency without unique demand. Don't cut so far that real competition falls. Judge each partner by its unique contribution, not its total revenue."
  - q: "When does SPO hurt publishers?"
    a: "When the remaining partners have little competition and buyers shade bids lower, or when a publisher loses access to buyers who only reach it through one path."
---
**Short answer:** SPO is buyers choosing **fewer, more direct paths** to the same impression. For publishers it means two things: make sure your **direct paths are clean and visible** (ads.txt, sellers.json, schain), and **trim partners that add hops without adding unique demand**. Just don't trim so far that the auction loses real competition.

## Why does SPO exist?

The same impression can reach a buyer through many routes: several SSPs, plus resellers on top of them. Each hop takes a fee and adds a duplicate bid request. Buyers dislike paying more for the same thing and processing the same request ten times, so they score paths and keep the best.

## What buyers look at

- **Is the path authorised?** ads.txt lists the seller; sellers.json identifies it.
- **How many hops?** The SupplyChain object (schain) lists every intermediary.
- **What does it cost?** Fees and take rates along the path.
- **What does it deliver?** Viewability, fraud rates, outcomes.

## How should a publisher respond?

1. **Clean the basics.** Accurate ads.txt (no seller as both DIRECT and RESELLER, no dead seats) and correct schain. Buyers can't favour a path they can't verify.
2. **Rank partners by unique contribution**, not total revenue: what would be lost if this partner disappeared and the others absorbed its volume?
3. **Remove resellers that only duplicate direct paths.**
4. **Use the remaining partners' value.** One publisher that cut about 40% of its SSPs saw no top-line loss, but later said it should have used the moment to renegotiate terms with the partners it kept ([AdExchanger](https://www.adexchanger.com/the-sell-sider/publisher-supply-path-optimization-matters-the-question-is-to-whom/)).
5. **Test, don't purge.** Remove one partner at a time and watch revenue per request.

## When does SPO hurt publishers?

- **Too few bidders left.** In a first-price auction, thin competition lets winners [shade bids](/writing/first-price-auctions-and-bid-shading/) lower.
- **A buyer only reached you through one path**, and you cut it.
- **Reseller demand was real demand**, for example a specialist network with buyers your SSPs don't carry.
- **One SSP becomes too large a share**, which hands it pricing power.

## A quick SPO review

- [ ] ads.txt validates cleanly against sellers.json.
- [ ] schain is complete on every path you control.
- [ ] Each partner's unique contribution is known.
- [ ] Reseller lines each have a reason to exist.
- [ ] No single partner carries more than you'd be comfortable losing.

Related: [Why SSPs reject domains](/writing/why-ssps-reject-domains/)

Sources: [IAB Tech Lab: sellers.json](https://iabtechlab.com/sellers-json/) · [IAB Tech Lab: SupplyChain object](https://iabtechlab.com/standards/openrtb/) · [AdExchanger: publisher SPO](https://www.adexchanger.com/the-sell-sider/publisher-supply-path-optimization-matters-the-question-is-to-whom/)
