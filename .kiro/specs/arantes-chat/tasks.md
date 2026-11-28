# Tasks — Arantes LUMEN Chat

Spec: `.kiro/specs/arantes-chat/` (requirements.md, design.md).
Status: implemented by hand following this spec in the build VM, 2026-11-24.
Kiro agent execution inside Kiro IDE/CLI is the flagged remaining step
(founder's Kiro account + 4,000 Kiroween credits).

- [x] 1. Create the repo skeleton
  - [x] 1.1 Create `/.kiro/steering/` with product.md, tech.md, structure.md
  - [x] 1.2 Create `/.kiro/specs/arantes-chat/` with requirements.md,
        design.md, tasks.md
  - [x] 1.3 Add MIT LICENSE and a `.gitignore` that does NOT ignore `/.kiro`
  - Verified: files exist at repo root; `.gitignore` has no `.kiro` line.

- [x] 2. Build the pure core `src/lumen.js`
  - [x] 2.1 Model metadata for NOVA, VAST, ORACLE, HALO, LUMEN
  - [x] 2.2 Knowledge base of public Arantes facts (no private data)
  - [x] 2.3 Deterministic router with reasons and confidence
  - [x] 2.4 Safe arithmetic parser (no eval): + - * / % ^ ( ) sqrt sin cos
        tan log ln abs pi e; plain-language errors
  - [x] 2.5 One responder per model + LUMEN meta responder
  - [x] 2.6 `compareAll` returning all four specialist answers
  - [x] 2.7 `searchKnowledge` with topic scoring and source IDs
  - Verified: `node --test tests/lumen.test.js` passes (see test counts in README).

- [x] 3. Build the UI (`index.html`, `styles.css`, `app.js`)
  - [x] 3.1 Chat log, input, model tabs (Auto + 4 models)
  - [x] 3.2 Compare-all button, briefing toggle, Halloween theme toggle
  - [x] 3.3 Voice input via Web Speech API with graceful fallback
  - [x] 3.4 localStorage history + Markdown export
  - [x] 3.5 Footer honesty line (local demo brain, no cloud model)
  - Verified: local server returns 200; `node --check` clean on both JS
    files; page contains the expected markers.

- [x] 4. Write the tests `tests/lumen.test.js`
  - [x] 4.1 Routing cases (one per model + fallback)
  - [x] 4.2 Calculator cases incl. division by zero and bad input
  - [x] 4.3 Responder shape + knowledge-source cases
  - [x] 4.4 Compare-mode case (exactly four answers)
  - [x] 4.5 Repo-structure case (.kiro present, LICENSE present,
        .gitignore does not ignore .kiro)
  - Verified: `node --test tests/lumen.test.js` — all tests pass.

- [x] 5. Write the submission documents
  - [x] 5.1 README.md (run, deploy, honesty notes)
  - [x] 5.2 WRITEUP.md (how Kiro was used — honest draft)
  - [x] 5.3 DEMO-SCRIPT.md (under-3-minute video plan)
  - [x] 5.4 SUBMISSION-CHECKLIST.md (ready vs. needs-founder)

- [ ] 6. Kiro agent pass (needs founder: Kiro account + credits)
  - [ ] 6.1 Open this repo in Kiro IDE or Kiro CLI and let the Kiro agent
        run the spec tasks, reviewing each change it proposes
  - [ ] 6.2 Let Kiro's agent review the code and apply its fixes
  - [ ] 6.3 Update WRITEUP.md with what the Kiro agent actually did
  - Not started — blocked on founder's Kiro account and the 4,000-credit
    request (due Dec 1, 12:00 PM PT; ID verification required).

- [ ] 7. Publish and submit (needs founder approval)
  - [ ] 7.1 Create the public GitHub repo and push (name: `arantes-chat`)
  - [ ] 7.2 Enable GitHub Pages for the working app link
  - [ ] 7.3 Record the under-3-minute demo video and upload to YouTube
        (public) — script in DEMO-SCRIPT.md
  - [ ] 7.4 Submit on Devpost by Dec 4, 2026, 2:00 PM PT — category:
        Frankenstein
