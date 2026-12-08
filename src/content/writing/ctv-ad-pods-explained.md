---
title: "Ad pods explained: structured, dynamic and hybrid"
description: "An ad pod is a CTV ad break. How the three pod types work, which metrics fit each, and the OpenRTB 2.6 fields that make pods work programmatically."
category: "CTV"
kind: "Explainer"
order: 62
draft: true
faq:
  - q: "What is an ad pod?"
    a: "A group of ads played back to back in one break in streaming or connected TV, like a commercial break on linear TV."
  - q: "What is the difference between structured and dynamic ad pods?"
    a: "A structured pod has a fixed number of slots with set lengths, such as three 30-second ads. A dynamic pod only sets the total length, such as 90 seconds, and buyers fill it with ads of varying lengths."
  - q: "Which OpenRTB fields describe a dynamic pod?"
    a: "In OpenRTB 2.6, poddur sets the total seconds to fill, maxseq the maximum number of ads, rqddurs or minduration/maxduration the allowed lengths, and mincpmpersec a floor priced per second."
  - q: "How often should ad pods run?"
    a: "A common starting point is a break about every eight minutes of content, with structured pods of up to four 30-second slots or dynamic pods of about 90 seconds. Tune it against viewer drop-off."
---
**Short answer:** an **ad pod** is an ad break in streaming TV. **Structured** pods fix the number and length of slots; **dynamic** pods fix only the total time and let buyers fill it; **hybrid** pods mix the two. Use **slot-based** metrics for structured pods and **time-based** metrics for dynamic ones.

## The three types

| | Structured | Dynamic | Hybrid |
| --- | --- | --- | --- |
| Seller defines | Number and length of each slot | Total break length | A fixed part and a flexible part |
| Example | Three 30-second slots | 90 seconds, filled with any mix of 10/15/30/60 s | First 60 s flexible, final 30 s fixed |
| Best for | Strong direct demand, premium consistency | Unpredictable demand; maximising fill | Guaranteed placements plus flexible top-up |

## Which metrics fit each?

**Structured pods (slot-based):**
- Pod slot requests, responses and slots filled.
- **Slot fill rate** = slots filled ÷ slots requested.
- **Revenue per 1,000 slot requests** = revenue ÷ slot requests × 1,000.

**Dynamic pods (time-based):**
- Pod time requested, returned and filled (in seconds).
- **Time fill rate** = seconds filled ÷ seconds requested.
- **Revenue per 10,000 seconds requested** = revenue ÷ seconds requested × 10,000.

Why time-based metrics matter is a story of its own: [why fill rate misleads in CTV](/writing/ctv-fill-rate-misleads/).

## How do pods work in a bid request?

OpenRTB 2.6 added fields to describe pods so buyers can bid without duplicates or competitive clashes ([IAB Tech Lab](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/develop/2.6.md)):

| Field | Meaning |
| --- | --- |
| `podid` | Impressions with the same ID belong to the same pod |
| `podseq` | The pod's position in the content (first break, mid, last) |
| `slotinpod` | A slot position the seller can guarantee (for example first or last) |
| `poddur` | Total seconds buyers may fill in a dynamic pod |
| `maxseq` | Maximum number of ads in a dynamic pod |
| `rqddurs` | Exact allowed ad lengths (useful for live TV, where wrong lengths cause dead air) |
| `minduration` / `maxduration` | Allowed length range per ad |
| `mincpmpersec` | A floor priced per second, so floors scale with ad length |

First and last positions in a pod are usually worth more, because viewers are most likely to see them.

## A starting podding plan

- **Frequency:** a break roughly every eight minutes of content.
- **Structured length:** up to four 30-second slots.
- **Dynamic length:** about 90 seconds.
- **Separation:** no two ads from the same advertiser or competing brands in one pod.
- Then test against completion rates and viewer drop-off.

Related: [CTV vs OTT](/writing/ctv-vs-ott/) · [CSAI vs SSAI](/writing/csai-vs-ssai/)

Source: [OpenRTB 2.6 specification](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/develop/2.6.md)
