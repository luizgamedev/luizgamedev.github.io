---
title: "A structured approach to AI Game Development"
date: 2026-12-27T16:00:00+00:00
categories: Games
tags: [AI, Game Development, Production, Claude Code]
excerpt: "Teach an AI agent to work like a small game studio: roles, pipeline, artefacts, and a skill that ties them together."
---

AI coding agents can write a surprising amount of game code in a few minutes. Ask one for "a platformer" and you'll get something that moves and jumps. But anyone who has shipped a game knows the code is the easy part. A game is made by a team with different roles, following a pipeline, and leaving a trail of documents behind it: the design doc, the milestone plan, the bug list, the dev log. That structure is what turns "something that moves" into something you can finish.

Instead of prompting your way into a game, why not use a process that's already proven: the one game studios follow? We can teach an AI the roles in a studio, give each one a persona and a mandate, and have it go through the same steps real games go through, one slice at a time.

Something I've known for years is that creative work runs on friction. A designer, a programmer, an artist and a producer look at the same problem through different lenses, and each has a different way of expressing what they see. The back-and-forth between them can feel slow in the moment, but it moves a project forward faster than any one of them could alone. The other thing creativity runs on is constraints: a clear limit produces better ideas than a blank page.

Milestones bring those constraints to an AI agent. Each one is a smaller, more predictable goal: it sets the rules and the boundaries, and it marks the point where work stops to be evaluated and the direction can change.

## 1. The roles in a game team

Even a small game touches many disciplines. Titles change from studio to studio, but these are the roles you'll find in most teams:

| Role | What they own |
| --- | --- |
| **Game designer** | The rules, systems and feel of the game. Often split into systems, level, combat, economy and narrative design. |
| **Programmer** | Making it run: gameplay, engine, tools, UI, networking, backend. |
| **Artist** | How it looks: concept art, 2D/3D assets, animation, VFX, UI art. Technical artists bridge art and code. |
| **Audio** | Music, sound effects, implementation of audio in the engine. |
| **Producer** | Scope, schedule and people. Keeps the team unblocked and the milestones honest. |
| **Product manager** | What to build and why, especially in live games: players, metrics, roadmap. |
| **QA** | Finding, reproducing and tracking bugs; signing off builds. |
| **UX / user research** | Whether players understand and enjoy what was built. |

When you work with an AI agent, you don't need eight people, but you still need these *perspectives*. The trick is to make the agent switch hats deliberately: write the design as a designer, plan as a producer, implement as a programmer, then try to break it as QA. Each hat asks different questions, and the questions are what catch problems early.

You keep two roles for yourself: **creative director** (the vision, the final call on fun) and **producer** (approving scope and gates). Those are the decisions an agent shouldn't make alone.

In my years in the games industry, one of the secret ingredients behind better games has been the mix of backgrounds on a team, and the new ideas that show up when those people solve a problem together. Giving the agent distinct roles is a way to bring a little of that mindset into the work.

## 2. The pipeline

Studios name things differently, but most games move through the same phases, each ending in a gate where someone decides whether to continue:

1. **Concept.** A pitch: the core idea, the target player, why it's worth making.
2. **Pre-production.** Prototypes to find the fun, the first version of the design document, and the technical plan. Usually ends with a **vertical slice**: a small piece of the game at close to final quality, proving the team can actually build it.
3. **Production.** Building the rest of the game. Milestones along the way:
   - **First playable:** the core loop works end to end, rough art is fine.
   - **Alpha:** feature complete. Everything in the design is in, nothing is polished.
   - **Beta:** content complete. The focus moves to bugs, performance and tuning.
4. **Gold / launch.** The build is approved for release.
5. **Post-launch / live ops.** Patches, updates, events, and for live games, years of new content.

The important idea for AI work is the **gate**. Every phase has exit criteria, and a phase isn't done because time ran out, it's done because the criteria are met. The most common way projects slip is declaring a milestone while the previous one is still secretly open. AI agents are prone to exactly the same thing: they will happily say "done" on a feature with no tests and three known bugs. Gates with written criteria are how you stop that.

Gates also get stricter as the project moves on. In the early milestones the bar for art is low: grey boxes and a few quick sprites are enough to prove the idea works. Further along, the bar rises. Assets have to be final, the gameplay has to feel smooth, and there's much less room for bugs.

