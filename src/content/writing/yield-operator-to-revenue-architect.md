---
title: "From yield operator to revenue architect: a six-month learning plan"
description: "A week-by-week plan for ad ops and yield people who want to move from running platforms to owning revenue strategy across publisher, SSP, DSP and CTV."
category: "Career"
topics: ["General", "CTV"]
kind: "Guide"
order: 95
draft: false
faq:
  - q: "What should an ad ops analyst learn to move into yield strategy?"
    a: "Auction economics (first-price auctions, floors, bid shading), header bidding architecture, the buy side (how DSPs bid), CTV and video, and enough SQL to answer revenue questions yourself."
  - q: "How long does it take to learn programmatic advertising in depth?"
    a: "With 1.5 to 2 hours on weekdays and longer sessions at weekends, about six months is enough to cover the core across publisher, SSP, DSP and CTV and to practise it on real problems."
  - q: "Which skills in ad ops are hardest for AI to replace?"
    a: "Judgement about trade-offs: knowing why CPM rose while revenue fell, which test to run, and which partner to cut. AI speeds up the analysis, but someone still has to decide and own the result."
---
**Short answer:** running platforms is a job, but **explaining and steering revenue** is a career. To get there, learn six layers in order: the **ad request path**, **auction economics**, the **buy side**, **publisher and SSP yield**, **CTV and video**, and **data**. Six months at about 1.5–2 hours a day covers it, if every week ends with something you can explain or build.

This is the plan I wrote for myself, cleaned up so others can use it.

## What's the difference between an operator and an architect?

| Operator | Revenue architect |
|---|---|
| Sets up line items, floors and partners | Decides which floors, partners and formats should exist |
| Reports what happened | Explains **why** it happened and what to do next |
| Knows one platform deeply | Understands the whole path from page to advertiser |
| Measured on tickets closed | Measured on revenue moved |

**The test question:** *why did CPM go up while total revenue went down?* If you can answer it quickly, and say how you'd prove it, you're working at architect level. (The usual answer is that fill or impressions fell faster than price rose. See [revenue decomposition](/writing/revenue-decomposition/).)

## What are the six layers?

### 1. The ad request path

Be able to draw this from memory, marking where time is spent and where money leaks:

**Reader → device → page → ad server → SSP → exchange → DSP → advertiser → creative → measurement**

Topics: DNS and HTTP basics, first- and third-party cookies, how a browser renders a page, the ad request lifecycle, page speed and CLS, Prebid.js, client-side vs server-side bidding, and how Google Ad Manager picks a winner.

### 2. Auction economics

First-price vs second-price, bid shading, hard and soft floors, dynamic floors, fill-rate maths, CPM vs RPM vs eCPM, take rates, supply path optimisation, and the trade-off between latency and revenue.

Start with: [first-price auctions and bid shading](/writing/first-price-auctions-and-bid-shading/), [should you raise or lower the floor?](/writing/floor-adjustment-matrix/), [SPO from the publisher side](/writing/spo-from-the-publisher-side/).

### 3. The buy side

You sell better when you know how buyers bid. Learn how DSPs build audiences, set frequency, choose deals (open, PMP, programmatic guaranteed) and measure results. Take at least one DSP certification so you've seen a buying interface from the inside.

### 4. Publisher and SSP yield

Partner prioritisation, bid density, geo CPM modelling, timeouts, refresh, identity, ads.txt and sellers.json, made-for-advertising sites and invalid traffic. Learn to think like three people: a publisher's head of revenue, an SSP yield lead, and a finance lead checking the numbers.

Start with: [Prebid timeout and partner count](/writing/prebid-timeout-and-partner-count/), [when to add or cut a demand partner](/writing/when-to-add-or-cut-a-demand-partner/), [identity solutions for publishers](/writing/identity-solutions-for-publishers/).

### 5. CTV, OTT and video

CSAI vs SSAI, ad pods, pod vs spot pricing, cost per completed view, FAST channels, AVOD, device platforms, programmatic guaranteed on CTV, measurement gaps and attention metrics. Optionally, programmatic digital out-of-home.

