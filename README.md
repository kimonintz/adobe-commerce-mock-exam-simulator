# AD0-E726 Adobe Commerce Front-End Developer — Mock Exam Simulator

A production-ready **React + TypeScript + Vite** web app that helps you prepare for the
**AD0-E726 Adobe Commerce Front-End Developer Professional** certification.

Instead of shipping a fixed bank of questions, the app includes a **deterministic question
generation engine** that composes blueprint-weighted exams on demand from templates and topic
pools — capable of producing **thousands of unique, certification-style questions**.

---

## Highlights

- **Unlimited questions** — a template + topic-pool engine generates fresh questions every run.
- **Blueprint-weighted** — questions are sampled to mirror the real AD0-E726 objective weights.
- **Deterministic & shareable** — the same *seed + settings* always reproduces the same exam, so you can retake or share an exact paper.
- **Two modes** — untimed **Practice** (with optional instant explanations) and **Timed** (exam-clock simulation).
- **Single- and multiple-answer** questions, code snippets, per-option rationale, and full explanations with doc references.
- **Rich results** — overall score, pass/fail vs. the 68% threshold, per-domain breakdown to find weak areas, and a filterable answer review (All / Incorrect / Flagged).
- **Local persistence** — in-progress sessions and a score history survive refreshes (via `localStorage`).
- **Modern, responsive dark UI** — no UI framework, just hand-tuned CSS.

## Covered objective domains

The generator emphasizes the AD0-E726 blueprint and the Adobe Commerce Front-End Developer Guide:

| Domain | Weight |
| --- | --- |
| Layout, Blocks & Containers (Layout XML) | 20% |
| Themes & Theme Inheritance | 18% |
| JavaScript with RequireJS | 14% |
| UI Components | 14% |
| KnockoutJS & Templating | 12% |
| LESS & Styling | 12% |
| Static Content Deployment | 6% |
| Developer Tools & Workflow | 4% |

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
```

### Other scripts

```bash
npm run build     # type-check (tsc -b) and build for production into dist/
npm run preview   # preview the production build locally
npm run typecheck # type-check only
```

Requires Node.js 18+ (developed on Node 24).

## How the question engine works

```
src/
├── data/
│   ├── blueprint.ts            # exam domains, weights, official metadata
│   └── templates/              # question templates per domain
│       ├── factory.ts          # factTemplate / multiTemplate builders + pools
│       ├── themes.ts           # Themes & inheritance
│       ├── layoutXml.ts        # Layout, blocks, containers
│       ├── requireJs.ts        # RequireJS config, data-mage-init, mixins
│       ├── knockout.ts         # Knockout bindings, observables, uiElement
│       ├── less.ts             # _module/_extend/_theme.less, @magento_import
│       ├── uiComponents.ts     # declarative UI components, data providers
│       ├── staticContent.ts    # setup:static-content:deploy, strategies
│       ├── devTools.ts         # deploy modes, cache, Grunt, hints
│       └── index.ts            # template registry
├── engine/
│   ├── rng.ts                  # seedable mulberry32 PRNG + hashing helpers
│   ├── generator.ts            # blueprint-weighted, de-duplicated exam builder
│   ├── examBuilder.ts          # turns a config into a runnable session
│   └── scoring.ts              # grading + per-domain analytics
├── store/examStore.ts          # Zustand store (config, session, history) + persistence
├── components/                 # AppHeader, QuestionCard, Timer, CodeBlock, badges
├── pages/                      # HomePage (config), ExamPage (runner), ResultsPage
└── types/index.ts              # shared domain types
```

Each **template** declares a pool of *facts*. A fact has a prompt, the correct answer, a list of
plausible distractors, and an explanation. On every run the engine:

1. Allocates the requested question count across the selected domains using the **largest-remainder
   method** so the parts match the blueprint weights and sum exactly to the total.
2. For each slot, deterministically picks a template, derives a per-variant seed, and **materializes**
   a question — choosing a fact, sampling a distractor subset, substituting scenario variables
   (`{{vendor}}`, `{{theme}}`, …), and shuffling the options.
3. **De-duplicates** by a content signature so a single exam never repeats a question.
4. Tops up from any selected domain if an over-filtered pool falls short, then shuffles the final order.

Because variants come from combinations of facts × distractor subsets × scenario variables, the
template set expands into **thousands of distinct questions**. The home screen shows a live estimate
of the available variant capacity for your current domain selection.

### Adding more questions

Add a new fact to any template's `facts` array, or add a whole new `factTemplate` / `multiTemplate`
to a domain file and export it. The registry in `templates/index.ts` and the generator pick it up
automatically — no other wiring required.

## Tech stack

- React 18 + TypeScript (strict)
- Vite 5
- React Router 6
- Zustand 4 (with `persist` middleware)

## Disclaimer

This is an **unofficial** study aid. It is not affiliated with or endorsed by Adobe. Questions are
original, generated practice items aligned to publicly documented exam topics — they are **not** real
exam questions. "Adobe Commerce", "Magento", and "AD0-E726" are referenced for identification only.
