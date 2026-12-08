---
title: "Ad ops interview questions, with worked answers"
description: "Scenario questions on refresh, lazy load, unfilled vs unrendered, IPV and Prebid key-values that come up in ad ops and yield interviews, with the reasoning a good answer shows."
category: "Career"
topics: ["General", "Ad ops", "GAM"]
kind: "Guide"
order: 94
draft: false
faq:
  - q: "What is the difference between unfilled and unrendered impressions?"
    a: "Unfilled means no ad was returned for the request. Unrendered means an ad was returned but never displayed, for example because the reader scrolled away, the slot was hidden or the creative failed to load. In Google Ad Manager, ad requests equal total code served plus unfilled impressions."
  - q: "Why does Prebid send both hb_pb and hb_pb_bidder key-values?"
    a: "hb_pb carries the top bid without a bidder name. The bidder-specific keys carry every bidder's price when send-all-bids is on, which is Prebid's default. They give you per-bidder reporting, and hb_pb still works as a catch-all for a new bidder whose line items don't exist yet."
  - q: "Does a shorter ad refresh interval raise CPM?"
    a: "Not reliably. More refreshes add impressions, but buyers' frequency caps run out sooner and later impressions are often worth less, so average CPM frequently drops even when total revenue rises."
  - q: "What is IPV in ad ops?"
    a: "Impressions per visit (or per pageview): how many paid impressions each visit produces. It moves with fill, unrendered rate, traffic mix, refresh, lazy load, floors and time on page."
---
**Short answer:** good ad ops interviews test **reasoning**, not definitions. The questions below are the scenario types that come up most: what happens to impressions, viewability and CPM when you change refresh or lazy load, why a metric moved, and how to read Prebid key-values in Google Ad Manager. Each answer shows the reasoning a strong candidate walks through.

## How should you answer a scenario question?

Use the same four steps every time:

1. **Name the mechanism.** What does the setting actually change? Requests, timing or price?
2. **Follow it through the funnel.** Requests → fills → renders → viewable impressions → revenue.
3. **Name the trade-off.** Almost every change helps one metric and hurts another.
4. **Say how you'd check it.** Which report or test would confirm it?

Interviewers care more about steps 3 and 4 than about a "right" answer.

## Refresh and lazy load

### If refresh drops from 30 to 20 seconds, does CPM go up or down?

**Usually down, even though impressions rise.** Each visit gets more refreshes, so total impressions go up. But buyers run **frequency caps**, for example one impression per user per hour. The best-paying campaigns use up their caps in the first few impressions, and later refreshes are filled by cheaper demand. Viewability can move either way, so it's not the deciding factor.

**How to check:** split CPM by refresh number (a key-value such as `refresh=0,1,2…`) and compare revenue per visit, not CPM.

Also check policy: Google Ad Manager expects refreshing inventory to be declared, and Google's guidance is not to refresh more often than every 30 seconds.

### If refresh drops, what happens to impressions with refresh=0?

**They stay about the same per visit; they fall as a share.** The first impression on each slot still happens once. What changes is the number of refreshed impressions after it, so `refresh=0` becomes a smaller slice of total impressions while total impressions grow.

### The ATF slot's viewability rises with each refresh, but in-content viewability falls. Why?

This is a **survivor effect**. With in-view refresh, a slot only refreshes while it's on screen.

- **Above the fold:** the readers who are still at the top of the page by the third or fourth refresh are those sitting on the first screen. The ad stays in view, so later refreshes are highly viewable.
- **In content:** readers are scrolling. A refresh fires while the slot is in view, but the reader often scrolls past it before the ad has been on screen long enough to count as viewable, so later refreshes lose viewability.

**How to check:** viewability by slot × refresh number, plus average time in view per slot.

### What happens if lazy load distance goes from 100 px to 200 px?

Ads are requested **earlier**, so **impressions go up slightly** (some readers who stop just short of a slot now still trigger it). **Viewability dips slightly**, because some of those ads load for readers who never reach them. Shortening the distance does the reverse. See [lazy loading ads](/writing/lazy-loading-ads/).

### What happens if you lazy load the ATF slot?

**Almost nothing.** It's already in the first screen, so it would load right away anyway. Lazy load is for slots further down the page.

### With in-view refresh, if a slot is out of view when the timer ends, does it go unfilled?

**No.** In-view refresh waits. The current ad stays where it is, and the refresh fires only when the slot comes back into view. Without lazy load, a slot that's never seen keeps its first ad for the whole visit, and no further requests are made.

