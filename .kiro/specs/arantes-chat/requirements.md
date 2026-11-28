# Requirements — Arantes LUMEN Chat

## Introduction
A zero-server chat console that demonstrates the ARANTES LUMEN four-model
orchestration idea in the browser. The app must be submittable to Kiroween
2026 (Frankenstein category) and deployable to GitHub Pages with no build step.

## Requirements

### Requirement 1 — Model routing
**User Story:** As a user, I want the app to pick the right specialist model
for my message and tell me why, so I can see orchestration working.

#### Acceptance Criteria
1. WHEN the user sends a message, THE LUMEN-CORE SHALL classify it as NOVA,
   VAST, ORACLE, HALO, or LUMEN and return the chosen model, a confidence
   score, and the reasons (matched keywords/patterns).
2. WHEN the message contains arithmetic or math words, THE LUMEN-CORE SHALL
   route to ORACLE.
3. WHEN the message asks about history, research, or explanation, THE
   LUMEN-CORE SHALL route to VAST.
4. WHEN the message asks about an image, audio, music, or video, THE
   LUMEN-CORE SHALL route to HALO.
5. WHEN the message asks for something quick, a summary, or a status, THE
   LUMEN-CORE SHALL route to NOVA.
6. WHEN no specialist pattern matches, THE LUMEN-CORE SHALL route to LUMEN.

### Requirement 2 — ORACLE calculator
**User Story:** As a user, I want ORACLE to actually compute, so the math
model is real and not a canned line.

#### Acceptance Criteria
1. WHEN the message contains an arithmetic expression, THE ORACLE-RESPONDER
   SHALL evaluate it and show the result with the working.
2. THE LUMEN-CORE SHALL support `+ - * / % ^`, parentheses, unary minus,
   `sqrt`, `sin`, `cos`, `tan`, `log`, `ln`, `abs`, and constants `pi`, `e`.
3. THE LUMEN-CORE SHALL reject division by zero and invalid input with a
   plain-language error, never a crash.
4. THE LUMEN-CORE SHALL NOT use `eval` or the `Function` constructor.

### Requirement 3 — Knowledge answers
**User Story:** As a user, I want answers grounded in real facts about the
ARANTES ecosystem, so the chat is informative, not generic.

#### Acceptance Criteria
1. THE LUMEN-CORE SHALL hold a knowledge base of project-level public facts
   (models, mission, projects, public milestones).
2. WHEN a message matches knowledge topics, THE RESPONDER SHALL use those
   facts and list which facts it used.
3. THE KNOWLEDGE-BASE SHALL contain no private data (no phone numbers,
   emails, account IDs, confirmation codes, addresses, credentials).

### Requirement 4 — Compare all four models
**User Story:** As a user, I want to ask all four models the same question
and see their answers side by side, so I can compare them.

#### Acceptance Criteria
1. WHEN the user presses "Compare all four", THE LUMEN-CORE SHALL return one
   answer from each of NOVA, VAST, ORACLE, and HALO for the same message.
2. THE LUMEN-CORE SHALL label each answer with its model.

### Requirement 5 — Briefing mode
**User Story:** As a user, I want answers formatted as a short briefing, so
straight facts come back in briefing form.

#### Acceptance Criteria
1. WHEN briefing mode is on, THE RESPONDER SHALL format the answer with a
   one-line bottom line, facts, and open items.

### Requirement 6 — Voice input and history
**User Story:** As a phone-first user, I want to speak my message and keep
my conversation, so the app works hands-free on the phone.

#### Acceptance Criteria
1. WHEN the browser supports the Web Speech API, THE APP SHALL offer voice
   input; WHEN it does not, THE APP SHALL disable the button with a note.
2. THE APP SHALL persist the conversation in localStorage and restore it.
3. THE APP SHALL export the conversation as Markdown.

### Requirement 7 — Honesty and $0 operation
**User Story:** As the founder, I want the app to be honest about what it is
and free to run, so it never misleads a judge or costs money.

#### Acceptance Criteria
1. THE APP SHALL state in its footer that the demo brain runs locally in
   the browser with no cloud model and no data leaving the device.
2. THE APP SHALL make no network requests (no fonts, CDN, analytics).
3. THE APP SHALL run as a static site with no build step and no backend.

### Requirement 8 — Kiroween submission shape
**User Story:** As the founder, I want the repo to satisfy the Kiroween
rules, so the entry is not disqualified on a technicality.

#### Acceptance Criteria
1. THE REPO SHALL have a `/.kiro` folder at its root containing steering
   and specs, and SHALL NOT list `/.kiro` in `.gitignore`.
2. THE REPO SHALL have an open-source license file (MIT).
3. THE REPO SHALL have a README and a Kiro-use write-up.
4. THE APP SHALL be verifiable by tests run with `node --test tests/lumen.test.js`.
