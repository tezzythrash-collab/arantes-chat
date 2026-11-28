# Tech — Arantes LUMEN Chat

## Stack
- **Zero build step, zero dependencies.** Plain HTML, CSS, and JavaScript
  (ES modules). The app is a static site and deploys to GitHub Pages as-is.
- **Core logic in `src/lumen.js`** — pure functions, no DOM access, so it can
  be unit-tested in Node with no browser.
- **UI in `index.html`, `styles.css`, `app.js`** — `app.js` is the only file
  that touches the DOM; it imports the core from `src/lumen.js`.
- **Tests in `tests/lumen.test.js`** — Node's built-in `node:test` runner.
  Run with `node --test tests/lumen.test.js`. No test framework to install.

## Constraints (hard)
- **$0 spend.** No paid APIs, no hosted backend, no build service.
- **No data leaves the device.** No network calls at all — no fonts, no CDN,
  no analytics. The page works offline once loaded.
- **No `eval` / no `Function()` constructor.** ORACLE's calculator is a
  hand-written recursive-descent parser over a strict character allowlist.
- **Deterministic.** Same input, same routing decision, same answer. No
  randomness in the core; the only randomness is cosmetic (none in v1).
- **Phone-first.** Layout works at 360px wide; touch targets >= 44px;
  voice input via Web Speech API with a graceful fallback.

## Kiro usage
This project follows Kiro's spec-driven workflow:
- Steering files in `.kiro/steering/` carry product, tech, and structure rules
  that every Kiro surface (IDE, CLI, Web, Crew) reads.
- The spec in `.kiro/specs/arantes-chat/` holds requirements, design, and
  tasks. Tasks were executed in order; each completed task is checked off in
  `tasks.md` with the verification that proved it.
- Kiro CLI is installed (v3.6.0) and reads this `.kiro/` folder. Agent
  execution inside Kiro (IDE/CLI) is the remaining step once the founder's
  Kiro account and the 4,000 Kiroween credits are in place.