## Unfilled, unrendered and IPV

### What's the difference between unfilled and unrendered?

| | What happened | Common causes |
|---|---|---|
| **Unfilled** | No ad came back for the request | No bids above the floor, no matching line item, sizes nobody buys |
| **Unrendered** | An ad came back but never displayed | Reader scrolled away or left, slot hidden or collapsed, creative timed out or errored |

In Google Ad Manager: **ad requests = total code served + unfilled impressions**, and unrendered is roughly **code served − impressions**. Fix unfilled with demand and pricing, and unrendered with page and creative setup.

### Impressions per visit dropped 8%. Where do you look?

Go down this list in order:

1. **Fill**: did unfilled rise? Check floors and demand partner changes.
2. **Unrendered**: did code served stay level while impressions fell? Check for page and template releases.
3. **Traffic mix**: device, page type or source shifts (for example more home-page traffic, which has fewer slots).
4. **Refresh settings** and **lazy load distance**.
5. **Time on page**: shorter visits mean fewer refreshes.
6. **Floor changes**.

[Revenue decomposition](/writing/revenue-decomposition/) shows how to put a number on each piece.

## Prebid and Google Ad Manager reporting

### Why pass both hb_pb and hb_pb_bidder key-values?

- `hb_pb` carries **the top bid only**, with no bidder name.
- `hb_pb_<bidder>` carries **each bidder's price**. Prebid sends these by default (send-all-bids mode).

The bidder-specific keys give you **per-bidder bid rates and revenue** in Google Ad Manager. `hb_pb` is a safety net: if a new bidder is added before its line items exist, its winning bids can still match the generic line items. The cost is more line items and longer ad request URLs. Keys longer than 20 characters are cut short by Ad Manager, so target the shortened name. See [Prebid price granularity](/writing/prebid-price-granularity/).

### With send-all-bids, how do you get bid rate and win rate from Ad Manager?

Filter the report on the bidder's key-value (for example `hb_bidder` or `hb_pb_<bidder>`):

- **Bids** ≈ impressions on that bidder's Prebid line items (each bid that reached Ad Manager)
- **Requests** = total code served + unfilled, **without** the filter
- **Bid rate** = bids ÷ requests
- **Wins** = impressions where that bidder's line item actually won the slot
- **Win rate** = wins ÷ bids

Then read [why win rate is a dangerous metric](/writing/win-rate-is-a-dangerous-metric/) before you act on it.

### Why make a key-value a custom dimension?

Plain key-values can only be used as **filters** in reports. A **custom dimension** can be used as a column, so you can split metrics by its values. To break a report down by two key-values at once, **both** need to be custom dimensions.

### Is server-side header bidding "Prebid" too?

**Both can be.** **Prebid.js** runs the auction in the browser (client side). **Prebid Server** runs it on a server, and Prebid.js or the mobile SDKs call it. Other vendors run server-side auctions as well, so "server-side" doesn't always mean Prebid.

## Layout and setup

### How do you decide how many in-content slots an article gets?

**Base it on length, not a fixed count.** Insert a slot after every N paragraphs (for example after the 4th, 8th and 12th `<p>`), with a minimum gap between slots. Short articles get fewer slots, and a slot that has no paragraph to sit after simply doesn't render. Check ad density and CLS afterwards. See [ad density and multisize](/writing/ad-density-and-multisize/).

### Does a new slot have to be added to every article page by hand?

**Usually not.** Most sites render articles from one template, so adding the slot to the **template** adds it everywhere. Ask how the site is built before you plan the rollout.

## What else gets asked?

- Floors: [should you raise or lower the floor?](/writing/floor-adjustment-matrix/), [testing a floor change](/writing/testing-a-floor-change/)
- Auctions: [first-price auctions and bid shading](/writing/first-price-auctions-and-bid-shading/), [Prebid vs TAM vs Open Bidding](/writing/prebid-vs-tam-vs-open-bidding/)
- Data: [SQL for programmatic analysis](/writing/sql-for-programmatic-analysis/)
- CTV: [CTV ad pods explained](/writing/ctv-ad-pods-explained/), [CSAI vs SSAI](/writing/csai-vs-ssai/)

Sources: [Prebid: send all bids vs top price](https://docs.prebid.org/adops/send-all-vs-top-price.html) · [Google Ad Manager: declare inventory that refreshes](https://support.google.com/admanager/answer/6286179?hl=en)
