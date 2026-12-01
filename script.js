/* =========================================================
   CUSTOMIZE HERE
   ========================================================= */
const CONFIG = {
  name: "Sanju",

  // Birthday time. Example: "2026-12-02T00:00:00"
  // এখন খালি রাখা আছে। পরে সময় বসাবে।
  birthday: "2026-12-02T00:00:00+06:00",

  // true = preview mode: কিছুক্ষণ পর নিজে থেকে খুলবে (দেখার জন্য)
  // সময় বসানোর পর false করবে।
 previewMode: false, 

  wish:
`Happy Birthday Sanju! 🎉
তোমার প্রতিটা দিন হোক হাসি আর আনন্দে ভরা।
তোমার সব স্বপ্ন পূরণ হোক।
অনেক ভালোবাসা রইলো। 💕
শুভ জন্মদিন! 🎂`,

  letter:
`প্রিয় Sanju,

তোমার জন্মদিনে অনেক অনেক শুভেচ্ছা! 🎉
তুমি সবসময় এমনই হাসিখুশি থেকো।
তোমার সব স্বপ্ন পূরণ হোক।

অনেক ভালোবাসা রইলো। 💕`
};

/* =========================================================
   Setup
   ========================================================= */
const target = CONFIG.birthday ? new Date(CONFIG.birthday).getTime() : null;
const statusEl = document.getElementById("status");
const countdownEl = document.getElementById("countdown");
const fxEl = document.getElementById("fx");
const pages = Array.from(document.querySelectorAll(".page"));
let current = "lock";
let revealed = false;

document.getElementById("wish").textContent = CONFIG.wish;
document.getElementById("letterText").textContent = CONFIG.letter;

/* =========================================================
   Timer (English labels)
   ========================================================= */
const pad = (n) => String(n).padStart(2, "0");

function renderCountdown(ms) {
  const total = Math.floor(ms / 1000);
  const parts = {
    Days: Math.floor(total / 86400),
    Hours: Math.floor((total % 86400) / 3600),
    Minutes: Math.floor((total % 3600) / 60),
    Seconds: total % 60
  };
  countdownEl.innerHTML = Object.entries(parts)
    .map(([label, value]) => `<div class="timer-box"><span>${pad(value)}</span><small>${label}</small></div>`)
    .join("");
}

/* =========================================================
   Visual effects (transform/opacity only = smooth on phones)
   ========================================================= */
const sparkColors = ["#ff9ad5", "#ffd166", "#7dd3fc", "#b8f2e6", "#fff"];

function burst(count = 50) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 220;
    s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    s.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    s.style.background = sparkColors[i % sparkColors.length];
    fxEl.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
}

function confettiRain(count = 70) {
  for (let i = 0; i < count; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "%";
    c.style.background = sparkColors[i % sparkColors.length];
    c.style.animationDuration = 2.2 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.4 + "s";
    fxEl.appendChild(c);
    setTimeout(() => c.remove(), 4800);
  }
}

const twinklesEl = document.getElementById("twinkles");
for (let i = 0; i < 14; i++) {
  const t = document.createElement("span");
  t.className = "twinkle";
  t.style.left = Math.random() * 100 + "%";
  t.style.top = Math.random() * 100 + "%";
  t.style.animationDelay = Math.random() * 2 + "s";
  twinklesEl.appendChild(t);
}

const balloonsEl = document.getElementById("balloons");
const balloonColors = ["#ff6b9a", "#ffd166", "#7dd3fc", "#b8f2e6", "#c4b5fd", "#fb923c"];
for (let i = 0; i < 9; i++) {
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.left = Math.random() * 92 + "%";
  b.style.background = balloonColors[i % balloonColors.length];
  b.style.animationDuration = 14 + Math.random() * 10 + "s";
  b.style.animationDelay = -Math.random() * 20 + "s";
  balloonsEl.appendChild(b);
}

