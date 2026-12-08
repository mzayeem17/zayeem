---
title: "Transparency and walled gardens in CTV"
description: "Why CTV buyers often can't see what they're buying, how walled gardens and thin bid requests make it worse, and what sellers can send to earn higher bids."
category: "CTV"
topics: ["CTV", "General"]
kind: "Explainer"
order: 68
draft: false
faq:
  - q: "What is a walled garden in CTV advertising?"
    a: "A closed ecosystem, usually a device or platform owner, that controls its own inventory, data and measurement, and sells mainly through its own tools. Buyers get reach but less transparency and flexibility."
  - q: "Why is transparency a problem in CTV?"
    a: "Many CTV bid requests leave out content details such as title, genre, channel, network or pod position. Buyers can't judge brand suitability or value, so they bid cautiously."
  - q: "What content signals should CTV sellers send?"
    a: "Accurate app bundle and store URL, content genre, rating, channel and network, livestream flag, pod position, and length, plus a complete supply chain object and correct device signals."
---
**Short answer:** CTV buyers often don't know **what show, channel or position** their ad ran in, because many bid requests leave those details out and much inventory sits inside **walled gardens** that control their own data. Sellers who send **accurate content and placement signals** and a **complete supply chain** give buyers a reason to bid more.

## What is a walled garden?

A platform that owns the device or service, the audience data and the measurement, and sells mostly through its own tools. Buyers get reach and first-party data, but limited visibility and little ability to compare results across platforms. Programmatic buying across many apps and devices is partly a response to that.

## Why are CTV bid requests so thin?

Fields describing the content (title, series, season, genre, channel, network) and the break (pod position, pod length) are often missing. Some publishers withhold them on purpose to protect pricing; others don't have them wired up. Either way:

- Buyers can't check **brand suitability**.
- Buyers can't value **premium content** over long-tail apps.
- **Spoofing** is easier when app identity and device signals are loose.

## What should a seller send?

| Signal | OpenRTB location | Why it helps |
| --- | --- | --- |
| App bundle and store URL | `app` object | Identity; anti-spoofing |
| Content genre, rating, language | `content` object | Suitability and targeting |
| Channel and network | `content.channel`, `content.network` (2.6) | Lets buyers value premium sources |
| Livestream flag, length | `content` object | Context for pricing |
| Pod ID, sequence, slot position | `video.podid`, `podseq`, `slotinpod` | First and last slots are worth more |
| Device IP and user agent (SSAI) | `device` object | Targeting, frequency, verification |
| Supply chain | `source.schain` | Shows every intermediary |

You don't have to reveal titles to everyone. Sharing more with trusted buyers through deals is a common middle ground.

## A quick seller checklist

- [ ] App identity is accurate and matches app-ads.txt.
- [ ] Content genre and rating are populated.
- [ ] Channel and network are sent where you can.
- [ ] Pod fields are populated.
- [ ] SSAI passes device IP and user agent correctly.
- [ ] schain is complete.

Related: [CTV vs OTT](/writing/ctv-vs-ott/) · [Ad pods explained](/writing/ctv-ad-pods-explained/)

Sources: [OpenRTB 2.6 specification](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/develop/2.6.md) · [IAB Tech Lab: app-ads.txt](https://iabtechlab.com/ads-txt/)
