const LEVELS = [
  { id: "consonants", label: "Level 1: Consonants / ព្យញ្ជនៈ" },
  { id: "vowels", label: "Level 2: Dependent Vowels / ស្រៈនិស្ស័យ" },
  { id: "words", label: "Level 3: Simple Words / ពាក្យងាយៗ" },
  { id: "sentences", label: "Level 4: Short Sentences / ល្បះខ្លីៗ" },
  { id: "paragraphs", label: "Level 5: Paragraphs / កថាខណ្ឌ" }
];

const LESSONS = [
  { level:"consonants", category:"CONSONANTS / ព្យញ្ជនៈ:", name:"Group 1 / ព្យញ្ជនៈ វគ្គ១ (ក ដល់ ង)", chars:["ក","ខ","គ","ឃ","ង","ក","ខ","គ","ឃ","ង"] },
  { level:"consonants", category:"CONSONANTS / ព្យញ្ជនៈ:", name:"Group 2 / ព្យញ្ជនៈ វគ្គ២ (ច ដល់ ញ)", chars:["ច","ឆ","ជ","ឈ","ញ","ច","ឆ","ជ","ឈ","ញ"] },
  { level:"consonants", category:"CONSONANTS / ព្យញ្ជនៈ:", name:"Group 3 / ព្យញ្ជនៈ វគ្គ៣ (ដ ដល់ ណ)", chars:["ដ","ឋ","ឌ","ឍ","ណ","ដ","ឋ","ឌ","ឍ","ណ"] },
  { level:"vowels", category:"DEPENDENT VOWELS / ស្រៈនិស្ស័យ:", name:"Basic Vowels / ស្រៈនិស្ស័យ", chars:["ា","ិ","ី","ឹ","ឺ","ុ","ូ","េ","ៃ","ោ"] },
  { level:"vowels", category:"DEPENDENT VOWELS / ស្រៈនិស្ស័យ:", name:"More Vowels / ស្រៈផ្សំ", chars:["ើ","ឿ","ៀ","ោះ","េះ","ុះ","ុំ","ាំ","ះ","់"] },
  { level:"words", category:"SIMPLE WORDS / ពាក្យងាយៗ:", name:"Everyday Words / ពាក្យប្រចាំថ្ងៃ", items:["កក","ខា","គោ","ឃ្លា","ងាយ","ចិត្ត","ដី","បាយ","សាលា","មិត្ត"] },
  { level:"sentences", category:"SHORT SENTENCES / ល្បះខ្លីៗ:", name:"Daily Sentences / ល្បះប្រចាំថ្ងៃ", items:["ខ្ញុំរៀនវាយអក្សរខ្មែរ។","ថ្ងៃនេះអាកាសធាតុល្អ។","កូនទៅសាលារៀន។"] },
  { level:"paragraphs", category:"PARAGRAPHS / កថាខណ្ឌ:", name:"Short Paragraph / កថាខណ្ឌខ្លី", items:["ការហាត់វាយអក្សរខ្មែរជារៀងរាល់ថ្ងៃ ជួយឲ្យអ្នកវាយបានលឿន និងត្រឹមត្រូវជាងមុន។"] }
];

