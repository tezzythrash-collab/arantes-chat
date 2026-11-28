// ============================================================================
// Arantes LUMEN Chat — core logic (pure functions, no DOM access)
// ----------------------------------------------------------------------------
// Deterministic demo brain for the Kiroween 2026 entry (Frankenstein).
// Runs entirely in the browser: no cloud model, no network, no randomness.
// Every function is exported so Node can unit-test it without a browser.
// ============================================================================

export const MODELS = {
  NOVA: {
    id: "NOVA",
    name: "NOVA",
    role: "Rapid Intelligence & Operational Execution",
    tagline: "Fast reasoning, classification, routing, and routine work.",
  },
  VAST: {
    id: "VAST",
    name: "VAST",
    role: "Deep Intelligence & Universal Research",
    tagline: "Advanced reasoning, research, and knowledge synthesis.",
  },
  ORACLE: {
    id: "ORACLE",
    name: "ORACLE",
    role: "Mathematical, Computational & Optimization Intelligence",
    tagline: "Mathematics, statistics, proofs, and optimization.",
  },
  HALO: {
    id: "HALO",
    name: "HALO",
    role: "Multimodal & Sensory Intelligence",
    tagline: "Image, video, audio, and signal understanding.",
  },
  LUMEN: {
    id: "LUMEN",
    name: "LUMEN",
    role: "Unified Intelligence Orchestrator",
    tagline: "Routes work across the four models and combines results.",
  },
};

// ---------------------------------------------------------------------------
// Knowledge base — project-level PUBLIC facts only. No phone numbers,
// emails, account IDs, confirmation codes, addresses, or credentials.
// ---------------------------------------------------------------------------
export const KNOWLEDGE = [
  {
    id: "lumen-models",
    topics: ["models", "lumen", "arantes", "nova", "vast", "oracle", "halo", "orchestration", "four"],
    text: "ARANTES LUMEN is one unified intelligence with four specialist models: NOVA (rapid), VAST (deep research), ORACLE (math and compute), and HALO (multimodal), coordinated by LUMEN and governed by IMPLUSE Core.",
  },
  {
    id: "mission",
    topics: ["mission", "principle", "think", "learn", "motto"],
    text: "The mission is: THINK. LEARN. RESEARCH. REMEMBER. DISCOVER. REASON. INVENT. DESIGN. BUILD. PRODUCE. EXECUTE. VERIFY. COMMERCIALIZE. IMPROVE. ADVANCE.",
  },
  {
    id: "soul",
    topics: ["soul", "constitution", "doctrine", "rules"],
    text: "The operating doctrine is SOUL.md Edition 3.4, the Master Constitution: 23 parts covering universal knowledge, frontier science, music and audio, AI prompt intelligence, business, production, and the four-model architecture.",
  },
  {
    id: "projects",
    topics: ["projects", "walking studio", "safesong", "aurethm", "vaulken", "app", "apps"],
    text: "Current projects include Walking Studio, SafeSong, AURETHM, VAULKEN, Arantes One Mobile, THRASHER Forensic Intelligence, AutoSafe, and Bio-Acoustic Master Remote.",
  },
  {
    id: "phone-first",
    topics: ["phone", "galaxy", "termux", "android", "mobile", "device"],
    text: "Arantes is built phone-first: Samsung Galaxy A16 5G, Android 16, Termux, Python, no root, with a $0-spend baseline unless the founder approves spending.",
  },
  {
    id: "fedsp",
    topics: ["fedsp", "fe", "dsp", "challenge", "builders"],
    text: "FeDSP is a fixed-point DSP math library for the Fe language, entered in the Fe Builders challenge as FE-089; it was re-filed and accepted on November 23, 2026.",
  },
  {
    id: "gemma",
    topics: ["gemma", "kaggle", "competition", "agent"],
    text: "The Gemma 4 Developer Agent Competition entry faces Arantes LUMEN as the agent; the competition rules were accepted on November 24, 2026, and the final submission is due December 2, 2026.",
  },
  {
    id: "kiroween",
    topics: ["kiroween", "kiro", "hackathon", "entry", "frankenstein"],
    text: "This chat app is the Kiroween 2026 entry, built with Kiro's spec-driven workflow (steering, specs, tasks) in the Frankenstein category.",
  },
  {
    id: "navier-stokes",
    topics: ["navier-stokes", "clay", "millennium", "lean", "proof", "prize"],
    text: "The Clay Millennium work targets the Navier-Stokes problem: Task 1 (checking a claimed proof) is claimed, not verified; Task 2 is a from-scratch Lean rebuild, in progress.",
  },
  {
    id: "stegoscan",
    topics: ["stegoscan", "steganography", "hidden", "image", "photo", "secret"],
    text: "STEGOSCAN is a local photo-check tool that looks for hidden data in images: trailing bytes, bit planes, chi-square analysis, and carving.",
  },
  {
    id: "music",
    topics: ["music", "loose timing", "album", "rap", "gospel", "song"],
    text: "The Loose Timing album is 'We Don't Back Down (Loyalty Through The Flames)'. The music side spans melodic street rap and worship/gospel.",
  },
  {
    id: "founder",
    topics: ["founder", "thrasher", "who are you", "creator", "owner"],
    text: "The founder is THRASHER. The assistant is Arantes.",
  },
];

