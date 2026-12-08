---
title: "Video yield in Google Ad Manager: ad rules, pods, floors and demand mix"
description: "The levers that decide how much a video player earns in Google Ad Manager: ad rules, optimized pods, video-specific pricing rules, header bidding for video, and the balance between direct and programmatic."
category: "Video"
kind: "Explainer"
order: 66
draft: true
faq:
  - q: "What are video ad rules in Google Ad Manager?"
    a: "Settings, available in Ad Manager 360, that control when ads play in video content: pre-roll, mid-roll and post-roll, and how breaks are built. Standard rules apply to one stream; session rules apply across streams for pre-rolls."
  - q: "What are optimized pods?"
    a: "An Ad Manager feature that fills a whole ad break from one request, choosing ads whose durations fit the break, which reduces latency and fits breaks precisely."
  - q: "Should video have separate pricing rules from display?"
    a: "Yes. Video draws different budgets at higher prices. Price it separately, and test skippable and non-skippable inventory separately too."
  - q: "What is a good video timeout?"
    a: "Long enough for most demand to respond with a playable file. The IMA SDK's default video load timeout is 8 seconds; very short timeouts cause errors and lost impressions."
---
**Short answer:** video yield in Ad Manager comes from five levers: **ad rules** (where and how often ads play), **pods** (how breaks are filled), **video-specific floors**, **header bidding for video**, and the **mix of direct and programmatic**. Fix playback errors first, because every VAST error is an impression a buyer already won and you didn't earn.

## 1. Ad rules: when ads play

Video ad rules, in **Ad Manager 360**, control pre-, mid- and post-rolls and how breaks are built ([Google](https://support.google.com/admanager/answer/9170964?hl=en)).

- **Standard rules** apply to one stream. The default is a single 30-second pre-roll with mid- and post-rolls off.
- **Session rules** apply across streams but only for pre-rolls, and need a user identifier.
- Mid-rolls need content cue points (or the right tag parameters).
- Higher-priority rules win when settings conflict.

Starting points: a pre-roll on most content, mid-rolls only on longer content, and post-rolls rarely (viewers have usually left).

## 2. Pods: how a break is filled

**Optimized pods** fill a whole break from one request and pick ads whose lengths fit it exactly ([Google](https://support.google.com/admanager/answer/11475449?hl=en)). That means less latency and fewer half-empty breaks. Note that the same line item can't serve twice in a pod, and only "ad buffet" fallback is supported.

See [ad pods explained](/writing/ctv-ad-pods-explained/) for structured vs dynamic pods.

## 3. Floors for video

- Give video **its own pricing rules**; never share display floors.
- Separate **skippable and non-skippable**, and consider separate rules by **minimum duration**.
- In pods, floors apply to the combined CPM of the pod in apps.
- Revisit at year end like display. See [how often to update floors](/writing/how-often-to-update-price-floors/).

## 4. Header bidding for video

Prebid supports video (instream and outstream), and Open Bidding and Amazon also bid on video. Things to watch:

- **Timeouts:** video responses are slower; give video its own timeout.
- **Price granularity:** video CPMs often exceed $20; raise the cap. See [price granularity](/writing/prebid-price-granularity/).
- **Cache:** video bids must be cached so the player can retrieve the VAST.

## 5. Direct vs programmatic

Direct video campaigns usually pay the most, but can't fill everything. Let programmatic compete for what direct doesn't need, and check that direct line items aren't blocking higher programmatic bids through priority settings.

## Fix playback errors first

| Common error | Usual cause | Fix |
| --- | --- | --- |
| Wrapper timeout (301) | Slow wrappers, too many redirects (player default often 5 s) | Limit wrapper depth; raise timeouts sensibly |
| Media file timeout (402) | Player timeout too low (IMA default 8 s), slow CDN | Raise the load timeout; ask buyers for lighter files |
| Unsupported media type (403) | Wrong format for the device | Request formats the player supports |
| No ads in wrapper (303) | Demand passed but had nothing | Review partner fill and floors |

See [VAST, VPAID, OMID and SIMID](/writing/vast-vpaid-omid-simid/) for the standards behind these.

## A video yield checklist

- [ ] Ad rules match content length.
- [ ] Optimized pods on for long-form content.
- [ ] Video pricing rules separate from display, split by skippability.
- [ ] Video timeout and price cap set for video, not inherited.
- [ ] VAST error rate tracked weekly by partner.
- [ ] Viewability and completion rate tracked by player size and position.

Sources: [Google: video ad rules](https://support.google.com/admanager/answer/9170964?hl=en) · [Google: optimized pods](https://support.google.com/admanager/answer/11475449?hl=en) · [Google: VAST error codes](https://support.google.com/admanager/answer/4442429)
