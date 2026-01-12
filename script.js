    // ====== Personaliza aquí ======
const NOMBRE = "Papá";          // ejemplo: "Papá", o el nombre de tu papá
const TU_NOMBRE = "Sebas";      // tu nombre

const CARTA = `Bueno pa quiero empezar deseandote un feliz feliz cumpleaños.
que sigas siendo ese buen ejemplo a seguir para mi y para la Gabi.
pasan los años super rapido y a veces nos olvidamos de los buenos momentos.
sigue siendo esa maravillosa y generosa persona, te quiero mucho pa.
espero te guste esta regalo virtual jeje.`;
// =============================

// Preguntas súper básicas (guitarra + música en general)
const QUESTIONS = [
  {
    q: "¿Cuántas cuerdas tiene una guitarra normal?",
    options: ["4", "6", "10", "12"],
    answer: 1
  },
  {
    q: "¿Con qué se tocan las cuerdas para que suenen?",
    options: ["Con la mano o púa", "Con una cuchara", "Con un lápiz", "Con una moneda pegada"],
    answer: 0
  },
  {
    q: "En música, ¿qué significa “ritmo”?",
    options: ["La velocidad del internet", "El orden de los colores", "El patrón de golpes/tiempos", "La marca del instrumento"],
    answer: 2
  },
  {
    q: "¿Cuál de estos es un instrumento de cuerda?",
    options: ["Violín", "Trompeta", "Batería", "Flauta"],
    answer: 0
  },
  {
    q: "¿Cuál instrumento suele tener teclas blancas y negras?",
    options: ["Guitarra", "Piano", "Saxofón", "Maracas"],
    answer: 1
  },
  {
    q: "Si una canción te hace “tararear”, ¿qué estás haciendo?",
    options: ["Bailando", "Cantando suave sin letra clara", "Aplaudiendo", "Afinando una guitarra"],
    answer: 1
  }
];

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
const letterEl = document.getElementById("letter");
const letterTextEl = document.getElementById("letterText");

let i = 0;
let score = 0;
let answered = false;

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
    btn.type = "button";
    btn.textContent = text;
    btn.addEventListener("click", () => selectAnswer(idx, btn));
    choicesEl.appendChild(btn);
  });

  setProgress();
}

function selectAnswer(idx, btn) {
  if (answered) return;
  answered = true;
  nextBtn.disabled = false;

  const item = QUESTIONS[i];
  const all = [...choicesEl.querySelectorAll(".choice")];

  // marcar correcto/incorrecto
  all.forEach((b, j) => {
    if (j === item.answer) b.classList.add("correct");
  });

  if (idx === item.answer) {
    score += 1;
    btn.classList.add("correct");
    feedbackEl.textContent = "✅ Correcto";
  } else {
    btn.classList.add("wrong");
    feedbackEl.textContent = "❌ Casi. Pero está fácil 😄";
  }

  scoreEl.textContent = `Puntos: ${score}`;
}

nextBtn.addEventListener("click", () => {
  if (!answered) return;

  i += 1;
  if (i >= QUESTIONS.length) {
    finish();
  } else {
    renderQuestion();
  }
});

restartBtn.addEventListener("click", reset);

function finish() {
  barFillEl.style.width = "100%";
  counterEl.textContent = `Pregunta ${QUESTIONS.length}/${QUESTIONS.length}`;

  finalTextEl.textContent = `${NOMBRE}, terminaste el mini quiz 🎸
Tu puntaje fue ${score}/${QUESTIONS.length}.`;

  letterTextEl.textContent = CARTA + `\n\n— ${TU_NOMBRE}`;

  winEl.classList.remove("hidden");
  winEl.setAttribute("aria-hidden", "false");
  startConfetti();
}

openLetterBtn.addEventListener("click", () => {
  letterEl.classList.toggle("hidden");
  letterEl.setAttribute("aria-hidden", letterEl.classList.contains("hidden") ? "true" : "false");
});

playAgainBtn.addEventListener("click", () => {
  winEl.classList.add("hidden");
  winEl.setAttribute("aria-hidden", "true");
  letterEl.classList.add("hidden");
  letterEl.setAttribute("aria-hidden", "true");
  reset();
});

function reset() {
  i = 0;
  score = 0;
  answered = false;

  winEl.classList.add("hidden");
  winEl.setAttribute("aria-hidden", "true");
  letterEl.classList.add("hidden");
  letterEl.setAttribute("aria-hidden", "true");

  setProgress();
  renderQuestion();
}

reset();

// ===== Confetti (canvas) =====
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let confetti = [];
let animId = null;

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);

function startConfetti(){
  resizeCanvas();
  confetti = Array.from({length: 170}, () => ({
    x: Math.random()*canvas.width,
    y: -20 - Math.random()*canvas.height,
    r: 2 + Math.random()*4,
    vy: 2 + Math.random()*4,
    vx: -1.5 + Math.random()*3,
    a: Math.random()*Math.PI*2,
    va: -0.2 + Math.random()*0.4,
    life: 120 + Math.random()*120
  }));

  if(animId) cancelAnimationFrame(animId);
  tick();
}

function tick(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  confetti.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;
    p.a += p.va;
    p.life -= 1;

    const hue = (120 + (p.x/canvas.width)*120) % 360; // tonos verdes/azules
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.a);
    ctx.fillStyle = `hsla(${hue}, 90%, 65%, 0.9)`;
    ctx.fillRect(-p.r, -p.r, p.r*2.4, p.r*2.4);
    ctx.restore();
  });

  confetti = confetti.filter(p => p.life > 0 && p.y < canvas.height + 40);

  if(confetti.length > 0){
    animId = requestAnimationFrame(tick);
  }
}
