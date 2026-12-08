---
title: "Google Open Bidding, answered"
description: "How Open Bidding gets bids without line items or code on the page, what it costs, what the reports can't tell you, and the setup errors to check first."
category: "Header bidding"
topics: ["GAM", "Yield"]
kind: "FAQ"
order: 21
draft: false
faq:
  - q: "What is Google Open Bidding?"
    a: "Server-to-server bidding inside Google Ad Manager. Ad Manager sends bid requests to third-party exchanges you've enabled, and their bids compete with Ad Exchange and your line items in one unified auction."
  - q: "How do Open Bidding partners bid without code on the page?"
    a: "The normal ad request already reaches Ad Manager through GPT or the Mobile Ads SDK. Ad Manager then calls each Open Bidding partner from its own servers, using yield groups to decide who to call."
  - q: "Is Open Bidding the same as EBDA?"
    a: "Yes. It was called Exchange Bidding in Dynamic Allocation (EBDA) before Google renamed it Open Bidding."
  - q: "Do pricing rules apply to Open Bidding?"
    a: "Yes. Pricing rules apply to third-party exchanges in Open Bidding. Partner bids are compared net of revenue share."
---
**Short answer:** Open Bidding lets other exchanges bid **inside** Google Ad Manager's own auction, server to server. You don't add code or line items; you enable the partner, put it in a **yield group**, and Ad Manager calls it on each eligible request. It adds little latency, but you trade away some transparency and pay Google a revenue share.

## How does an Open Bidding auction work?

On each eligible request, Ad Manager does four things at once:

1. **Picks the best eligible line item** from your direct and remnant bookings.
2. **Sends bid requests** to the Open Bidding partners in the yield groups that match the request.
3. **Partners run their own auctions** and return their best bid.
4. **Runs one unified auction**: line item, Ad Exchange and partner bids compete, and the highest net bid wins.

No participant sees anyone else's bid before the auction closes ([Google](https://support.google.com/admanager/answer/7128958?hl=en)).

## How do bids arrive without line items or code on the page?

The page already calls Ad Manager through Google Publisher Tag (or an app SDK). Ad Manager makes the partner calls from its servers and handles the creative and billing itself. That's why there's no `hb_pb`-style key-value and no price-bucket line items, unlike Prebid.

## How do I set it up?

1. **Contract with the exchange** and sign Google's Open Bidding terms in Ad Manager.
2. **Enable the company** for Open Bidding under Admin → Companies.
3. **Create a yield group** (Delivery → Yield groups): choose format, environment, sizes and targeting, add the partner, save and activate.
4. **Check reporting** for that yield partner after a day or two.

## What does it cost?

Each exchange takes its own fee, and Ad Manager takes a revenue share on Open Bidding transactions. Bids are compared **net** of that share, so a partner that looks strong in its own UI can lose more auctions in Ad Manager than you'd expect.

## What are the reporting limits?

- Data comes from Ad Manager's yield-group reports, not the partner's raw logs, so you see less about **why** a partner didn't bid.
- Revenue is billed through Google, which makes reconciling with the partner's UI an extra step.
- Comparing the same partner across Prebid and Open Bidding needs care: integrations count requests and bids differently.

## What should I check when it isn't delivering?

- [ ] The company is enabled for Open Bidding and the yield group is **active**.
- [ ] Yield group targeting actually matches the inventory, formats and sizes requested.
- [ ] The partner has mapped your network and ad units on its side.
- [ ] ads.txt lists the partner's line for Open Bidding.
- [ ] Pricing rules aren't set above what the partner bids, net of revenue share.
- [ ] The request isn't child-directed (those aren't sent to Open Bidding partners).

## Should I use Open Bidding or Prebid?

Often both. Put a partner where it performs best, and avoid running the same partner in both without a test. See [Prebid vs TAM vs Open Bidding](/writing/prebid-vs-tam-vs-open-bidding/).

Sources: [Google: Open Bidding](https://support.google.com/admanager/answer/7128958?hl=en) · [Google: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en)
