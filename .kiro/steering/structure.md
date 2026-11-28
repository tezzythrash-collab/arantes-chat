# Structure — Arantes LUMEN Chat

```
arantes-chat/
├── .kiro/
│   ├── steering/                 # Rules Kiro reads on every surface
│   │   ├── product.md            # What the app is and is not
│   │   ├── tech.md               # Stack, constraints, Kiro usage
│   │   └── structure.md          # This file
│   └── specs/
│       └── arantes-chat/
│           ├── requirements.md   # EARS-style requirements
│           ├── design.md         # Architecture and key decisions
│           └── tasks.md          # Implementation tasks, checked off as done
├── src/
│   └── lumen.js                  # Pure core: router, calculator, knowledge,
│                                 # responders, compare mode. No DOM. ESM.
├── tests/
│   └── lumen.test.js             # node:test unit tests for src/lumen.js
├── index.html                    # App shell (loads styles.css + app.js)
├── styles.css                    # Console UI + Halloween theme toggle
├── app.js                        # DOM wiring only; imports src/lumen.js
├── LICENSE                       # MIT
├── README.md                     # Run, deploy, and honesty notes
├── WRITEUP.md                    # How Kiro was used (Devpost write-up draft)
├── DEMO-SCRIPT.md                # Under-3-minute demo video plan
└── SUBMISSION-CHECKLIST.md       # What is ready vs. what needs the founder
```

## Rules
- `src/lumen.js` must never touch `document`, `window`, or `localStorage`.
  All of that lives in `app.js`.
- Every user-visible claim about the app must be true of the demo brain:
  local, deterministic, no cloud model.
- Never add a dependency. If a feature needs a library, build the small
  version by hand or cut the feature.
- Never put `/.kiro` in `.gitignore`. The Kiroween rules treat a missing
  `/.kiro` folder in the public repo as a disqualifier.
- No private data in the knowledge base: no phone numbers, emails, account
  IDs, confirmation codes, addresses, or credentials — project-level public
  facts only.
