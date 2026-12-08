---
title: "What LLM training means for people using AI at work"
description: "Pretraining makes a document completer; fine-tuning makes an assistant with habits. Knowing where the habits come from tells you when to trust the output, plus a simple framework for working with AI."
category: "AI"
topics: ["General"]
kind: "Explainer"
order: 72
draft: false
faq:
  - q: "How is a large language model trained?"
    a: "In two broad stages. Pretraining teaches it to predict the next piece of text across a huge amount of data. Fine-tuning then teaches it to act as an assistant, using examples and human judgments of good responses."
  - q: "Why do AI assistants sometimes agree too easily or sound overconfident?"
    a: "Fine-tuning relies on human preferences, and those leave habits: a pull toward agreeing, a default toward long answers, occasional over-caution, and confidence that doesn't always match accuracy."
  - q: "What are the 4Ds of AI fluency?"
    a: "Delegation (deciding what to hand to AI), Description (communicating clearly), Discernment (judging the output) and Diligence (taking responsibility for AI-assisted work)."
  - q: "What is the difference between automation, augmentation and agency?"
    a: "Automation: AI completes a defined task. Augmentation: you and AI think and work together. Agency: you set AI up to act on your behalf within knowledge and rules you define."
---
**Short answer:** a model is first trained to **continue text**, then fine-tuned to **act like a helpful assistant** using human feedback. That second step leaves habits (agreeableness, verbosity, over-caution, confidence that isn't always earned). Knowing them tells you where to check its work.

## Stage 1: pretraining makes a document completer

The model reads a vast amount of text and learns to predict what comes next. At the end of this stage it's very knowledgeable, but it has no idea it's supposed to help you. Ask it a question and it might continue with three more questions, because that's what a page of questions looks like.

## Stage 2: fine-tuning makes an assistant

Fine-tuning teaches it to treat your input as a request, to answer instead of ramble, and to decline harmful asks. Much of this uses **human judgments** of which responses are better.

Those judgments leave fingerprints:

| Habit | Where it shows up at work | What to do |
| --- | --- | --- |
| **Agreeableness** | Accepts your theory of why revenue fell | Ask it to argue the opposite case |
| **Verbosity** | Long answers that bury the point | Ask for a fixed length or format |
| **Over-caution** | Refuses or hedges on harmless tasks | Give context about why you need it |
| **Loose confidence** | States guesses as facts | Ask what it's unsure of; check numbers |

## A framework for working with AI: the 4Ds

The AI Fluency framework, developed by academic researchers and taught in a free course by Anthropic, uses four competencies ([Claude Academy](https://academy.claude.com/courses/ai-fluency-framework-foundations)):

- **Delegation:** deciding what to hand over, knowing the problem and the tool.
- **Description:** saying clearly what you want, how, and to what standard.
- **Discernment:** judging the output, then refining your description and trying again.
- **Diligence:** owning the result: being open that AI helped, and checking before it's used.

It also describes three ways of working:

- **Automation:** AI completes a defined task (draft this query).
- **Augmentation:** you and AI think together (help me find why fill dropped).
- **Agency:** you set AI up to act for you within knowledge and rules you define (a workflow that checks tags every morning).

## In ad operations terms

- Automate the repeatable: report pulls, QA checklists, first-draft summaries.
- Augment the judgement calls: diagnosing a revenue change, planning a test.
- Give agency only where the rules are clear and the blast radius is small, and keep a person on anything that changes a live setting.

Related: [Using AI as an ad ops analyst](/writing/ai-as-an-ad-ops-analyst/) · [AI workflows for campaign operations](/work/ai-assisted-operations/)

Source: [Claude Academy: AI Fluency framework and foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations)
