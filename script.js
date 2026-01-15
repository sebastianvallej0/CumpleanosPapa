// ====== Personaliza aquí ======
const NOMBRE = "Papá";
const TU_NOMBRE = "Sebas";

const CARTA = `Bueno pa quiero empezar deseandote un feliz feliz cumpleaños
que siempre nos acomañes en las buenas y las malas.
que sigas siendo ese buen ejemplo a seguir para mi y para la Gabi.
pasan los años super rapido y a veces nos olvidamos de los buenos momentos.
sigue siendo esa maravillosa y generosa persona, te quiero mucho papá.
espero te guste este regalo virtual jeje FELIZ CUMPLEAÑOS.`;
// =============================

// Preguntas
const QUESTIONS = [
  { q: "¿Cuántas cuerdas tiene una guitarra normal?", options: ["4", "6", "10", "12"], answer: 1 },
  { q: "¿Con qué se tocan las cuerdas para que suenen?", options: ["Con la mano o púa", "Con una cuchara", "Con un lápiz", "Con una moneda pegada"], answer: 0 },
  { q: "En música, ¿qué significa “ritmo”?", options: ["La velocidad del internet", "El orden de los colores", "El patrón de golpes/tiempos", "La marca del instrumento"], answer: 2 },
  { q: "¿Cuál de estos es un instrumento de cuerda?", options: ["Violín", "Trompeta", "Batería", "Flauta"], answer: 0 },
  { q: "¿Cuál instrumento suele tener teclas blancas y negras?", options: ["Guitarra", "Piano", "Saxofón", "Maracas"], answer: 1 },
  { q: "Si una canción te hace “tararear”, ¿qué estás haciendo?", options: ["Bailando", "Cantando suave sin letra clara", "Aplaudiendo", "Afinando una guitarra"], answer: 1 }
];

// ===== DOM =====
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const feedbackEl = document.getElementById("feedback");
const counterEl = document.getElementById("counter");
const scoreEl = document.getElementById("score");
const barFillEl = document.getElementById("barFill");

const winEl = document.getElementById("win");
const finalTextEl = document.getElementById("finalText");
const openLetterBtn = document.getElementById("openLetter");
const playAgainBtn = document.getElementById("playAgain");

// 🎵 Audio
const bgm = document.getElementById("bgm");
const muteBtn = document.getElementById("muteBtn");
const muteIcon = document.getElementById("muteIcon");

// ✉️ Carta
const letterOverlay = document.getElementById("letterOverlay");
const envelope = document.getElementById("envelope");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const letterText = document.getElementById("letterText");
const letterSign = document.getElementById("letterSign");

// ===== Estado =====
let i = 0;
let score = 0;
let answered = false;

// ================= AUDIO FIX =================

// 🔥 DESBLOQUEO DE AUDIO (CLAVE)
window.addEventListener("pointerdown", () => {
  try {
    bgm.volume = 0.4;
    bgm.play();
  } catch (e) {}
}, { once: true });

// Mute
function setMuted(isMuted){
  bgm.muted = isMuted;
  muteIcon.textContent = isMuted ? "🔇" : "🔊";
  localStorage.setItem("muted", isMuted ? "1" : "0");
}

muteBtn.addEventListener("click", () => {
  setMuted(!bgm.muted);
});

// Restaurar estado mute
setMuted(localStorage.getItem("muted") === "1");

// ================= CARTA =================
function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;");
}

function openLetterOverlay(){
  letterText.innerHTML = `<p class="letterOne">${escapeHtml(CARTA)}</p>`;
  letterSign.textContent = `— Con cariño, ${TU_NOMBRE}`;

  letterOverlay.hidden = false;
  letterOverlay.style.display = "grid";

  envelope.classList.remove("open");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => envelope.classList.add("open"));
  });
}

function closeLetterOverlay(){
  envelope.classList.remove("open");
  setTimeout(() => {
    letterOverlay.hidden = true;
    letterOverlay.style.display = "";
  }, 300);
}

openLetterBtn.addEventListener("click", openLetterOverlay);
closeLetterBtn.addEventListener("click", closeLetterOverlay);
letterOverlay.addEventListener("click", e => {
  if(e.target === letterOverlay) closeLetterOverlay();
});

// ================= QUIZ =================
function setProgress() {
  const pct = Math.round((i / QUESTIONS.length) * 100);
  barFillEl.style.width = pct + "%";
  counterEl.textContent = `Pregunta ${Math.min(i+1, QUESTIONS.length)}/${QUESTIONS.length}`;
  scoreEl.textContent = `Puntos: ${score}`;
}

function renderQuestion() {
  answered = false;
  nextBtn.disabled = true;
  feedbackEl.textContent = "";

  const item = QUESTIONS[i];
  questionEl.textContent = item.q;
  choicesEl.innerHTML = "";

  item.options.forEach((text, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = text;
    btn.onclick = () => selectAnswer(idx, btn);
    choicesEl.appendChild(btn);
  });

  setProgress();
}

function selectAnswer(idx, btn) {
  if (answered) return;
  answered = true;
  nextBtn.disabled = false;

  const item = QUESTIONS[i];
  [...choicesEl.children].forEach((b, j) => {
    if (j === item.answer) b.classList.add("correct");
  });

  if (idx === item.answer) {
    score++;
    btn.classList.add("correct");
    feedbackEl.textContent = "✅ Correcto";
  } else {
    btn.classList.add("wrong");
    feedbackEl.textContent = "❌ Casi 😄";
  }

  scoreEl.textContent = `Puntos: ${score}`;
}

nextBtn.onclick = () => {
  if (!answered) return;
  i++;
  i >= QUESTIONS.length ? finish() : renderQuestion();
};

restartBtn.onclick = reset;

function finish() {
  barFillEl.style.width = "100%";
  finalTextEl.textContent =
    `${NOMBRE}, terminaste el mini quiz 🎸
Tu puntaje fue ${score}/${QUESTIONS.length}.`;

  winEl.classList.remove("hidden");
  startConfetti();

  try { bgm.play(); } catch(e){}
}

playAgainBtn.onclick = () => {
  winEl.classList.add("hidden");
  closeLetterOverlay();
  reset();
  try { bgm.pause(); bgm.currentTime = 0; } catch(e){}
};

function reset() {
  i = 0;
  score = 0;
  answered = false;
  renderQuestion();
}

reset();

// ================= CONFETTI =================
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confetti = [];

function resizeCanvas(){
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
window.onresize = resizeCanvas;

function startConfetti(){
  resizeCanvas();
  confetti = Array.from({length: 160}, () => ({
    x: Math.random()*canvas.width,
    y: -20,
    r: 2 + Math.random()*4,
    vy: 2 + Math.random()*4,
    vx: -1.5 + Math.random()*3,
    a: Math.random()*Math.PI*2,
    va: -0.2 + Math.random()*0.4,
    life: 140
  }));
  requestAnimationFrame(tick);
}

function tick(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confetti.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.a+=p.va; p.life--;
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.a);
    ctx.fillStyle="hsla(160,90%,60%,.9)";
    ctx.fillRect(-p.r,-p.r,p.r*2,p.r*2);
    ctx.restore();
  });
  confetti = confetti.filter(p=>p.life>0);
  if(confetti.length) requestAnimationFrame(tick);
}
