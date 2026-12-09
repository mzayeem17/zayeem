---
title: "Onboarding a new SSP or demand partner: a step-by-step playbook"
description: "From the first call to the first two weeks live: what to ask, what to check in the contract, the Prebid, VAST and OpenRTB integration checklists, and what to monitor once a partner goes live."
category: "Partner ops"
topics: ["Ad ops", "Video"]
kind: "Playbook"
order: 80
featured: 8
draft: false
faq:
  - q: "What should you ask a new SSP or DSP before integrating?"
    a: "Their business model and formats, strongest regions, expected CPMs and floor sensitivity, payment terms, supported integrations (Prebid, VAST, OpenRTB versions), QPS capacity, compliance tools, and how they handle reporting and discrepancies."
  - q: "How long does partner onboarding take?"
    a: "Commercial and legal steps often take two to four weeks. Technical integration and testing take one to two weeks, followed by one to two weeks of monitoring before the partner is considered stable."
  - q: "What discrepancy is acceptable after onboarding a partner?"
    a: "Under about 5% between your ad server and the partner, once time zones and definitions match. Expect it to be higher in the first few days."
  - q: "What should you monitor in a new partner's first two weeks?"
    a: "Bid rate, win rate, fill rate, eCPM, revenue, timeout and rejection rates, invalid-traffic flags, VAST errors for video, and discrepancies."
---
**Short answer:** onboard partners in six stages: **qualify, discover, evaluate, contract, integrate, monitor**. Most problems later come from skipping discovery questions (regions, formats, QPS, fees) or going live without a two-week monitoring plan.

## 1. Qualify

Target partners that fit your **inventory type** (display, video, CTV), are strong in **your key regions**, and are active in the integrations you support (Prebid, VAST, OpenRTB). Book a 30–45 minute intro call with an agenda: inventory overview, integration, commercial terms, compliance.

## 2. Discovery: what to ask

| Area | Questions |
| --- | --- |
| **Company** | SSP, DSP or hybrid? Main formats? Key advertiser categories? Monthly scale? |
| **Geography** | Strongest and secondary regions? Restricted regions? Expected scale in yours? |
| **Commercial** | Expected CPMs by region and format? Floor sensitivity? Test budget? Payment terms and currency? Gross or net reporting? |
| **Prebid** | Client- or server-side? Adapter docs? Timeout needs? Ad unit mapping? |
| **VAST** | Versions supported? Macros? Error reporting? |
| **OpenRTB** | Version (2.5/2.6)? Endpoint? QPS capacity? Response time? Seat and publisher ID mapping? |
| **Compliance** | ads.txt and sellers.json? Fraud and creative-scanning tools? Brand-safety standards? Supply-path requirements? |
| **Operations** | Reporting frequency and method (API preferred)? Discrepancy process? Support and escalation contacts? |

## 3. Evaluate internally

Score the partner on **regional fit, CPM viability, technical feasibility and payment risk**. Share a short summary for commercial, risk and payment-terms sign-off.

## 4. Contract

Use your agreement or review theirs, with legal and finance. Clauses to read closely: **payment terms, liability caps, indemnification, data use, termination and dispute resolution.** Store the signed copy where operations can find it.

## 5. Integrate

Open a ticket with partner name, IDs, endpoints, regions and formats. Then:

**Prebid**
- [ ] Documentation received; adapter configured
- [ ] Ad units mapped; timeout set
- [ ] Test bids verified
- [ ] ads.txt updated
- [ ] Go-live approved

**VAST**
- [ ] Tag received; macros mapped
- [ ] Test traffic sent; errors checked

**OpenRTB**
- [ ] Endpoint allowed; QPS agreed
- [ ] Test bid responses validated
- [ ] Region targeting and floor logic set
- [ ] Monitoring enabled

## 6. Monitor the first two weeks

| Metric | Watch for |
| --- | --- |
| Requests | Reaching all intended ad units |
| Bid rate and win rate | Low bid rate means a mapping or targeting issue |
| Fill rate and eCPM | Compare with partners on the same inventory |
| Timeout and rejection rate | Integration or latency problems |
| IVT flags | Traffic quality concerns |
| VAST errors (video) | Playback problems |
| Discrepancy | Should fall under ~5% within a week or two |

Start with **open or low floors** and raise them as demand proves itself. See [the floor decision matrix](/writing/floor-adjustment-matrix/). Share a short performance update internally after week one and week two.

## Keep the records

One approval sheet per partner and domain, ads.txt status, and a monthly revenue line. The next onboarding is faster when the last one is written down.

Related: [When to add a demand partner, and when to cut one](/writing/when-to-add-or-cut-a-demand-partner/) · [Before you reconcile partner revenue](/writing/partner-reporting-gross-net-timezone/) · [Why SSPs reject a domain](/writing/why-ssps-reject-domains/)
