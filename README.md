# Arantes LUMEN Chat — Kiroween 2026 (Frankenstein)

One unified intelligence, four specialist models — as a working chat console
that runs entirely in your browser.

**Category:** Frankenstein — it stitches four specialist-model personas, a
real math engine, voice input, and a local knowledge base into one static
page that needs no server. Those pieces do not usually ship together.

## What it does

- **Routes** each message to NOVA (fast), VAST (deep research), ORACLE
  (math), HALO (multimodal), or LUMEN (orchestrator) — and says why.
- **Computes for real.** ORACLE evaluates arithmetic with a hand-written
  parser (`2 + 3 * 4` → 14, `sqrt(144)` → 12, `15% of 200` → 30). No `eval`.
- **Answers from a knowledge base** about the ARANTES × THRASHER ecosystem
  (models, mission, projects, public milestones) and cites its sources.
- **Compares all four models** on the same question, side by side.
- **Briefing mode** formats answers as bottom line / facts / open items.
- **Voice input** via the Web Speech API (graceful fallback when unsupported).
- **History** in localStorage, exportable as Markdown.

## Honesty note

The demo brain is local and deterministic: routing, math, and answers run in
your browser. **No cloud AI model is called, no account is needed, and no
data leaves your device.** The app never claims otherwise — see the footer
on the page. The interesting part is the orchestration design, not a fake
live model.

## Run it

No build step, no dependencies, no backend.

```sh
# Any static server works. Example:
python3 -m http.server 8000
# then open http://localhost:8000
```

Or open `index.html` directly in a browser (ES modules need `http(s)://`
in some browsers, so the local server is the reliable route).

## Test it

```sh
node --test tests/lumen.test.js
```

Node's built-in test runner only — nothing to install. Tests cover routing,
the calculator (including division by zero and bad input), responders,
compare mode, the knowledge base (including a no-private-data check), and
the repo structure the Kiroween rules require.

## Deploy it (free)

GitHub Pages: push this repo to GitHub, enable Pages (Settings → Pages →
Deploy from a branch → `main`, `/ (root)`). The app is static, so the
published link is the working app URL for the Devpost submission.

## How it was built

Kiro's spec-driven workflow: steering files in `.kiro/steering/`, and a
full spec (requirements → design → tasks) in
`.kiro/specs/arantes-chat/`. Kiro CLI (v3.6.0) is installed and reads this
`.kiro/` folder. The remaining Kiro step is the founder's agent pass in
Kiro IDE/CLI once the Kiro account and the 4,000 Kiroween credits are in
place — see `WRITEUP.md` and `SUBMISSION-CHECKLIST.md`.

## Layout

```
.kiro/            Steering + specs (Kiro reads this)
src/lumen.js      Pure core: router, calculator, knowledge, responders
tests/            node:test unit tests
index.html        App shell
styles.css        Console UI + Halloween theme
app.js            DOM wiring only
```

## License

MIT — see `LICENSE`.
