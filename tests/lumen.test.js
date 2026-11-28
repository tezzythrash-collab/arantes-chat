// Arantes LUMEN Chat — unit tests for src/lumen.js
// Run with: node --test tests/lumen.test.js
// No dependencies, no network, fully deterministic.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  MODELS,
  KNOWLEDGE,
  route,
  evaluateExpression,
  extractExpression,
  extractPercentOf,
  searchKnowledge,
  answer,
  compareAll,
  respond,
} from "../src/lumen.js";

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------
test("router sends math to ORACLE", () => {
  const r = route("what is 2 + 3 * 4?");
  assert.equal(r.model, "ORACLE");
  assert.ok(r.reasons.length > 0);
});

test("router sends history/research to VAST", () => {
  assert.equal(route("tell me about the history of the Illuminati").model, "VAST");
  assert.equal(route("explain why the sky is blue").model, "VAST");
});

test("router sends image/audio to HALO", () => {
  assert.equal(route("analyze this photo for hidden data").model, "HALO");
  assert.equal(route("what do you hear in this song?").model, "HALO");
});

test("router sends quick operational asks to NOVA", () => {
  assert.equal(route("give me a quick summary of the projects").model, "NOVA");
  assert.equal(route("what is the status of the build?").model, "NOVA");
});

test("router falls back to LUMEN for general questions", () => {
  const r = route("hello there");
  assert.equal(r.model, "LUMEN");
  assert.equal(r.confidence, 0.4);
});

test("router confidence is a number in range", () => {
  for (const msg of ["2+2", "history of Rome", "hello", "sing a song"]) {
    const r = route(msg);
    assert.ok(r.confidence >= 0.3 && r.confidence <= 1, msg);
  }
});

// ---------------------------------------------------------------------------
// Calculator
// ---------------------------------------------------------------------------
test("calculator respects precedence", () => {
  assert.equal(evaluateExpression("2 + 3 * 4").value, 14);
  assert.equal(evaluateExpression("(2 + 3) * 4").value, 20);
  assert.equal(evaluateExpression("10 - 2 - 3").value, 5);
  assert.equal(evaluateExpression("2^10").value, 1024);
  assert.equal(evaluateExpression("17 % 5").value, 2);
  assert.equal(evaluateExpression("-5 + 3").value, -2);
});

test("calculator handles functions and constants", () => {
  assert.equal(evaluateExpression("sqrt(144)").value, 12);
  assert.equal(evaluateExpression("sqrt(2) * sqrt(2)").value, 2);
  assert.equal(evaluateExpression("abs(0 - 7)").value, 7);
  assert.equal(evaluateExpression("log(100)").value, 2);
  assert.equal(evaluateExpression("ln(e)").value, 1);
  assert.ok(Math.abs(evaluateExpression("pi").value - Math.PI) < 1e-9);
});

test("calculator rejects division by zero and bad input", () => {
  assert.equal(evaluateExpression("1 / 0").ok, false);
  assert.equal(evaluateExpression("1 % 0").ok, false);
  assert.equal(evaluateExpression("(2 + 3").ok, false);
  assert.equal(evaluateExpression("2 + foo").ok, false);
  assert.equal(evaluateExpression("").ok, false);
  assert.equal(evaluateExpression("2; rm -rf /").ok, false);
});