const KB_ROWS = [
  [
    {code:"Backquote",label:"`",normal:"«",shift:"»"},
    {code:"Digit1",label:"1",normal:"១",shift:"!"},
    {code:"Digit2",label:"2",normal:"២",shift:"ៗ"},
    {code:"Digit3",label:"3",normal:"៣",shift:'"'},
    {code:"Digit4",label:"4",normal:"៤",shift:"៛"},
    {code:"Digit5",label:"5",normal:"៥",shift:"%"},
    {code:"Digit6",label:"6",normal:"៦",shift:"៍"},
    {code:"Digit7",label:"7",normal:"៧",shift:"័"},
    {code:"Digit8",label:"8",normal:"៨",shift:"៏"},
    {code:"Digit9",label:"9",normal:"៩",shift:"("},
    {code:"Digit0",label:"0",normal:"០",shift:")"},
    {code:"Minus",label:"-",normal:"ឥ",shift:"៌"},
    {code:"Equal",label:"=",normal:"ឲ",shift:"+"},
    {code:"Backspace",label:"Backspace",fn:true,cls:"w-2"}
  ],
  [
    {code:"Tab",label:"Tab",fn:true,cls:"w-1_5"},
    {code:"KeyQ",label:"Q",normal:"ឆ",shift:"ឈ"},
    {code:"KeyW",label:"W",normal:"ឹ",shift:"ឺ"},
    {code:"KeyE",label:"E",normal:"េ",shift:"ែ"},
    {code:"KeyR",label:"R",normal:"រ",shift:"ឬ"},
    {code:"KeyT",label:"T",normal:"ត",shift:"ទ"},
    {code:"KeyY",label:"Y",normal:"យ",shift:"ួ"},
    {code:"KeyU",label:"U",normal:"ុ",shift:"ូ"},
    {code:"KeyI",label:"I",normal:"ិ",shift:"ី"},
    {code:"KeyO",label:"O",normal:"ោ",shift:"ៅ"},
    {code:"KeyP",label:"P",normal:"ផ",shift:"ភ"},
    {code:"BracketLeft",label:"[",normal:"ៀ",shift:"ឿ"},
    {code:"BracketRight",label:"]",normal:"ឪ",shift:"ឧ"},
    {code:"Backslash",label:"\\",normal:"ឮ",shift:"ឭ"}
  ],
  [
    {code:"CapsLock",label:"Caps Lock",fn:true,cls:"w-1_5"},
    {code:"KeyA",label:"A",normal:"ា",shift:"ាំ"},
    {code:"KeyS",label:"S",normal:"ស",shift:"ៃ"},
    {code:"KeyD",label:"D",normal:"ដ",shift:"ឌ"},
    {code:"KeyF",label:"F",normal:"ថ",shift:"ធ"},
    {code:"KeyG",label:"G",normal:"ង",shift:"អ"},
    {code:"KeyH",label:"H",normal:"ហ",shift:"ះ"},
    {code:"KeyJ",label:"J",normal:"្",shift:"ញ"},
    {code:"KeyK",label:"K",normal:"ក",shift:"គ"},
    {code:"KeyL",label:"L",normal:"ល",shift:"ឡ"},
    {code:"Semicolon",label:";",normal:"ើ",shift:"ោះ"},
    {code:"Quote",label:"'",normal:"់",shift:"៉"},
    {code:"Enter",label:"Enter",fn:true,cls:"w-2_2"}
  ],
  [
    {code:"ShiftLeft",label:"Shift",fn:true,shiftKey:true,cls:"w-2_2"},
    {code:"KeyZ",label:"Z",normal:"ឋ",shift:"ឍ"},
    {code:"KeyX",label:"X",normal:"ខ",shift:"ឃ"},
    {code:"KeyC",label:"C",normal:"ច",shift:"ជ"},
    {code:"KeyV",label:"V",normal:"វ",shift:"េះ"},
    {code:"KeyB",label:"B",normal:"ប",shift:"ព"},
    {code:"KeyN",label:"N",normal:"ន",shift:"ណ"},
    {code:"KeyM",label:"M",normal:"ម",shift:"ំ"},
    {code:"Comma",label:",",normal:"ុំ",shift:"ុះ"},
    {code:"Period",label:".",normal:"។",shift:"៕"},
    {code:"Slash",label:"/",normal:"៊",shift:"?"},
    {code:"ShiftRight",label:"Shift",fn:true,shiftKey:true,cls:"w-2_2"}
  ],
  [
    {code:"ControlLeft",label:"Ctrl",fn:true,cls:"w-1_5"},
    {code:"AltLeft",label:"Alt",fn:true,cls:"w-1_5"},
    {code:"Space",label:"Space",fn:true,cls:"space"},
    {code:"AltRight",label:"Alt",fn:true,cls:"w-1_5"},
    {code:"ControlRight",label:"Ctrl",fn:true,cls:"w-1_5"}
  ]
];

