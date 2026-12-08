---
title: "Building AI workflows for campaign operations"
description: "Turning recurring trafficking, QA, and reporting tasks into workflows a reviewer can check."
category: "AI & operations"
topics: ["Ad ops", "General"]
kind: "Case study"
reviewedAt: 2026-12-01
socialImage: "/images/social/ai-assisted-operations.webp"
order: 2
role: "Team Lead, AdOps & Yield"
period: "June 2026 – present"
outcome: "Approximately 30% less task time among workflow users"
---
## The problem

Campaign teams repeatedly compare briefs, inspect setups, and prepare reports. An AI answer is only useful if a reviewer can trace it back to the input and decide what to change.

## What I built

I used **Claude Code and custom skills** for trafficking, QA, and reporting workflows. My work also covered SOPs, reporting frameworks, QA processes, and training.

The review pattern is simple: preserve the source, show the configured value, flag a mismatch, and leave the decision with the reviewer.

## One small example

This reconstruction uses **synthetic values**, not a client campaign or an internal prompt.

| Field | Brief | Setup | Review |
| --- | --- | --- | --- |
| End date | June 30 | June 29 | Confirm and correct |
| Market | India | India | Matches |
| Size | 300 × 250 | 300 × 250 | Matches |

The useful output is specific: show both dates and ask the reviewer to confirm the intended end date. Recheck after correction.

[Try the interactive check](/lab/#campaign-check). It uses fixed browser rules to demonstrate this review step; it does not call an AI model.

## What was measured

Internal time tracking showed approximately **30% lower average task completion time among employees using deployed workflows**. This covers the workflows in use, not just the example above.

The tracking period, sample size, and task-level breakdown are unavailable for this public account. Yield agents remain in development.
