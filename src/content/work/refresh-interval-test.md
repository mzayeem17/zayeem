---
title: "Finding the refresh interval with a live test"
description: "Instead of copying a common setting, a publisher tested refresh intervals on real traffic and chose the one that earned the most per page view."
category: "Page experience"
topics: ["Yield", "Display"]
kind: "Case study"
order: 16
draft: true
faq:
  - q: "What is the best ad refresh interval?"
    a: "There isn't one. It depends on time on page, slot position and how buyers respond. 30 seconds is a common floor because Google requires at least 30 seconds for time- and event-based refresh, but the best interval for a site has to be tested."
  - q: "Why can a shorter refresh interval lower CPM?"
    a: "More refreshes use up premium campaigns' frequency caps faster, so later refreshes are filled by lower-paying demand. CTR also falls because each ad is on screen for less time."
---
## The problem

The publisher wanted to know the right refresh interval. Average time on page, slot position and buyer behaviour all pull in different directions, and the usual answer ("use 30 seconds") ignored all three.

## What drives the trade-off

| Shorter interval | Effect |
| --- | --- |
| More ad requests | More impressions, more revenue opportunity |
| Premium campaigns hit frequency caps sooner | Later refreshes go to cheaper demand, so CPM falls |
| Each ad is on screen for less time | CTR falls |
| In-view refresh only fires when the slot is visible | Refreshed impressions are usually highly viewable |
| More requests than demand can fill | Unfilled and house rates rise |

Ad Exchange CPM usually moves the most when the interval changes; header-bidding partners' CPMs tend to move less.

## What we did

1. **Picked candidate intervals** around the current setting, all at or above Google's 30-second minimum for time-based refresh.
2. **Split live traffic** so each interval ran on comparable users over the same dates.
3. **Measured per page view**: impressions, CPM by demand source, viewability, CTR, unfilled and house rate, and revenue per page view.
4. **Chose the interval with the highest revenue per page view** that kept viewability and the reading experience intact.

## The result

The test identified the best interval for this publisher's pages, which improved yield and overall ad performance. The chosen value came from its own readers' behaviour, not a rule of thumb.

## What I took from it

A refresh interval is a pricing decision in disguise. Test it like one: a control group, the same dates, and revenue per page view as the deciding number.

Related: [When does ad refresh actually help?](/writing/when-ad-refresh-helps/) · [Lazy loading ads](/writing/lazy-loading-ads/)