// ---------------------------------------------------------------------------
// Knowledge search — scores facts by topic overlap with the message.
// ---------------------------------------------------------------------------
export function searchKnowledge(query, limit = 4) {
  const q = ` ${String(query).toLowerCase()} `;
  const scored = KNOWLEDGE.map((fact) => {
    let score = 0;
    for (const topic of fact.topics) {
      if (q.includes(topic)) score += topic.includes(" ") ? 3 : 2;
    }
    return { fact, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  return scored.map((s) => s.fact);
}

// ---------------------------------------------------------------------------
// Router — deterministic keyword/pattern scoring.
// ---------------------------------------------------------------------------
const ROUTE_PATTERNS = {
  ORACLE: [
    { re: /\b(calculat|comput|math|arithmetic|sqrt|square root|percent|probability|statistic|formula|equation|solve|multiply|divide|subtract|integral|derivative|average|exponent|power of)\b/, weight: 3, label: "math keyword" },
    { re: /\b(plus|minus|times|divided by|sum of|how many|how much)\b/, weight: 2, label: "math phrase" },
  ],
  VAST: [
    { re: /\b(histor|research|explain|ancient|civilization|evidence|source|archaeolog|bibl|theolog|philosoph|atlantis|illuminati)\b/, weight: 3, label: "research keyword" },
    { re: /\b(why|who|when|tell me about|what is the history|deep dive)\b/, weight: 2, label: "research phrase" },
  ],
  HALO: [
    { re: /\b(image|picture|photo|audio|music|song|sound|video|voice|sing|melod|visual|draw|paint)\b/, weight: 3, label: "multimodal keyword" },
    { re: /\b(hear|listen|see|watch|look at)\b/, weight: 2, label: "sensory phrase" },
  ],
  NOVA: [
    { re: /\b(quick|summar|status|todo|schedule|fast|brief|checklist|remind|task)\b/, weight: 3, label: "operational keyword" },
    { re: /\b(list|plan|now|short version)\b/, weight: 2, label: "operational phrase" },
  ],
  LUMEN: [
    { re: /\b(which model|arantes|lumen|orchestrat|rout|founder|thrasher|soul)\b/, weight: 2, label: "orchestration keyword" },
    { re: /\b(who are you|what can you do|how do you work)\b/, weight: 2, label: "meta question" },
  ],
};

// Specificity-first tie-break order.
const TIE_BREAK = ["ORACLE", "VAST", "HALO", "NOVA", "LUMEN"];

export function route(message) {
  const text = String(message || "");
  const lower = text.toLowerCase();
  const scores = {};
  const reasons = {};
  for (const [model, patterns] of Object.entries(ROUTE_PATTERNS)) {
    let score = 0;
    const hit = [];
    for (const p of patterns) {
      if (p.re.test(lower)) {
        score += p.weight;
        hit.push(p.label);
      }
    }
    scores[model] = score;
    reasons[model] = hit;
  }
  // A math expression is a strong ORACLE signal.
  if (extractExpression(text)) {
    scores.ORACLE += 6;
    reasons.ORACLE.push("math expression");
  }

  let best = "LUMEN";
  let bestScore = 0;
  for (const model of TIE_BREAK) {
    if (scores[model] > bestScore) {
      best = model;
      bestScore = scores[model];
    }
  }
  const confidence =
    bestScore === 0 ? 0.4 : Math.min(0.95, 0.35 + 0.12 * bestScore);
  return {
    model: best,
    confidence: Math.round(confidence * 100) / 100,
    reasons:
      bestScore === 0
        ? ["no specialist pattern matched — LUMEN handles it"]
        : reasons[best],
    scores,
  };
}

// ---------------------------------------------------------------------------
// Calculator — hand-written recursive-descent parser. No eval, ever.
// Supports + - * / % ^ ( ) unary minus, sqrt sin cos tan log ln abs,
// constants pi and e. Percent-of ("15% of 200") is handled separately.
// ---------------------------------------------------------------------------
function tokenize(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (ch === " " || ch === "\t") { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let num = "";
      let dots = 0;
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        if (expr[i] === ".") dots++;
        num += expr[i++];
      }
      if (dots > 1 || num === "." || num === "") {
        throw new Error(`invalid number "${num}"`);
      }
      tokens.push({ type: "num", value: parseFloat(num) });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let name = "";
      while (i < expr.length && /[a-zA-Z]/.test(expr[i])) name += expr[i++];
      tokens.push({ type: "name", value: name.toLowerCase() });
      continue;
    }
    if ("+-*/%^()".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }
    throw new Error(`unexpected character "${ch}"`);
  }
  return tokens;
}

const FUNCTIONS = {
  sqrt: (x) => {
    if (x < 0) throw new Error("sqrt of a negative number");
    return Math.sqrt(x);
  },
  sin: (x) => Math.sin(x),
  cos: (x) => Math.cos(x),
  tan: (x) => Math.tan(x),
  log: (x) => {
    if (x <= 0) throw new Error("log of a non-positive number");
    return Math.log10(x);
  },
  ln: (x) => {
    if (x <= 0) throw new Error("ln of a non-positive number");
    return Math.log(x);
  },
  abs: (x) => Math.abs(x),
};

const CONSTANTS = { pi: Math.PI, e: Math.E };

function parseTokens(tokens) {
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  function parseExpression() {
    let v = parseTerm();
    while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = next().value;
      const rhs = parseTerm();
      v = op === "+" ? v + rhs : v - rhs;
    }
    return v;
  }
  function parseTerm() {
    let v = parseFactor();
    while (peek() && peek().type === "op" && ["*", "/", "%"].includes(peek().value)) {
      const op = next().value;
      const rhs = parseFactor();
      if (op === "*") v *= rhs;
      else if (op === "/") {
        if (rhs === 0) throw new Error("division by zero");
        v /= rhs;
      } else {
        if (rhs === 0) throw new Error("modulo by zero");
        v %= rhs;
      }
    }
    return v;
  }
  function parseFactor() {
    let v = parseUnary();
    if (peek() && peek().type === "op" && peek().value === "^") {
      next();
      const rhs = parseFactor(); // right-associative
      v = Math.pow(v, rhs);
    }
    return v;
  }
  function parseUnary() {
    if (peek() && peek().type === "op" && peek().value === "-") {
      next();
      return -parseUnary();
    }
    if (peek() && peek().type === "op" && peek().value === "+") {
      next();
      return parseUnary();
    }
    return parsePrimary();
  }
  function parsePrimary() {
    const t = next();
    if (!t) throw new Error("unexpected end of expression");
    if (t.type === "num") return t.value;
    if (t.type === "name") {
      if (t.value in CONSTANTS) return CONSTANTS[t.value];
      if (t.value in FUNCTIONS) {
        const open = next();
        if (!open || open.type !== "op" || open.value !== "(") {
          throw new Error(`expected "(" after ${t.value}`);
        }
        const arg = parseExpression();
        const close = next();
        if (!close || close.type !== "op" || close.value !== ")") {
          throw new Error(`expected ")" after ${t.value} argument`);
        }
        return FUNCTIONS[t.value](arg);
      }
      throw new Error(`unknown name "${t.value}"`);
    }
    if (t.type === "op" && t.value === "(") {
      const v = parseExpression();
      const close = next();
      if (!close || close.type !== "op" || close.value !== ")") {
        throw new Error("unbalanced parentheses");
      }
      return v;
    }
    throw new Error(`unexpected token "${t.value}"`);
  }

  const value = parseExpression();
  if (pos < tokens.length) {
    throw new Error(`unexpected token "${tokens[pos].value}"`);
  }
  return value;
}

