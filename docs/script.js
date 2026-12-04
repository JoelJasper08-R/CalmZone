/* ===== Quote generator ===== */
const quotes = [
  { text: "Peace comes from within. Do not seek it without.", author: "Buddha" },
  { text: "Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure.", author: "Oprah Winfrey" },
  { text: "The quieter you become, the more you can hear.", author: "Ram Dass" },
  { text: "Within you there is a stillness and a sanctuary to which you can retreat at any time.", author: "Hermann Hesse" },
  { text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
  { text: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.", author: "Buddha" },
  { text: "You can't stop the waves, but you can learn to surf.", author: "Jon Kabat-Zinn" },
  { text: "Smile, breathe and go slowly.", author: "Thich Nhat Hanh" },
  { text: "Calm mind brings inner strength and self-confidence.", author: "Dalai Lama" },
  { text: "Nothing can bring you peace but yourself.", author: "Ralph Waldo Emerson" },
  { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
  { text: "Rest is not idleness, and to lie sometimes on the grass under trees is by no means a waste of time.", author: "John Lubbock" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "Be where you are; otherwise you will miss your life.", author: "Buddha" },
  { text: "Muddy water is best cleared by leaving it alone.", author: "Alan Watts" },
  { text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.", author: "Thich Nhat Hanh" },
  { text: "Take a deep breath. It's just a bad day, not a bad life.", author: "Unknown" },
  { text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill" },
  { text: "Meditation is not about stopping thoughts, but recognizing that we are more than our thoughts.", author: "Arianna Huffington" },
  { text: "Slow down and everything you are chasing will come around and catch you.", author: "John De Paola" },
  { text: "Self-care is not selfish. You cannot serve from an empty vessel.", author: "Eleanor Brown" },
  { text: "Each morning we are born again. What we do today is what matters most.", author: "Buddha" },
  { text: "In the midst of movement and chaos, keep stillness inside of you.", author: "Deepak Chopra" },
  { text: "Gratitude turns what we have into enough.", author: "Aesop" },
  { text: "Walk as if you are kissing the Earth with your feet.", author: "Thich Nhat Hanh" }
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
let lastIndex = -1;

function showNewQuote() {
  let index;
  do { index = Math.floor(Math.random() * quotes.length); }
  while (index === lastIndex);          // never repeat the same quote twice in a row
  lastIndex = index;

  quoteText.classList.add("fade");
  quoteAuthor.classList.add("fade");
  setTimeout(() => {
    quoteText.textContent = "“" + quotes[index].text + "”";
    quoteAuthor.textContent = "— " + quotes[index].author;
    quoteText.classList.remove("fade");
    quoteAuthor.classList.remove("fade");
  }, 300);
}
if (newQuoteBtn) newQuoteBtn.addEventListener("click", showNewQuote);

/* ===== Breathing text (Breathe in / Breathe out) ===== */
const breathText = document.getElementById("breathText");
if (breathText) {
  let inhale = true;
  setInterval(() => {
    inhale = !inhale;
    breathText.textContent = inhale ? "Breathe in" : "Breathe out";
  }, 4000);
  breathText.textContent = "Breathe in";
}

/* ===== Registration form ===== */
const form = document.getElementById("registerForm");
if (form) {
  const setError = (id, msg) => { document.getElementById(id).textContent = msg; };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const goal = document.getElementById("goal").value;
    const agree = document.getElementById("agree").checked;
    const successMsg = document.getElementById("successMsg");
    let valid = true;

    ["nameError", "emailError", "passwordError", "agreeError"].forEach(id => setError(id, ""));
    successMsg.hidden = true;

    if (name.length < 3) { setError("nameError", "Please enter your full name (at least 3 letters)."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("emailError", "Please enter a valid email address."); valid = false; }
    if (password.length < 6) { setError("passwordError", "Password must be at least 6 characters."); valid = false; }
    if (!agree) { setError("agreeError", "Please tick the box to continue."); valid = false; }
    if (!valid) return;

    // Demo only: saves to the browser, not a real server (never store real passwords like this)
    localStorage.setItem("calmzoneUser", JSON.stringify({ name, email, goal }));

    successMsg.textContent = "Welcome to CalmZone, " + name.split(" ")[0] + "! 🌸 Your account is ready.";
    successMsg.hidden = false;
    form.reset();
  });
}


/* ===== Meditation music (generated in the browser, so no audio file is needed) ===== */
function makeCalmMusic() {
  const sampleRate = 8000, seconds = 16, n = sampleRate * seconds;
  const notes = [130.81, 196.0, 261.63, 329.63, 392.0];
  const samples = new Int16Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    let v = 0;
    notes.forEach((f, k) => {
      const freq = Math.round(f * seconds) / seconds;           // whole cycles = seamless loop
      const swell = 0.5 + 0.5 * Math.sin(2 * Math.PI * (k + 1) * t / seconds + k);
      v += Math.sin(2 * Math.PI * freq * t) * swell / (k + 1.5);
    });
    samples[i] = Math.max(-1, Math.min(1, v * 0.35)) * 32767;
  }
  // build a WAV file in memory
  const buffer = new ArrayBuffer(44 + n * 2), view = new DataView(buffer);
  const write = (o, s) => [...s].forEach((c, i) => view.setUint8(o + i, c.charCodeAt(0)));
  write(0, "RIFF"); view.setUint32(4, 36 + n * 2, true); write(8, "WAVE"); write(12, "fmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true); write(36, "data"); view.setUint32(40, n * 2, true);
  samples.forEach((s, i) => view.setInt16(44 + i * 2, s, true));
  return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
}
const meditationAudio = document.getElementById("meditationAudio");
if (meditationAudio) meditationAudio.src = makeCalmMusic();

/* ===== Page switching: Home <-> Register (uses #register in the address bar) ===== */
function showPage() {
  const id = location.hash.replace("#", "");
  const onRegister = id === "register";
  document.getElementById("view-home").hidden = onRegister;
  document.getElementById("view-register").hidden = !onRegister;
  document.body.className = onRegister ? "register-page" : "home";
  const target = !onRegister && id && id !== "home" ? document.getElementById(id) : null;
  if (target) target.scrollIntoView({ behavior: "smooth" }); else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showPage);
showPage();
