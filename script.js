const LEVELS = [
  { id: "consonants", label: "Level 1: Consonants / ព្យញ្ជនៈ" },
  { id: "vowels", label: "Level 2: Dependent Vowels / ស្រៈនិស្ស័យ" },
  { id: "words", label: "Level 3: Simple Words / ពាក្យងាយៗ" },
  { id: "sentences", label: "Level 4: Short Sentences / ល្បះខ្លីៗ" },
  { id: "paragraphs", label: "Level 5: Paragraphs / កថាខណ្ឌ" }
];

const LESSONS = [
  {
    level: "consonants",
    category: "CONSONANTS / ព្យញ្ជនៈ:",
    name: "Group 1 / ព្យញ្ជនៈ វគ្គ១ (ក ដល់ ង)",
    chars: ["ក", "ខ", "គ", "ឃ", "ង", "ក", "ខ", "គ", "ឃ", "ង"]
  },
  {
    level: "consonants",
    category: "CONSONANTS / ព្យញ្ជនៈ:",
    name: "Group 2 / ព្យញ្ជនៈ វគ្គ២ (ច ដល់ ញ)",
    chars: ["ច", "ឆ", "ជ", "ឈ", "ញ", "ច", "ឆ", "ជ", "ឈ", "ញ"]
  },
  {
    level: "consonants",
    category: "CONSONANTS / ព្យញ្ជនៈ:",
    name: "Group 3 / ព្យញ្ជនៈ វគ្គ៣ (ដ ដល់ ណ)",
    chars: ["ដ", "ឋ", "ឌ", "ឍ", "ណ", "ដ", "ឋ", "ឌ", "ឍ", "ណ"]
  },
  {
    level: "vowels",
    category: "DEPENDENT VOWELS / ស្រៈនិស្ស័យ:",
    name: "Basic Vowels / ស្រៈនិស្ស័យ",
    chars: ["ា", "ិ", "ី", "ឹ", "ឺ", "ុ", "ូ", "េ", "ៃ", "ោ"]
  },
  {
    level: "vowels",
    category: "DEPENDENT VOWELS / ស្រៈនិស្ស័យ:",
    name: "More Vowels / ស្រៈផ្សំ",
    chars: ["ើ", "ឿ", "ៀ", "ោះ", "េះ", "ុះ", "ុំ", "ាំ", "ះ", "់"]
  },
  {
    level: "words",
    category: "SIMPLE WORDS / ពាក្យងាយៗ:",
    name: "Everyday Words / ពាក្យប្រចាំថ្ងៃ",
    items: ["កក", "ខា", "គោ", "ឃ្លា", "ងាយ", "ចិត្ត", "ដី", "បាយ", "សាលា", "មិត្ត"]
  },
  {
    level: "sentences",
    category: "SHORT SENTENCES / ល្បះខ្លីៗ:",
    name: "Daily Sentences / ល្បះប្រចាំថ្ងៃ",
    items: ["ខ្ញុំរៀនវាយអក្សរខ្មែរ។", "ថ្ងៃនេះអាកាសធាតុល្អ។", "កូនទៅសាលារៀន។"]
  },
  {
    level: "paragraphs",
    category: "PARAGRAPHS / កថាខណ្ឌ:",
    name: "Short Paragraph / កថាខណ្ឌខ្លី",
    items: ["ការហាត់វាយអក្សរខ្មែរជារៀងរាល់ថ្ងៃ ជួយឲ្យអ្នកវាយបានលឿន និងត្រឹមត្រូវជាងមុន។"]
  }
];

