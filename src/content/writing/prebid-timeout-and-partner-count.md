---
title: "How many Prebid partners, and how long should you wait for them?"
description: "More bidders and longer timeouts raise revenue up to a point, then cost it. How to find that point on your own site, and the audit signs that you've passed it."
category: "Header bidding"
topics: ["Display", "Yield"]
kind: "Explainer"
order: 27
draft: false
faq:
  - q: "How many Prebid bidders should a publisher use?"
    a: "There's no universal number. In audits, 8 to 10 well-chosen partners is usually where extra bidders stop adding much. Beyond that, overlapping demand and slower pages often cost more than they earn."
  - q: "What is a good Prebid timeout?"
    a: "Measure it. Revenue rises with wait time up to a point and then falls as readers leave before ads load. Start around 1,000 ms for display, then test shorter and longer values on your own traffic."
  - q: "What does a Prebid timeout do?"
    a: "It's how long Prebid waits for bids before sending what it has to the ad server. Bids that arrive later miss that auction."
  - q: "How do I tell whether bids are timing out?"
    a: "Use a Prebid debugger on the page or your Prebid analytics to see which bidders respond after the timeout, and how often."
---
**Short answer:** there's no magic number. A **smaller set of strong partners** usually beats a long list, and a timeout that **most of your bids comfortably beat** is better than a long one that waits for stragglers. Prebid's own testing shows revenue rises with wait time up to a point and then drops ([Prebid.org](https://docs.prebid.org/overview/how-many-bidders-for-header-bidding)). Find that point on your site.

## Why do more bidders and longer waits stop paying?

- **Overlapping demand.** Many SSPs resell access to the same buyers. The tenth partner often brings the same DSPs as the first nine.
- **Slower ad loads.** Each extra request adds work in the browser, especially on mobile. Ads that load late are less likely to be seen, and buyers notice.
- **Readers leave.** Past a certain wait, the extra bids don't make up for readers who scroll past or leave before the ad shows.

Prebid's testing found content load wasn't affected (bids are asynchronous), but ad load was, and revenue peaked before the longest waits.

## What does a timeout problem look like?

A typical pattern:

- The timeout is short and the partner list is long. Several bidders respond after the cut-off, so their bids are lost on a large share of auctions.
- Lengthening the timeout alone would slow every page to wait for partners that contribute little.
- The better fix is to **trim the partner list**, drop the slow and redundant bidders, and then set the timeout from the response times of the partners that remain.

## How do I find the right settings?

1. **Pull bidder response times and win rates** from Prebid analytics (or sample pages with a debugger).
2. **Rank partners by unique contribution**: revenue they win that nobody else would have won at a similar price. Partners that only win when others bid too add little.
3. **Remove or pause the bottom few**, one at a time, and watch total revenue per page view.
4. **Set the timeout** a bit above the time by which your core partners usually respond. Then A/B test a shorter and longer value.
5. **Check mobile separately**; it's usually slower.

## A quick audit checklist

- [ ] How many bidders are configured, and how many actually win a meaningful share?
- [ ] Which bidders respond after the timeout, and how often?
- [ ] Is the same partner also in Open Bidding or Amazon? See [the comparison](/writing/prebid-vs-tam-vs-open-bidding/).
- [ ] Are some partners only configured on some slots or sizes? See [the request-size audit](/writing/request-size-audit/).
- [ ] Is the timeout the same for display and video? Video usually needs its own.

## Glossary

- **Timeout (bidderTimeout):** how long Prebid waits before sending bids to the ad server.
- **Unique contribution:** revenue a partner brings that the others wouldn't have replaced.

Sources: [Prebid.org: how many bidders?](https://docs.prebid.org/overview/how-many-bidders-for-header-bidding) · [Prebid.org: timeouts](https://docs.prebid.org/features/timeouts-video.html)
