---
title: "VAST, VPAID, OMID and SIMID in one page"
description: "The four video ad standards, what each does, which are current, and how they fit together in a modern video ad."
category: "Video"
topics: ["Video", "CTV"]
kind: "Explainer"
order: 67
draft: false
faq:
  - q: "What is VAST?"
    a: "The Video Ad Serving Template: an XML format from IAB Tech Lab that tells a video player which ad to play, where its media files are, and which tracking URLs to call."
  - q: "Is VPAID still used?"
    a: "IAB Tech Lab has deprecated VPAID. Interactivity moved to SIMID and measurement to Open Measurement (OMID). Many CTV environments never supported VPAID."
  - q: "What is the difference between OMID and SIMID?"
    a: "OMID (Open Measurement) is for third-party viewability and verification measurement. SIMID is for interactive elements on top of a video ad. Together they replace what VPAID used to do."
  - q: "What is the latest version of VAST?"
    a: "VAST 4.3, released in December 2022, plus a 2024 CTV addendum. VAST 4.1 added Open Measurement support and 4.2 added SIMID."
---
**Short answer:** **VAST** tells the player what ad to play. **VPAID** used to make ads interactive and measurable by running code inside the player, but it's **deprecated**. Its jobs are now split: **OMID** (Open Measurement) handles **measurement** and **SIMID** handles **interactivity**, both referenced from VAST.

## At a glance

| Standard | Job | Status |
| --- | --- | --- |
| **VAST** | Describes the ad: media files, duration, tracking events, click-through | Current (4.3, plus a 2024 CTV addendum) |
| **VPAID** | Ran ad code inside the player for interactivity and measurement | **Deprecated**, replaced by SIMID ([IAB Tech Lab](https://iabtechlab.com/standards/vast/)) |
| **OMID / OM SDK** | Lets verification vendors measure viewability and fraud in a standard way | Current; supported from VAST 4.1 |
| **SIMID** | Interactive layer on top of the video, with the player in control | Current; supported from VAST 4.2 |
| **VMAP** | Describes where ad breaks go in content (pre/mid/post) | Used with ad rules and some players |

## How a VAST response is built

A simplified VAST 4 response:

```xml
<VAST version="4.2">
  <Ad id="123">
    <InLine>
      <AdSystem>Example</AdSystem>
      <Impression><![CDATA[https://track.example/imp]]></Impression>
      <Creatives>
        <Creative>
          <Linear>
            <Duration>00:00:15</Duration>
            <MediaFiles>
              <MediaFile type="video/mp4" width="1920" height="1080" delivery="progressive">
                <![CDATA[https://cdn.example/ad.mp4]]>
              </MediaFile>
            </MediaFiles>
            <TrackingEvents>
              <Tracking event="complete"><![CDATA[https://track.example/complete]]></Tracking>
            </TrackingEvents>
          </Linear>
        </Creative>
      </Creatives>
      <AdVerifications><!-- Open Measurement vendors go here --></AdVerifications>
    </InLine>
  </Ad>
</VAST>
```

- **InLine vs Wrapper:** an InLine ad contains the media; a Wrapper points to another VAST. Long wrapper chains cause timeouts.
- **MediaFiles:** offer several formats and bitrates so every device has something it can play.
- **AdVerifications:** where OMID measurement scripts are declared.

## How the serving flow works

1. The player requests an ad (directly, or through an SDK such as Google's IMA).
2. The ad server returns VAST (possibly a wrapper).
3. The player follows wrappers to an InLine ad.
4. It picks a playable media file, plays it, and fires tracking events.
5. Measurement runs through OM SDK; interactive elements, if any, through SIMID.

## Why it matters for revenue

- **VPAID-only creatives** fail on most CTV devices and many apps. Ask buyers for VAST with OMID instead.
- **Missing OMID** means buyers can't verify viewability and may bid lower or skip the inventory.
- **No compatible media file** (for example only one format) causes "unsupported type" errors.
- **Wrapper chains** add latency and errors.

Related: [Video yield in Google Ad Manager](/writing/video-yield-in-google-ad-manager/) · [CSAI vs SSAI](/writing/csai-vs-ssai/)

Sources: [IAB Tech Lab: VAST](https://iabtechlab.com/standards/vast/) · [IAB Tech Lab: Open Measurement SDK](https://iabtechlab.com/standards/open-measurement-sdk/) · [IAB Tech Lab: SIMID](https://iabtechlab.com/standards/simid/)
