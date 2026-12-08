# Content review notes

Drafts written from the "My knowledge" doc. Every file has `draft: true`, so nothing goes live until you flip it to `false`.
Preview drafts locally with `npm run dev:drafts`.

Rules followed: no client, company or person names; question-led headings; a direct answer first; FAQ in frontmatter (rendered on the page and emitted as FAQPage schema); sources linked.

For each piece: **Numbers to approve** lists every figure taken from your doc. Confirm each one is OK to publish in anonymised form, or tell me to swap it for a synthetic example.

## Publishing status (QA pass, Dec 8 2026)

**Live (42 articles).** Every article without unapproved figures, after a QA pass. Before going live:
- Figures from your notes that you hadn't approved yet were taken out or swapped for neutral wording: bid-caching (15% internal uplift), prebid-timeout (8–10 partners, 590 ms audit), audit checklist (default CPM/fill/viewability assumptions), lazy-loading ($4,600/slot forecast), demand partner (<5% gap), daily CTV review (48 h, 200 QPS, 10% target), CTV pods (8-minute / 4×30 s / 90 s plan).
- Fact fixes: Amazon's 10% APS fee now matches Amazon's Sept 2023 announcement; the price-priority example in programmatic-vs-direct now describes GAM priorities correctly.
- Links to pieces that are still held were removed or pointed to live articles.

**Held (7 articles), each relying on figures or claims that need your OK:**
| File | Why held |
|---|---|
| writing/how-many-pricing-rules.md | Rule-count and traffic thresholds come from your notes |
| writing/target-cpm-vs-hard-floor.md | Two-publisher year-end results table |
| writing/how-often-to-update-price-floors.md | Uplift per cadence and a third publisher's results |
| writing/sra-vs-non-sra.md | Two-site comparison data is the core evidence |
| writing/ctv-fill-rate-misleads.md | CTV benchmarks (RPS, slot and impression rates). The strongest piece; approve the numbers first. |
| writing/reading-tam-0-1-2.md | Amazon doesn't document the 0/1/2 codes publicly, so the article can't be verified |
| writing/arbitrage-and-resellers.md | Opinion piece; needs you to confirm the stance |

**Held (all 13 case studies).** These are claims about your own work. Most have open **Ask** items above (missing root cause, the change made, or the result), and the rest rely on unapproved figures. Answer the Asks or approve the numbers, and they can go live.

## Theme 1: floors and pricing rules

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 1 | writing/how-many-pricing-rules.md | Article | Thresholds (10%/20%/90% traffic, <50 / 75–125 / 150 rules) are your doc's guidance | — |
| 2 | work/floor-groups-by-site.md | Case study | House 19→10%, 7→5%, 1.3→1.7%; eCPM $0.76→0.80, $1.05→1.17, $0.94→1.17 | The doc labels bucket 3 house as "-0.6%" but the values rise 1.3→1.7%. I used the values. |
| 3 | writing/target-cpm-vs-hard-floor.md | Article | Two-publisher year-end table (25→22%, −38%; 13→17%, −23%); "2 weeks vs 30+ days" | — |
| 4 | writing/how-often-to-update-price-floors.md | Article | 3–4% / 2–3% / 1–2% uplift per cadence; 5–10% year-end; third publisher 25→44% house, $1.27→0.60 | — |
| 5 | writing/testing-a-floor-change.md | Article | None (example plan is synthetic) | — |
| 6 | writing/google-optimized-floors-and-adx-multiplier.md | Article | None | Mentions the Dec 2025 rename to "pricing rules" and the court timeline; re-check before publishing |
| 7 | work/adx-sole-bidder-pricing-rules.md | Case study | $49k/month | The doc only had the summary. I wrote the method as "separate rule for requests with no header-bidding key-values". Confirm or correct how it was actually done. |
| 8 | writing/floor-adjustment-matrix.md | Article | None (tier lists are generic) | — |