function roundResult(v) {
  if (!Number.isFinite(v)) throw new Error("result is not a finite number");
  return Number(v.toPrecision(10));
}

export function evaluateExpression(expr) {
  try {
    const cleaned = String(expr).trim();
    if (!cleaned) return { ok: false, error: "empty expression" };
    if (/[^0-9a-zA-Z.+\-*/%^() \t]/.test(cleaned)) {
      return { ok: false, error: "expression contains unsupported characters" };
    }
    const value = roundResult(parseTokens(tokenize(cleaned)));
    return { ok: true, value, expression: cleaned };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// Find a math expression inside a natural-language message.
// Strategy: map word-operators to symbols, strip all other words (keeping
// function names and constants), then take the longest math-only run that
// contains a digit and an operator. ISO/US dates are rejected so that
// "2026-11-24" is not read as 2026 - 11 - 24.
const MATH_WORDS = new Set(["sqrt", "sin", "cos", "tan", "log", "ln", "abs", "pi", "e"]);

export function extractExpression(message) {
  const text = String(message || "");
  // Function calls first: sqrt(144), sin(0.5), ...
  const fn = text.match(/\b(?:sqrt|sin|cos|tan|log|ln|abs)\s*\([^()]*\)/i);
  if (fn) return fn[0];

  let s = text.toLowerCase();
  s = s.replace(/divided by/g, "/").replace(/multiplied by/g, "*");
  s = s.replace(/to the power of/g, "^");
  s = s.replace(/\bplus\b/g, "+").replace(/\bminus\b/g, "-").replace(/\btimes\b/g, "*");
  // Keep function names and constants; drop every other word.
  s = s.replace(/[a-z]+/g, (w) => (MATH_WORDS.has(w) ? w : " "));
  // Longest run of math characters containing a digit and an operator.
  const runs = s.match(/[0-9a-z.+\-*/%^() ]+/gi) || [];
  let best = null;
  for (const run of runs) {
    const candidate = run.replace(/\s+/g, " ").trim();
    if (!/\d/.test(candidate) || !/[+\-*/%^]/.test(candidate)) continue;
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(candidate)) continue; // ISO date
    if (/^\d{1,2}-\d{1,2}-\d{4}$/.test(candidate)) continue; // US date
    if (!best || candidate.length > best.length) best = candidate;
  }
  if (!best) return null;
  // Must evaluate cleanly — otherwise it was not a real expression.
  const check = evaluateExpression(best);
  return check.ok ? best : null;
}

// "15% of 200" — percent-of is not the modulo operator.
export function extractPercentOf(message) {
  const m = String(message || "").match(
    /(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/i
  );
  if (!m) return null;
  return { percent: parseFloat(m[1]), base: parseFloat(m[2]) };
}

// ---------------------------------------------------------------------------
// Responders — one voice per model. All deterministic.
// ---------------------------------------------------------------------------
function factBullets(facts) {
  return facts.map((f) => `• ${f.text} [${f.id}]`).join("\n");
}

function respondNOVA(message, facts) {
  if (facts.length) {
    return {
      model: "NOVA",
      text: `Fast version:\n${factBullets(facts)}\n\nBottom line: that is the short answer. Ask VAST for the deep version.`,
      sources: facts.map((f) => f.id),
    };
  }
  return {
    model: "NOVA",
    text: "Got it. Short version: I can route this, summarize it, or turn it into a next step — tell me which one you want and I will do it fast.",
    sources: [],
  };
}

function respondVAST(message, facts) {
  if (facts.length) {
    const cites = facts.map((f) => `[${f.id}]`).join(" ");
    return {
      model: "VAST",
      text:
        `Evidence-first answer:\n${factBullets(facts)}\n\n` +
        `Sources used: ${cites}\n` +
        `Uncertainty: this answer is grounded only in the built-in knowledge base. ` +
        `Anything outside it is not verified here — ask for the specific claim and I will say plainly whether it is covered.`,
      sources: facts.map((f) => f.id),
    };
  }
  return {
    model: "VAST",
    text: "I cannot verify that from the built-in knowledge base — and I will not invent an answer. Give me the specific claim or topic and I will tell you exactly what is covered and what is still open.",
    sources: [],
  };
}

function respondORACLE(message, facts) {
  const pct = extractPercentOf(message);
  if (pct) {
    const value = roundResult((pct.percent / 100) * pct.base);
    return {
      model: "ORACLE",
      text: `${pct.percent}% of ${pct.base} = ${value}\nWorking: ${pct.percent} ÷ 100 = ${pct.percent / 100}; ${pct.percent / 100} × ${pct.base} = ${value}.`,
      sources: [],
    };
  }
  const expr = extractExpression(message);
  if (expr) {
    const result = evaluateExpression(expr);
    if (result.ok) {
      return {
        model: "ORACLE",
        text: `${result.expression} = ${result.value}\nWorking: evaluated left to right with standard precedence — parentheses first, then powers, then × ÷ %, then + −.`,
        sources: [],
      };
    }
    return {
      model: "ORACLE",
      text: `I could not evaluate "${expr}": ${result.error}. Try a plain expression like 2 + 3 * 4, (2 + 3) * 4, sqrt(144), or 2^10.`,
      sources: [],
    };
  }
  if (facts.length) {
    return {
      model: "ORACLE",
      text: `Computational angle:\n${factBullets(facts)}\n\nGive me numbers and I will compute: try "what is 15% of 200" or "calculate (12 + 8) * 3".`,
      sources: facts.map((f) => f.id),
    };
  }
  return {
    model: "ORACLE",
    text: "Give me something to compute. I evaluate real arithmetic — try \"what is 2 + 3 * 4\", \"sqrt(144)\", \"2^10\", or \"15% of 200\".",
    sources: [],
  };
}

function respondHALO(message, facts) {
  const lower = String(message).toLowerCase();
  const isAudio = /\b(audio|music|song|sound|voice|sing|melod|hear|listen)\b/.test(lower);
  const isImage = /\b(image|picture|photo|visual|draw|paint|see|look)\b/.test(lower);
  let angle;
  if (isAudio) {
    angle = "Audio angle: in the full system I would analyze pitch, rhythm, timbre, and signal quality — the DSP side (FeDSP, STEGOSCAN's audio paths) is the real work behind this. In this demo build the analysis is described, not run on a live stream.";
  } else if (isImage) {
    angle = "Visual angle: in the full system I would read the image, check structure and metadata, and run the STEGOSCAN checks for hidden data. In this demo build the analysis is described, not run on your photo — nothing is uploaded.";
  } else {
    angle = "Multimodal angle: I handle image, video, audio, and signal input. Describe the media — a photo, a song, a recording — and I will say what I would analyze and what the demo boundary is.";
  }
  const extra = facts.length
    ? `\n\nRelated facts:\n${factBullets(facts)}`
    : "";
  return {
    model: "HALO",
    text: `${angle}${extra}\n\nDemo boundary: this build runs entirely in your browser. No media leaves your device.`,
    sources: facts.map((f) => f.id),
  };
}

function respondLUMEN(message, facts, routing) {
  const r = routing || route(message);
  const why = r.reasons.join("; ");
  const base = facts.length
    ? `${factBullets(facts)}`
    : "No specialist fact matched this exactly, so here is the orchestration view instead.";
  return {
    model: "LUMEN",
    text:
      `LUMEN routing: this message goes to ${r.model} (confidence ${r.confidence}) because: ${why}.\n\n${base}\n\n` +
      `Four models, one intelligence: NOVA is fast, VAST is deep, ORACLE computes, HALO senses. Press "Compare all four" to see them answer the same question side by side.`,
    sources: facts.map((f) => f.id),
  };
}

const RESPONDERS = {
  NOVA: respondNOVA,
  VAST: respondVAST,
  ORACLE: respondORACLE,
  HALO: respondHALO,
  LUMEN: respondLUMEN,
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export function respond(model, message) {
  const facts = searchKnowledge(message);
  const fn = RESPONDERS[model] || respondLUMEN;
  if (model === "LUMEN") return fn(message, facts, route(message));
  return fn(message, facts);
}

export function answer(message, opts = {}) {
  const routing = opts.model && RESPONDERS[opts.model]
    ? { model: opts.model, confidence: 1, reasons: [`forced to ${opts.model} by the user`] }
    : route(message);
  const res = respond(routing.model, message);
  return { ...res, confidence: routing.confidence, reasons: routing.reasons };
}

export function compareAll(message) {
  return ["NOVA", "VAST", "ORACLE", "HALO"].map((m) => respond(m, message));
}
