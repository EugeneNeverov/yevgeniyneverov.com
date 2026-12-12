---
lang: en
page: n8n-ai-automations
metaTitle: "Three n8n AI automations: brief, research, docs"
metaDescription: "A daily AI brief, research intake and document analysis on n8n, with sensitive files routed to a local model."
title: "Three n8n automations that route work to the right AI model"
description: "A daily AI brief, a research intake and a document-analysis pipeline on n8n: how they connect Notion, Telegram and Google Drive, and why sensitive files go to a local model."
project: n8n-automations
publishedAt: 2026-12-12
readingMinutes: 6
---

I run three automations on a self-hosted n8n instance. Each one replaces a routine I used to do by hand: assembling a plan for the day, collecting research on a question and reading long documents. Together they follow one idea: **send each task to the model that fits it, and put the result where I already work.**

## The shared design

All three workflows follow the same pattern:

1. Collect input from the tools I already use: Notion, Google Calendar, Gmail, Google Drive or a Telegram message.
2. Route it to the right model: a local model on Ollama, Perplexity for anything that needs fresh web sources, OpenAI or Claude for reasoning and long reading.
3. Save a structured result to Notion.
4. Turn it into two to four concrete tasks and send a short summary to Telegram.

Database IDs and chat IDs live in shared n8n variables, so the three workflows use the same Notion databases and the same Telegram chat without copying settings around.

## 1. Daily AI Brief

On weekday mornings the workflow runs on a schedule:

- it pulls my in-progress tasks from Notion, today's calendar events and the last day's unread email, in parallel;
- a code step turns the three sources into clean text;
- a **local model on Ollama** makes a fast first pass: priorities, conflicts, emails that need attention;
- a stronger cloud model takes that draft and the raw data and writes a structured plan for the day with time blocks and triage;
- the plan is saved as a page in a Notion database and a short version arrives in Telegram.

The local first pass is cheap and quick; the cloud model only gets a pre-digested summary to improve.

## 2. Research intake

I send a Telegram command such as `/research alternatives to a managed dedicated-server service for an Unreal Engine game`. The workflow:

- calls **Perplexity** for an answer with citations and recent sources;
- saves the answer and sources to an *AI Research* database in Notion;
- asks a reasoning model to extract two to four actionable tasks with priority and effort;
- creates those tasks in Notion and replies in Telegram with a summary.

A question asked on a phone becomes a sourced note and a short task list without opening a laptop.

## 3. Document analysis

I drop a file into a Google Drive intake folder. Within a minute n8n picks it up and routes it by name and size:

- files marked **private, confidential or NDA** go to the **local model**, so the content never leaves my machine;
- files about **markets, trends or competitors** go to Perplexity for web-grounded context;
- **long PDFs and documents** go to Claude for deep reading.

The summary is saved to the same research database, and a reasoning model turns it into a short action plan in Notion.

## What I learned

- **Routing is the product.** The value is not in any single model call but in deciding which model handles what, by sensitivity, freshness and length.
- **Privacy can be a routing rule.** Keeping confidential documents on a local model is a filename check, not a separate system.
- **End where you already work.** Results land in Notion and Telegram, the two places I check anyway, so nothing depends on remembering to open another tool.
- **Small, explicit steps are easier to debug.** Each workflow can be run manually and inspected node by node, which made credential and format problems quick to find.