const KB_ROWS = [
  [
    { code: "Backquote", label: "`", normal: "«", shift: "»" },
    { code: "Digit1", label: "1", normal: "១", shift: "!" },
    { code: "Digit2", label: "2", normal: "២", shift: "ៗ" },
    { code: "Digit3", label: "3", normal: "៣", shift: '"' },
    { code: "Digit4", label: "4", normal: "៤", shift: "៛" },
    { code: "Digit5", label: "5", normal: "៥", shift: "%" },
    { code: "Digit6", label: "6", normal: "៦", shift: "៍" },
    { code: "Digit7", label: "7", normal: "៧", shift: "័" },
    { code: "Digit8", label: "8", normal: "៨", shift: "៏" },
    { code: "Digit9", label: "9", normal: "៩", shift: "(" },
    { code: "Digit0", label: "0", normal: "០", shift: ")" },
    { code: "Minus", label: "-", normal: "ឥ", shift: "៌" },
    { code: "Equal", label: "=", normal: "ឲ", shift: "+" },
    { code: "Backspace", label: "Backspace", short: "⌫", fn: true, cls: "w-2" }
  ],
  [
    { code: "Tab", label: "Tab", short: "⇥", fn: true, cls: "w-1_5" },
    { code: "KeyQ", label: "Q", normal: "ឆ", shift: "ឈ" },
    { code: "KeyW", label: "W", normal: "ឹ", shift: "ឺ" },
    { code: "KeyE", label: "E", normal: "េ", shift: "ែ" },
    { code: "KeyR", label: "R", normal: "រ", shift: "ឬ" },
    { code: "KeyT", label: "T", normal: "ត", shift: "ទ" },
    { code: "KeyY", label: "Y", normal: "យ", shift: "ួ" },
    { code: "KeyU", label: "U", normal: "ុ", shift: "ូ" },
    { code: "KeyI", label: "I", normal: "ិ", shift: "ី" },
    { code: "KeyO", label: "O", normal: "ោ", shift: "ៅ" },
    { code: "KeyP", label: "P", normal: "ផ", shift: "ភ" },
    { code: "BracketLeft", label: "[", normal: "ៀ", shift: "ឿ" },
    { code: "BracketRight", label: "]", normal: "ឪ", shift: "ឧ" },
    { code: "Backslash", label: "\\", normal: "ឮ", shift: "ឭ" }
  ],
  [
    { code: "CapsLock", label: "Caps Lock", short: "Caps", fn: true, cls: "w-1_5" },
    { code: "KeyA", label: "A", normal: "ា", shift: "ាំ" },
    { code: "KeyS", label: "S", normal: "ស", shift: "ៃ" },
    { code: "KeyD", label: "D", normal: "ដ", shift: "ឌ" },
    { code: "KeyF", label: "F", normal: "ថ", shift: "ធ" },
    { code: "KeyG", label: "G", normal: "ង", shift: "អ" },
    { code: "KeyH", label: "H", normal: "ហ", shift: "ះ" },
    { code: "KeyJ", label: "J", normal: "្", shift: "ញ" },
    { code: "KeyK", label: "K", normal: "ក", shift: "គ" },
    { code: "KeyL", label: "L", normal: "ល", shift: "ឡ" },
    { code: "Semicolon", label: ";", normal: "ើ", shift: "ោះ" },
    { code: "Quote", label: "'", normal: "់", shift: "៉" },
    { code: "Enter", label: "Enter", short: "↵", fn: true, cls: "w-2_2" }
  ],
  [
    { code: "ShiftLeft", label: "Shift", short: "⇧", fn: true, shiftKey: true, cls: "w-2_2" },
    { code: "KeyZ", label: "Z", normal: "ឋ", shift: "ឍ" },
    { code: "KeyX", label: "X", normal: "ខ", shift: "ឃ" },
    { code: "KeyC", label: "C", normal: "ច", shift: "ជ" },
    { code: "KeyV", label: "V", normal: "វ", shift: "េះ" },
    { code: "KeyB", label: "B", normal: "ប", shift: "ព" },
    { code: "KeyN", label: "N", normal: "ន", shift: "ណ" },
    { code: "KeyM", label: "M", normal: "ម", shift: "ំ" },
    { code: "Comma", label: ",", normal: "ុំ", shift: "ុះ" },
    { code: "Period", label: ".", normal: "។", shift: "៕" },
    { code: "Slash", label: "/", normal: "៊", shift: "?" },
    { code: "ShiftRight", label: "Shift", short: "⇧", fn: true, shiftKey: true, cls: "w-2_2" }
  ],
  [
    { code: "ControlLeft", label: "Ctrl", fn: true, cls: "w-1_5" },
    { code: "AltLeft", label: "Alt", fn: true, cls: "w-1_5" },
    { code: "Space", label: "Space", fn: true, cls: "space" },
    { code: "AltRight", label: "Alt", fn: true, cls: "w-1_5" },
    { code: "ControlRight", label: "Ctrl", fn: true, cls: "w-1_5" }
  ]
];

