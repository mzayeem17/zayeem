---
title: "Intermediaries aren't the problem; incentives are"
description: "Ad networks, resellers and arbitrage get blamed for most of programmatic's waste. Some add real value. How to tell which, from the publisher's side."
category: "Supply chain"
topics: ["Ad ops", "General"]
kind: "Opinion"
order: 44
draft: true
faq:
  - q: "What is arbitrage in programmatic advertising?"
    a: "Buying inventory or traffic at one price and reselling it at a higher one. In media buying it often means buying cheap traffic and monetising it with higher-paying ads; in supply it can mean a network reselling a publisher's impressions with a margin."
  - q: "Are ad networks and resellers bad for publishers?"
    a: "Not by default. Some bring demand or formats a publisher couldn't reach alone. The problem is intermediaries that add hops and fees without adding unique demand, or that hide what they do."
  - q: "How can a publisher tell if a reseller adds value?"
    a: "Check whether it brings buyers your direct partners don't, whether its path is transparent in sellers.json and schain, and what revenue would be lost if you removed it."
---
**Short answer:** a reseller or network is worth keeping when it **brings demand you can't reach otherwise** and is **transparent about the path**. It's worth cutting when it only **duplicates** your direct partners and takes a fee for the extra hop. The label doesn't tell you which; the data does.

## Why do intermediaries still exist?

Because they solve real problems:

- **Reach.** A specialist network may carry buyers (regional, vertical, format-specific) that big SSPs don't.
- **Operations.** Small publishers can't sign and manage twenty contracts; a network does it for them.
- **Formats.** Some networks package outstream, native or high-impact formats publishers can't build.

## When do they extract value instead?

- They resell the **same** buyers your SSPs already reach, at a margin.
- Their path is **opaque**: confidential sellers.json entries, missing schain nodes.
- They **arbitrage traffic**: buy cheap clicks to a page and sell the ad impressions at a premium, which can bring low-quality or invalid traffic with it.
- They **win often at low prices**, making your [win-rate numbers look healthy](/writing/win-rate-is-a-dangerous-metric/) while your auction weakens.

## Arbitrage isn't automatically fraud

Buying traffic and monetising it is a legitimate business when the traffic is real and disclosed. It becomes a brand-safety and quality problem when the traffic is low-intent, when the arbitrageur hides it from buyers, or when it leads to invalid activity. Buyers increasingly filter these paths out, which drags down everyone sharing them.

## A publisher's test for each intermediary

| Question | Keep if | Cut if |
| --- | --- | --- |
| Does it bring unique buyers? | Yes, visibly in reporting | It wins only where others also bid |
| Is the path transparent? | Named in sellers.json, complete schain | Confidential or missing nodes |
| What's its net contribution? | Revenue lost on removal is material | Others absorb its volume at similar prices |
| How does it source traffic? | Your own audience only | Paid traffic you can't see |
| Does it affect buyer trust? | No change in quality signals | IVT flags or block lists rise |

Remove one at a time and watch revenue per request.

Related: [Supply path optimisation from the publisher's side](/writing/spo-from-the-publisher-side/)

Sources: [IAB Tech Lab: sellers.json](https://iabtechlab.com/sellers-json/) · [IAB Tech Lab: ads.txt](https://iabtechlab.com/ads-txt/)
