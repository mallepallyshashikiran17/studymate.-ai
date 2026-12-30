// StudyMate AI — starter logic.
// This first version works fully in the browser (no API key needed).
// Later we will connect an AI API for smarter summaries and quizzes.

const notesEl = document.getElementById("notes");
const outputEl = document.getElementById("output");

function getSentences() {
  return notesEl.value
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 25);
}

function show(html) {
  outputEl.innerHTML = html;
}

function needNotes() {
  if (getSentences().length === 0) {
    show("<p>Please paste a few lines of notes first, then try again.</p>");
    return true;
  }
  return false;
}

document.getElementById("btn-summary").addEventListener("click", () => {
  if (needNotes()) return;
  const sentences = getSentences();
  // Simple extractive summary: first sentence + longest sentences.
  const ranked = [...sentences].sort((a, b) => b.length - a.length).slice(0, 3);
  const summary = [sentences[0], ...ranked.filter((s) => s !== sentences[0])].join(" ");
  show(`<h3>✂️ Summary</h3><p>${summary}</p>`);
});

document.getElementById("btn-keypoints").addEventListener("click", () => {
  if (needNotes()) return;
  const points = getSentences().slice(0, 6);
  show(`<h3>⭐ Key Points</h3><ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>`);
});

document.getElementById("btn-quiz").addEventListener("click", () => {
  if (needNotes()) return;
  const sentences = getSentences().slice(0, 5);
  const questions = sentences.map(
    (s) => `<li>Explain this idea in your own words: “${s.slice(0, 90)}…”</li>`
  );
  show(`<h3>❓ Quiz Questions</h3><ol>${questions.join("")}</ol>`);
});

document.getElementById("btn-clear").addEventListener("click", () => {
  notesEl.value = "";
  show('<p class="placeholder">Your result will appear here.</p>');
});