const THEMES = {
  aurora:{name:"Aurora",bg:"#101827",accent:"#0284c7",rgb:"2,132,199",a:"rgba(56,189,248,.20)",b:"rgba(167,139,250,.15)",c:"rgba(45,212,191,.12)",d:"rgba(34,197,94,.09)"},
  cyberpunk:{name:"Cyberpunk",bg:"#100d20",accent:"#9333ea",rgb:"147,51,234",a:"rgba(124,58,237,.22)",b:"rgba(255,60,172,.16)",c:"rgba(0,212,255,.13)",d:"rgba(147,51,234,.10)"},
  emerald:{name:"Emerald",bg:"#101d1b",accent:"#10b981",rgb:"16,185,129",a:"rgba(16,185,129,.20)",b:"rgba(110,231,183,.15)",c:"rgba(20,184,166,.14)",d:"rgba(34,197,94,.09)"},
  ocean:{name:"Ocean",bg:"#0b1728",accent:"#0284c7",rgb:"2,132,199",a:"rgba(18,97,160,.23)",b:"rgba(56,217,230,.15)",c:"rgba(96,165,250,.15)",d:"rgba(14,116,144,.10)"},
  sunset:{name:"Sunset",bg:"#191322",accent:"#f97316",rgb:"249,115,22",a:"rgba(255,145,77,.18)",b:"rgba(255,92,147,.16)",c:"rgba(155,107,255,.15)",d:"rgba(249,115,22,.09)"}
};
const THEME_ORDER = Object.keys(THEMES);

let currentTheme = "aurora";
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
let surpriseThemeOn = true;
let ambientMotionOn = true;
let particles = [];
let animationFrame = null;

const $ = id => document.getElementById(id);
const kbEl = $("kb");
const promptEl = $("promptBox");
const keyEls = new Map();
const keyGlyphEls = new Map();