let currentLessonIdx = 0;
let sequence = [...LESSONS[0].chars];
let index = 0;
let wrongIndices = new Set();
let correctTyped = 0;
let totalTyped = 0;
let startTime = null;
let elapsedSec = 0;
let timerId = null;
let isShiftHeld = false;
let isShiftLatched = false;
let isLessonFinished = false;
let soundOn = true;
let webImeOn = true;
let audioCtx = null;
let autoNextTimerId = null;
const AUTO_NEXT_SECONDS = 5;
const ACCENTS = ["#0284c7", "#0891b2", "#059669", "#16a34a", "#4f46e5", "#7c3aed", "#9333ea", "#be185d"];

function setAccent(hex) {
  document.documentElement.style.setProperty("--accent", hex);
}

function randomAccent() {
  return ACCENTS[Math.floor(Math.random() * ACCENTS.length)];
}

const kbEl = document.getElementById("kb");
const promptEl = document.getElementById("promptBox");
const keyEls = new Map();
const keyGlyphEls = new Map();

function buildSequence(lesson) {
  if (Array.isArray(lesson.chars)) return [...lesson.chars];
  return lesson.items.join(" ").split("");
}

function focusTypingArea() {
  if (document.activeElement && typeof document.activeElement.blur === "function") {
    document.activeElement.blur();
  }
  promptEl.focus({ preventScroll: true });
}

function normalizeKhmer(str) {
  return (str || "").normalize("NFC");
}

function isKhmerChar(ch) {
  return /[\u1780-\u17FF]/.test(ch);
}

function playClick(ok = true) {
  if (!soundOn) return;
  playTone(ok ? 600 : 250, 0.06, "sine", 0.08);
}

function playToggleSound(on) {
  if (!soundOn) return;
  playTone(on ? 880 : 440, 0.07, "sine", 0.15);
}

function playTone(freq, gainVol, type, duration) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainVol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function toggleSound() {
  soundOn = !soundOn;
  const btn = document.getElementById("soundBtn");
  btn.textContent = soundOn ? "🔊 Sounds: On" : "🔇 Sounds: Off";
  btn.classList.toggle("on", soundOn);
  focusTypingArea();
}

function toggleIme() {
  webImeOn = !webImeOn;
  const btn = document.getElementById("imeBtn");
  btn.textContent = webImeOn ? "⌨️ Web IME: On" : "⌨️ Web IME: Off";
  btn.classList.toggle("on", webImeOn);
  playToggleSound(webImeOn);
  updateKeyboardState();
  focusTypingArea();
}

function findTargetCode(ch) {
  if (ch === " ") return "Space";
  const targetNorm = normalizeKhmer(ch);
  for (const row of KB_ROWS) {
    for (const k of row) {
      if (k.fn) continue;
      if (normalizeKhmer(k.normal) === targetNorm || normalizeKhmer(k.shift) === targetNorm) {
        return k.code;
      }
    }
  }
  return null;
}

function formatKeyGlyph(ch) {
  if (!ch) return "";
  const norm = normalizeKhmer(ch);
  return /[\u17B6-\u17D3]/.test(norm) ? `\u25CC${norm}` : norm;
}

function buildKeyboardOnce() {
  kbEl.innerHTML = "";
  keyEls.clear();
  keyGlyphEls.clear();

  KB_ROWS.forEach((row) => {
    const r = document.createElement("div");
    r.className = "kb-row";

    row.forEach((k) => {
      const btn = document.createElement("div");
      btn.className = `key ${k.cls || ""} ${k.fn ? "fn" : ""}`;
      btn.dataset.code = k.code;

      if (k.fn) {
        if (k.short) {
          const full = document.createElement("span");
          full.className = "fn-full";
          full.textContent = k.label;
          const short = document.createElement("span");
          short.className = "fn-short";
          short.textContent = k.short;
          btn.appendChild(full);
          btn.appendChild(short);
        } else {
          btn.textContent = k.label;
        }
      } else {
        const lat = document.createElement("span");
        lat.className = "latin";
        lat.textContent = k.label;

        const kh = document.createElement("span");
        kh.className = "khmer";
        kh.textContent = formatKeyGlyph(k.normal);

        btn.appendChild(lat);
        btn.appendChild(kh);
        keyGlyphEls.set(k.code, { keyData: k, glyphEl: kh });
      }

      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
      });
      btn.addEventListener("click", () => {
        if (k.shiftKey) {
          isShiftLatched = !isShiftLatched;
          updateKeyboardState();
          focusTypingArea();
          return;
        }
        if (k.code === "Space") {
          handleChar(" ");
          focusTypingArea();
          return;
        }
        if (!k.fn) {
          const useShift = isShiftHeld || isShiftLatched;
          const ch = useShift ? k.shift : k.normal;
          handleChar(ch);
          if (isShiftLatched) {
            isShiftLatched = false;
            isLessonFinished = false;
            updateKeyboardState();
          }
          focusTypingArea();
        }
      });

      keyEls.set(k.code, btn);
      r.appendChild(btn);
    });

    kbEl.appendChild(r);
  });

  updateKeyboardState();
}

