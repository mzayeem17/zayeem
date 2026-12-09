---
title: "How a CTV ad request flows through an SSP ad server"
description: "From cue point to stitched ad: what happens when a streaming app hits an ad break, and how tiers and priorities decide which demand gets the first chance."
category: "CTV"
topics: ["CTV", "Video", "SpringServe", "Ad ops"]
kind: "Explainer"
order: 64
featured: 5
draft: false
faq:
  - q: "How does a CTV ad request work?"
    a: "The player asks a server-side ad insertion service for the stream. At each cue point, that service calls the video ad server, which calls eligible demand, follows VAST wrappers to real media files, fills the pod and returns VAST. The service then stitches the ads into the stream."
  - q: "What are tiers in a video ad server?"
    a: "Groups of demand sources ranked by value. Higher tiers get the first chance to fill; lower tiers are called only for what's left."
  - q: "What is the difference between tiers and priorities?"
    a: "Tiers rank groups of demand sources. Priorities order the sources inside one tier."
  - q: "Is a tiered video setup a waterfall?"
    a: "Partly. Sources in the same tier are typically called together, and the best response wins; tiers themselves run in order, like a waterfall."
---
**Short answer:** at each ad break, the streaming service calls the **video ad server**. The ad server finds demand that matches the request, calls it **tier by tier**, follows any VAST wrappers to real media files, fills the pod, adds its tracking and returns one VAST response. The insertion service then stitches the ads into the stream.

## Step by step (server-side insertion)

1. **The player asks for content** from the server-side ad insertion (SSAI) service.
2. **The SSAI service fetches the stream** (HLS or DASH) from a CDN or storage. The stream contains **cue points** marking ad breaks.
3. **At a cue point, the SSAI service calls the ad server** (for example a video SSP ad server such as SpringServe, or Google Ad Manager) with the break length and device signals.
4. **The ad server:**
   - finds every **demand source whose targeting matches**,
   - **calls them server-side**, following VAST wrappers until it reaches a media file,
   - **fills the pod** as fully as possible, respecting tiers,
   - **adds its own impression and tracking beacons**,
   - **returns the final VAST** to the SSAI service.
5. **The SSAI service transcodes** the media files and **stitches** them into the stream.

If demand sources use server-side header bidding, that auction happens inside the demand source before it responds.

## Tiers and priorities

**Tiers** group demand sources by value. Tier 1 gets the first chance to fill; if it doesn't, the ad server moves to tier 2, and so on. Some ad servers also offer a **low-latency tier** for partners that answer very quickly.

**Priorities** order sources **within** a tier.

### A worked example

| Tier | Demand | Typical CPM |
| --- | --- | --- |
| 1 | Premium SSPs (A priority 1, B priority 2) | $10+ |
| 2 | Mid-level SSPs | $5–10 |
| 3 | Remnant and backfill | under $5 |

For each slot: check tier 1 (A, then B), then tier 2, then tier 3.

For VAST-only supply, ad servers often **broadcast** to all demand in a tier at once and take the best response, rather than calling one by one.

## What goes wrong in this flow

- **Wrapper chains** too deep, so the ad server times out before reaching a media file.
- **Media files that don't transcode** in time, leaving gaps.
- **Tiers set by habit**, not data: a partner in tier 3 that would pay more than tier 2.
- **Timeouts set lower for some partners than others** when the ad server waits for the longest anyway.
- **Missing device signals** (IP, user agent, app bundle) so buyers can't target or verify.

## What to review monthly

- Re-tier partners on revenue per request, not CPM alone.
- Check render rate (ads returned vs actually played).
- Check timeout rates per partner.
- Look for supply tags without all relevant demand attached.

Related: [CSAI vs SSAI](/writing/csai-vs-ssai/) · [Ad pods explained](/writing/ctv-ad-pods-explained/) · [The daily CTV supply review](/writing/daily-ctv-supply-review/)

Sources: [IAB Tech Lab: VAST](https://iabtechlab.com/standards/vast/) · [AWS Elemental MediaTailor overview](https://docs.aws.amazon.com/mediatailor/latest/ug/what-is.html)
