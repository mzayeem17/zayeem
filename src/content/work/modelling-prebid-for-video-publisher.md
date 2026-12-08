---
title: "Should a video publisher add Prebid? Modelling the upside first"
description: "A global streaming publisher ran video through tag-based partners. Before any build work, I modelled what Prebid would add after cannibalisation: 16–20% more revenue."
category: "Header bidding"
topics: ["Yield", "Video", "CTV"]
kind: "Case study"
order: 13
draft: true
outcome: "Projected 16–20% revenue uplift (forecast, not a measured result)"
faq:
  - q: "How do you estimate the revenue from adding Prebid?"
    a: "Estimate the CPM Prebid would clear by country and device, estimate the impressions it would win from existing partners and from unfilled inventory, then subtract the revenue those partners would lose."
  - q: "Does adding Prebid cannibalise existing demand?"
    a: "Partly. Some impressions move from Ad Exchange and tag-based partners to Prebid. Because competition also raises the price of what they keep, the net loss is smaller than the shifted volume."
  - q: "Why is video harder to forecast?"
    a: "Render rate. VAST errors and readers leaving mid-pod mean many served video ads never render, and a tag-based setup doesn't report that well."
---
## The problem

A global video streaming publisher, mostly on mobile and with large audiences in North America, Latin America and Asia-Pacific, sold its video through Google Ad Manager with Ad Exchange plus several **tag-based** partners in price priority. Fill was around 45%. The question was whether adding Prebid (real-time bidding instead of fixed-price tags) was worth the engineering work.

## How I modelled it

Year-to-date data, January to July, split by **country, device category and integration**.

**1. Price.** Tag-based setups don't report a true auction CPM, so I built one per country: start from industry video CPMs for that country, then adjust for this publisher's device mix using the CPM gap between CTV and other devices in its own data.

> Projected CPM = (CTV share × CTV benchmark CPM) + (other-device share × CTV benchmark CPM × the publisher's own other-device-to-CTV CPM ratio)

**2. Volume.** Prebid would win impressions from three places, with shares set per country by where its projected CPM sat against each competitor. A typical country looked like:

> Prebid impressions = 20% of Ad Exchange's + 10% of the tag partners' + 30% of currently unfilled requests

Unfilled was counted **after** an assumed 15–20% unrendered rate, because video in pods often never renders.

**3. Cannibalisation.** Impressions Prebid takes from existing partners are revenue they lose. I assumed **half** of that shifted revenue is truly lost, because more competition also raises what Ad Exchange pays for the impressions it keeps. A second case assumed 25% was recovered instead.

**4. Partner shortlist.** Chosen by format and region fit: strong CTV and video SSPs with reach in North America and Latin America, mobile-video specialists with reach in Asia-Pacific, and regional leaders in Latin America and Europe.

## The result

| Scenario | Monthly uplift | Overall | US only |
| --- | --- | --- | --- |
| 50% of shifted revenue lost | ~$100k | **+20%** | +17% |
| 25% of shifted revenue recovered | ~$78k | **+16%** | +14% |

Fill was projected to rise from about 45% to 55%. This is a **forecast**, not a measured outcome.

## Limitations I flagged

- **Tag-based reporting** means the starting CPMs and revenue are approximations.
- **Render rate** is unknown; a mid-roll pod with four slots where the viewer leaves after one ad leaves three unrendered.
- **Everything else held constant**: partners, traffic mix, device and country shares.

## What I took from it

A forecast is useful when every assumption is written down where someone can challenge it. The decision didn't rest on the headline number; it rested on whether the team believed the three shares and the cannibalisation rate, and both scenarios still came out clearly positive.