function updateKeyboardState() {
  const targetChar = sequence[index];
  const targetCode = findTargetCode(targetChar);
  const shiftActive = Boolean(isShiftHeld || isShiftLatched);

  keyEls.forEach((btn, code) => {
    btn.classList.toggle("target", code === targetCode);
    const isShiftKey = code === "ShiftLeft" || code === "ShiftRight";
    btn.classList.toggle("shift-active", isShiftKey && shiftActive);
  });

  keyGlyphEls.forEach(({ keyData, glyphEl }) => {
    const glyphChar = shiftActive ? keyData.shift : keyData.normal;
    glyphEl.textContent = formatKeyGlyph(glyphChar);
  });
}

function renderPrompt() {
  promptEl.innerHTML = "";
  sequence.forEach((ch, idx) => {
    const span = document.createElement("span");
    span.className = "char-item";
    if (ch === " ") {
      span.classList.add("space-char");
      span.textContent = "·";
    } else {
      span.textContent = formatKeyGlyph(ch);
    }
    if (idx < index) span.classList.add("done");
    else if (idx === index) span.classList.add(wrongIndices.has(idx) ? "wrong" : "current");
    promptEl.appendChild(span);
  });
}

function updateStats() {
  const mins = Math.max(elapsedSec / 60, 1 / 60);
  const wpm = elapsedSec > 0 ? Math.round((correctTyped / 5) / mins) : 0;
  const acc = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
  const m = Math.floor(elapsedSec / 60);
  const s = String(elapsedSec % 60).padStart(2, "0");

  document.getElementById("wpm").textContent = wpm;
  document.getElementById("accuracy").textContent = `${acc}%`;
  document.getElementById("timer").textContent = `${m}:${s}`;
}

