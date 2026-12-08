---
title: "How often should you update price floors?"
description: "Quarterly, monthly or every two weeks: what each cadence costs in analyst time, what it tends to return, and the two dates at year end you should not miss."
category: "Yield"
topics: ["Yield"]
kind: "Explainer"
order: 12
draft: true
faq:
  - q: "How often should a publisher change its price floors?"
    a: "Monthly is a good balance for most publishers. Quarterly is the minimum. Every two weeks pays off for publishers whose inventory or ad stack changes often, but only with an automated report."
  - q: "When should floors be lowered for year end?"
    a: "Lower them on 26 December, when post-Christmas budgets run out, then check house and unfilled rates around 3 January to decide whether a second cut is needed."
  - q: "How much do CPMs fall in January?"
    a: "Drops of 20% to 45% are common. One ad network reported a 28% average eCPM fall comparing the last 12 days of December with the first 12 days of January."
  - q: "What metric should drive a floor update?"
    a: "Remnant eCPM together with house and unfilled rates on the targeted inventory. A floor change that raises eCPM but pushes more requests to house ads can still lose money."
---
**Short answer:** update floors **at least every quarter**, **monthly if you can**, and **every two weeks** only if you have an automated report and an ad stack that changes often. Whatever the cadence, lower floors on **26 December** and review again around **3 January**.

Demand is seasonal. Budgets build through Q4, run out after Christmas, and recover slowly through Q1. A floor that was right in November is too high in January. Rule structure can stay stable for months; prices should not.

## What does each cadence cost and return?

The estimates below are from my own floor work across several publishers. Treat them as typical ranges, not guarantees.

| Cadence | What you do | Analyst time per cycle | Typical extra revenue |
| --- | --- | --- | --- |
| **Quarterly** (passive) | Raise floors at the start of Q2, Q3 and Q4 based on last year's quarter-to-quarter change | ~2 days of historical analysis | 3–4% in the transition months |
| **Monthly** (active) | Adjust up or down from last month's house rate and eCPM; lift a little at quarter starts | ~1 day analysis + half a day setup | 2–3% more across the other eight months |
| **Every two weeks** (aggressive) | Adjust from a weekly template of house rate, unfilled rate and remnant eCPM | ~half a day + half a day | 1–2% more per cycle |

**For most publishers, monthly is the right balance.** Two-week cycles pay off when inventory, partners or layouts change often, and only if the report is automated.

## How do I decide the next price?

- **Quarterly:** look at how CPMs moved between the same two quarters last year, compare with an industry benchmark, and move floors by a similar percentage.
- **Monthly:** if house rate rose and eCPM held, lower the floor; if house rate is low and eCPM is rising, raise it. Add a small lift in quarter-start months.
- **Every two weeks:** run the same logic off a weekly template. The key number is remnant eCPM: programmatic revenue × 1,000 ÷ (programmatic + house + unfilled impressions).
- **With an A/B split:** keep the better-performing price on the control group, then move the test group further. See [testing a floor change](/writing/testing-a-floor-change/).

## What should I do at year end?

After Christmas, CPMs commonly fall **20–45%**. One network measured a **28%** average eCPM drop between the last 12 days of December and the first 12 days of January ([Setupad](https://setupad.com/blog/what-publishers-need-to-know-about-ecpm-drop-each-january/)).

1. **26 December:** lower floors. This is when the first drop shows up.
2. **Around 3 January:** check CPM, house rate and unfilled rate. If they are stable, a second cut may not be needed. If house rate is climbing, cut again.
3. **Mid to late January:** raise floors gradually as demand returns.

Handled well, controlling house rates through the new year is typically worth **5–10%** of that period's revenue.

## What happens if you don't update?

From December to January, I compared three publishers (anonymised):

| Publisher | House rate | Unfilled rate | eCPM |
| --- | --- | --- | --- |
| Lowered floors, target CPM | 25% → 22% | 5.4% → 4.9% | $0.98 → $0.61 |
| Lowered floors, hard floor | 13% → 17% | 3.9% → 5.5% | $0.90 → $0.69 |
| **No floor update** | **25% → 44%** | 9% → 10% | **$1.27 → $0.60** |

The publisher that kept November's floors saw house rate nearly double and eCPM fall 53%. Floors set for strong demand turned a weak month into a much worse one.

## A short routine

- Put 26 December and 3 January in the calendar now.
- Build one report: house rate, unfilled rate and remnant eCPM by rule, weekly.
- Change one rule group at a time and write down why.
- Check revenue per request, not only eCPM. See [Before changing a price floor](/writing/before-changing-a-price-floor/).

Sources: [Setupad: the January eCPM drop](https://setupad.com/blog/what-publishers-need-to-know-about-ecpm-drop-each-january/) · [Google Ad Manager: pricing rules](https://support.google.com/admanager/answer/9298008?hl=en)
