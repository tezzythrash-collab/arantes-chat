# Design — Arantes LUMEN Chat

## Overview
A static single-page app. The core (`src/lumen.js`) is pure functions with
no DOM access, so it is unit-testable in Node. The UI (`app.js`) is a thin
shell over the core. No build step, no dependencies, no backend.

## Architecture

```
User ──▶ index.html ──▶ app.js (DOM only) ──▶ src/lumen.js (pure core)
                                      │
                                      ├─ route(message) → {model, confidence, reasons}
                                      ├─ respond(model, message) → {model, text, sources}
                                      ├─ answer(message) → route + respond
                                      ├─ compareAll(message) → 4 responses
                                      ├─ evaluateExpression(expr) → {ok, value} | {ok:false, error}
                                      └─ searchKnowledge(query) → facts[]
```

## Components

### Router (`route`)
Deterministic keyword/pattern scoring. Each model owns a weighted pattern
list; the message is lowercased and scored. Highest score wins; ties break
in the order ORACLE > VAST > HALO > NOVA > LUMEN (specificity first).
Arithmetic-looking input (digits with operators) scores heavily for ORACLE.
No score above zero falls through to LUMEN. Returns reasons: the patterns
that fired, so the UI can show "routed to ORACLE because: math expression,
keyword 'calculate'".

### Calculator (`evaluateExpression`)
Hand-written recursive-descent parser over a strict allowlist
(`0-9 . + - * / % ^ ( )` plus named functions/constants). Tokenizer →
parser → value. Division by zero, unbalanced parentheses, and unknown
tokens produce `{ok:false, error}` in plain language. Results are rounded
to 10 significant digits to hide float noise. Never `eval`.

### Knowledge base (`KNOWLEDGE`)
An array of `{id, topics, text}`. `searchKnowledge` scores facts by topic
overlap with the message. Responders include the matched fact IDs as
`sources`, and VAST prints them as citations.

### Responders (`respond`)
One function per model, sharing the knowledge search:
- **NOVA:** terse, operational, bullet list, no hedging.
- **VAST:** longer, evidence-first, cites sources, states uncertainty.
- **ORACLE:** computes when math is present (shows the working); otherwise
  gives the computational angle and offers to calculate.
- **HALO:** describes what it would analyze in image/audio; states the demo
  boundary (local analysis only, nothing leaves the device).
- **LUMEN:** meta answer — which model would handle the question and why,
  or a general Arantes answer.

### Compare mode (`compareAll`)
Runs the four specialist responders on the same message and returns them in
fixed order NOVA, VAST, ORACLE, HALO.

### Briefing mode
A pure formatting wrapper (`formatBriefing`) applied in `app.js`: bottom
line, facts, open items. Kept out of the core so tests stay simple.

## UI decisions
- Dark console theme: near-black background, ember/orange accent (the
  Kiroween nod), monospace for model output, generous line height.
- Model tabs: Auto (LUMEN routes) + one tab per model (force a model).
- "Compare all four" button, "Briefing" toggle, "Halloween" theme toggle
  (adds pumpkin glyph + warmer accent), voice button, export button.
- Mobile-first: single column, 360px wide works, touch targets >= 44px.
- Footer honesty line, always visible.

## Testing strategy
- `tests/lumen.test.js` with Node's built-in `node:test`: routing cases,
  calculator cases (including division by zero), responder shape, compare
  mode, knowledge search, and a repo-structure test (`.kiro` present,
  LICENSE present, `.gitignore` does not ignore `.kiro`).
- UI verified by serving the folder locally and fetching `index.html`
  (200 + expected markers); syntax-checked with `node --check`.
- No browser automation is available in this VM; the phone-side check
  (open the GitHub Pages link on the A16) is a flagged founder step.

## Decisions and rationale
- **Static, no framework:** deployable to GitHub Pages at $0, works offline,
  no build to break. A framework would add risk for no judged benefit.
- **Demo brain, stated plainly:** the entry's strength is orchestration
  design, not a fake claim of a live cloud model. Judges score technical
  implementation with Kiro (20%) — the spec-driven `.kiro` structure and
  the verified tests are the evidence.
- **Frankenstein category:** the app's honest story is stitching — four
  personas + real math engine + voice + local knowledge in one static page.
