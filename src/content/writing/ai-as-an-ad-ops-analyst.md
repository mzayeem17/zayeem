---
title: "Using AI as an ad ops analyst, without letting it decide"
description: "Where AI genuinely speeds up yield and ad ops analysis (SQL drafts, anomaly triage, first-draft revenue narratives) and the checks that keep it honest."
category: "AI"
topics: ["General", "Ad ops"]
kind: "Field note"
order: 71
featured: 9
draft: false
faq:
  - q: "How can AI help ad operations teams?"
    a: "By drafting SQL and report logic, summarising what changed in a dataset, triaging anomalies, drafting partner emails and turning analysis into a first-draft narrative. A person still checks the logic and makes the call."
  - q: "What should AI not be trusted with in ad ops?"
    a: "Final numbers without a check, causal claims, anything sent to a partner or client unreviewed, and changes to live ad server settings."
  - q: "How do I get better SQL from an AI model?"
    a: "Give it the table schema, metric definitions, the exact question and an example row. Ask it to explain the query, then test it on a day you already know the answer for."
---
**Short answer:** AI is a fast first-draft analyst. It's good at **writing the query, summarising the change and drafting the explanation**. It's bad at knowing whether the answer is true. Keep a person on **definitions, causality and anything that touches a live setting or a partner**.

## Where it saves real time

| Task | What AI does | What I still do |
| --- | --- | --- |
| **SQL drafting** | Writes the query from a schema and a question | Check aggregation (sum first, divide last), filters and joins. See [SQL for programmatic analysis](/writing/sql-for-programmatic-analysis/) |
| **"What changed?"** | Summarises the biggest movers by segment | Confirm against the [decomposition](/writing/revenue-decomposition/) |
| **Anomaly triage** | Flags days or segments outside the normal range and lists likely causes | Check the stack's change log; decide if it's real |
| **Revenue narrative** | Drafts "what changed, why, what next" in plain English | Remove anything the data doesn't support |
| **Partner emails** | Drafts a clear, reproducible escalation | Check numbers and tone before sending |
| **QA checklists** | Turns a process into a checklist | Make sure it matches how the platform actually behaves |

## Prompts that work

- "Here is the schema of `daily_ad_stats` and the definition of fill rate. Write SQL to compare fill by partner for these two weeks. Explain each step."
- "Here are last week's numbers by country and device. Which segments explain most of the revenue change? Show your arithmetic."
- "Draft a three-sentence summary for a finance reader: what changed, the main driver, and the next step. Don't claim causes the data doesn't show."

## Where it goes wrong

- **Averaging rates** instead of summing counts.
- **Confident causes**: "revenue fell because of seasonality" when it was a broken tag.
- **Invented settings**: describing ad server options that don't exist or have been renamed.
- **Agreeing with you.** Ask it to argue the opposite case before you accept an explanation.

## Ground rules that keep AI honest

1. Every number AI produces is checked against a known total.
2. AI can suggest a change; a person makes it in the ad server.
3. Nothing goes to a partner or client without a human read.
4. Prompts and checks that work get saved as a reusable workflow, so the team doesn't start from zero each time.

I wrote about building these workflows in [AI workflows for campaign operations](/work/ai-assisted-operations/).

Related: [What LLM training means for people using AI at work](/writing/how-llms-are-trained-for-work/)