function safeReadProgress() {
  try { return JSON.parse(localStorage.getItem("tkh") || '{"best":0,"accs":[],"done":0,"badges":[]}'); }
  catch { return {best:0,accs:[],done:0,badges:[]}; }
}
function safeWrite(key,value) {
  try { localStorage.setItem(key,value); } catch (err) { console.warn("Storage unavailable",err); }
}
function applyTheme(themeId) {
  const theme = THEMES[themeId] || THEMES.aurora;
  currentTheme = THEMES[themeId] ? themeId : "aurora";
  const root = document.documentElement;
  root.style.setProperty("--bg",theme.bg);
  root.style.setProperty("--accent",theme.accent);
  root.style.setProperty("--accent-rgb",theme.rgb);
  root.style.setProperty("--glow-a",theme.a);
  root.style.setProperty("--glow-b",theme.b);
  root.style.setProperty("--glow-c",theme.c);
  root.style.setProperty("--glow-d",theme.d);
  $("themeBtn").textContent = `✦ Theme: ${theme.name}`;
  document.querySelectorAll(".theme-choice").forEach(btn => btn.classList.toggle("selected",btn.dataset.theme===currentTheme));
  safeWrite("tkh-theme",currentTheme);
}
function cycleTheme() {
  const next = (THEME_ORDER.indexOf(currentTheme)+1)%THEME_ORDER.length;
  applyTheme(THEME_ORDER[next]);
}
function initTheme() {
  let saved = "aurora";
  try { saved = localStorage.getItem("tkh-theme") || "aurora"; } catch {}
  applyTheme(THEMES[saved] ? saved : "aurora");
}
function normalizeKhmer(str) { return (str || "").normalize("NFC"); }
function isKhmerChar(ch) { return /[\u1780-\u17FF]/u.test(ch || ""); }
function formatKeyGlyph(ch) {
  if (!ch) return "";
  const normalized = normalizeKhmer(ch);
  return /[\u17B6-\u17D3]/u.test(normalized) ? `◌${normalized}` : normalized;
}
function buildSequence(lesson) {
  if (Array.isArray(lesson.chars)) return [...lesson.chars];
  return Array.from(lesson.items.join(" "));
}
function playTone(freq, duration=.07, volume=.055, type="sine") {
  if (!soundOn) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state==="suspended") audioCtx.resume();
    const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
    osc.type=type; osc.frequency.value=freq;
    gain.gain.setValueAtTime(volume,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime+duration);
  } catch {}
}
function playClick(ok=true) { playTone(ok?620:230,.055,.045,ok?"sine":"triangle"); }
function focusTypingArea() {
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  promptEl.focus({preventScroll:true});
}
function findTargetCode(ch) {
  if (ch===" ") return "Space";
  const target=normalizeKhmer(ch);
  for (const row of KB_ROWS) for (const key of row) {
    if (key.fn) continue;
    if (normalizeKhmer(key.normal)===target || normalizeKhmer(key.shift)===target) return key.code;
  }
  return null;
}
function buildKeyboardOnce() {
  kbEl.innerHTML=""; keyEls.clear(); keyGlyphEls.clear();
  KB_ROWS.forEach(row => {
    const rowEl=document.createElement("div"); rowEl.className="kb-row";
    row.forEach(key => {
      const btn=document.createElement("button");
      btn.type="button"; btn.className=`key ${key.cls||""} ${key.fn?"fn":""}`; btn.dataset.code=key.code;
      if (key.fn) btn.textContent=key.label;
      else {
        const latin=document.createElement("span"); latin.className="latin"; latin.textContent=key.label;
        const khmer=document.createElement("span"); khmer.className="khmer"; khmer.textContent=formatKeyGlyph(key.normal);
        btn.append(latin,khmer); keyGlyphEls.set(key.code,{keyData:key,glyphEl:khmer});
      }
      btn.addEventListener("click",()=>{
        if (key.shiftKey) { isShiftLatched=!isShiftLatched; updateKeyboardState(); focusTypingArea(); return; }
        if (key.code==="Space") { handleChar(" "); focusTypingArea(); return; }
        if (!key.fn) {
          const char=(isShiftHeld||isShiftLatched)?key.shift:key.normal;
          handleChar(char);
          if (isShiftLatched) { isShiftLatched=false; updateKeyboardState(); }
          focusTypingArea();
        }
      });
      keyEls.set(key.code,btn); rowEl.appendChild(btn);
    });
    kbEl.appendChild(rowEl);
  });
  updateKeyboardState();
}
function updateKeyboardState() {
  const targetCode=findTargetCode(sequence[index]);
  const shiftActive=Boolean(isShiftHeld||isShiftLatched);
  keyEls.forEach((btn,code)=>{
    btn.classList.toggle("target",code===targetCode);
    btn.classList.toggle("shift-active",(code==="ShiftLeft"||code==="ShiftRight")&&shiftActive);
  });
  keyGlyphEls.forEach(({keyData,glyphEl})=>{
    glyphEl.textContent=formatKeyGlyph(shiftActive?keyData.shift:keyData.normal);
  });
}
function renderPrompt() {
  promptEl.innerHTML="";
  sequence.forEach((char,i)=>{
    const span=document.createElement("span"); span.className="char-item";
    if (char===" ") { span.classList.add("space-char"); span.textContent="·"; }
    else span.textContent=formatKeyGlyph(char);
    if (i<index) span.classList.add("done");
    else if (i===index) span.classList.add(wrongIndices.has(i)?"wrong":"current");
    promptEl.appendChild(span);
  });
}
function formatTime(seconds) {
  return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}`;
}
function getWpm() {
  const mins=Math.max(elapsedSec/60,1/60);
  return elapsedSec>0?Math.round((correctTyped/5)/mins):0;
}
function getAccuracy() { return totalTyped>0?Math.round(correctTyped/totalTyped*100):100; }
function updateStats() {
  $("wpm").textContent=getWpm();
  $("accuracy").textContent=`${getAccuracy()}%`;
  $("timer").textContent=formatTime(elapsedSec);
}
function startTimerIfNeeded() {
  if (timerId) return;
  startTime=Date.now()-elapsedSec*1000;
  timerId=setInterval(()=>{
    elapsedSec=Math.floor((Date.now()-startTime)/1000);
    updateStats();
  },400);
}
function stopTimer() { if(timerId) clearInterval(timerId); timerId=null; }
function spawnParticles(x,y,count=34) {
  const color=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#38bdf8";
  for(let i=0;i<count;i++) {
    const angle=Math.random()*Math.PI*2, speed=1+Math.random()*3;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-1,life:1,size:2+Math.random()*3,color});
  }
  if(!animationFrame) animateParticles();
}
function animateParticles() {
  const canvas=$("effectsCanvas"), ctx=canvas.getContext("2d");
  const dpr=Math.min(window.devicePixelRatio||1,2);
  if(canvas.width!==Math.round(innerWidth*dpr)||canvas.height!==Math.round(innerHeight*dpr)) {
    canvas.width=Math.round(innerWidth*dpr); canvas.height=Math.round(innerHeight*dpr);
    canvas.style.width=`${innerWidth}px`; canvas.style.height=`${innerHeight}px`;
  }
  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,innerWidth,innerHeight);
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=.025; p.life-=.018;
    ctx.globalAlpha=Math.max(0,p.life); ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.size*p.life,0,Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha=1;
  if(particles.length) animationFrame=requestAnimationFrame(animateParticles);
  else { cancelAnimationFrame(animationFrame); animationFrame=null; ctx.clearRect(0,0,innerWidth,innerHeight); }
}
function handleChar(char) {
  if (!char || isLessonFinished || index>=sequence.length) return;
  startTimerIfNeeded(); totalTyped++;
  const expected=normalizeKhmer(sequence[index]), actual=normalizeKhmer(char);
  if(actual===expected) {
    correctTyped++; wrongIndices.delete(index); index++; playClick(true);
    if(index>=sequence.length) {
      stopTimer(); elapsedSec=Math.max(1,Math.floor((Date.now()-startTime)/1000));
      updateStats(); renderPrompt(); updateKeyboardState();
      const wpm=getWpm(), acc=getAccuracy();
      saveResult(wpm,acc); isLessonFinished=true;
      showCompletionModal(wpm,acc,formatTime(elapsedSec));
      spawnParticles(innerWidth/2,innerHeight/2,100);
      return;
    }
  } else { wrongIndices.add(index); playClick(false); }
  updateStats(); renderPrompt(); updateKeyboardState();
}
function syncLessonsForLevel(levelId,selectedIdx=null) {
  const select=$("lessonSelect");
  const filtered=LESSONS.map((lesson,idx)=>({...lesson,idx})).filter(lesson=>lesson.level===levelId);
  select.innerHTML=filtered.map(lesson=>`<option value="${lesson.idx}">${lesson.name}</option>`).join("");
  const target=selectedIdx!==null?selectedIdx:(filtered[0]?.idx??0);
  select.value=String(target); return target;
}
function initLevels() {
  $("levelSelect").innerHTML=LEVELS.map(level=>`<option value="${level.id}">${level.label}</option>`).join("");
  $("levelSelect").addEventListener("change",()=>{
    loadLesson(syncLessonsForLevel($("levelSelect").value)); focusTypingArea();
  });
  $("lessonSelect").addEventListener("change",()=>{loadLesson(Number($("lessonSelect").value));focusTypingArea();});
}
function loadLesson(idx) {
  currentLessonIdx=(idx+LESSONS.length)%LESSONS.length;
  const lesson=LESSONS[currentLessonIdx];
  $("levelSelect").value=lesson.level;
  syncLessonsForLevel(lesson.level,currentLessonIdx);
  $("catLabel").textContent=lesson.category;
  $("lessonLabel").textContent=lesson.name;
  sequence=buildSequence(lesson); index=0; wrongIndices.clear();
  correctTyped=0; totalTyped=0; elapsedSec=0; startTime=null;
  isShiftHeld=false; isShiftLatched=false; isLessonFinished=false;
  stopTimer(); updateStats(); renderPrompt(); updateKeyboardState();
}
function shuffleLesson() {
  for(let i=sequence.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1)); [sequence[i],sequence[j]]=[sequence[j],sequence[i]];
  }
  index=0; wrongIndices.clear(); correctTyped=0; totalTyped=0; elapsedSec=0; startTime=null;
  isLessonFinished=false; stopTimer(); updateStats(); renderPrompt(); updateKeyboardState(); focusTypingArea();
}
function nextLesson() {
  if(surpriseThemeOn) cycleTheme();
  loadLesson(currentLessonIdx+1); focusTypingArea();
}
function saveResult(wpm,acc) {
  const progress=safeReadProgress();
  const newRecord=wpm>progress.best;
  progress.best=Math.max(progress.best||0,wpm);
  progress.accs=Array.isArray(progress.accs)?progress.accs:[];
  progress.badges=Array.isArray(progress.badges)?progress.badges:[];
  progress.accs.push(acc); progress.done=(progress.done||0)+1;
  const unlock=(condition,label)=>{if(condition&&!progress.badges.includes(label))progress.badges.push(label);};
  unlock(progress.done>=1,"First Lesson");
  unlock(wpm>=5,"5 WPM");
  unlock(wpm>=10,"10 WPM");
  unlock(acc===100,"100% Accuracy");
  unlock(newRecord,"Personal Best");
  safeWrite("tkh",JSON.stringify(progress));
  renderProgress();
  return newRecord;
}
function resetProgress() {
  if(!confirm("Reset all TypingKH statistics and achievements on this device?")) return;
  try{localStorage.removeItem("tkh");}catch{}
  renderProgress(); focusTypingArea();
}
function renderProgress() {
  const p=safeReadProgress();
  $("bestwpm").textContent=p.best||0;
  const avg=p.accs?.length?Math.round(p.accs.reduce((a,b)=>a+b,0)/p.accs.length):0;
  $("avgacc").textContent=`${avg}%`;
  $("completed").textContent=p.done||0;
  const badges=$("badges"); badges.innerHTML="";
  (p.badges||[]).forEach(label=>{
    const span=document.createElement("span"); span.className="badge"; span.textContent=label; badges.appendChild(span);
  });
}
function showCompletionModal(wpm,acc,time) {
  $("modalWpm").textContent=wpm; $("modalAcc").textContent=`${acc}%`; $("modalTime").textContent=time;
  const progress=safeReadProgress();
  $("modalSubtitle").textContent=acc===100?"Perfect accuracy! អស្ចារ្យណាស់!":"Great work. Keep building your Khmer typing skills.";
  $("surpriseBonus").textContent=progress.badges.includes("Personal Best")?"✧ New personal best!":"✧ Lesson reward unlocked";
  $("completeModal").classList.remove("hidden");
  $("closeModalBtn").focus();
}
function closeModal() { $("completeModal").classList.add("hidden"); focusTypingArea(); }
function retryLesson() { $("completeModal").classList.add("hidden"); loadLesson(currentLessonIdx); focusTypingArea(); }
function modalNextLesson() { $("completeModal").classList.add("hidden"); nextLesson(); }
function toggleSound() {
  soundOn=!soundOn; $("soundBtn").textContent=soundOn?"♫ Sounds: On":"♫ Sounds: Off";
  $("soundBtn").classList.toggle("on",soundOn); $("soundBtn").setAttribute("aria-pressed",String(soundOn));
  if(soundOn) playTone(760);
  focusTypingArea();
}
function toggleIme() {
  webImeOn=!webImeOn; $("imeBtn").textContent=webImeOn?"⌨ Web IME: On":"⌨ Web IME: Off";
  $("imeBtn").classList.toggle("on",webImeOn); $("imeBtn").setAttribute("aria-pressed",String(webImeOn));
  updateKeyboardState(); focusTypingArea();
}
function openSettings() { $("settingsModal").classList.remove("hidden"); }
function closeSettings() { $("settingsModal").classList.add("hidden"); focusTypingArea(); }
function initSettings() {
  $("themeGrid").addEventListener("click",event=>{
    const choice=event.target.closest("[data-theme]"); if(!choice)return; applyTheme(choice.dataset.theme);
  });
  $("surpriseToggle").checked=surpriseThemeOn;
  $("motionToggle").checked=ambientMotionOn;
  $("surpriseToggle").addEventListener("change",e=>{surpriseThemeOn=e.target.checked;safeWrite("tkh-surprise",String(surpriseThemeOn));});
  $("motionToggle").addEventListener("change",e=>{ambientMotionOn=e.target.checked;document.body.classList.toggle("reduce-motion",!ambientMotionOn);safeWrite("tkh-motion",String(ambientMotionOn));});
}
function initPreferences() {
  try {
    surpriseThemeOn=localStorage.getItem("tkh-surprise")!=="false";
    ambientMotionOn=localStorage.getItem("tkh-motion")!=="false";
  } catch {}
  document.body.classList.toggle("reduce-motion",!ambientMotionOn);
}
function handleKeyDown(event) {
  if(isLessonFinished) {
    if(event.key==="Enter"){event.preventDefault();modalNextLesson();}
    if(event.key==="Escape"){event.preventDefault();closeModal();}
    return;
  }
  if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) return;
  if(event.ctrlKey||event.metaKey||event.altKey) return;
  const keyEl=keyEls.get(event.code); if(keyEl)keyEl.classList.add("pressed");
  if(event.key==="Shift"){isShiftHeld=true;updateKeyboardState();return;}
  if(event.code==="Space"){event.preventDefault();handleChar(" ");return;}
  if(event.key&&event.key.length===1&&isKhmerChar(event.key)){event.preventDefault();handleChar(event.key);return;}
  if(webImeOn) {
    const key=KB_ROWS.flat().find(item=>item.code===event.code&&!item.fn);
    if(key){event.preventDefault();handleChar(event.shiftKey?key.shift:key.normal);return;}
  }
  if(event.key&&event.key.length===1) { event.preventDefault(); handleChar(event.key); }
}
function handleKeyUp(event) {
  const keyEl=keyEls.get(event.code); if(keyEl)keyEl.classList.remove("pressed");
  if(event.key==="Shift"){isShiftHeld=false;updateKeyboardState();}
}
function bindEvents() {
  $("practiceBtn").addEventListener("click",focusTypingArea);
  $("resetStatsBtn").addEventListener("click",resetProgress);
  $("themeBtn").addEventListener("click",cycleTheme);
  $("soundBtn").addEventListener("click",toggleSound);
  $("imeBtn").addEventListener("click",toggleIme);
  $("settingsBtn").addEventListener("click",openSettings);
  $("randomBtn").addEventListener("click",shuffleLesson);
  $("nextBtn").addEventListener("click",nextLesson);
  $("closeModalBtn").addEventListener("click",closeModal);
  $("retryBtn").addEventListener("click",retryLesson);
  $("modalNextBtn").addEventListener("click",modalNextLesson);
  $("closeSettingsBtn").addEventListener("click",closeSettings);
  $("doneSettingsBtn").addEventListener("click",closeSettings);
  $("completeModal").addEventListener("click",e=>{if(e.target===$("completeModal"))closeModal();});
  $("settingsModal").addEventListener("click",e=>{if(e.target===$("settingsModal"))closeSettings();});
  window.addEventListener("keydown",handleKeyDown);
  window.addEventListener("keyup",handleKeyUp);
  window.addEventListener("blur",()=>{isShiftHeld=false;updateKeyboardState();});
  window.addEventListener("resize",()=>{const canvas=$("effectsCanvas");canvas.width=0;});
}
document.addEventListener("DOMContentLoaded",()=>{
  initTheme(); initPreferences(); initSettings(); bindEvents();
  buildKeyboardOnce(); initLevels(); loadLesson(0); renderProgress(); focusTypingArea();
});
