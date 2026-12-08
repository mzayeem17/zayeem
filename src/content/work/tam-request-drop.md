---
title: "Finding the TAM requests that never left the page"
description: "Amazon revenue dropped and it looked like weak demand. The data showed requests weren't reaching Amazon at all."
category: "Header bidding"
topics: ["Ad ops", "Display", "GAM"]
kind: "Case study"
order: 12
draft: true
faq:
  - q: "Why would TAM revenue drop suddenly?"
    a: "Either Amazon's demand fell, bids started arriving too late, or requests stopped being sent. The amznbid key-value values 0, 1 and 2 tell these apart."
  - q: "How do you confirm requests aren't reaching Amazon?"
    a: "Report on amznbid=0 in Google Ad Manager, then check the page with browser developer tools to see whether the Amazon call fires for every slot."
---
## The problem

A publisher's Amazon (TAM) bids and revenue fell sharply over a few days. Nothing had changed commercially, and the first instinct was to ask Amazon what happened to demand.

## What I checked

1. **Split TAM outcomes by the `amznbid` special values** in Google Ad Manager: 0 (no request sent), 1 (timeout) and 2 (no bid). See [how to read them](/writing/reading-tam-0-1-2/).
2. **The "no request" share had jumped** while timeouts and no-bids were roughly flat. Amazon wasn't bidding less; it wasn't being asked.
3. **Narrowed it down** by inventory type, ad unit and date to the pages and slots affected, and lined the date up with recent site releases.
4. **Confirmed on the live page** with browser developer tools that the Amazon call didn't fire for the affected slots.

## What we changed

The fix was on the page side: restoring the Amazon call for the affected slots so every eligible request reached TAM again. We then watched the 0/1/2 shares daily until "no request" was back at its normal level.

## The result

Requests reached the TAM server again, bids recovered, and revenue returned with them.

## What I took from it

When a partner's revenue drops, **check whether you're still asking before asking why they're bidding less**. A short weekly report on the 0/1/2 split would have caught this the day it started.
