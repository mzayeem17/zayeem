---
title: "GA4 for publishers: the events that help ad operations"
description: "The GA4 setup that actually helps yield work: scroll depth, engaged time, key events, click tracking, ad-relevant dimensions, and how to connect it all through Google Tag Manager."
category: "Analytics"
topics: ["Ad ops"]
kind: "How-to"
order: 91
draft: false
faq:
  - q: "What GA4 events should a publisher track?"
    a: "Page views and engagement come built in. Add scroll depth at several thresholds, clicks on key elements, video plays, and newsletter or subscription sign-ups as key events."
  - q: "What is the difference between events and key events in GA4?"
    a: "Events are every interaction you track. Key events are the few you mark as most important to the business, such as a subscription. GA4 renamed 'conversions' to 'key events' in 2024."
  - q: "How does GA4 help ad operations?"
    a: "Scroll depth and engaged time show where readers actually spend time, which drives slot placement, lazy-load distances and refresh intervals. Page and traffic-source dimensions explain changes in ad revenue."
  - q: "How do I track scroll depth in GA4?"
    a: "GA4's enhanced measurement records a 90% scroll. For more thresholds, create a Scroll Depth trigger in Google Tag Manager (for example 25, 50, 75, 100%) and send a GA4 event with the percentage as a parameter."
---
**Short answer:** for ad operations, GA4 is most useful for **where readers go and how long they stay**: scroll depth, engaged time, page type and traffic source. Add **scroll depth at several thresholds**, **click tracking on key elements**, and mark the few business-critical actions as **key events**. Then use the data to place slots and tune refresh and lazy loading.

## The basic GTM setup

| Piece | What it is | Example |
| --- | --- | --- |
| **Tag** | Code that sends data to a tool | GA4 event tag |
| **Trigger** | When the tag fires | Page view, scroll depth, click |
| **Variable** | A value the tag or trigger uses | Page type, click ID, data-layer value |

1. Create a **Google tag** with your GA4 measurement ID, firing on all pages.
2. Add **GA4 event tags** for the extra events below.
3. Test in **preview mode**, then publish.

## Events worth adding

- **Scroll depth** at 25/50/75/100%: Scroll Depth trigger → GA4 event `scroll_depth` with `percent` as a parameter. (Enhanced measurement only records 90%.)
- **Clicks on key elements** by ID (one specific button) or by class (all "next" links, all share buttons).
- **Video plays and completions** for on-site players.
- **Sign-ups** (newsletter, subscription) marked as **key events**.

### Data-layer events for anything custom

1. Your developer pushes an event: `dataLayer.push({event: 'gallery_next', slide: 5})`.
2. Agree when it fires.
3. In GTM, create a **custom event trigger** on `gallery_next` and a data-layer variable for `slide`.
4. Send a GA4 event, and test.

## How it feeds yield work

| Question | GA4 data |
| --- | --- |
| Where should in-content slots go? | Scroll depth by template |
| Is refresh too fast or slow? | Average engaged time by page type |
| Why did ad revenue drop? | Page views by source, device, country; new vs returning |
| Does a new layout hurt readers? | Engaged time and pages per session, before vs after |

Mark **page type** and **section** as custom dimensions so you can line GA4 up with ad server reports by template. Use **UTM parameters** on campaign links so traffic sources stay clear.

## Consent

In the EEA, UK and Switzerland, analytics and ad tags must follow the visitor's consent. Set up **consent mode** so tags adjust to consent choices. See [checking a CMP and consent mode](/writing/checking-cmp-and-consent-mode/).

Related: [Client-side vs server-side GTM](/writing/client-side-vs-server-side-gtm/) · [Lazy loading ads](/writing/lazy-loading-ads/)

Sources: [Google: GA4 key events](https://support.google.com/analytics/answer/13965727?hl=en) · [Google: GA4 enhanced measurement](https://support.google.com/analytics/answer/9216061?hl=en)
