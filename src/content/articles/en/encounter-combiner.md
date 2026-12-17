---
lang: en
page: encounter-combiner-procedural-generator
metaTitle: "encounter-combiner: procedural encounter generator for games"
metaDescription: "Open-source Python tool that combines game mechanics into encounters within a complexity budget, with synergies, seeds and Unity, Unreal, Godot export."
title: "encounter-combiner: generate game encounters from mechanics, with a complexity budget, conflicts and synergies"
description: "An open-source, zero-dependency Python tool for game designers. It combines mechanics into encounters or challenges that fit a complexity budget, avoids conflicting combinations, rewards synergies and exports payloads for Unity, Unreal and Godot."
project: encounter-combiner
publishedAt: 2026-12-17
readingMinutes: 6
keywords: ["procedural generation", "encounter generator", "game mechanics", "game design tool", "roguelike encounters", "complexity budget", "mobile game design", "Unity", "Unreal Engine", "Godot", "open source"]
software:
  name: "encounter-combiner"
  repo: "https://github.com/EugeneNeverov/encounter-combiner"
  language: "Python"
  license: "MIT"
  version: "0.2.0"
faq:
  - q: "What is encounter-combiner for?"
    a: "For generating combinations of game mechanics: encounter ideas, roguelike room modifiers, daily challenges or game-jam concepts. Each combination respects a complexity budget, avoids incompatible mechanics and scores synergies."
  - q: "How does it decide which mechanics go together?"
    a: "Each mechanic has tags, a complexity cost, a list of tags it conflicts with and a list of tags it works well with. The generator picks one mechanic per required category, rejects any pick that conflicts with what is already chosen or breaks the budget, and counts synergies between the chosen mechanics."
  - q: "Can I get the same result again?"
    a: "Yes. Every run takes a seed; the same seed and catalog always produce the same encounter, which makes results easy to share, test and ship as daily challenges."
  - q: "Which engines does it support?"
    a: "It exports engine-friendly JSON for Unity (ScriptableObject), Unreal Engine (Primary Data Asset) and Godot (Resource), and the repository includes starter files for Unity and Unreal plus a TypeScript helper for web and mobile."
  - q: "Is it free?"
    a: "Yes. encounter-combiner is open source under the MIT license."
---

Good encounters are usually combinations, not inventions. A familiar core loop, a twist in the environment and one unusual rule can feel new together, even if each part is well known. The hard part is that most combinations are bad: some mechanics cancel each other out, some pile up into something no player can read, and the good pairings are easy to miss.

**encounter-combiner** is a small open-source tool that searches that space for you. You describe your mechanics once; it proposes combinations that fit a complexity budget, avoid known conflicts and favour synergies.

## Mechanics as bricks

Every mechanic in the catalog is a *brick* with:

- a **category**, such as core loop, environment or twist;
- a **complexity cost**: how much mental load it adds for the player;
- **tags** that describe it, such as `turn_based`, `realtime` or `destructible`;
- **conflicts**: tags it cannot be combined with;
- **synergies**: tags it works especially well with.

For example, turn-based tactics with action points might cost 3, conflict with nothing and work well with destructible environments and fog of war. A fast arena shooter might cost 2 and conflict with anything `turn_based`.

## How the generator works

You ask for one brick from each category you need, a maximum complexity and, optionally, a minimum synergy score. The generator then:

1. Picks a brick for each required category, choosing only from bricks that still fit the remaining budget.
2. Rejects any brick whose conflicts clash with the tags already chosen, in either direction.
3. Counts synergies: how many of the chosen bricks find tags they work well with among the others.
4. Retries up to 300 times until it finds a combination that meets the synergy threshold.

Every run uses a **seed**. The same seed and catalog always give the same result, so a designer can share "seed 42" with the team, a test can pin an exact encounter and a live game can ship the same daily challenge to every player.

## Presets for short sessions

Web and mobile players have less time and attention per session, so the tool has presets for them. `--mobile-web-preset mobile` builds a challenge from a core loop and a twist with a complexity budget of 5 and marks it for a 90-second session; the web preset targets 180 seconds.

## Output for game engines

With `--engine unity`, `--engine unreal` or `--engine godot`, encounter-combiner outputs JSON shaped for each engine: a ScriptableObject config for **Unity**, a Primary Data Asset for **Unreal Engine** and a Resource for **Godot**. Each payload lists the chosen modifiers with their category, cost and tags, plus the seed, total complexity and synergy score. The repository includes starter files for Unity and Unreal and a TypeScript challenge picker for web and mobile.

## Ready-made packs

Three example catalogs come with the tool:

- **Classic 90s and 2000s mashups**: genre cores and twists inspired by the games of that era.
- **Roguelike**: arena, stealth, hazard and curse modifiers for room variety.
- **Mobile hypercasual**: bite-sized loops tuned for 60 to 90-second sessions.

## Quick start

```bash
git clone https://github.com/EugeneNeverov/encounter-combiner
cd encounter-combiner
pip install -e .

# A short mobile challenge, reproducible with seed 42
encounter-combiner examples/classic_90s_pack.json --mobile-web-preset mobile --seed 42

# A roguelike encounter formatted for Godot
encounter-combiner examples/roguelike_pack.json --engine godot --seed 12
```

Other options: `--max-complexity`, `--min-synergy`, `--count` for several combinations at once and `--json` for machine-readable output.

## Where it helps

- **Brainstorming and game jams**: a fast stream of constrained ideas instead of a blank page.
- **Roguelikes**: varied room modifiers that never combine into something unreadable.
- **Daily and weekly challenges**: reproducible by seed, so every player gets the same one.
- **Balancing conversations**: the complexity budget turns "this feels like too much" into a number the team can discuss.

## Why I built it

In product work, good options come from clear constraints: a budget, known incompatibilities and a way to score what fits. Game design is no different. encounter-combiner applies that thinking to mechanics, so designers spend their time judging good combinations rather than filtering out bad ones. The code is on [GitHub](https://github.com/EugeneNeverov/encounter-combiner) under the MIT license.
