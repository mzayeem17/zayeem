---
title: "Client-side vs server-side Google Tag Manager"
description: "Client-side GTM runs tags in the browser; server-side GTM sends data to your own tagging server first. What each is good for, what server-side really changes, and when publishers need it."
category: "Analytics"
topics: ["Ad ops"]
kind: "Explainer"
order: 90
draft: false
faq:
  - q: "What is the difference between client-side and server-side GTM?"
    a: "Client-side GTM loads tags in the visitor's browser and sends data straight to each vendor. Server-side GTM sends data from the browser to a tagging server you control, which then forwards it to vendors."
  - q: "Does server-side GTM bypass consent or ad blockers?"
    a: "It must not bypass consent; your tags still have to respect the visitor's choices. It can be less affected by some blockers because data goes to your own domain, but that's not a reason to ignore privacy settings."
  - q: "Can client-side GTM variables be passed directly to a server container?"
    a: "Not directly. You send the values in the requests the browser makes to the server container, for example as event parameters, and read them there."
  - q: "Do publishers need server-side GTM?"
    a: "Not to start. Client-side covers most analytics needs. Server-side helps when page speed, data control or many vendor tags become a problem, and it adds hosting cost and setup work."
---
**Short answer:** **client-side GTM** runs tags in the visitor's browser and is quick to set up. **Server-side GTM** routes data through a **tagging server you control**, which gives you more control over what each vendor receives and can lighten the page, at the cost of hosting and setup. Most publishers start client-side and add server-side for specific needs.

## Side by side

| | Client-side | Server-side |
| --- | --- | --- |
| Where tags run | Visitor's browser | Your tagging server (plus a light browser tag) |
| Setup | Easy | Needs a server (e.g. cloud hosting) and technical skills |
| Page performance | Every vendor tag loads on the page | Fewer scripts in the browser |
| Data control | Vendors receive what their tags collect | You decide what's forwarded to each vendor |
| Affected by browser restrictions | More | Less (first-party domain) |
| Cost | Free | Hosting cost |
| Vendor templates | Very wide | Narrower |

## How data reaches a server container

Client-side variables don't jump to the server automatically. The browser sends events (for example via the GA4 tag) to your server container's URL, with the values you need as **event parameters**. In the server container, **clients** receive the request, and **tags** forward the data to vendors. Values you want on the server must be included in that request.

## When it's worth it for a publisher

- Many marketing and analytics tags are slowing pages.
- You need to **strip or limit data** before it reaches vendors.
- You want one controlled stream of events feeding several tools.

## When it isn't

- You only run GA4 and a couple of tags.
- No one can maintain a server.

## Rules that don't change

- **Consent still applies.** Server-side tagging must respect consent choices; it isn't a way around them. See [consent and CMP checks](/writing/checking-cmp-and-consent-mode/).
- **Test before publishing**, using GTM preview mode on both containers.

Related: [GA4 for publishers](/writing/ga4-for-publishers/)

Sources: [Google: server-side tagging fundamentals](https://developers.google.com/tag-platform/tag-manager/server-side)
