---
title: "Identity solutions for publishers: cookies, PPIDs, UID2 and context"
description: "What each identity option is, what publishers actually control, and how identity affects CPM, now that Chrome is keeping third-party cookies and Privacy Sandbox has been retired."
category: "Privacy"
kind: "Explainer"
order: 93
draft: true
faq:
  - q: "Is Chrome getting rid of third-party cookies?"
    a: "No. In October 2025 Google said Chrome would keep its current approach to third-party cookie choice and retired most Privacy Sandbox APIs, including Topics and Protected Audience."
  - q: "What is a PPID?"
    a: "A publisher-provided identifier: your own pseudonymous ID for a signed-in or known reader, sent to Google Ad Manager for frequency capping, audience segmentation and, where allowed, programmatic targeting."
  - q: "What is UID2?"
    a: "Unified ID 2.0: an open-source identifier built from a hashed and encrypted email address or phone number, shared with buyers who participate in the framework, with user consent and opt-out controls."
  - q: "Why does identity raise CPMs?"
    a: "It reduces buyer uncertainty. When buyers can recognise an audience, cap frequency and measure results, they bid with more confidence. Identity doesn't create value on its own; it makes existing value visible."
---
**Short answer:** identity helps buyers **recognise and measure** your audience, so they bid with more confidence. Your levers are **first-party data** (sign-ins, PPIDs), **email-based IDs** like UID2, good **contextual signals**, and **consent**. Third-party cookies remain in Chrome, but they're blocked in Safari and Firefox and missing on much traffic, so don't rely on them alone.

## Where things stand

In **October 2025**, Google said Chrome will keep its current approach to third-party cookie choice and **retired most Privacy Sandbox technologies**, including Topics and Protected Audience ([Google](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies)). Safari and Firefox still block third-party cookies by default, so a large share of traffic (especially iOS) has no cookie signal.

## The options

| Option | What it is | Publisher control | Best for |
| --- | --- | --- | --- |
| **Third-party cookies** | Set by ad tech domains | Little | Chrome traffic where consent allows |
| **PPID** | Your own pseudonymous ID for known users | High | Frequency capping, segments, direct and programmatic in Ad Manager 360 |
| **Email-based IDs (e.g. UID2)** | Hashed, encrypted email or phone shared with participating buyers | Medium | Signed-in audiences; works across browsers |
| **Shared or probabilistic IDs** | Vendor IDs built from many signals | Low–medium | Extra match rate; check privacy fit |
| **Contextual** | Page content, section, keywords | High | Everyone, including no-ID traffic |

## What publishers really control

- **Sign-in and newsletter flows** that create first-party relationships.
- **Consent rates**, through a clear, compliant CMP.
- **Clean contextual signals**: page type, section, keywords passed as key-values.
- **Which ID modules** run in Prebid, and that they're configured correctly.

## How identity affects CPM

Identity **reduces uncertainty**. Buyers who can cap frequency and measure outcomes bid closer to their real value. You'll usually see the gap as a CPM difference between traffic with and without IDs (for example Chrome vs Safari, or signed-in vs not). Floor pricing should reflect it: separate rules for cookie-friendly and cookieless traffic. See [how many pricing rules you need](/writing/how-many-pricing-rules/).

## A short identity checklist

- [ ] Consent is collected properly where required.
- [ ] A PPID is sent for signed-in users.
- [ ] One or two well-supported ID modules run in Prebid, not ten.
- [ ] Contextual key-values are passed on every request.
- [ ] Revenue is reported by ID presence, so you can see the effect.

Sources: [Google: update on Privacy Sandbox](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) · [Google Ad Manager: publisher provided identifiers](https://support.google.com/admanager/answer/2880055?hl=en) · [Unified ID 2.0 documentation](https://unifiedid.com/docs/intro)
