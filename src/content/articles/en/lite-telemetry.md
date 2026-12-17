---
lang: en
page: lite-telemetry-game-analytics
metaTitle: "lite-telemetry: open-source Live-Ops analytics for games"
metaDescription: "Free, zero-dependency game analytics in Python: D1/D3/D7 retention, funnels and economy health, with an HTTP server and Unity, Unreal and Web templates."
title: "lite-telemetry: D1/D7 retention, funnels and economy analytics for games, without an analytics stack"
description: "An open-source, zero-dependency Live-Ops analytics tool in Python. It turns raw game events into retention, funnel and economy reports, and ships with an HTTP ingestion server and client templates for Web, mobile, Unity and Unreal."
project: lite-telemetry
publishedAt: 2026-12-17
readingMinutes: 7
keywords: ["game analytics", "Live-Ops analytics", "D1 retention", "D7 retention", "funnel analysis", "game economy", "source and sink", "Unity telemetry", "Unreal telemetry", "Godot telemetry", "open source"]
software:
  name: "lite-telemetry"
  repo: "https://github.com/EugeneNeverov/lite-telemetry"
  language: "Python"
  license: "MIT"
  version: "0.2.0"
faq:
  - q: "What does lite-telemetry calculate?"
    a: "D-N retention for any days you choose (D1, D3 and D7 by default), step-by-step funnel conversion and drop-off, and economy health per currency: total sourced, total sunk, net inflation and the source-to-sink ratio."
  - q: "Does it need a database or third-party services?"
    a: "No. It uses only the Python standard library, including the built-in HTTP server. Events are aggregated in memory, so it suits prototypes, game jams, playtests and soft launches rather than long-term storage."
  - q: "Which engines and platforms does it support?"
    a: "Any client that can send JSON over HTTP. The repository includes starter clients for Unity, Unreal Engine and Web or mobile in TypeScript, and an event contract that also describes the Godot setup."
  - q: "How is D1 retention counted?"
    a: "As exact-day retention: the share of players who were active exactly one day after their first day. Players whose day N has not happened yet in the data are left out, so new installs do not drag the number down."
  - q: "Is it free?"
    a: "Yes. lite-telemetry is open source under the MIT license."
---

When a game goes into a playtest or a soft launch, the first questions are always the same. Do players come back the next day? Where do they drop out of the first session? Is the in-game economy printing more currency than it takes back? Every publisher I worked with asked those questions first, long before anyone cared about a dashboard.

Answering them usually means wiring up a full analytics stack: an SDK, a vendor account, an events pipeline, a warehouse. For a prototype, a jam game or a first closed test, that is too much. **lite-telemetry** is my answer: a small open-source tool that turns raw game events into the three reports that matter early, with nothing to install except Python.

## What it does

lite-telemetry is a Live-Ops aggregator written in Python with **zero dependencies**: everything, including the HTTP server, runs on the standard library. It reads events, keeps running aggregates and produces a JSON report with:

- **Retention** for any days you ask for, D1, D3 and D7 by default.
- **Funnels**: unique players at each step, conversion from the previous step and drop-off.
- **Economy health** for every currency: how much entered the economy, how much left it, net inflation and the source-to-sink ratio.

You can run it from the command line on a file of events, or start the built-in server and send events to it from a game.

## The event model

Every event has four fields: `user_id`, `event_name`, `timestamp` and `props`. A small set of standard events covers the early questions:

| Event | Key properties | Feeds |
|---|---|---|
| `session_start` | `session_id`, `is_first_session` | activity and retention |
| `level_start`, `level_complete`, `tutorial_step`, `funnel_step` | `step_id` or `level` | funnels |
| `currency_flow` | `currency`, `amount`, `reason` | economy |

A positive `amount` in `currency_flow` is a source (the player earned currency); a negative one is a sink (the player spent it). Any event marks the player as active on that day, which is all retention needs.

## Retention, counted honestly

lite-telemetry uses **exact-day retention**: D1 is the share of players who came back exactly one day after their first day, D7 exactly seven days after. It also leaves out players whose day N has not happened yet in the data. Without that rule, every new install would count as "not retained" and drag D7 down during a growing test. It is a small detail, but it is the difference between a number you can act on and one that only looks alarming.

## Funnels and economy

For funnels you pass the steps in order, for example `level_start:1 level_complete:1`. The report shows how many unique players reached each step, the conversion from the previous step and the drop-off. That is usually enough to see whether the problem is the tutorial, the first level or the first difficulty spike.

For the economy, lite-telemetry sums sources and sinks per currency. A source-to-sink ratio well above 1 means currency is piling up: prices will soon feel cheap and rewards worthless. A ratio below 1 means players are being drained faster than they earn, a common cause of early churn.

## Getting events in

lite-telemetry is built around a simple contract, so any client that can send JSON over HTTP can feed it.

- **Built-in HTTP server.** `lite-telemetry-server` exposes `POST /telemetry` for event batches, `GET /report` for the live aggregate (for example `?days=1&days=3&days=7`) and `GET /health`. CORS is open, so a web build can post to it directly.
- **Web and mobile batches.** The batch adapter accepts the shapes real clients send: millisecond or second timestamps, `user_id`, `player_id`, `anon_id` or `device_id`, and offline queues flushed in one go. Every event is tagged with its platform and app version.
- **Engine templates.** The repository includes starter clients for **Unity** (C#) and **Unreal Engine** (C++), and a TypeScript snippet for **web and mobile**. `lite-telemetry --mode engine-contract` prints the shared event contract, including the recommended transport, batch interval and offline queue location for Unity, Godot, Unreal, web and mobile.

## Quick start

```bash
git clone https://github.com/EugeneNeverov/lite-telemetry
cd lite-telemetry
pip install -e .

# Report from a file of events
lite-telemetry examples/sample_events.jsonl --funnel level_start:1 level_complete:1 --days 1 3 7

# Or run the ingestion server
lite-telemetry-server --host 127.0.0.1 --port 8080
```

On the sample data the report shows two players, D1 retention of 50%, a 50% drop-off between starting and completing level 1, and a gold economy with 100 sourced, 60 sunk and a source-to-sink ratio of 1.67.

## When to use it, and when not to

lite-telemetry is for the stage before you need a real analytics platform: prototypes, game jams, internal playtests, closed betas and first soft launches. Aggregates live in memory, so it is not a replacement for long-term storage, cohort analysis across months or revenue reporting. When a game outgrows it, the event contract is plain enough to send the same events to a full analytics stack.

## Why I built it

As a product leader in games I have sat on both sides of the table: building games and deciding which ones a platform or publisher should back. On both sides, the decision in the first weeks rests on a few numbers. I wanted a tool that gets a small team to those numbers in an afternoon, not a sprint. The code is on [GitHub](https://github.com/EugeneNeverov/lite-telemetry) under the MIT license.
