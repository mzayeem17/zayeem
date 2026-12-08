---
title: "What five publisher audits had in common"
description: "Outside-in monetisation audits of five ad-supported sites, from global news brands to a contest-and-giveaways site, turned up the same handful of problems. Here's the pattern, anonymised."
category: "Audits"
topics: ["Ad ops", "Yield", "Display"]
kind: "Case study"
order: 20
draft: true
faq:
  - q: "What is the most common ads.txt problem on publisher sites?"
    a: "The same seller listed as both DIRECT and RESELLER, followed by seats that no longer exist in the seller's sellers.json and resellers wrongly listed as direct."
  - q: "What Prebid problems are most common?"
    a: "An outdated Prebid version, more bidders than the timeout can handle, bidders called without their adapter installed, and the same bidder called separately for every size."
  - q: "How accurate are revenue estimates from an outside audit?"
    a: "They're directional. They rely on traffic estimates and industry CPMs, so they're useful for ranking opportunities, not as forecasts."
---
## The work

I ran outside-in monetisation audits on five ad-supported sites: two large news publishers, a global news network, a viral-content site and a contest-and-giveaways site. Each used the [12-point checklist](/writing/publisher-monetisation-audit-checklist/): traffic profile, ads.txt, Prebid setup, refresh, lazy loading, layout, ad-blocking loss, consent and page speed, with revenue estimates for each gap.

## What came up again and again

| Finding | Sites | Example |
| --- | --- | --- |
| **ads.txt score below industry average** | 5 of 5 | Scores from about 3 to 8.9 against industry averages of roughly 8.5–9.2 |
| Same seller as both DIRECT and RESELLER | 4 of 5 | — |
| Seats that no longer exist | 4 of 5 | — |
| Owner or reseller in the wrong role | 4 of 5 | Owner domain listed as reseller; reseller listed as direct |
| **Prebid setup issues** | 4 of 5 | Short timeout with many bidders; on one site about 70% of bids timed out |
| Outdated Prebid version | 1 of 5 | Two major versions behind |
| Bidders called without an adapter installed | 1 of 5 | Requests that could never return a bid |
| One bidder called once per size | 1 of 5 | Extra requests and latency for nothing |
| **Bid caching off on refreshing pages** | 3 of 5 | — |
| **No plan for ad-blocking readers**, or one that pushes readers away | 5 of 5 | — |
| Mobile-only sizes requested in desktop slots | 1 of 5 | 320×50 in a desktop slot |
| Calls for slots not defined on the page | 1 of 5 | Wasted requests |

## What the estimates looked like

Each audit sized its opportunities from traffic estimates and industry CPMs. Ranges across the five sites, per month:

- **Bid caching:** from a few thousand dollars on smaller sites to several hundred thousand on the largest.
- **Ad-blocking recovery:** from about $5,000 to about $200,000.
- **Refresh interval changes:** from under $20,000 to about $400,000.
- **Adding a sticky unit** on the largest site: the single biggest line, because it loads on every page view.

These were directional estimates to rank fixes, not forecasts.

## What I took from it

Big or small, sites leak revenue in the same places: **ads.txt hygiene, header-bidding configuration and refresh-related settings**. None of them need new demand; they need someone to look. A two-hour audit pays for itself far more often than a new partner does.

Related: [The publisher monetisation audit checklist](/writing/publisher-monetisation-audit-checklist/)
