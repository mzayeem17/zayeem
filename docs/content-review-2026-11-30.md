# Content review — 2026-11-30

## Scope and limits

Reviewed the homepage, navigation, timeline, archive labels, case-study summaries, About, Labs, and technical articles. This is a factual and editorial review, not a claim that public sources independently validate employment achievements. Career dates and roles were cross-checked against the site's existing downloadable résumé; performance claims remain reported outcomes with the existing measurement limitations. No new achievements, publication dates, endorsements, client names, or missing career years were invented.

## Changes

- Full name: Mohttashim Zayeem Chekan, as requested.
- Homepage chronology: B.Tech 2016–2020; DataBeat entry 2022; Senior Analyst / Account Manager 2023; Team Lead 2024; Z1 Tech Associate Manager 2025; DataBeat Team Lead, AdOps & Yield 2026. The 2022 start is not presented as immediately following graduation; the unrecorded intervening period is left unfilled.
- Removed Hyderabad from the footer, Contact page, and downloadable résumé. Updated the résumé's stale Sites work link to the GitHub Pages work URL.
- Replaced vague section headlines and descriptions with named tasks, metrics, and checks. Removed the repeated closing “curiosity” section. Preserved the selected main headline.
- Renamed navigation to Insights (Articles and Case studies), Labs, About me. Existing article and case-study URLs are retained. Project notes remain labeled as project notes rather than promoted to full case studies.
- Changed the pricing example's “Price is up 20%” to “Impression eCPM is up 20%.” A modeled eCPM is not the configured price floor. Defined the example's simplified fill metric and made clear it does not predict the effect of a floor change.
- Corrected “observed 60%” to “example's 60%” in the synthetic floor article. Made the denominator explicit in the 18% discrepancy example.
- Flagged that Google's eCPM explainer refers to a retired reporting interface; used it for metric definitions, not current report-navigation instructions.
- CTV partnership scale explicitly describes scope overseen, not revenue created.
- Carousel content has no fabricated publication dates. Optional `publishedAt` supports newest-first ordering when the owner adds real publication dates; undated entries keep the curated order.

## Primary-source checks

- [Prebid: introduction to header bidding](https://docs.prebid.org/overview/intro-to-header-bidding.html): confirms the simplified page → bids → ad server decision → creative flow, its format/server-side variants, and the ad server's role in considering eligible campaign demand.
- [Google: understanding eCPM](https://support.google.com/admanager/answer/6334268?hl=en): confirms different request/response/impression denominators. The source itself notes retirement of the Ad Exchange Historical report in June 2023.
- [Google: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en): checked fixed floors versus target CPM and the role of configuration. No universal floor-to-fill response was inferred.
- [Google: refreshing inventory](https://support.google.com/admanager/answer/6286179?hl=en): declaration of triggers and minimum interval is separate from implementing refresh behavior on the page.
- [Google: investigate discrepancies](https://support.google.com/admanager/answer/6160380?hl=en): aligning reports and investigating during live delivery are consistent with the article's approach.
- [Google: unfilled impressions](https://support.google.com/admanager/answer/1739296?hl=en): retained the distinction between an unfilled response and an ad that was served but failed to render.
- [W3C carousel guidance](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/): rotation has a pause control, pauses for focus/hover, respects reduced motion, and does not move keyboard focus or announce automatic changes.

## Arithmetic checks

- 1,000,000 requests × 75% × $2.00 / 1,000 = $1,500.
- 1,000,000 requests × 60% × $2.40 / 1,000 = $1,440, a 4% decrease despite a 20% impression-eCPM increase.
- Break-even fill: 75% × $2.00 / $2.40 = 62.5%.
- $600 / 100,000 × 1,000 = $6 page RPM; $660 gives $6.60, a 10% gain. Both values are clearly synthetic.
- (100,000 − 82,000) / 100,000 = 18% discrepancy using the Ad Manager count as denominator.

## Evidence to add later

Original exports and measurement windows would strengthen the reported portfolio-growth and time-saving case studies. They are not currently available in this project, so the existing caveats remain. The small Labs campaign comparison still uses fixed browser-side rules and is explicitly labeled as a synthetic reconstruction, not a live AI integration.