function startTimerIfNeeded() {
  if (timerId) return;
  startTime = Date.now() - elapsedSec * 1000;
  timerId = setInterval(() => {
    elapsedSec = Math.floor((Date.now() - startTime) / 1000);
    updateStats();
  }, 500);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function handleChar(ch) {
  if (!ch) return;
  startTimerIfNeeded();
  totalTyped++;

  const expected = normalizeKhmer(sequence[index]);
  const actual = normalizeKhmer(ch);

  if (actual === expected) {
    correctTyped++;
    wrongIndices.delete(index);
    index++;
    playClick(true);
    setAccent(randomAccent());
    spawnParticle(window.innerWidth / 2, window.innerHeight / 2, getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#0284c7");

    if (index >= sequence.length) {
      stopTimer();
      elapsedSec = Math.max(1, Math.floor((Date.now() - startTime) / 1000));
      const mins = Math.max(elapsedSec / 60, 1 / 60);
      const finalWpm = Math.round((correctTyped / 5) / mins);
      const finalAcc = Math.round((correctTyped / Math.max(totalTyped, 1)) * 100);
      updateStats();
      renderPrompt();
      saveResult(finalWpm, finalAcc);
      isLessonFinished = true;
      showCompletionModal(finalWpm, finalAcc, `${Math.floor(elapsedSec / 60)}:${String(elapsedSec % 60).padStart(2, "0")}`);
      return;
    }
  } else {
    wrongIndices.add(index);
    playClick(false);
  }

  updateStats();
  renderPrompt();
  updateKeyboardState();
}

function syncLessonsForLevel(levelId, selectedIdx = null) {
  const lessonSel = document.getElementById("lessonSelect");
  const filtered = LESSONS.map((l, idx) => ({ ...l, idx })).filter(
    (l) => l.level === levelId
  );
  lessonSel.innerHTML = filtered
    .map((l) => `<option value="${l.idx}">${l.name}</option>`)
    .join("");
  const targetIdx = selectedIdx !== null ? selectedIdx : (filtered[0]?.idx ?? 0);
  lessonSel.value = targetIdx;
  return targetIdx;
}

function initLevels() {
  const levelSel = document.getElementById("levelSelect");
  const lessonSel = document.getElementById("lessonSelect");

  levelSel.innerHTML = LEVELS.map(
    (lv) => `<option value="${lv.id}">${lv.label}</option>`
  ).join("");

  levelSel.onchange = () => {
    const nextIdx = syncLessonsForLevel(levelSel.value);
    loadLesson(nextIdx);
    focusTypingArea();
  };

  lessonSel.onchange = () => {
    loadLesson(Number(lessonSel.value));
    focusTypingArea();
  };
}

function loadLesson(idx) {
  currentLessonIdx = (idx + LESSONS.length) % LESSONS.length;
  const l = LESSONS[currentLessonIdx];

  document.getElementById("levelSelect").value = l.level;
  syncLessonsForLevel(l.level, currentLessonIdx);
  document.getElementById("catLabel").textContent = l.category;
  document.getElementById("lessonLabel").textContent = l.name;

  sequence = buildSequence(l);
  index = 0;
  wrongIndices.clear();
  correctTyped = 0;
  totalTyped = 0;
  elapsedSec = 0;
  isShiftHeld = false;
  isShiftLatched = false;
  stopTimer();
  updateStats();
  renderPrompt();
  updateKeyboardState();
}

function shuffleLesson() {
  sequence = [...sequence].sort(() => Math.random() - 0.5);
  index = 0;
  wrongIndices.clear();
  renderPrompt();
  updateKeyboardState();
  focusTypingArea();
}

function nextLesson() {
  loadLesson(currentLessonIdx + 1);
  focusTypingArea();
}

function saveResult(wpm, acc) {
  const p = JSON.parse(
    localStorage.getItem("tkh") || '{"best":0,"accs":[],"done":0,"badges":[]}'
  );
  const isNewRecord = wpm > p.best;
  if (wpm > p.best) p.best = wpm;
  p.accs.push(acc);
  p.done++;
  if (p.done >= 1 && !p.badges.includes("First Lesson")) p.badges.push("First Lesson");
  if (wpm >= 5 && !p.badges.includes("5 WPM")) p.badges.push("5 WPM");
  if (p.done >= 1 && !p.badges.includes("First")) p.badges.push("First");
  if (wpm >= 10 && !p.badges.includes("10WPM")) p.badges.push("10WPM");
  if (acc >= 100 && !p.badges.includes("100%")) p.badges.push("100%");
  localStorage.setItem("tkh", JSON.stringify(p));
  if (isNewRecord) setAccent("#b45309");
  else setAccent(randomAccent());
  renderProgress();
}

function resetProgress() {
  localStorage.removeItem("tkh");
  renderProgress();
  focusTypingArea();
}

function renderProgress() {
  const p = JSON.parse(
    localStorage.getItem("tkh") || '{"best":0,"accs":[],"done":0,"badges":[]}'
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
    d.className = "badge";
    d.textContent = b;
    bd.appendChild(d);
  });
}

const SURPRISES = [
  { medal: "🥳", title: "Lesson Completed!", sub: "Congratulations on finishing the practice session." },
  { medal: "🎉", title: "Amazing Work!", sub: "You made it to the end. Keep the streak going!" },
  { medal: "🏆", title: "You Did It!", sub: "Another lesson down — your Khmer typing is getting sharper." },
  { medal: "🎁", title: "Surprise Gift Unlocked!", sub: "A little reward for your effort. Ready for the next one?" },
  { medal: "⭐", title: "Nice Typing!", sub: "Great rhythm. Let's level up again." }
];

function showCompletionModal(wpm, acc, time) {
  const m = document.getElementById("completeModal");
  document.getElementById("modalWpm").textContent = wpm;
  document.getElementById("modalAcc").textContent = acc + "%";
  document.getElementById("modalTime").textContent = time;

  const surprise = SURPRISES[Math.floor(Math.random() * SURPRISES.length)];
  document.getElementById("modalMedal").textContent = surprise.medal;
  document.getElementById("modalTitle").textContent = surprise.title;
  document.getElementById("modalSubtitle").textContent = surprise.sub;

  m.classList.remove("hidden");
  startAutoNext(AUTO_NEXT_SECONDS);
}

function cancelAutoNext() {
  if (autoNextTimerId !== null) {
    clearInterval(autoNextTimerId);
    autoNextTimerId = null;
  }
  const hint = document.getElementById("autoNextHint");
  if (hint) hint.classList.add("hidden");
  const fill = document.getElementById("autoNextFill");
  if (fill) fill.style.width = "100%";
}

function startAutoNext(seconds = AUTO_NEXT_SECONDS) {
  cancelAutoNext();
  const hint = document.getElementById("autoNextHint");
  const count = document.getElementById("autoNextCount");
  const fill = document.getElementById("autoNextFill");
  if (!hint || !count || !fill) return;

  hint.classList.remove("hidden");
  const totalMs = seconds * 1000;
  const startedAt = Date.now();
  count.textContent = String(seconds);
  fill.style.width = "100%";

  autoNextTimerId = setInterval(() => {
    const remainMs = Math.max(totalMs - (Date.now() - startedAt), 0);
    count.textContent = String(Math.ceil(remainMs / 1000));
    fill.style.width = `${(remainMs / totalMs) * 100}%`;
    if (remainMs <= 0) {
      cancelAutoNext();
      modalNextLesson();
    }
  }, 100);
}

function closeModal() {
  cancelAutoNext();
  document.getElementById("completeModal").classList.add("hidden");
}
function retryLesson() {
  cancelAutoNext();
  isLessonFinished = false;
  closeModal();
  loadLesson(currentLessonIdx);
}
function modalNextLesson() {
  cancelAutoNext();
  isLessonFinished = false;
  closeModal();
  nextLesson();
}

window.addEventListener("keydown", (e) => {
  if (isLessonFinished) {
    if (e.key === "Enter") { e.preventDefault(); modalNextLesson(); }
    if (e.key === "Escape") { e.preventDefault(); closeModal(); }
    return;
  }

  if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (document.activeElement.tagName === "SELECT" && e.key.length === 1) {
    document.activeElement.blur();
  }

  const el = keyEls.get(e.code);
  if (el) el.classList.add("pressed");

  if (e.key === "Shift") {
    if (!isShiftHeld) {
      isShiftHeld = true;
      updateKeyboardState();
    }
    return;
  }

  if (e.code === "Space") {
    e.preventDefault();
    handleChar(" ");
    return;
  }

  if (e.key && e.key.length === 1 && isKhmerChar(e.key)) {
    e.preventDefault();
    handleChar(e.key);
    return;
  }

  if (webImeOn) {
    const found = KB_ROWS.flat().find((k) => k.code === e.code && !k.fn);
    if (found) {
      e.preventDefault();
      handleChar(e.shiftKey ? found.shift : found.normal);
      return;
    }
  }

  if (e.key && e.key.length === 1) {
    e.preventDefault();
    handleChar(e.key);
  }
});

window.addEventListener("keyup", (e) => {
  const el = keyEls.get(e.code);
  if (el) el.classList.remove("pressed");

  if (e.key === "Shift") {
    isShiftHeld = false;
    updateKeyboardState();
  }
});

// Ensure typing area keeps focus when clicking anywhere
document.addEventListener("click", (e) => {
  const isKeyboardButton = e.target.closest(".key");
  const isTypingArea = e.target.closest("#promptBox");
  const isModal = e.target.closest(".modal-card");
  const isSelect = e.target.closest("select");
  const isButton = e.target.closest("button:not(.key)");
  
  // Don't refocus if clicking on modal, selects, or non-keyboard buttons
  if (isModal || isSelect || isButton) return;
  
  // Refocus typing area if not clicking on it or keyboard
  if (!isTypingArea && !isKeyboardButton) {
    focusTypingArea();
  }
});

let particles = [];

function spawnParticle(x, y, color) {
  particles.push({ x, y, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2 - 1, life: 1, color });
}

window.addEventListener("DOMContentLoaded", () => {
  new p5((p) => {
    p.setup = () => {
      const cnv = p.createCanvas(p.windowWidth, p.windowHeight);
      cnv.position(0, 0, "fixed");
      cnv.style("pointer-events", "none");
      cnv.style("z-index", "50");
      p.noStroke();
    };

    p.windowResized = () => {
      p.resizeCanvas(p.windowWidth, p.windowHeight);
    };

    p.draw = () => {
      p.clear();
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.02;
        if (pt.color) p.fill(pt.color);
        else p.fill("#0284c7");
        p.circle(pt.x, pt.y, pt.life * 6);
        if (pt.life <= 0) particles.splice(i, 1);
      }
    };
  });

  buildKeyboardOnce();
  initLevels();
  loadLesson(0);
  renderProgress();
  focusTypingArea();

  // Keep IME working when window regains focus
  window.addEventListener("focus", () => {
    focusTypingArea();
  });
});
