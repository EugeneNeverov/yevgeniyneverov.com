---
lang: en
page: claude-code-agent-factory
metaTitle: "Agent Factory: 20 Claude Code plugins, lessons"
metaDescription: "How I assembled a Claude Code marketplace of 20 plugins and 46 agents, split models into three tiers and fixed the install."
title: "Agent Factory: what I learned assembling 20 plugins for Claude Code"
description: "How I put together a plugin marketplace for Claude Code with 20 plugins, 46 agents and 14 orchestration commands, why models are split into three tiers, and the two bugs that blocked installation."
project: agent-factory
publishedAt: 2026-12-12
readingMinutes: 6
---

Claude Code can be extended with plugins: packages of specialised agents, commands and skills that the main assistant can call. Agent Factory is my own marketplace of such plugins. I built it to see, hands-on, how far a product leader can push an AI coding agent when it is given a team of specialists instead of one generalist.

## Starting point

I did not invent the structure from scratch. The open-source [wshobson/agents](https://github.com/wshobson/agents) repository already showed a good way to organise a Claude Code plugin marketplace. I used its layout and file formats as the reference and assembled my own set on top of it, with a plugin of my own for product work.

## What is inside

| Component | Count |
|---|---|
| Plugins | 20 |
| Agents | 46 |
| Orchestration commands | 14 |
| Skills | about 70 |

The plugins are grouped by job:

- **Languages:** Python, JavaScript and TypeScript, systems programming.
- **Development:** backend, frontend and mobile, debugging.
- **Workflows:** full-stack orchestration, agent teams, a context-driven development flow, test-driven development.
- **AI and data:** LLM application development, data engineering, database design.
- **Infrastructure and security:** Kubernetes operations, CI/CD, security scanning, AI code review.
- **Domain:** game development, documentation standards and product management.

The **product-management** plugin is the one I added for my own work. It has a product strategist, a PRD writer and a roadmap planner, plus a skill on platform economics: commissions, take rates and what they do to a product's unit economics.

## Three tiers of models

Not every task deserves the most capable and expensive model. The factory assigns each agent a tier:

- **Opus** for critical work: architecture, security review and every code review.
- **Sonnet** for standard work: implementation and complex features.
- **Haiku** for support work: documentation, simple operations and cost-sensitive tasks.

This is the same decision a product leader makes when staffing a team. Senior people go where a mistake is expensive; routine work goes where speed and cost matter more.

## Orchestration: agents as a team

The most interesting part is not any single agent but the commands that coordinate several of them. One command takes a feature request and passes it through a backend architect, a database architect, a frontend specialist, a test author and a security auditor in turn. Another runs a parallel code review with separate security, performance and architecture reviewers. A third debugs by having several agents test competing hypotheses.

For a product person this is a familiar shape: a clear brief, explicit hand-offs between roles and a review step before anything ships.

## Two bugs that blocked the install

Building the plugins was the easy part. Installing the marketplace on Windows failed twice, and both failures are worth knowing about.

1. **An invisible byte at the start of the file.** The marketplace manifest had been saved with a UTF-8 byte-order mark, so the file started with three hidden bytes instead of `{`, and Claude Code refused to read it. Re-saving it as UTF-8 without a BOM fixed it.
2. **The wrong manifest schema.** My first manifest listed agents, commands and skills inline. Claude Code expects something else: top-level `owner` and `metadata`, and for each plugin a `source` path pointing to its folder. Comparing against a working manifest and running the built-in `claude plugin validate` command showed exactly what was wrong.

After both fixes, validation passed and the first eleven plugins installed and ran.

## What I took from it

- **Structure beats size.** Twenty focused plugins with clear roles are easier to use and to trust than one large prompt that tries to do everything.
- **Cost is a design decision.** Choosing the model per role is product thinking, not an infrastructure detail.
- **Validate before you ship.** The tooling had a validator all along; running it first would have saved an evening.
- **Hands-on time pays off.** Having built and debugged this myself, I can now talk with engineering teams about AI agents in concrete terms rather than slogans.
