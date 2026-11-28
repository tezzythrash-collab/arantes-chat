// Arantes LUMEN Chat — DOM wiring only. All logic lives in src/lumen.js.
import { MODELS, answer, compareAll } from "./src/lumen.js";

const chatEl = document.getElementById("chat");
const inputEl = document.getElementById("input");
const formEl = document.getElementById("composer-form");
const compareBtn = document.getElementById("compare-btn");
const voiceBtn = document.getElementById("voice-btn");
const voiceNote = document.getElementById("voice-note");
const exportBtn = document.getElementById("export-btn");
const clearBtn = document.getElementById("clear-btn");
const briefingToggle = document.getElementById("briefing-toggle");
const themeToggle = document.getElementById("theme-toggle");
const spookyWord = document.getElementById("spooky-word");

const HISTORY_KEY = "arantes-lumen-chat-v1";
let selectedModel = "AUTO"; // AUTO = LUMEN routes; or NOVA/VAST/ORACLE/HALO
let briefing = false;
let history = loadHistory();

// --- Briefing formatter: bottom line, facts, open items. -------------------
function formatBriefing(text) {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length === 0) return text;
  const bottom = sentences[0];
  const rest = sentences.slice(1);
  const facts = rest.length
    ? `\nFACTS:\n${rest.map((s) => `• ${s}`).join("\n")}`
    : "";
  return `BOTTOM LINE: ${bottom}${facts}\nOPEN ITEMS:\n• Ask a follow-up, or press "Compare all four".`;
}

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function addMessage(who, text, meta = "", cls = "") {
  const div = document.createElement("div");
  div.className = `msg ${cls}`.trim();
  div.innerHTML =
    `<span class="who">${esc(who)}</span>` +
    `<span class="body">${esc(text)}</span>` +
    (meta ? `<span class="meta">${esc(meta)}</span>` : "");
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
  return div;
}

function saveHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-50)));
  } catch {
    /* storage full or unavailable — the chat still works */
  }
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function renderHistory() {
  chatEl.innerHTML = "";
  if (history.length === 0) {
    addMessage(
      "LUMEN",
      "Welcome. I am Arantes LUMEN — one intelligence, four specialist models.\n\n" +
        "• NOVA is fast — summaries, status, quick tasks.\n" +
        "• VAST is deep — research, history, evidence.\n" +
        "• ORACLE computes — try \"what is 15% of 200\".\n" +
        "• HALO senses — images, audio, music.\n\n" +
        "Leave the model on Auto and I will route each message. Or press \"Compare all four\" to see them answer side by side.",
      "Demo brain — runs locally in your browser, no cloud model."
    );
    return;
  }
  for (const m of history) {
    addMessage(m.who, m.text, m.meta || "", m.cls || "");
  }
}

function handleUserMessage(raw) {
  const text = raw.trim();
  if (!text) return;
  addMessage("You", text, "", "user");
  history.push({ who: "You", text, cls: "user" });

  const res = answer(text, selectedModel === "AUTO" ? {} : { model: selectedModel });
  const shown = briefing ? formatBriefing(res.text) : res.text;
  const meta =
    `Routed to ${res.model} · ${MODELS[res.model].role} · confidence ${res.confidence} · ` +
    `why: ${res.reasons.join("; ")}` +
    (res.sources.length ? ` · sources: ${res.sources.join(", ")}` : "");
  addMessage(res.model, shown, meta);
  history.push({ who: res.model, text: shown, meta });
  saveHistory();
}

function handleCompare() {
  const text = inputEl.value.trim() || "What are the four models of ARANTES LUMEN?";
  addMessage("You", text, "compare mode — all four models", "user");
  history.push({ who: "You", text, meta: "compare mode — all four models", cls: "user" });
  const results = compareAll(text);
  for (const res of results) {
    const shown = briefing ? formatBriefing(res.text) : res.text;
    addMessage(
      res.model,
      shown,
      `${MODELS[res.model].role}` +
        (res.sources.length ? ` · sources: ${res.sources.join(", ")}` : ""),
      "compare"
    );
    history.push({ who: res.model, text: shown, meta: MODELS[res.model].role, cls: "compare" });
  }
  saveHistory();
  inputEl.value = "";
  inputEl.focus();
}

// --- Model tabs -------------------------------------------------------------
document.querySelectorAll(".model-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".model-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    selectedModel = tab.dataset.model;
  });
});

// --- Composer ---------------------------------------------------------------
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  handleUserMessage(inputEl.value);
  inputEl.value = "";
  inputEl.focus();
});
compareBtn.addEventListener("click", handleCompare);

briefingToggle.addEventListener("click", () => {
  briefing = !briefing;
  briefingToggle.setAttribute("aria-pressed", String(briefing));
});

themeToggle.addEventListener("click", () => {
  const on = document.body.classList.toggle("spooky");
  themeToggle.setAttribute("aria-pressed", String(on));
  spookyWord.textContent = on ? "🎃 Happy Kiroween." : "";
  document.getElementById("sigil").textContent = on ? "🎃" : "Ω";
});

// --- Voice input (Web Speech API, graceful fallback) ------------------------
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
  voiceBtn.disabled = true;
  voiceBtn.textContent = "🎤 Voice N/A";
  voiceNote.hidden = false;
  voiceNote.textContent = "Voice input is not supported in this browser — typing works everywhere.";
} else {
  const rec = new SpeechRecognition();
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  voiceBtn.addEventListener("click", () => {
    try {
      rec.start();
      voiceBtn.textContent = "🎤 Listening…";
    } catch {
      /* already listening */
    }
  });
  rec.addEventListener("result", (e) => {
    inputEl.value = e.results[0][0].transcript;
    voiceBtn.textContent = "🎤 Speak";
    inputEl.focus();
  });
  rec.addEventListener("end", () => {
    voiceBtn.textContent = "🎤 Speak";
  });
  rec.addEventListener("error", () => {
    voiceBtn.textContent = "🎤 Speak";
    voiceNote.hidden = false;
    voiceNote.textContent = "Voice input did not catch that — try typing the message.";
  });
}

// --- Export + clear ---------------------------------------------------------
exportBtn.addEventListener("click", () => {
  const md = history
    .map((m) => `## ${m.who}\n\n${m.text}\n`)
    .join("\n");
  const blob = new Blob(
    [`# Arantes LUMEN Chat — export\n\n${md}`],
    { type: "text/markdown" }
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "arantes-lumen-chat.md";
  a.click();
  URL.revokeObjectURL(a.href);
});

clearBtn.addEventListener("click", () => {
  history = [];
  saveHistory();
  renderHistory();
});

renderHistory();
inputEl.focus();