## Theme 2: header bidding and auctions

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 9 | writing/prebid-vs-tam-vs-open-bidding.md | Article | None | Amazon's 10% DSP fee is from a third-party source; re-check before publishing |
| 10 | writing/open-bidding-faq.md | Article | None | — |
| 11 | writing/sra-vs-non-sra.md | Article | Two-site comparison (7.4% vs 56.9% never in view; $2.80 vs $1.90 CPM; 74% fill). Site names removed. | Your doc said SRA can't be used with lazy load. GPT does support it, but it loads every slot at once, so I wrote it that way. |
| 12 | writing/reading-tam-0-1-2.md | Article | None (example synthetic) | The 0/1/2 meanings come from your doc. Amazon doesn't document them publicly, so the article tells readers to confirm with APS. |
| 13 | work/tam-request-drop.md | Case study | None | **Ask:** what was the actual root cause (deploy, consent tool, slot config)? Adding it would make this much stronger. |
| 14 | writing/request-size-audit.md | Article | None | — |
| 15 | writing/bid-caching.md | Article | "About 15% CPM uplift from internal data" | — |
| 16 | writing/prebid-price-granularity.md | Article | None | — |
| 17 | writing/prebid-timeout-and-partner-count.md | Article | 590 ms timeout and the 8–10 partner advice from an audit (site unnamed) | — |
| 18 | work/raising-fill-without-lowering-cpm.md | Case study | None stated | **Ask:** what was the Prebid change, and any before/after fill numbers? The doc only had the summary. |
| 19 | work/modelling-prebid-for-video-publisher.md | Case study | ~$100k / ~$78k per month, +20% / +16%, US +17% / +14%, fill 45→55%, 15–20% unrendered | Publisher described only as "global video streaming publisher". SSP names removed. |
| 20 | writing/first-price-auctions-and-bid-shading.md | Article | None | — |
| 21 | writing/win-rate-is-a-dangerous-metric.md | Article | None | — |

## Theme 3: layout, refresh, lazy load

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 22 | writing/lazy-loading-ads.md | Article | Audit example: 800→1,000 px, about $4,600/month per slot (forecast) | Site unnamed |
| 23 | work/refresh-cpm-gap.md | Case study | None | **Ask:** what exactly was the change (a separate refresh key-value/line items? partner config?) and any CPM numbers? |
| 24 | work/refresh-interval-test.md | Case study | None | **Ask:** which interval won, and the uplift? |
| 25 | work/layout-viewability.md | Case study | None | **Ask:** which slots were added, and viewability/IPV before and after? |
| 26 | writing/ad-density-and-multisize.md | Article | None (sticky example synthetic) | — |
| 27 | writing/accidental-clicks-and-ad-placement.md | Article | None | **Changed topic.** The doc's "next button" experiment set out to engineer accidental clicks. That breaks Google's placement policy and would hurt your credibility if published, so I wrote a guide on avoiding accidental clicks instead. The experiment isn't mentioned. |
| 28 | writing/outstream-video-and-native-widgets.md | Article | None (examples synthetic) | — |
| 29 | work/switching-native-partners.md | Case study | "About 3×" native revenue | Partner names removed |
| 49 | work/video-player-partner-test.md | Case study | None | Written early because article 28 links to it. **Ask:** any CPM uplift figure? |

## Theme 4: audits and supply-chain trust

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 30 | writing/publisher-monetisation-audit-checklist.md | Article | Default audit assumptions ($1.00 desktop / $0.80 mobile US CPM, 60% fill, 55% viewability) from your audit process | Prebid version and timeout thresholds were left general because "above 8.4" and "1,500 ms" are out of date |
| 31 | work/what-five-site-audits-found.md | Case study | ads.txt score range (~3–8.9 vs 8.5–9.2), "about 70% of bids timed out", monthly estimate ranges | All five sites anonymised by type. These were outside-in prospect audits; confirm you're comfortable describing them. |
| 32 | writing/estimating-ad-blocker-revenue-loss.md | Article | None (example synthetic) | The consent-wall vendor named in your doc is not mentioned |
| 33 | writing/why-ssps-reject-domains.md | Article | None | — |
| 34 | — | — | — | Skipped: ads.txt / sellers.json / schain are already covered by the OpenAds follow-up drafts |
| 35 | writing/spo-from-the-publisher-side.md | Article | None | Cites a public AdExchanger column (a publisher that cut about 40% of SSPs) |
| 36 | writing/arbitrage-and-resellers.md | Article | None | Opinion piece; check you agree with the stance |

## Theme 5: reporting

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 37 | — | — | — | Skipped: already published as "When two ad reports disagree" |
| 38 | writing/partner-reporting-gross-net-timezone.md | Article | None (example synthetic) | — |
| 39 | writing/revenue-decomposition.md | Article | None (example synthetic) | — |

