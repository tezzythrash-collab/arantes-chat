# Submission checklist — Arantes LUMEN Chat (Kiroween 2026)

Category: **Frankenstein — CONFIRMED by the founder, Nov 27, 2026**
(explicit authorization to finish all tasks; Frankenstein was the
recommended pick — see reasoning in the report).
Submission due: **Friday, December 4, 2026, 2:00 PM PT** (3:00 PM MT).
Devpost: https://kiroween.devpost.com

Public repo (target, not yet live): https://github.com/tezzythrash-collab/arantes-chat
Working app link (target, once Pages is enabled): https://tezzythrash-collab.github.io/arantes-chat/

## Ready now (verified 2026-11-24)

- [x] Working app built and tested locally (`node --test tests/lumen.test.js` — 27/27 pass, verified Nov 24, 2026); served locally, all pages return 200
- [x] Local git repo initialized (commit `28aad1b`); NOT pushed — no remote configured
- [x] Category picked: **Frankenstein — confirmed by the founder Nov 27, 2026**
- [x] Tests re-run Nov 27, 2026: 27/27 pass
- [x] Repo structure ready locally at `files/arantes-chat/`:
  `/.kiro` at root (steering + specs), MIT `LICENSE`, README, WRITEUP,
  DEMO-SCRIPT, `.gitignore` that does NOT ignore `/.kiro`
- [x] Kiro CLI 3.6.0 installed in the build VM; it reads this `.kiro/` folder
- [x] Write-up draft (`WRITEUP.md`) — honest about what Kiro did and what is
      still to do
- [x] Demo video script (`DEMO-SCRIPT.md`, under 3 minutes)
- [x] Rules verified against the live Devpost page (Nov 24, 2026)

## Needs the founder (in order)

1. **Pick the category — DONE: Frankenstein, confirmed by the founder
   Nov 27, 2026.**
   Why: the app stitches four model personas + a real math engine + voice +
   a local knowledge base into one static page — technologies that do not
   usually ship together. Alternate: Costume Contest (the Halloween theme
   toggle is real, but the app's strength is the stitching, not the
   costume). Skeleton Crew and Resurrection do not fit this app.

2. **Create a Kiro account + request the 4,000 free credits.**
   - Create the Kiro account (Google, GitHub, or AWS Builder ID — free).
   - On the Devpost Resources tab, submit the credit request form with the
     Kiro user ID. **Deadline: Tuesday, Dec 1, 2026, 12:00 PM PT.**
   - ID verification is required (Didit: selfie + government ID, free).
     The name on the Devpost profile must match the ID exactly.
   - Credits are reviewed within 48 business hours; redeem the code by
     Dec 4, 2026. Redeemed credits expire Dec 31, 2026, 11:59 PM PT.
   - Needs: the founder, on a screen where they can sign in and do the
     ID check. Cannot be done from this VM.

3. **Kiro agent pass (after credits land).**
   - Open this repo in Kiro IDE or Kiro CLI and let the agent run the spec
     tasks in `.kiro/specs/arantes-chat/tasks.md`, reviewing each change.
   - Update `WRITEUP.md` section 4 with what the agent actually did.
   - Needs: Kiro IDE (desktop) or Kiro CLI + the credits from step 2.

4. **Create the public GitHub repo and push — BLOCKED Nov 27, 2026,
   repo creation needs a browser task or the founder.**
   - Suggested name: `arantes-chat` under `tezzythrash-collab`.
   - Must be PUBLIC, with the MIT license and the `/.kiro` folder at the
     root (already in the local files — just push).
   - Attempted Nov 27 via the GitHub connector: `create_repository`
     failed twice — `POST /user/repos` → 403 "Resource not accessible by
     integration" (the connector's GitHub App token cannot create repos
     under a user account), and `POST /orgs/tezzythrash-collab/repos` →
     404 (tezzythrash-collab is a user account, not an organization).
     The connector also has no GitHub Pages tool, so Pages cannot be
     enabled from here either.
   - What unblocks it: create the empty public repo on github.com
     (signed-in browser session) at
     https://github.com/tezzythrash-collab/arantes-chat, then the local
     snapshot can be pushed with the GitHub connector (`push_files`) and
     Pages enabled (Settings → Pages → Deploy from a branch → `main`,
     `/ (root)`) — that published URL is the working app link.
   - Local state is ready: tests re-verified 27/27 on Nov 27, checklist
     and write-up updated, local commit prepared (see git log).

5. **Record the demo video and upload to YouTube (Public).**
   - Follow `DEMO-SCRIPT.md` (2:30–2:45). Record the app running, narrate
     live. Public, not unlisted.
   - Needs: the founder (or a browser task) to record; the founder to
     upload to their YouTube account.

6. **Submit on Devpost by Dec 4, 2026, 2:00 PM PT.**
   - Category + any bonus prizes, public GitHub repo URL, working app URL
     (GitHub Pages), description, public YouTube demo link, Kiro-use
     write-up.
   - Needs: founder approval of the final submission text.
   - Do NOT create or join a team unless the founder says so (solo entry
     as built).

## Bonus prizes (optional, not pursued unless the founder says so)

- Blog post about Kiro + the project (public blog, mention Kiroween 2026)
- Student / startup prizes (only if eligible)
- Kiro Crew prize (only if a Crew app is built — not this entry)
