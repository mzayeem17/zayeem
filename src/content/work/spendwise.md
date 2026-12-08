---
title: "One purchase. Not six."
description: "How I built Spendwise to reconcile order updates, refunds, and conflicting totals before counting spend."
category: "AI & operations"
topics: ["General"]
kind: "Case study"
order: 2
publishedAt: 2026-12-01
reviewedAt: 2026-12-01
socialImage: "/images/social/spendwise.webp"
role: "Personal project · Built with Codex"
period: "2026 · Local prototype"
---
## The problem

A purchase can generate an order confirmation, payment, shipping updates, and a refund. Counting those records as separate purchases would inflate spending before any chart is drawn.

<figure class="case-artifact"><a href="/images/spendwise-demo.webp"><img src="/images/spendwise-demo.webp" alt="Spendwise dashboard displaying synthetic purchases and spending charts." width="1440" height="1000" loading="lazy" /></a><figcaption>Actual local app. All purchases shown are synthetic demo data. Select the image for a larger view.</figcaption></figure>

## The decision

I built an event reconciliation layer before the analytics. It groups updates by merchant and order ID, counts a refund reference once, and keeps the original events attached to the purchase. Amounts use integer paise.

When totals conflict, the order stays out of expenditure until reviewed. The tradeoff is deliberate: an incomplete total with a visible issue is preferable to a precise-looking number based on a guess.

## What I checked

These synthetic inputs were run through the prototype’s actual reconciliation code on **1 December 2026**:

| Input | Observed result |
| --- | --- |
| Six lifecycle updates for a ₹1,000 order | One purchase; ₹1,000 net spend |
| The same ₹100 refund reported twice | One deduction; ₹900 net spend |
| Two different totals for the same order | Flagged for review; excluded from expenditure |

[Inspect the inputs and outputs](/evidence/spendwise-reconciliation.json). The existing domain suite also passed **53 tests**, covering reconciliation, money parsing, imports, and analytics. This is local verification, not evidence of live-account reliability.

## What works today

A React and TypeScript interface, a local SQLite backend, imports, review, and spending analysis. I used Codex to build and iterate, then checked the behavior against explicit cases.

Merchant connections are not live. Gmail integration needs live-account testing, and production hosting is unfinished. The screen above shows the working demo, not a connected personal account.