/* =========================================================
   Page navigation (button based, no side arrows)
   ========================================================= */
function goTo(name) {
  const el = document.getElementById("page-" + name);
  if (!el) return;
  if (!revealed && name !== "lock") return;
  pages.forEach((p) => p.classList.remove("active"));
  el.classList.add("active");
  el.scrollTop = 0;
  current = name;
}

document.querySelectorAll("[data-go]").forEach((btn) =>
  btn.addEventListener("click", () => goTo(btn.dataset.go))
);

/* =========================================================
   Surprise: opens by itself at the birthday time
   ========================================================= */
function unlocked() {
  if (CONFIG.previewMode) return true;
  return target !== null && Date.now() >= target;
}

function reveal() {
  revealed = true;
  statusEl.style.display = "none";
  countdownEl.innerHTML = "";
  burst(60);
  goTo("menu");
}

function tick() {
  if (revealed) return;
  if (unlocked()) {
    clearInterval(timer);
    setTimeout(reveal, CONFIG.previewMode ? 2500 : 0);
    return;
  }
  if (target !== null) renderCountdown(target - Date.now());
}

const timer = setInterval(tick, 1000);
tick();

/* =========================================================
   Candles: one button turns them off, same button turns them on
   All candle groups stay in sync.
   ========================================================= */
document.querySelectorAll(".candles").forEach((group) => {
  const n = Number(group.dataset.count) || 5;
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "candle";
    c.innerHTML = '<div class="flame"></div>';
    group.appendChild(c);
  }
});

let candlesLit = true;

function setCandles(lit) {
  candlesLit = lit;
  document.querySelectorAll(".candle").forEach((c) => c.classList.toggle("out", !lit));
  document.querySelectorAll(".candle-btn").forEach((b) => {
    b.textContent = lit ? "মোমবাতি নিভাও" : "মোমবাতি জ্বালাও";
  });
  if (!lit) {
    confettiRain(70);
    burst(40);
  }
}

document.querySelectorAll(".candle-btn").forEach((btn) =>
  btn.addEventListener("click", () => setCandles(!candlesLit))
);

/* =========================================================
   Music: built-in original tune (Web Audio, no file needed)
   ========================================================= */
const NOTE = {
  C4: 261.63, E4: 329.63, G4: 392.0,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, D6: 1174.66
};

// [note, beats]  — ekta original cheerful tune
const TUNE = [
  ["C5", 1], ["E5", 1], ["G5", 1], ["C6", 1], ["B5", 1], ["G5", 1], ["E5", 1], ["C5", 1],
  ["D5", 1], ["F5", 1], ["A5", 1], ["D6", 1], ["C6", 1], ["A5", 1], ["F5", 1], ["D5", 1],
  ["E5", 2], ["G5", 2], ["C6", 4]
];
const BEAT = 0.3; // seconds per beat

let audioCtx = null;
let master = null;
let musicOn = false;
let loopTimer = null;
const musicBtn = document.getElementById("musicBtn");

function playPass() {
  if (!musicOn) return;
  const start = audioCtx.currentTime + 0.05;
  let t = start;
  TUNE.forEach(([note, beats]) => {
    const d = beats * BEAT;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.value = NOTE[note];
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + d * 0.95);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + d);
    t += d;
  });
  loopTimer = setTimeout(playPass, (t - start) * 1000 - 80);
}

musicBtn.addEventListener("click", () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    master = audioCtx.createGain();
    master.connect(audioCtx.destination);
  }
  if (!musicOn) {
    audioCtx.resume();
    master.gain.setValueAtTime(1, audioCtx.currentTime);
    musicOn = true;
    musicBtn.textContent = "গান বন্ধ করো";
    playPass();
  } else {
    musicOn = false;
    clearTimeout(loopTimer);
    master.gain.setValueAtTime(0, audioCtx.currentTime);
    musicBtn.textContent = "গান বাজাও";
  }
});
