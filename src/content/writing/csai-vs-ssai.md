---
title: "CSAI vs SSAI: how video ads get into the stream"
description: "Client-side ad insertion asks for ads from the viewer's device; server-side insertion stitches them into the stream before it arrives. How each works, the trade-offs, and how to choose."
category: "CTV"
topics: ["Video", "CTV", "SpringServe"]
kind: "Explainer"
order: 61
draft: false
faq:
  - q: "What is SSAI?"
    a: "Server-side ad insertion: ads are selected and stitched into the video stream on a server, so the viewer's device receives one continuous stream of content and ads."
  - q: "What is CSAI?"
    a: "Client-side ad insertion: the video player on the viewer's device requests ads from an ad server and plays them between pieces of content."
  - q: "Is SSAI better than CSAI?"
    a: "For CTV and live streams, SSAI usually gives a smoother experience and is harder to block. CSAI gives richer interactivity and easier client-side measurement. Many publishers use both depending on device."
  - q: "Why is SSAI harder to measure?"
    a: "The ad request comes from a server, not the device, so device and IP signals must be passed through correctly, and tracking events must be fired on the viewer's behalf. Done badly, it also opens the door to spoofed traffic."
---
**Short answer:** with **CSAI**, the player on the device fetches and plays ads. With **SSAI**, a server stitches ads into the stream before it reaches the device. SSAI gives a smoother, TV-like experience and resists ad blockers; CSAI is simpler to measure and supports interactivity. Most CTV is SSAI.

## How CSAI works

1. The player reaches an ad break and **requests ads** from the ad server.
2. The ad server **chooses ads** (often through VAST).
3. The player **pauses the content, plays the ads**, then resumes.
4. The device **fires tracking events** (impression, quartiles, clicks).

## How SSAI works

1. The player asks the SSAI service for the stream.
2. The SSAI service reads **cue points** in the HLS or DASH stream that mark ad breaks.
3. At a cue point it **calls the ad server** for ads, follows any VAST wrappers to the media files, and transcodes them.
4. It **stitches the ads into the stream**, so the device receives one continuous video.
5. Tracking is fired **server-side** (or by the player using data the server passes on).

## Side by side

| | CSAI | SSAI |
| --- | --- | --- |
| Viewer experience | Possible buffering between content and ads | Seamless, TV-like |
| Ad blockers | Easier to block | Much harder to block |
| Device load | Higher: the player does the work | Lower |
| Personalisation | Per-device decisions | Per-session decisions; also possible, but needs device signals passed through |
| Interactivity | Easier (overlays, clickable formats) | Harder |
| Measurement | Device-side, familiar | Server-side; needs correct IP/user-agent forwarding and IAB-compliant beacons |
| Fraud risk | Standard video risks | Server-side spoofing if signals aren't verified |
| Best fit | Web and mobile apps | CTV, live and linear-style streams |

## How do I choose?

- **CTV apps and live streams:** SSAI, unless you need interactive formats.
- **Web and mobile apps:** CSAI is common and easier to measure; SSAI if ad blocking or buffering is a problem.
- **Both:** many publishers run SSAI on TV devices and CSAI elsewhere.

## Checks for an SSAI setup

- [ ] Device IP and user agent are passed to the ad server (using the agreed headers), so buyers can target and verify.
- [ ] The app's identity (bundle ID, store URL) is accurate in the request.
- [ ] Tracking beacons fire per the IAB guidance for server-side measurement.
- [ ] Ads are transcoded in advance or cached so breaks don't come back empty.
- [ ] The supply chain (schain) shows the SSAI vendor where it touches the request.

Related: [Ad pods explained](/writing/ctv-ad-pods-explained/) · [How a CTV ad request flows through an SSP ad server](/writing/ctv-ad-request-flow-tiers/)

Sources: [IAB Tech Lab: VAST](https://iabtechlab.com/standards/vast/) · [AWS Elemental MediaTailor: how ad insertion works](https://docs.aws.amazon.com/mediatailor/latest/ug/what-is.html)
