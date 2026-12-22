# Roadmap

This document outlines the learning and exploration plan for the project. It is a living document — update it as the team progresses.

---

## Phase 1 — Prerequisites (Week 1)

Before touching Remotion, make sure everyone is comfortable with the tools it is built on.

| Topic | Resource | Status |
|---|---|---|
| JavaScript ES6+ basics (arrow functions, destructuring, modules) | [javascript.info](https://javascript.info/) | 🔲 |
| React fundamentals (components, props, state, hooks) | [React Docs — Quick Start](https://react.dev/learn) | 🔲 |
| TypeScript basics (types, interfaces, generics) | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | 🔲 |
| npm basics (install, scripts, package.json, lockfile) | `docs/04-npm-and-dependencies.md` | 🔲 |

> **Note:** You do not need to master all of this before starting. Skim the TypeScript and React basics, get comfortable enough to read and modify code, and then dive in.

---

## Phase 2 — Remotion Basics (Week 2)

| Topic | Notes |
|---|---|
| What is Remotion? | See `docs/02-remotion-concepts.md` |
| Setting up Remotion Studio | `projects/01-hello-remotion` |
| Compositions, sequences, and timing | Experiment in `01-hello-remotion` |
| Interpolation and easing | Build a simple animated text card |
| Using `<Img>`, `<Audio>`, `<Video>` | Build a slideshow |
| Rendering a video to a file | Run `npm run render` |

---

## Phase 3 — Intermediate Remotion (Week 3)

| Topic | Notes |
|---|---|
| Reusable animation components | Build a component library |
| Dynamic data-driven videos | Pass JSON data into compositions |
| Spring animations | Use `spring()` from Remotion |
| Custom fonts and SVG animations | Explore in a new sub-project |
| Remotion Lambda (cloud rendering) | Optional — only if we want to render at scale |

---

## Phase 4 — AI-Assisted Video Generation (Week 4+)

Ideas to explore once we are comfortable with Remotion:

- Use an LLM API (e.g., OpenAI) to **generate a script**, then turn it into a Remotion composition programmatically.
- Generate images using Stable Diffusion or DALL·E, then animate them with Remotion.
- Text-to-speech (e.g., ElevenLabs or browser TTS) for voiceovers.
- Explore **Hyperframes** as an alternative or complement — see `docs/03-hyperframes-intro.md`.

---

## Phase 5 — Final Demo

Build a short demo video (30–60 seconds) entirely through code, incorporating at least:
- Animated text
- Images or video clips
- Audio
- Data-driven content (e.g., pulled from a JSON or API)

---

## Legend

| Symbol | Meaning |
|---|---|
| 🔲 | Not started |
| 🔄 | In progress |
| ✅ | Done |
