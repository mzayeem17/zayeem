---
title: "Ad density, multi-size slots and sticky units"
description: "How many ad slots a page should carry, why letting a slot accept several sizes raises competition, and how to add a sticky unit without breaking the Better Ads Standards."
category: "Page experience"
topics: ["Display", "Yield"]
kind: "Explainer"
order: 31
draft: false
faq:
  - q: "What is the maximum ad density on mobile?"
    a: "Under the Better Ads Standards, ads taking up more than 30% of the vertical height of the main content on a mobile page count as a disruptive experience. Sticky and inline ads both count."
  - q: "What is a multi-size ad slot?"
    a: "A slot that accepts several creative sizes, such as 970×250 and 728×90 in one leaderboard position. More buyers can compete, and the highest bid above each size's floor wins."
  - q: "Are sticky ads allowed?"
    a: "Yes, as long as they stay under 30% of the screen and don't cover content in other disruptive ways. A small bottom anchor on mobile is common and usually highly viewable."
  - q: "How do I decide how many in-content slots an article gets?"
    a: "Tie it to length. Insert a slot every few paragraphs, starting after the third or fourth, so short articles get fewer ads and long ones get more."
---
**Short answer:** add slots **where readers already look**, let each slot accept **every size that fits**, and keep mobile ads under **30% of the main content's height**. A small sticky anchor is usually the highest-viewability slot on a mobile page.

## How many slots should a page have?

Not a fixed number. Scale in-content slots with article length:

- Insert the first in-content slot after the **third or fourth paragraph**, then one every few paragraphs.
- If an article doesn't have enough paragraphs, the slot simply doesn't appear.
- Keep **mobile ad density under 30%** of the main content's vertical height, counting sticky and inline ads ([Better Ads Standards](https://support.google.com/webtools/answer/7073774?hl=en)).

## Why use multi-size slots?

A leaderboard position that only accepts 728×90 shuts out every buyer with a 970×250 or 970×90 creative. Letting the slot accept several sizes means more bids compete. In Ad Manager the highest bid above the floor for its size wins, and [multi-size pricing](https://support.google.com/admanager/answer/6246868?hl=en) lets you charge more for the larger size.

Common groupings:

| Position | Sizes to accept |
| --- | --- |
| Top leaderboard (desktop) | 970×250, 970×90, 728×90 |
| Right rail | 300×600, 300×250, 160×600 |
| In-content (mobile) | 300×250, 336×280, 320×100, fluid/native |
| Mobile anchor | 320×50, 320×100 (within the 30% screen limit) |

Then check that **every demand source can bid on every size** you added. See the [request-size audit](/writing/request-size-audit/).

## Should I add a sticky unit?

Often, yes. A bottom anchor loads on nearly every page view and stays in view, so its viewability is close to 100%. Ballpark the revenue before building it:

> Monthly sticky revenue ≈ page views × fill rate × CPM ÷ 1,000

Synthetic example: 100 million page views × 85% fill × $1.50 CPM ≈ **$127,500 a month**, before any refresh.

Keep it under 30% of the screen, give it a close button if your policies require one, and test its effect on page RPM, not just its own revenue.

## Things that look like inventory but aren't

- **Slots that never enter the viewport.** They lower viewability and teach buyers to bid less on the whole site.
- **Empty slots that don't collapse**, leaving gaps in the page.
- **Units placed beside buttons or menus.** Google treats layouts that invite accidental clicks as a policy problem, even when it's unintentional. See [accidental clicks](/writing/accidental-clicks-and-ad-placement/).

## A layout checklist

- [ ] Every slot sits where readers spend time (check scroll depth by template).
- [ ] Each slot accepts every size that fits the space.
- [ ] Every demand source can bid on every accepted size.
- [ ] Mobile density stays under 30%.
- [ ] Sticky units stay under 30% of the screen.
- [ ] Empty slots collapse.
- [ ] No ads next to navigation, pagination or download buttons.

Sources: [Better Ads Standards: mobile](https://support.google.com/webtools/answer/7073774?hl=en) · [Google: multi-size pricing](https://support.google.com/admanager/answer/6246868?hl=en)
