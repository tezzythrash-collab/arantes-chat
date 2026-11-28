# How Kiro was used — Arantes LUMEN Chat (Kiroween 2026 write-up draft)

> Status: DRAFT. The spec-driven work below is complete and verified. The
> Kiro agent execution pass (section 4) is still to do — it needs the
> founder's Kiro account and the 4,000 Kiroween credits. This write-up says
> exactly what was done and what was not, so it can be finalized truthfully
> after the agent pass.

## 1. Spec-driven development, the Kiro way

The project was built by following Kiro's spec-driven workflow, with the
artifacts Kiro itself reads:

- **Steering (`.kiro/steering/`)** — `product.md` (what the app is and is
  not), `tech.md` (zero-dependency static stack, $0, no data leaves the
  device, no `eval`), `structure.md` (repo layout and the rules that keep
  the core pure and the `/.kiro` folder out of `.gitignore`).
- **Spec (`.kiro/specs/arantes-chat/`)** — `requirements.md` (8 requirements
  in EARS form, with acceptance criteria), `design.md` (architecture,
  components, testing strategy, decisions and rationale), `tasks.md`
  (implementation tasks in order, checked off with the verification that
  proved each one).

The steering files constrained every decision after they were written: the
"no dependency" rule killed a chart-library idea, the "core never touches
the DOM" rule kept `src/lumen.js` unit-testable in Node, and the honesty
rule kept the demo brain local and labeled as such.

## 2. What Kiro CLI did in this build

Kiro CLI v3.6.0 was installed from the official installer
(`https://cli.kiro.dev/install`) on the Linux build machine. The CLI reads
the project's `.kiro/` steering files — the same context the IDE, Web, and
Crew surfaces use — so the spec and steering in this repo are the real
inputs a Kiro agent session loads, not decoration.

## 3. What the build produced

- A working static app: four-model routing with stated reasons and
  confidence, a real arithmetic parser in ORACLE, a cited knowledge base,
  compare-all-four mode, briefing mode, voice input, local history, and
  Markdown export.
- `node --test tests/lumen.test.js` — 27/27 tests pass (verified Nov 24,
  2026), covering routing, the calculator, responders, compare mode, the
  knowledge base, and the repo structure.
- Local git repo initialized with one commit (`28aad1b`); category
  Frankenstein confirmed by the founder Nov 27, 2026. The public repo
  is NOT created yet — creation via the GitHub connector failed Nov 27
  (403 on `/user/repos`, 404 on the org path: the account is a user, not
  an org, and the connector's App token cannot create user repos). Target:
  https://github.com/tezzythrash-collab/arantes-chat (not yet live).
  Local snapshot is ready to push the moment the empty public repo
  exists; Pages URL will be
  https://tezzythrash-collab.github.io/arantes-chat/ once Pages is
  enabled (Settings → Pages → `main`, `/ (root)`).
- The repo shape the Kiroween rules require: public GitHub repo (to be
  created), MIT license, `/.kiro` at the root and NOT in `.gitignore`.

## 4. The Kiro agent pass (to do — needs the founder)

What has NOT happened yet, and is not claimed here:

- No Kiro agent session has executed the spec tasks yet, because agent
  execution needs a signed-in Kiro account and credits.
- The founder's steps: create a Kiro account, request the 4,000 free
  Kiroween credits on the Devpost Resources tab by **Dec 1, 2026, 12:00 PM
  PT** (ID verification via Didit is required), then open this repo in Kiro
  IDE or Kiro CLI and let the agent run the spec tasks in
  `.kiro/specs/arantes-chat/tasks.md`, reviewing each change.
- After that pass, this section will be updated with what the agent
  actually did: which tasks it executed, what it changed, and what it
  caught in review.

## 5. Why Frankenstein (confirmed by the founder, Nov 27, 2026)

The app stitches together pieces that do not usually ship together: four
specialist-model personas, a real math engine, voice input, and a local
knowledge base — in one static page with no server, no build step, and no
account. Kiro's spec workflow is what held the chimera together: the
steering files are the shared context every Kiro surface reads, so the
same spec can be executed by the IDE, the CLI, or Crew without
re-explaining the product.
