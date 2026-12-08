---
title: "The publisher monetisation audit: a 12-point checklist"
description: "A repeatable audit you can run on any ad-supported site from the outside: ads.txt, Prebid setup, refresh, lazy loading, layout, ad blocking, consent and page speed, with how to size each opportunity."
category: "Audits"
kind: "Checklist"
order: 40
draft: true
faq:
  - q: "What is a publisher monetisation audit?"
    a: "A structured review of how a site earns from ads: its ads.txt health, header-bidding setup, refresh and lazy loading, layout and ad density, ad-blocking loss, consent and page speed, with an estimate of the revenue each gap is costing."
  - q: "Can you audit a site without access to its ad server?"
    a: "Mostly, yes. Traffic estimates, a Prebid debugging extension, the browser's network panel, ads.txt validators and PageSpeed Insights cover most checks. Revenue figures are estimates until you see real data."
  - q: "What are the most common findings?"
    a: "ads.txt errors, an old Prebid version or too many slow bidders, bid caching off on refreshing pages, coarse price granularity, slots that never come into view, and no plan for readers using ad blockers."
  - q: "How long does an audit take?"
    a: "Two to four hours from the outside for one site, plus time to build the revenue estimates."
---
**Short answer:** check twelve things in order: **traffic profile, ads.txt, Prebid version and partners, timeout, price granularity, bid caching, refresh, lazy loading, layout and density, ad-blocking loss, consent, and page speed**. Score each, then size the revenue each gap is costing. Most sites fail at least three.

## Before you start

- Use a **Prebid debugging extension** (for example Professor Prebid), the browser's **network panel**, and a **page ruler** extension.
- **Spoof the top traffic country** with a VPN so you see the same demand most readers see.
- Check **desktop and mobile** separately, on article pages, not the homepage.

## The checklist

| # | Check | How | Good looks like |
| --- | --- | --- | --- |
| 1 | **Traffic profile** | Traffic estimate tool: monthly visits, pages per visit, time on page, device and country mix | Recorded; drives every estimate |
| 2 | **ads.txt health** | A validator that compares ads.txt to sellers.json | No owner domain listed as reseller, no seller listed as both DIRECT and RESELLER, no dead seats |
| 3 | **Prebid version and partners** | Debugger → version and bidders | A recent major version; a focused set of strong partners |
| 4 | **Timeout** | Debugger → bidder timeout and late bids | Most bids beat it; few late responses. See [timeout and partner count](/writing/prebid-timeout-and-partner-count/) |
| 5 | **Price granularity** | Debugger → price buckets | Fine steps where most bids land. See [price granularity](/writing/prebid-price-granularity/) |
| 6 | **Bid caching** | Debugger → "Use bid cache" | On, if slots refresh. See [bid caching](/writing/bid-caching/) |
| 7 | **Refresh** | Watch slots; note intervals | In-view refresh at 30 s or more, declared in the ad server |
| 8 | **Lazy loading** | Scroll slowly; note when requests fire | Offsets set for lower slots; not SRA everywhere. See [lazy loading](/writing/lazy-loading-ads/) |
| 9 | **Layout and density** | Count slots by template; check sticky and interstitial units | Slots where readers look; multi-size; under 30% mobile density. See [ad density](/writing/ad-density-and-multisize/) |
| 10 | **Ad-blocking loss** | Load the site with an ad blocker on | A recovery or acceptable-ads plan exists. See [estimating ad-blocker loss](/writing/estimating-ad-blocker-revenue-loss/) |
| 11 | **Consent** | Visit from the EU/UK | A TCF-registered consent message appears and passes consent to partners |
| 12 | **Page speed and errors** | PageSpeed Insights; browser console; ad tag debug | No ad-related console errors; Core Web Vitals in range |

Also worth noting: whether identity modules are installed, whether viewability measurement fires, and how clean the ad unit hierarchy is.

## How do I size each opportunity?

Use the traffic profile and conservative assumptions, and say so in the report.

- **Base inputs:** page views, ad slots per page, fill (around 60% if unknown), viewability (around 55% if unknown), CPM by country and device (for example about $1.00 desktop and $0.80 mobile for US display as a starting point).
- **Refresh:** extra impressions from refreshing at the right interval × refresh CPM.
- **Bid caching:** refreshed impressions × refresh CPM × an assumed uplift.
- **Sticky unit:** page views × fill × CPM.
- **Ad blocking:** share of blocked readers × page views × revenue per page view.

Present the result as **ranges**, and list the assumptions on the same page.

## How do I score it?

Give each check a 0 or 1 (or 0–2 for partial), then total it. The score is for prioritising, not for publishing: one ads.txt error can matter more than three minor items.

## What I usually find

From audits of several large content sites (anonymised in [this write-up](/work/what-five-site-audits-found/)):

- ads.txt scores well below the industry average because of duplicate DIRECT/RESELLER lines.
- Bid caching off on sites that refresh.
- A short timeout with too many bidders.
- Lower in-content slots loading too late or too early.
- No plan for ad-blocking readers.

Sources: [IAB Tech Lab: ads.txt](https://iabtechlab.com/ads-txt/) · [Prebid.org docs](https://docs.prebid.org/) · [Better Ads Standards](https://support.google.com/webtools/answer/7073774?hl=en) · [PageSpeed Insights](https://pagespeed.web.dev/)
