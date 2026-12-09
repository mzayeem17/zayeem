---
title: "Prebid vs Amazon TAM/UAM vs Open Bidding: what's the difference?"
description: "Three ways to bring more bidders into a Google Ad Manager auction. Where each auction runs, who you contract with, what you can see, and why most publishers run all three."
category: "Header bidding"
topics: ["Display", "GAM", "General"]
kind: "Explainer"
order: 20
featured: 4
draft: false
faq:
  - q: "What is the difference between Prebid and Open Bidding?"
    a: "Prebid is open-source header bidding: the auction runs in the browser (Prebid.js) or on your own server (Prebid Server) before the ad server call. Open Bidding is Google's server-to-server option: Ad Manager calls the exchanges itself, inside its own auction."
  - q: "What is the difference between Amazon TAM and UAM?"
    a: "Both are Amazon Publisher Services header-bidding wrappers. TAM is for publishers who hold their own SSP contracts and want control. UAM is for publishers without those contracts; Amazon manages the demand connections."
  - q: "Can a publisher use Prebid, TAM and Open Bidding together?"
    a: "Yes. They aren't mutually exclusive, and many publishers run all three. Each brings different demand, and more competition usually raises clearing prices, as long as latency stays under control."
  - q: "Which option adds the least latency?"
    a: "Open Bidding, because the auction happens server-side inside Ad Manager's own request. Client-side Prebid adds the most, which is why timeouts and partner counts matter."
---
**Short answer:** all three bring more buyers into the auction for the same impression. **Prebid** runs a header auction you control, in the browser or on a server. **Amazon TAM/UAM** is Amazon's hosted header-bidding wrapper. **Open Bidding** is Google's server-to-server option, run inside Ad Manager. Most publishers run all three, because each reaches different demand.

## Why do these exist?

In a plain Google Ad Manager setup, Ad Exchange competes for remnant impressions and everyone else waits in a line of line items. Header bidding and Open Bidding let other exchanges bid **at the same time**, so the impression goes to whoever values it most, not whoever happens to be first in line.

## How do they compare?

| | Prebid (client or server) | Amazon TAM / UAM | Google Open Bidding |
| --- | --- | --- | --- |
| **Where the auction runs** | In the browser (Prebid.js) or on your server (Prebid Server), before the ad server call | Amazon's servers, before the ad server call | Inside Ad Manager, during its own auction |
| **Who you contract with** | Each SSP directly | Amazon (UAM) or Amazon plus your own SSP contracts (TAM) | Each exchange, plus a Google Open Bidding addendum |
| **How bids reach Ad Manager** | Key-values (e.g. `hb_pb`) matched to header-bidding line items | Amazon key-values (`amznbid`) matched to line items | No line items or on-page code; Ad Manager calls the partners |
| **Latency** | Highest client-side; lower server-side | Low to moderate | Lowest |
| **Control and transparency** | Highest: you choose adapters, timeouts, floors, analytics | Moderate | Lowest: reporting and billing run through Google |
| **Fees** | Each SSP's own take | A 10% fee is taken from Amazon demand bids (since September 2023) and from third-party SSP bids in UAM | Ad Manager takes a revenue share on top of each exchange's |
| **Pricing rules apply?** | Through the line items | Through the line items | Yes, directly |
| **Ad Manager protections (blocking) apply?** | Through the line items | Through the line items | Not the same way; check partner-side controls |

## Which one should you start with?

- **Small publisher, no SSP contracts:** Open Bidding (through your Ad Manager account) and Amazon UAM are the lowest-effort starts.
- **Mid-size publisher with an ad ops team:** add Prebid.js with a small set of strong partners; keep Open Bidding for exchanges that do better there.
- **Large publisher:** Prebid (often with Prebid Server for some partners), TAM with your own contracts, and Open Bidding together, with clear rules about which partner sits in which integration.

## Should a partner be in Prebid or Open Bidding?

Avoid putting the **same partner in both** without checking. You pay for the duplicate calls, and the partner may effectively bid against itself. Test each partner in one integration at a time and compare revenue per request, not just CPM. Some exchanges get more data or better match rates in the browser; others perform as well server-side with less latency.

## What goes wrong most often?

- **Too many Prebid partners and a long timeout.** Revenue rises for a while and then falls as pages slow down. See [Prebid timeout and partner count](/writing/prebid-timeout-and-partner-count/).
- **Missing line items or wrong price granularity**, so header bids are rounded down or can't win. See [price granularity](/writing/prebid-price-granularity/).
- **Not reading Amazon's no-bid and timeout signals.** Check APS reporting for no-bid and timeout responses, and confirm what each code means with your Amazon contact.
- **Assuming Open Bidding respects every protection.** Check the help pages for what applies.

## Glossary

- **Header bidding:** an auction among exchanges that runs before the ad server decides, so their bids compete with the ad server's own demand.
- **Prebid.js / Prebid Server:** the open-source client-side and server-side header-bidding wrappers.
- **TAM / UAM:** Amazon's Transparent Ad Marketplace and Unified Ad Marketplace.
- **Open Bidding:** Google's server-to-server bidding for third-party exchanges, formerly "Exchange Bidding in Dynamic Allocation" (EBDA).

Sources: [Google: Open Bidding](https://support.google.com/admanager/answer/7128958?hl=en) · [Prebid.org documentation](https://docs.prebid.org/) · [Amazon Ads: APS fee update (2023)](https://advertising.amazon.com/blog/amazon-publisher-services-update) · [Playwire: APS, TAM and UAM explained](https://www.playwire.com/blog/amazon-publisher-services-aps-explained-tam-uam-and-eligibility)
