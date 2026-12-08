---
title: "How app mediation works in Google Ad Manager and AdMob"
description: "Yield groups, mediation chains and bidding: how Google ranks ad networks on an app request, and a setup checklist for adding a network SDK."
category: "Apps"
topics: ["GAM", "Ad ops"]
kind: "Explainer"
order: 83
draft: false
faq:
  - q: "What is mediation in mobile app advertising?"
    a: "Using one SDK to call several ad networks for the same ad request, so the app can fill from whichever network pays the most."
  - q: "What is a yield group in Google Ad Manager?"
    a: "A set of ad networks or exchanges targeted to specific inventory and formats. Ad Manager uses yield groups to decide which networks can compete for an app request."
  - q: "How does Ad Manager order mediation networks?"
    a: "It builds a chain sorted by estimated CPM, using a default CPM you enter or a dynamic CPM from historical data. Ad Exchange is placed by its real-time bid, and networks expected to earn less than it are dropped."
  - q: "What is the difference between bidding and waterfall mediation?"
    a: "Bidding networks return a real-time price for each request. Waterfall networks are called in order by estimated value until one fills. Most setups mix both."
---
**Short answer:** in app mediation, the Google Mobile Ads SDK calls **several ad networks** for one request. In Ad Manager, **yield groups** decide which networks are eligible; Ad Manager then builds a **chain ordered by expected CPM**, with Ad Exchange placed by its live bid. Bidding networks compete in real time; waterfall networks are called in order until one fills.

## How Ad Manager builds the chain

1. **Eligible networks** come from yield groups whose targeting matches the request.
2. Each network gets an **estimated CPM**: a default you enter, or a **dynamic CPM** from history if automatic data collection is on.
3. **Ad Exchange is placed by its real-time bid.** Networks expected to earn less are dropped.
4. A remnant or guaranteed line item can replace Ad Exchange's place if it pays more.
5. The SDK **calls networks in order** through their adapters until one returns an ad. If none does, the request goes unfilled.

([Google](https://support.google.com/admanager/answer/7391294?hl=en))

## Adding a network to Ad Manager or AdMob

**In the ad server**
- [ ] Add the network as a company (Ad Manager) or ad source (AdMob).
- [ ] Create or edit a **yield group** (Ad Manager) or **mediation group** (AdMob) for each format: banner, interstitial, rewarded, rewarded interstitial, native.
- [ ] Add the network with its placement IDs and a default CPM, or turn on automatic data collection.
- [ ] Map the adapter class names exactly as the network documents them.

**In the app**
- [ ] Add the network SDK and its Google mediation adapter to the build (e.g. Gradle on Android).
- [ ] Add required manifest permissions and app IDs.
- [ ] Check compile and target SDK versions meet the network's requirements.
- [ ] Test each format with test ads; check the logs for the network's tag.

**Before going live**
- [ ] app-ads.txt includes the network's line.
- [ ] Privacy and consent signals are passed to the network.
- [ ] Each format fills in test, and errors are understood.

## What to watch after launch

- Fill rate and eCPM per network and format.
- Latency: a slow network early in the chain delays every fill below it.
- Default CPMs drifting from reality (if automatic data collection is off).
- Crash rates after adding a new SDK.

Sources: [Google: how mediation works](https://support.google.com/admanager/answer/7391294?hl=en) · [Google: yield groups](https://support.google.com/admanager/answer/7390828) · [AdMob: mediation](https://support.google.com/admob/answer/13420272?hl=en)
