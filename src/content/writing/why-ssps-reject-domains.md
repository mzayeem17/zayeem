---
title: "Why SSPs reject a domain, and how to get approved"
description: "New domains get rejected by demand partners for a short list of reasons: ads.txt, traffic quality, content, geography and size. Fix them before you submit."
category: "Supply chain"
topics: ["Ad ops"]
kind: "How-to"
order: 42
draft: false
faq:
  - q: "Why would an SSP reject my website?"
    a: "The usual reasons are a missing or incorrect ads.txt line, invalid traffic concerns, restricted content, a mismatch between your traffic geography and the partner's demand, or a domain that's too new or too small."
  - q: "How long does SSP domain approval take?"
    a: "From a day to a couple of weeks, depending on the partner. Some approve automatically through a sync; others need a manual submission in their dashboard and a review."
  - q: "What should I check before submitting a domain?"
    a: "That the partner's ads.txt line is present and correct, that your ads.txt is crawlable, that sellers.json details line up, and that the site's content and traffic fit the partner's policies."
  - q: "Can I resubmit after a rejection?"
    a: "Yes. Fix the stated reason, wait a few days for crawlers to pick up changes, then resubmit."
---
**Short answer:** most rejections come down to five things: **ads.txt is missing or wrong, traffic quality looks risky, content is restricted, your audience is in regions the partner can't monetise, or the domain is too new or too small.** Check all five before you submit, and keep a tracker so you know which partner has approved which domain.

## The five common reasons

| Reason | What the partner sees | Fix |
| --- | --- | --- |
| **ads.txt missing or incorrect** | Their seller ID isn't authorised for your domain, or the line has a typo or wrong relationship | Add the exact line they gave you; confirm DIRECT vs RESELLER; make sure the file is reachable at /ads.txt |
| **Invalid traffic (IVT) or quality** | Bot signals, paid traffic spikes, suspicious patterns | Review traffic sources; remove low-quality paid traffic; check with your IVT vendor |
| **Restricted content** | Content categories against their policies | Read their content policy; separate restricted sections onto other domains or exclude them |
| **Geography mismatch** | Most traffic in regions where they have little demand | Submit to partners strong in your regions |
| **New or small domain** | Too little history or volume | Build traffic first; start with partners that accept smaller sites |

## A pre-submission checklist

- [ ] The partner's ads.txt line is present, **exactly** as supplied.
- [ ] `yourdomain.com/ads.txt` loads over HTTPS without redirects to another domain, and isn't blocked by your CDN or bot protection.
- [ ] If you sell through an intermediary, its sellers.json entry for you matches your domain and seller type.
- [ ] The site has a privacy policy and a working consent message where required.
- [ ] Content categories fit the partner's policy.
- [ ] Traffic sources are clean and explainable.

## How to manage approvals at scale

When you work with many partners and domains, a shared tracker saves weeks:

1. **One master sheet** with every domain and a column per partner: Pending, Approved, Rejected, Needs info, ads.txt missing.
2. **Automate what you can.** Some partners pull new domains from a shared list; others need manual submission in their dashboard.
3. **Check ads.txt before submitting**, not after a rejection.
4. **Log rejection reasons.** Patterns show up quickly (for example, one partner always rejects a region).
5. **Resubmit after fixing**, waiting a few days for crawlers to see the change.

Related: [The publisher monetisation audit checklist](/writing/publisher-monetisation-audit-checklist/)

Sources: [IAB Tech Lab: ads.txt](https://iabtechlab.com/ads-txt/) · [IAB Tech Lab: sellers.json](https://iabtechlab.com/sellers-json/)
