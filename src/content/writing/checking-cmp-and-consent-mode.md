---
title: "Checking a CMP and consent mode on a live site"
description: "How to tell whether a site's consent banner is doing its job for advertising: the Google-certified CMP rule, the TCF string, consent mode, and what accepted vs rejected consent does to ads and analytics."
category: "Privacy"
topics: ["Ad ops", "GAM"]
kind: "How-to"
order: 92
draft: false
faq:
  - q: "What is a CMP?"
    a: "A consent management platform: the tool that shows the consent message, records the visitor's choices and passes them to ad and analytics tags in a standard format."
  - q: "Do publishers need a Google-certified CMP?"
    a: "To serve personalised ads through AdSense, Ad Manager or AdMob in the EEA and UK (since January 2024) and Switzerland (since July 2024), publishers must use a Google-certified CMP integrated with the IAB TCF."
  - q: "What happens to ads when a visitor rejects consent?"
    a: "Personalised ads can't be served. Ads may still be eligible as non-personalised or limited ads where supported, usually at lower prices."
  - q: "What is consent mode?"
    a: "A Google feature that tells Google tags the visitor's consent status so they adjust what they collect. Version 2 added signals for ad user data and ad personalisation."
---
**Short answer:** visit the site from the **EEA or UK**, confirm a **consent message** appears, check that it comes from a **Google-certified CMP** using the **IAB TCF**, and check that a **TC string** and **consent mode** signals reach the ad and analytics tags. Without a certified CMP, Google only allows non-personalised or limited ads there.

## Why it matters for revenue

Since **16 January 2024** (EEA and UK) and **31 July 2024** (Switzerland), publishers using AdSense, Ad Manager or AdMob need a **Google-certified CMP integrated with the IAB TCF** to serve personalised ads in those regions ([Google](https://support.google.com/admanager/answer/13554116?hl=en)). Otherwise traffic falls back to non-personalised or limited ads, which usually earn less.

## How to check a live site

1. **Connect through a VPN in the EU or UK** and open an article page in a private window.
2. **Is there a consent message?** It should appear before ad and analytics tags set cookies.
3. **Who provides it?** The CMP's name is often in the banner or in the network panel. Check it against Google's list of certified CMPs.
4. **Is a TC string set?** In the browser console, run `__tcfapi('getTCData', 2, console.log)`. You should see a `tcString` and `gdprApplies: true`.
5. **Do ad requests carry it?** In the network panel, look for `gdpr=1` and `gdpr_consent=` on ad and header-bidding requests.
6. **Is consent mode set?** Look for consent defaults and updates in the data layer or GTM preview (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`).
7. **Try both choices.** Accept, then reload and reject, and compare which tags fire.

## Accepted vs rejected

| | Accepted | Rejected |
| --- | --- | --- |
| Personalised ads | Allowed | Not allowed |
| Ad requests | Full signals | Non-personalised or limited ads where supported |
| Analytics | Full | Cookieless pings or modelled data, depending on setup |
| Typical revenue | Higher | Lower |

## Common problems

- A banner that isn't TCF-integrated, so no TC string reaches partners.
- Ad tags firing **before** the visitor chooses.
- Header-bidding partners missing from the CMP's vendor list, so they get no consent.
- Consent mode defaults never set, so Google tags behave as if consent is unknown.

Related: [Identity solutions for publishers](/writing/identity-solutions-for-publishers/) · [GA4 for publishers](/writing/ga4-for-publishers/)

Sources: [Google: consent management requirements (EEA, UK, Switzerland)](https://support.google.com/admanager/answer/13554116?hl=en) · [IAB Europe: Transparency & Consent Framework](https://iabeurope.eu/transparency-consent-framework/)
