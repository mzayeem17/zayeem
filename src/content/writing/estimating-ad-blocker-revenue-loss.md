---
title: "How much revenue do ad blockers cost a publisher?"
description: "A simple way to estimate the revenue lost to readers using ad blockers, what the latest usage data says, and the recovery options that don't drive readers away."
category: "Audits"
topics: ["Yield", "Display"]
kind: "How-to"
order: 41
draft: false
faq:
  - q: "What share of internet users use ad blockers?"
    a: "GWI data for Q2 2024 put regular use at 21% of internet users across almost 60 countries, with another 10% using one occasionally. Regular use had fallen 15% since 2021. The share on a given site varies widely with its audience."
  - q: "How do you calculate revenue lost to ad blockers?"
    a: "Multiply page views by the share of readers blocking ads, then by your revenue per thousand page views (RPM) for unblocked readers, and divide by 1,000."
  - q: "How can publishers recover ad-blocked revenue?"
    a: "Options include acceptable-ads programmes, ad-recovery vendors that serve non-intrusive ads to blocking readers, polite whitelisting requests, and subscriptions or contributions for readers who prefer no ads."
  - q: "Should I block readers who use ad blockers?"
    a: "A hard wall can raise bounce rate and lose readers. Test softer approaches first and measure net revenue per visitor, not just recovered impressions."
---
**Short answer:** **lost revenue ≈ page views × share of readers blocking ads × your RPM ÷ 1,000.** Industry data puts regular ad-blocker use around **one in five internet users**, but your own site can be very different, so measure it.

## How common is ad blocking?

- **21%** of internet users use an ad blocker regularly and **10%** occasionally (GWI, Q2 2024, almost 60 countries). The US figure was 23%, the UK 20% ([Press Gazette](https://pressgazette.co.uk/marketing/ad-blockers-mean-publishers-missing-out-on-ad-revenue-from-one-in-five-readers/)).
- Regular use had **fallen about 15% since 2021**, partly because more browsing happens on phones, where blockers are harder to install.
- On individual sites, especially tech and younger audiences, the blocked share can be far higher.

## How do I measure it on my site?

Run a small detection script that checks whether a bait ad element or ad request was blocked, and report it as an analytics dimension. Compare blocked page views with total page views by device and country.

If you're auditing a site from the outside, load it with a blocker on, on desktop and mobile, and see whether any ads still appear. That tells you whether a recovery solution is already in place.

## The estimate

| Input | Example (synthetic) |
| --- | --- |
| Monthly page views | 50,000,000 |
| Share blocked (measured) | 18% |
| RPM for unblocked readers | $6.00 |
| **Monthly revenue lost** | **50M × 0.18 × $6.00 ÷ 1,000 = $54,000** |

A recovery solution won't win all of that back. Assume a fraction (often well under half) and check vendor claims against a test.

## What are the recovery options?

| Option | How it works | Watch out for |
| --- | --- | --- |
| Acceptable-ads programmes | Lighter ads are allowed through some blockers | Lower CPMs; format restrictions |
| Ad-recovery vendors | Serve ads to blocking readers via alternative delivery | Revenue share; page weight; policy fit with your partners |
| Polite whitelist request | Ask readers to allow ads | Some leave; measure bounce |
| Subscription or contribution | Offer an ad-free option | Works best with loyal audiences |
| Hard wall | Block content until ads are allowed | Highest bounce risk |

One audited news site used a message asking readers to turn off their blocker. I recommended testing a recovery solution that served acceptable ads instead, because the prompt was likely costing page views.

Related: [The publisher monetisation audit checklist](/writing/publisher-monetisation-audit-checklist/)

Sources: [Press Gazette on GWI ad-blocking data](https://pressgazette.co.uk/marketing/ad-blockers-mean-publishers-missing-out-on-ad-revenue-from-one-in-five-readers/) · [eyeo 2026 ad-blocking report](https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf)
