---
title: "Programmatic vs direct-sold ads in Google Ad Manager"
description: "How direct campaigns, programmatic deals and the open auction differ in price, control and effort, and how to make them compete instead of block each other."
category: "Ad stack"
topics: ["GAM", "General"]
kind: "Explainer"
order: 82
draft: false
faq:
  - q: "What is the difference between programmatic and direct advertising?"
    a: "Direct advertising is sold through a negotiated agreement with an advertiser and trafficked as line items. Programmatic advertising is bought through automated systems, either in an open auction or through deals."
  - q: "What are PMPs, preferred deals and programmatic guaranteed?"
    a: "Private Marketplace (PMP) deals are non-guaranteed deals: Preferred Deals at a fixed price and Private Auctions with a floor. Programmatic Guaranteed reserves impressions at a fixed price, bought through the buyer's platform."
  - q: "Should direct campaigns always beat programmatic?"
    a: "Guaranteed campaigns need to deliver, but non-guaranteed direct line items should compete on price. Otherwise higher programmatic bids lose to lower-value direct ads."
---
**Short answer:** **direct** sales give control and premium prices but need people and contracts. **Programmatic** gives scale and automation. In between are **deals**: programmatic guaranteed, preferred deals and private auctions. The skill is making them **compete on value**, so a $3 programmatic bid never loses to a $1 non-guaranteed direct line.

## The options side by side

| | Direct (line items) | Programmatic Guaranteed | Preferred Deal | Private Auction | Open Auction |
| --- | --- | --- | --- | --- | --- |
| Guaranteed volume | Yes (sponsorship/standard) | Yes | No | No | No |
| Price | Negotiated | Fixed | Fixed | Floor; buyers bid | Floor; anyone bids |
| Buyer | Named advertiser | Named buyer, via their DSP | Named buyer | Invited buyers | Anyone eligible |
| Control over ads | Highest | High | High | Medium | Lowest |
| Effort | Highest | Medium | Low-medium | Low | Lowest |

Preferred Deals and Private Auctions are grouped as **Private Marketplace (PMP)** deals in Ad Manager ([Google](https://support.google.com/admanager/answer/16536966?hl=en)).

## Where programmatic and direct clash

- **Direct lines at a higher priority than they deserve.** A $1 standard-priority line, or a network line whose value CPM is set higher than it really pays, can take impressions that a $3 programmatic bid would have won.
- **House ads above paid demand.** A house line item at a higher priority than programmatic.
- **Deals that never win.** Deal floors or targeting that don't match the inventory, so slots sell in the open auction at lower prices while a higher-paying deal sits idle.

## An ad stack checklist

- [ ] No house line item outranks paid demand.
- [ ] Non-guaranteed direct lines have accurate CPMs so they compete fairly.
- [ ] Ad Exchange isn't advantaged over other partners by priority settings.
- [ ] Every requested size has header-bidding and direct coverage where expected.
- [ ] Each inventory segment has a specific pricing rule, not just the default.
- [ ] Deals are reviewed monthly: bid requests, bids, wins and spend.

Sources: [Google: Private Marketplace deals](https://support.google.com/admanager/answer/16536966?hl=en) · [Google: Programmatic Guaranteed vs Preferred Deals](https://support.google.com/admanager/answer/7637485?hl=en) · [Google: transaction types](https://support.google.com/admanager/answer/2805834)