Start with: [CSAI vs SSAI](/writing/csai-vs-ssai/), [CTV ad pods explained](/writing/ctv-ad-pods-explained/), [the daily CTV supply review](/writing/daily-ctv-supply-review/).

### 6. Data and AI

SQL (joins, window functions, cohorts, win-rate models), basic Python (pandas, clean-up, small automations), and using AI for forecasting, anomaly checks and first drafts of analysis. **AI helps with the work. You still own the decision.**

Start with: [SQL for programmatic analysis](/writing/sql-for-programmatic-analysis/), [AI as an ad ops analyst](/writing/ai-as-an-ad-ops-analyst/).

## What does the six-month plan look like?

| Month | Weeks | Focus |
|---|---|---|
| **1: Foundations** | 1 | How the web works, the ad request lifecycle, rendering |
| | 2 | Ad Manager: orders, line items, creatives, priorities |
| | 3 | Header bidding: Prebid modules, client vs server side |
| | 4 | Auction types, CPM maths, fill rate, revenue equations |
| **2: Economics and SSPs** | 5 | First-price auctions, bid shading, floors |
| | 6 | Dynamic floors, demand prioritisation, timeouts |
| | 7 | How SSPs work, take rates |
| | 8 | SPO, made-for-advertising detection, ads.txt and sellers.json |
| **3: Buy side** | 9–11 | Two or three DSPs: structure, identity, retail and CTV data |
| | 12 | Deal types and PMP negotiation |
| **4: CTV and video** | 13 | SSAI vs CSAI |
| | 14 | Ad pod economics |
| | 15 | FAST channels and device platforms |
| | 16 | Programmatic DOOH (optional) |
| **5: Data and AI** | 17 | SQL joins on ad log tables |
| | 18 | Win-rate analysis and CPM forecasting |
| | 19 | Python basics |
| | 20 | Dashboards and AI-assisted analysis |
| **6: Show your work** | 21–22 | Write monetisation playbooks |
| | 23–24 | Publish what you learned |

## How should a study day be split?

On weekdays, aim for 1.5–2 hours:

- **30 min** reading industry news and analysis
- **30 min** documentation or video (Prebid docs, Ad Manager help, IAB Tech Lab specs)
- **30 min** handwritten notes and diagrams
- **15 min** practice in a real platform or dataset
- **15 min** writing one insight in your own words

Weekends: one 3-hour block for a deeper project and revision.

## Which practice problems prove you've learned it?

Work through these on real or sample data, and write up each one:

1. **CPM up 18%, revenue down 6%.** Decompose it. ([Revenue decomposition](/writing/revenue-decomposition/))
2. **Latency cut, fill rate up.** Show the cause and the size of the effect. ([Prebid timeout and partner count](/writing/prebid-timeout-and-partner-count/))
3. **CTV pod optimisation.** Find the slot positions and pod lengths that earn least. ([CTV ad pods](/writing/ctv-ad-pods-explained/))
4. **Removing an SSP.** Estimate what you lose and what other partners pick up. ([When to cut a partner](/writing/when-to-add-or-cut-a-demand-partner/))

## How do you track progress?

Keep a simple sheet with three tabs:

- **Daily log:** date, topic, platform, time spent, key insight
- **Weekly review:** topics covered, certifications, write-ups, gaps
- **Skill score:** each of the six layers rated beginner, intermediate, advanced or expert

Re-score yourself every month. Move time to the layers that stay lowest.

## Which certifications are worth it?

Choose ones that teach you a system you'll actually use. Skip beginner courses that only repeat definitions. Good options are a Google Marketing Platform certification (Display & Video 360 or Campaign Manager 360), a DSP's own academy, and Amazon Ads certifications if you work near retail media. For measurement, choose measurement-focused modules over general marketing ones.

## What roles does this lead to?

Head of yield, revenue operations lead, CTV monetisation lead, SSP or publisher-side solutions roles, and independent consulting. These are the people others call when **revenue drops, CPM behaves strangely, CTV underperforms or an auction breaks.**

Sources: [Prebid documentation](https://docs.prebid.org/) · [IAB Tech Lab standards](https://iabtechlab.com/standards/) · [Google Skillshop](https://skillshop.withgoogle.com/)
