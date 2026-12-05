// BLACKOUT — delete your way to the truth.
// Click words to redact them; the words left standing must form the
// one honest sentence hidden inside each bloated document.
import { DOCUMENTS, wordsOf, standingSentence } from "./puzzles.js";
// The marker is the pen: writing by erasing, one document at a time.

const el = (id) => document.getElementById(id);
const state = {
  round: 0, redacted: new Set(), hinted: new Set(),
  score: 0, hints: 0, wrong: 0, solved: false,
};

function currentWords() { return wordsOf(DOCUMENTS[state.round]); }
function targetCount() { return DOCUMENTS[state.round].solutions[0].split(" ").length; }
function standingCount() { return currentWords().length - state.redacted.size; }

function renderDocument() {
  const doc = el("doc");
  doc.innerHTML = "";
  currentWords().forEach((word, i) => {
    const b = document.createElement("button");
    b.className = "word" + (state.redacted.has(i) ? " redacted" : "")
      + (state.hinted.has(i) ? " hinted" : "");
    b.textContent = word;
    b.setAttribute("aria-label", state.redacted.has(i) ? "redacted word" : word);
    b.onclick = () => toggleWord(i);
    doc.appendChild(b);
    doc.appendChild(document.createTextNode(" "));
  });
  const sentence = standingSentence(currentWords(), state.redacted);
  const truth = el("truth-sentence");
  truth.textContent = sentence ? "“" + sentence + ".”" : "nothing left standing…";
  truth.className = "sentence" + (sentence ? "" : " empty");
  el("keep-count").textContent = standingCount();
  el("keep-target").textContent = targetCount();
  el("score").textContent = state.score;
  el("dots").innerHTML = DOCUMENTS.map((_, i) =>
    `<span class="dot ${i < state.round ? "done" : i === state.round ? "now" : ""}"></span>`
  ).join("");
}

function toggleWord(i) {
  if (state.solved) return;
  state.redacted.has(i) ? state.redacted.delete(i) : state.redacted.add(i);
  setFeedback("", "");
  renderDocument();
}

function setFeedback(text, kind) {
  const f = el("feedback");
  f.textContent = text;
  f.className = "feedback " + kind;
}

function checkTruth() {
  if (state.solved) return;
  const sentence = standingSentence(currentWords(), state.redacted);
  if (DOCUMENTS[state.round].solutions.includes(sentence)) {
    state.solved = true;
    const points = Math.max(40, 100 - 15 * state.hints - 10 * state.wrong);
    state.score += points;
    el("stamp").classList.add("show");
    setFeedback(`Truth recovered. +${points}`, "good");
    el("next").hidden = false;
    el("check").hidden = true;
  } else if (standingCount() !== targetCount()) {
    state.wrong++;
    setFeedback(`Keep exactly ${targetCount()} words standing.`, "bad");
  } else {
    state.wrong++;
    setFeedback("That is not the sentence hiding here.", "bad");
  }
  renderDocument();
}

function useHint() {
  if (state.solved) return;
  const keep = new Set(DOCUMENTS[state.round].solutions[0].split(" "));
  const words = currentWords();
  const candidate = words.findIndex((w, i) =>
    keep.has(w) && (state.redacted.has(i) || !state.hinted.has(i))
    && words.indexOf(w) === i);
  if (candidate < 0) return;
  state.hints++;
  state.redacted.delete(candidate);
  state.hinted.add(candidate);
  setFeedback("One true word, underlined in red. −15", "");
  renderDocument();
}

function resetRound() {
  if (state.solved) return;
  state.redacted.clear();
  setFeedback("", "");
  renderDocument();
}

function startRound(round) {
  state.round = round;
  state.redacted = new Set();
  state.hinted = new Set();
  state.hints = 0; state.wrong = 0; state.solved = false;
  el("file").textContent = DOCUMENTS[round].file;
  el("clue").textContent = DOCUMENTS[round].clue;
  el("stamp").classList.remove("show");
  el("next").hidden = true;
  el("check").hidden = false;
  setFeedback("", "");
  renderDocument();
}

function finishGame() {
  el("play").hidden = true;
  el("final").hidden = false;
  const max = DOCUMENTS.length * 100;
  const grade = state.score >= max - 60 ? "S" : state.score >= max - 180 ? "A"
    : state.score >= max - 320 ? "B" : "C";
  el("grade").textContent = grade;
  el("final-line").textContent =
    `${state.score} of ${max} — every document declassified.`;
}

el("check").onclick = checkTruth;
el("hint").onclick = useHint;
el("reset").onclick = resetRound;
el("next").onclick = () =>
  state.round + 1 < DOCUMENTS.length ? startRound(state.round + 1) : finishGame();
el("again").onclick = () => {
  state.score = 0;
  el("final").hidden = true;
  el("play").hidden = false;
  startRound(0);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "c" || e.key === "C") checkTruth();
  if (e.key === "h" || e.key === "H") useHint();
  if (e.key === "r" || e.key === "R") resetRound();
});

startRound(0);
