---
title: "Reading Amazon TAM's 0, 1 and 2 values"
description: "When the amznbid key-value shows 0, 1 or 2 instead of a price, it is telling you whether Amazon was asked, timed out or didn't bid. How to report on it and what to do about each."
category: "Header bidding"
topics: ["Ad ops", "Display"]
kind: "How-to"
order: 23
draft: true
faq:
  - q: "What do amznbid values 0, 1 and 2 mean?"
    a: "In the setups I've worked with: 0 means no request was sent to Amazon, 1 means Amazon's bid arrived after the ad server call had already gone out (a timeout), and 2 means Amazon was asked but returned no bid. Confirm against your own APS documentation."
  - q: "How do I report on amznbid in Google Ad Manager?"
    a: "Build a report filtered to key-values containing amznbid=, with Date, Key-values and Inventory type as dimensions, and code served, impressions, unfilled impressions and revenue as metrics."
  - q: "What causes a high TAM timeout share?"
    a: "A global timeout that is too short, a recent change to the wrapper or page that delays Amazon's call, or slow responses on Amazon's side. Check for site changes first, then raise it with Amazon."
---
**Short answer:** most `amznbid` values are encoded prices, but three special values describe what *didn't* happen. **0 = no request sent to Amazon. 1 = Amazon's bid arrived too late (timeout). 2 = Amazon was asked and didn't bid.** Tracking the share of each tells you whether a TAM revenue drop is a page problem, a timing problem or a demand problem.

These meanings come from the publisher setups I've worked on; confirm them in your own Amazon Publisher Services documentation.

## Why does this matter?

When TAM revenue falls, the usual reaction is to ask Amazon why demand dropped. Often the answer is on your side: requests that never went out, or bids that arrived after the ad server had already decided. The 0/1/2 split separates those cases in a few minutes.

## How do I pull the report?

In Google Ad Manager:

1. **Reports → New report**, table structure **Flat**, your usual time zone and date range.
2. **Filter:** Key-values **contains** `amznbid=`.
3. **Dimensions:** Date, Key-values, Inventory type.
4. **Metrics:** Total code served, Total impressions, Unfilled impressions, Total revenue.
5. Run it, then pivot: rows = date, columns = `amznbid=0`, `=1`, `=2`, and "everything else" (real bids).

## What should I do about each?

| Value | Meaning | If its share is high or rising |
| --- | --- | --- |
| **0** | No request was sent to Amazon | A page or wrapper change, a slot missing from the Amazon config, consent blocking the call, or ad units not mapped. Check recent deploys first. |
| **1** | Bid came back after the ad server call | Look for a change to the global timeout or page load order. If nothing changed on your side, raise it with Amazon. |
| **2** | Asked, but no bid | Check floors in the APS console, slot sizes and inventory quality. A sudden jump can mean a demand or policy change; ask your Amazon contact. |
| **Price values** | Real bids | Compare win rate and CPM over time as normal. |

## A worked example

Synthetic weekly shares:

| Week | 0 (no request) | 1 (timeout) | 2 (no bid) | Bids |
| --- | --- | --- | --- | --- |
| Week 1 | 3% | 6% | 31% | 60% |
| Week 2 | **21%** | 6% | 28% | 45% |

Bids fell from 60% to 45%, and nearly all of the loss sits in **0**. Amazon's demand didn't fall. The page stopped asking for it. That is a deploy or configuration problem to solve with your developers, not a commercial conversation with Amazon. I wrote up [a real version of this](/work/tam-request-drop/).

## A short weekly check

- Track the four shares on one chart.
- Alert if **0** rises by more than a few points week over week.
- Review **1** after any change to timeouts, consent tools or page templates.
- Review **2** alongside APS floor changes.

Related: [Prebid vs TAM vs Open Bidding](/writing/prebid-vs-tam-vs-open-bidding/) · [Prebid timeout and partner count](/writing/prebid-timeout-and-partner-count/)

Source: [Playwire: APS, TAM and UAM explained](https://www.playwire.com/blog/amazon-publisher-services-aps-explained-tam-uam-and-eligibility)