## Theme 9: AI and analysis (written early because theme 5 links to them)

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 60 | writing/ai-as-an-ad-ops-analyst.md | Article | None | Check the "My rules" section matches how you actually work |
| 61 | writing/sql-for-programmatic-analysis.md | Article | None | Queries are standard SQL; #9 uses QUALIFY (BigQuery/Snowflake) |
| 62 | writing/how-llms-are-trained-for-work.md | Article | None | The framework's creators aren't named; links to the public course |

## Theme 6: CTV and video

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 40 | writing/ctv-vs-ott.md | Article | None | Market-size numbers in your doc were from 2023–24 and conflicted with current sources, so I left them out |
| 41 | writing/csai-vs-ssai.md | Article | None | — |
| 42 | writing/ctv-ad-pods-explained.md | Article | "Every ~8 minutes, 4×30 s or 90 s" podding guidance from your doc | — |
| 43 | writing/ctv-fill-rate-misleads.md | Article | Benchmarks: RPS > $1.40, slot rate > 2, impression rate > 1.7 ("on the platforms I worked with") | Strongest original piece in the set. Platform names removed. |
| 44 | writing/ctv-ad-request-flow-tiers.md | Article | None | Names SpringServe once as an example platform, the way GAM is named. Remove it if you'd rather not. |
| 45 | writing/daily-ctv-supply-review.md | Article | 200 QPS test cap; 48-hour follow-up | The two company names from your workflow doc are removed |
| 46 | writing/video-yield-in-google-ad-manager.md | Article | None | — |
| 47 | writing/vast-vpaid-omid-simid.md | Article | None | — |
| 48 | — | — | — | Skipped: VAST errors on CTV are covered by the OpenAds draft; article 46 has a short error table |
| 49 | work/video-player-partner-test.md | Case study | (see theme 3) | — |
| 50 | writing/ctv-transparency-and-walled-gardens.md | Article | None | — |

## Theme 7: demand and partner ops

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 51 | writing/ssp-partner-onboarding-playbook.md | Article | None | Company name and the vendor tools from your onboarding doc are removed |
| 52 | writing/when-to-add-or-cut-a-demand-partner.md | Article | <5% discrepancy guidance | — |
| 53 | work/pmp-deals-losing-to-open-auction.md | Case study | None | **Ask:** what was wrong with the targeting, and the revenue change? |
| 54 | writing/programmatic-vs-direct.md | Article | None | Uses Google's newer "Private Marketplace" wording |
| 55 | writing/gam-and-admob-mediation.md | Article | None | Generalised from the network SDK guide in your doc; the network isn't named |

## Theme 8: analytics, consent and identity

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 56 | writing/client-side-vs-server-side-gtm.md | Article | None | — |
| 57 | writing/ga4-for-publishers.md | Article | None | Uses "key events" (GA4's current term for conversions) |
| 58 | writing/checking-cmp-and-consent-mode.md | Article | None | Certified CMP + TCF required for EEA/UK (Jan 2024) and Switzerland (Jul 2024) |
| 59 | writing/identity-solutions-for-publishers.md | Article | None | Reflects Chrome keeping third-party cookies (Oct 2025). PPID marked as Ad Manager 360 |

## Theme 10: career and interviews

| # | File | Type | Numbers to approve | Other checks |
|---|---|---|---|---|
| 63 | writing/ad-ops-interview-questions.md | Article | "IPV dropped 8%" is an illustrative scenario | Two answers from your notes are corrected: Prebid.js is client-side and Prebid Server is server-side; the bid/win formulas are restated. AMP questions are left out because AMP ads are now rare. The generic HR-style Q&A from the doc isn't used. |
| 64 | writing/yield-operator-to-revenue-architect.md | Article | 1.5–2 h/day, six months; the practice case "CPM +18%, revenue −6%" is illustrative | Framed as your own plan ("the plan I wrote for myself"). Vendor certification list is shortened, and Privacy Sandbox is dropped (retired Oct 2025). |
| 65 | work/underperforming-inventory-cohorts.md | Case study | None (no figures) | Partner, publisher and contact are anonymised. **Ask:** your doc only has the summary, so the method steps are a reconstruction. Please confirm what you actually did and whether you have a revenue change you can share. |
