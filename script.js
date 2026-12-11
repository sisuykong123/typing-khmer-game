const lessons = {
  Consonants: [
    "ក ខ គ ឃ ង",
    "ច ឆ ជ ឈ ញ",
    "ដ ឋ ឌ ឍ ណ",
    "ត ថ ទ ធ ន",
    "ប ផ ព ភ ម",
    "យ រ ល វ",
    "ស ហ ឡ អ",
  ],
  Words: ["អ្នកបានទៅរៀន", "សាលា គ្រូ សិស្ស", "កម្ពុជា ភ្នំពេញ"],
  Sentences: [
    "ស្រលាញ់កម្ពុជា",
    "សាលារៀនបង្រៀនអក្សរខ្មែរ",
    "ភ្នំពេញគឺជារាជធានីកម្ពុជា",
  ],
};
let level = "Consonants",
  lessonIdx = 0,
  target = "",
  pos = 0,
  correct = 0,
  total = 0,
  started = false,
  timer = null,
  startTime = 0;
const inp = document.getElementById("inp"),
  tb = document.getElementById("textbox");
function initLevels() {
  const s = document.getElementById("level");
  Object.keys(lessons).forEach((k) => {
    const o = document.createElement("option");
    o.value = k;
    o.textContent = k;
    s.appendChild(o);
  });
  loadLessons();
}
function loadLessons() {
  level = document.getElementById("level").value;
  const s = document.getElementById("lesson");
  s.innerHTML = "";
  lessons[level].forEach((t, i) => {
    const o = document.createElement("option");
    o.value = i;
    o.textContent = "Lesson " + (i + 1);
    s.appendChild(o);
  });
  lessonIdx = 0;
  loadLesson();
}
function loadLesson() {
  lessonIdx = +document.getElementById("lesson").value;
  target = lessons[level][lessonIdx];
  pos = 0;
  correct = 0;
  total = 0;
  started = false;
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  document.getElementById("result").classList.add("hidden");
  render();
  updateStats();
}
function nextLesson() {
  const s = document.getElementById("lesson");
  if (lessonIdx + 1 < s.options.length) {
    s.value = lessonIdx + 1;
    loadLesson();
  }
}
function randomLesson() {
  const levels = Object.keys(lessons);
  level = levels[Math.floor(Math.random() * levels.length)];
  document.getElementById("level").value = level;
  loadLessons();
  document.getElementById("lesson").value = Math.floor(
    Math.random() * lessons[level].length,
  );
  loadLesson();
}
function render() {
  let html = "";
  for (let i = 0; i < target.length; i++) {
    const c = target[i];
    if (i < pos) html += `<span class="correct">${c}</span>`;
    else if (i === pos) html += `<span class="current">${c}</span>`;
    else html += `<span class="pending">${c}</span>`;
  }
  tb.innerHTML = html;
}
function start() {
  loadLesson();
  inp.focus();
}
function reset() {
  loadLesson();
}
function updateStats() {
  const elapsed = started ? (Date.now() - startTime) / 1000 : 0;
  const wpm = elapsed > 0 ? Math.round(correct / 5 / (elapsed / 60)) : 0;
  const acc = total > 0 ? Math.round((correct / total) * 100) : 100;
  document.getElementById("wpm").textContent = wpm;
  document.getElementById("acc").textContent = acc + "%";
  document.getElementById("time").textContent = formatTime(elapsed);
  document.getElementById("prog").textContent = target.length
    ? Math.round((pos / target.length) * 100) + "%"
    : "0%";
}
function formatTime(s) {
  const m = Math.floor(s / 60);
  return m + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}
tb.addEventListener("click", () => inp.focus());
document.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    if (pos > 0) {
      pos--;
      correct = Math.max(0, correct - 1);
      total = Math.max(0, total - 1);
    }
    render();
    updateStats();
    e.preventDefault();
  }
});
inp.addEventListener("input", (e) => {
  if (!target || pos >= target.length) return;
  const v = inp.value;
  inp.value = "";
  if (!v) return;
  const ch = v[v.length - 1];
  if (!started) {
    started = true;
    startTime = Date.now();
    timer = setInterval(updateStats, 200);
  }
  total++;
  if (ch === target[pos]) {
    correct++;
    pos++;
  }
  render();
  updateStats();
  if (pos >= target.length) {
    clearInterval(timer);
    timer = null;
    showResult();
  }
});
function showResult() {
  const elapsed = (Date.now() - startTime) / 1000;
  const wpm = elapsed > 0 ? Math.round(correct / 5 / (elapsed / 60)) : 0;
  const acc = total > 0 ? Math.round((correct / total) * 100) : 100;
  document.getElementById("rwpm").textContent = wpm;
  document.getElementById("racc").textContent = acc + "%";
  document.getElementById("rtime").textContent = Math.round(elapsed) + "s";
  document.getElementById("result").classList.remove("hidden");
  saveProgress(wpm, acc);
}
function saveProgress(wpm, acc) {
  const p = JSON.parse(
    localStorage.getItem("tkh") || '{"best":0,"accs":[],"done":0,"badges":[]}',
  );
  if (wpm > p.best) p.best = wpm;
  p.accs.push(acc);
  p.done++;
  if (p.done >= 1 && !p.badges.includes("First")) p.badges.push("First");
  if (wpm >= 10 && !p.badges.includes("10WPM")) p.badges.push("10WPM");
  if (acc >= 100 && !p.badges.includes("100%")) p.badges.push("100%");
  localStorage.setItem("tkh", JSON.stringify(p));
  renderProgress();
}
function renderProgress() {
  const p = JSON.parse(
    localStorage.getItem("tkh") || '{"best":0,"accs":[],"done":0,"badges":[]}',
  );
  document.getElementById("bestwpm").textContent = p.best;
  const avg = p.accs.length
    ? Math.round(p.accs.reduce((a, b) => a + b, 0) / p.accs.length)
    : 0;
  document.getElementById("avgacc").textContent = avg + "%";
  document.getElementById("completed").textContent = p.done;
  const bd = document.getElementById("badges");
  bd.innerHTML = "";
  p.badges.forEach((b) => {
    const d = document.createElement("div");
    d.className = "badge earned";
    d.textContent = b;
    bd.appendChild(d);
  });
}
const kb = document.getElementById("kb");
[...""].forEach((c) => {
  const d = document.createElement("div");
  d.textContent = c;
  kb.appendChild(d);
});
initLevels();
renderProgress();