test("calculator never uses eval", () => {
  const src = readFileSync(join(REPO_ROOT, "src", "lumen.js"), "utf8");
  assert.ok(!/\beval\s*\(/.test(src), "no eval(");
  assert.ok(!/new\s+Function\s*\(/.test(src), "no new Function(");
});

// ---------------------------------------------------------------------------
// Expression extraction
// ---------------------------------------------------------------------------
test("extractExpression finds expressions in sentences", () => {
  assert.equal(extractExpression("what is 2 + 3 * 4?"), "2 + 3 * 4");
  assert.equal(extractExpression("calculate (12 + 8) * 3"), "(12 + 8) * 3");
  assert.equal(extractExpression("2 plus 3"), "2 + 3");
  assert.equal(extractExpression("sqrt(144) please"), "sqrt(144)");
});

test("extractExpression does not mistake dates for math", () => {
  assert.equal(extractExpression("what happened on 2026-11-24?"), null);
  assert.equal(extractExpression("the meeting is 11-24-2026"), null);
});

test("extractExpression ignores non-math messages", () => {
  assert.equal(extractExpression("tell me about the four models"), null);
  assert.equal(extractExpression("FeDSP was accepted on November 23, 2026"), null);
});

test("extractPercentOf handles percent-of", () => {
  const p = extractPercentOf("what is 15% of 200?");
  assert.deepEqual(p, { percent: 15, base: 200 });
  assert.equal(extractPercentOf("no percent here"), null);
});

// ---------------------------------------------------------------------------
// Responders / answers
// ---------------------------------------------------------------------------
test("ORACLE answers percent-of and arithmetic", () => {
  const a = answer("what is 15% of 200?");
  assert.equal(a.model, "ORACLE");
  assert.match(a.text, /30/);
  const b = answer("calculate 2^10");
  assert.equal(b.model, "ORACLE");
  assert.match(b.text, /1024/);
});

test("VAST answers cite knowledge sources", () => {
  const a = answer("tell me about the four models of Arantes");
  assert.equal(a.model, "VAST");
  assert.ok(a.sources.includes("lumen-models"));
  assert.match(a.text, /NOVA/);
});

test("NOVA gives a short answer", () => {
  const a = answer("quick summary of the projects");
  assert.equal(a.model, "NOVA");
  assert.ok(a.text.length < 800);
});

test("HALO states the demo boundary", () => {
  const a = answer("analyze this photo");
  assert.equal(a.model, "HALO");
  assert.match(a.text, /demo/i);
});

test("LUMEN explains its routing", () => {
  const a = answer("which model would handle my question?");
  assert.equal(a.model, "LUMEN");
  assert.match(a.text, /ORACLE/);
});

test("answer honors a forced model", () => {
  const a = answer("hello", { model: "ORACLE" });
  assert.equal(a.model, "ORACLE");
  assert.match(a.text, /compute/i);
});

test("compareAll returns exactly the four specialists", () => {
  const results = compareAll("what are the four models?");
  assert.equal(results.length, 4);
  assert.deepEqual(results.map((r) => r.model), ["NOVA", "VAST", "ORACLE", "HALO"]);
  for (const r of results) assert.ok(r.text.length > 20, r.model);
});

// ---------------------------------------------------------------------------
// Knowledge base
// ---------------------------------------------------------------------------
test("knowledge search finds relevant facts", () => {
  const hits = searchKnowledge("tell me about FeDSP and the Fe challenge");
  assert.ok(hits.some((f) => f.id === "fedsp"));
});

test("knowledge base contains no private data", () => {
  for (const f of KNOWLEDGE) {
    assert.ok(!/@/.test(f.text), `no email in ${f.id}`);
    assert.ok(!/\(\d{3}\)\s*\d{3}[- ]\d{4}/.test(f.text), `no phone in ${f.id}`);
    assert.ok(!/confirmation|password|secret|api[_-]?key/i.test(f.text), `no credential in ${f.id}`);
  }
});

test("every model has metadata", () => {
  for (const id of ["NOVA", "VAST", "ORACLE", "HALO", "LUMEN"]) {
    assert.ok(MODELS[id].role.length > 5, id);
    assert.ok(MODELS[id].tagline.length > 5, id);
  }
  assert.equal(Object.keys(MODELS).length, 5);
});

// ---------------------------------------------------------------------------
// Repo structure (Kiroween rules)
// ---------------------------------------------------------------------------
test("repo has /.kiro at the root and does not ignore it", () => {
  assert.ok(existsSync(join(REPO_ROOT, ".kiro", "steering", "product.md")));
  assert.ok(existsSync(join(REPO_ROOT, ".kiro", "steering", "tech.md")));
  assert.ok(existsSync(join(REPO_ROOT, ".kiro", "steering", "structure.md")));
  assert.ok(existsSync(join(REPO_ROOT, ".kiro", "specs", "arantes-chat", "requirements.md")));
  assert.ok(existsSync(join(REPO_ROOT, ".kiro", "specs", "arantes-chat", "design.md")));
  assert.ok(existsSync(join(REPO_ROOT, ".kiro", "specs", "arantes-chat", "tasks.md")));
  const gitignore = readFileSync(join(REPO_ROOT, ".gitignore"), "utf8");
  // Only non-comment lines count as ignore rules; the header comment may
  // name .kiro, but no rule may ignore it.
  const rules = gitignore
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
  assert.ok(!rules.some((l) => l.includes("kiro")), ".gitignore must not ignore .kiro");
  assert.ok(!/^\s*\.?kiro\s*$/.test(rules.join("\n")));
});

test("repo has an open-source license and README", () => {
  const license = readFileSync(join(REPO_ROOT, "LICENSE"), "utf8");
  assert.match(license, /MIT License/i);
  assert.ok(existsSync(join(REPO_ROOT, "README.md")));
  assert.ok(existsSync(join(REPO_ROOT, "WRITEUP.md")));
});

test("app files exist and reference each other", () => {
  const html = readFileSync(join(REPO_ROOT, "index.html"), "utf8");
  assert.ok(html.includes('src="app.js"'));
  assert.ok(html.includes('href="styles.css"'));
  assert.ok(html.includes("Demo brain"));
  const appJs = readFileSync(join(REPO_ROOT, "app.js"), "utf8");
  assert.ok(appJs.includes("./src/lumen.js"));
  assert.ok(!/\beval\s*\(/.test(appJs), "no eval in app.js");
});
