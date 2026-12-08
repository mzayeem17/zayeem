---
title: "Optimized floors and bidder-specific floors in Google Ad Manager"
description: "What Google's optimized floor prices do, what they override, and how the old 'AdX multiplier' idea works now that bidder-specific floors are back."
category: "Yield"
kind: "Explainer"
order: 14
draft: true
faq:
  - q: "What are optimized floor prices in Google Ad Manager?"
    a: "An option in pricing rules that lets Google's model set the floor on each request, aiming to maximise long-term revenue instead of using one fixed price or target."
  - q: "Do optimized floors override other pricing rules?"
    a: "Yes, they override floors from other overlapping pricing rules, but not overlapping advertiser-specific or bidder-specific floors. That protects direct deals."
  - q: "Can I set a different floor for Ad Exchange than for header bidders?"
    a: "Since December 2025, Google Ad Manager pricing rules support bidder-specific floors again, so a rule can ask one buyer to clear a higher price than others. Earlier unified pricing rules applied one price to all demand."
  - q: "Should I switch on optimized floors for all inventory?"
    a: "Not without testing. Run an A/B experiment against your current floors on one rule group first, and avoid overlapping experiments, which skew results."
---
**Short answer:** **optimized floor prices** let Google set the floor per request, and they override your other overlapping floors (but not advertiser- or bidder-specific ones). **Bidder-specific floors**, back in Ad Manager since December 2025, let you ask one buyer, often Ad Exchange, to clear a higher price than everyone else. Test both before rolling them out.

Note on names: in December 2025 Google renamed *unified pricing rules* to **pricing rules** and reintroduced per-bidder floors as part of its response to US and EU antitrust cases ([Press Gazette](https://pressgazette.co.uk/marketing/google-removes-unified-pricing-rules-that-hit-publisher-ad-yield-in-2019/)). Court remedies were still being finalised in late 2026, so check the current help pages before you plan around them.

## What do optimized floor prices do?

You choose "Let Google optimize floor prices" on a rule that uses **Set pricing for everything**, and leave the value blank. Google's model then sets a floor on each request ([Google](https://support.google.com/admanager/answer/11385824?hl=en)). The trade-off it is trying to balance:

- **Too high** and impressions go unfilled.
- **Too low** and buyers learn they can bid less and still win, which erodes value over time.

### What do they override?

- They **override floors from other overlapping pricing rules**.
- They **don't override** overlapping **advertiser-specific or bidder-specific** floors, so direct-deal protection stays in place.
- They don't work with "Set pricing for specific items" (advertisers, brands, sizes, creative types).
- If two optimized rules overlap, the older rule gets the reporting credit.

### How should I test them?

Run a manual experiment with "Optimized" as the experiment price and the value at $0.00, against your current floors, on one rule group. Avoid overlapping experiments; spillover skews results. Compare revenue per request and fill, not just eCPM. See [How do you test a price floor change?](/writing/testing-a-floor-change/)

## What was the "AdX multiplier"?

In most publisher stacks, Ad Exchange wins a large share of remnant impressions, often at a lower CPM than other SSPs, partly because it is integrated directly with Ad Manager. The yield idea people called an **AdX multiplier** is simple: **floor Ad Exchange higher than other demand**, so it has to beat what header bidders would pay rather than just clear the shared floor.

For several years unified pricing rules applied one price to all demand, which made this hard. With bidder-specific floors back, it can be set directly in a pricing rule. Google's own example is a $5 floor for one bidder while others compete at $2.

### When does a higher Ad Exchange floor make sense?

- Ad Exchange wins a large impression share at a CPM **below** your header-bidding average on the same inventory.
- Header-bidding demand is deep enough to take the impressions Ad Exchange loses.
- You can measure it as an A/B test, not a before/after.

### When is it risky?

- On thin inventory, where Ad Exchange is often the only bid. Raising its floor there turns impressions into house ads. (I wrote up [a case where the fix went the other way](/work/adx-sole-bidder-pricing-rules/).)
- In late December and January, when all demand is weak.
- When it pushes Ad Exchange share down and another partner's CPM drops because competition eased.

## A quick checklist

- [ ] Map overlaps with the pricing-rule overlap tool before changing anything.
- [ ] Note which rules are advertiser- or bidder-specific; optimized floors won't touch them.
- [ ] Test optimized floors on one rule group, with a stop rule.
- [ ] For a bidder-specific floor, compare that bidder's share and CPM with header bidding on the same inventory first.
- [ ] Judge results on revenue per request.

Sources: [Google: optimize floor prices](https://support.google.com/admanager/answer/11385824?hl=en) · [Google: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en) · [Press Gazette on the December 2025 change](https://pressgazette.co.uk/marketing/google-removes-unified-pricing-rules-that-hit-publisher-ad-yield-in-2019/) · [PPC Land timeline](https://ppc.land/unified-pricing-rules/)