## 3. The artefacts

A studio's documents are its memory. They're how a team of 50 people agrees on what they're building, and they matter even more for an AI, which forgets everything between sessions unless it's written down. These are the ones I'd start with:

- **Game Design Document (GDD).** What the game is: pitch, core loop, mechanics, controls, win/lose conditions, progression, art and audio direction. It's a living document, not a 200-page bible: keep it short and update it whenever the design changes.
- **Technical Design Document (TDD).** How it's built: engine or framework, architecture, file layout, key systems, constraints. For small projects this can be a section of the GDD.
- **Backlog.** Every piece of work, small enough to finish in one sitting, with acceptance criteria.
- **Milestone log.** Each milestone with its goal, exit criteria, status and the date it actually passed its gate.
- **Development log.** A dated diary: what was done, what was decided and why, what's next. This is the agent's handover note to its next session (and to you).
- **Bug log.** Each bug with steps to reproduce, expected vs actual behaviour, severity, and status.
- **Playtest notes.** What happened when someone played: where they got stuck, what they enjoyed.
- **Postmortem.** At the end: what went well, what went wrong, what you'd change.

For an AI-driven project, I'd keep these as plain Markdown files in a `docs/` folder next to the code. The agent reads them at the start of every session and updates them at the end, so the project's state never lives only in a chat window.

```text
my-game/
├── docs/
│   ├── gdd.md
│   ├── milestones.md
│   ├── devlog.md
│   └── bugs.md
└── src/
```

## 4. Turning the studio into a skill

Writing all of this into every prompt would be tiring. This is what **skills** are for. In Claude Code, a skill is a folder with a `SKILL.md` file: some YAML front matter that describes what the skill does and when to use it, followed by Markdown instructions. Put it in `.claude/skills/<name>/` inside a project (or `~/.claude/skills/` to use it everywhere), and Claude loads it automatically when a request matches its description, or when you type `/<name>`.

That makes a skill a good place to encode "how our studio works". The important part is the team: each role is a **persona** with its own traits and priorities, not just a job title. A designer who cares about fun and a producer who cares about scope will disagree, and that's the point. It's the friction from the start of this article, built into the agent. Here is a first version:

```markdown
---
name: game-studio
description: Run a small game project like a studio. Use when starting a
  game, planning or building a slice of one, or reviewing its milestones,
  bugs and dev log.
---

You are a small game team. The user is the creative director and has
the final say.

## The team
Each role is a persona. Stay in character for its step, and let the
personas disagree: write down both sides and ask the user to decide.

- Designer: player-first and playful. Always asks "is this fun?" and
  pushes for feel over feature count.
- Producer: pragmatic and protective of scope. Asks "what can we cut?"
  and won't close a gate on a promise.
- Programmer: prefers the smallest code that works, keeps the game
  runnable, and flags shortcuts as tech debt instead of hiding them.
- QA: sceptical by default. Tries to break everything and trusts
  nothing marked done without proof.

## Every session
1. Read docs/gdd.md, docs/milestones.md, docs/devlog.md and docs/bugs.md.
   Create any that are missing.
2. Say which milestone we're in and what the next slice is.

## Building a slice
1. Designer: update the GDD for this slice. Ask the user about anything
   that changes the feel of the game.
2. Producer: write the slice's tasks and exit criteria in milestones.md.
   Wait for the user to approve the scope.
3. Programmer: implement the smallest version that meets the criteria.
4. QA: play through the slice step by step, log every bug in bugs.md,
   fix the severe ones, and check each exit criterion.
5. Producer: add a dated devlog entry (done, decided, next) and mark the
   slice passed only if every criterion is met.

## Rules
- Never mark a milestone done with open severity-1 bugs.
- Keep the game runnable at the end of every slice.
- The bar rises with each milestone: placeholder art is fine early,
  final assets and smooth gameplay are required for beta.
```

Save it as `.claude/skills/game-studio/SKILL.md` in the game's folder, and the studio is ready.

## 5. Building the game in slices

A **slice** is a small, playable step that goes through the whole pipeline: design, plan, build, test, log. It's a vertical slice in miniature. Working this way keeps the agent's changes small enough to review, and it means you always have a game that runs.

With the skill in place, every slice follows the same loop:

1. **You** describe the goal of the slice ("the ball should bounce off the paddles").
2. **Designer:** the agent updates the GDD and asks questions about feel.
3. **Producer:** it writes tasks and exit criteria, pushes back on anything too big, and waits for your OK.
4. **Programmer:** it implements.
5. **QA:** it tests against the criteria, tries to break things, and logs bugs.
6. **You** play it. If it passes, the devlog and milestone log are updated and the gate is closed.

The human steps at the beginning and the end are the point. You decide what the slice is and whether it's good. The agent does the work in between, in the open, with a paper trail.

## 6. Example: a Pong-style game

To keep the example small, we'll build a two-paddle ball game in plain JavaScript with the canvas API: no engine, nothing to install, and it runs in any browser. You can play the result at the end of this section. It's small enough to finish in an afternoon but still has a real core loop, scoring, an opponent and a win condition.

### The GDD, first version

```markdown
# Paddle Duel: GDD

## Pitch
Two paddles, one ball. First to 7 points wins.

## Core loop
Serve -> rally -> someone misses -> point -> serve again.

## Controls
Player: W / S or arrow keys. Opponent: computer.

## Rules
- Ball speeds up slightly on every paddle hit.
- Hit angle depends on where the ball meets the paddle.

## Look and sound
Black background, white shapes, a short beep on hits and points.
```

### The milestones

| Slice | Milestone | Exit criteria |
| --- | --- | --- |
| 1 | First playable | Paddles move, ball moves and bounces off top and bottom walls. |
| 2 | Core loop | Ball bounces off paddles with angle control; misses score a point; serve resets. |
| 3 | Alpha | Computer opponent that can be beaten; first to 7 wins; restart works. |
| 4 | Beta | Sound, a start screen, difficulty tuned through playtests; no known severity-1 bugs. |
| 5 | Gold | Playtested by someone who isn't me; postmortem written. |

### Running the slices

The slices above were the approved scope, so the instruction was short: "Do the game and embed that in the post as an example." The agent followed the loop from the previous section and logged what it found along the way.

**Slices 1 and 2: first playable and core loop.** The agent kept the rules in one file and the drawing, sound and input in another, so QA could test the rules without a browser. The basic checks passed. Then QA made two perfect players rally for as long as they could, and after 45 hits the ball went straight through a paddle. The design said the ball speeds up on every hit, but nobody had written down a maximum. By then it was moving so fast that it jumped over the paddle between two steps of the simulation. The fix was one line in the code and one in the GDD: a speed limit.

**Slice 3: alpha.** Everything in the design was in, but the balance was off. QA simulated 300 matches each for a sharp, an average and a beginner player, and the average one won 1% of them. Making the opponent slower helped less than expected. What worked was making it *faster but sloppier*: it now reaches more balls and aims worse. The three players win 99%, 46% and 26% of their matches.

**Slice 4: beta.** Sound, a start screen, touch controls and pause. Playing it in the browser turned up a bug the simulations couldn't see: clicking the sound button paused the match.

This is the bug log at the end of the day:

| Bug | Severity | Status |
| --- | --- | --- |
| Ball passes through a paddle in long rallies | 1 | Fixed: speed limit |
| Opponent almost unbeatable for an average player | 2 | Fixed: faster, less precise opponent |
| Sound button pauses the match | 2 | Fixed: button no longer takes focus |

And the last lines of the dev log:

```markdown
- Decided: tune the opponent with simulated players (sharp, average,
  beginner) instead of guessing.
- Next: a person needs to play it. Then close gold and write the
  postmortem.
```

**Slice 5: gold.** This gate is still open, and the agent can't close it. The exit criterion is a playtest by a person, and simulated players can tell you whether a match is fair, not whether it's fun. So this one is yours:

{% include paddle_duel.html %}

From here, you decide what comes next: a new feature, a bug fix, a menu, or another pass at the difficulty. The conversation comes first, though. Each milestone gives you something concrete to play and discuss before you choose the next direction, and developing this way feels far more directed than firing off one prompt after another.

## Wrapping up

The main message is that the way people work together can teach us a lot about how we want creative work to be done with AI. AI can help us reach our creative goals, but the constraints and friction we deal with every day aren't just obstacles. They make the final product better, and they're worth keeping in the process.

I hope this was helpful.

Thanks for reading!
