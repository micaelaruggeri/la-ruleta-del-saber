// ==========================================================================
// RULETA DEL SABER - LÓGICA DE LA APLICACIÓN (ARCADE STYLE)
// ==========================================================================

// --- CONFIGURACIÓN E INITIALIZACIÓN DE PREGUNTAS ---
let questions = [];
let activeGamePool = [];
let answeredQuestions = new Set();
let incorrectQuestions = new Set();
let regularQuestions = new Set();
let currentQuestion = null;
let selectedUnitsArray = [];
let currentActiveUnit = null;

// --- ESTADOS DE LA RULETA ---
let wheelRotation = 0;
let isSpinning = false;
let spinVelocity = 0;
const friction = 0.982; // Easing suave
const minSpinVelocity = 0.002;

// --- ELEMENTOS DEL TEMPORIZADOR ---
let timerInterval = null;
let timeLeft = 60;
const timerMax = 60;
const timerCircumference = 2 * Math.PI * 26; // r=26 -> 163.36

// --- ESTADOS DE AUDIO ---
let audioCtx = null;
let soundMuted = false;

// --- CATEGORÍAS Y COLORES ---
const CATEGORIES = [
  { id: "definicion", label: "Definición al hilo", color: "#00f3ff", textDark: true },
  { id: "verdadero_falso", label: "Verdadero o Falso", color: "#ff007f", textDark: false },
  { id: "calculo_rapido", label: "Cálculo rápido", color: "#39ff14", textDark: true },
  { id: "estrategia", label: "Elige tu estrategia", color: "#ff9e00", textDark: true },
  { id: "comodin", label: "Comodín (Explicar)", color: "#9d4edd", textDark: false }
];

// --- SELECCIÓN DE ELEMENTOS DOM ---
const viewSetup = document.getElementById("view-setup");
const viewGame = document.getElementById("view-game");
const viewManager = document.getElementById("view-manager");
const setupForm = document.getElementById("setup-form");
const canvas = document.getElementById("wheel-canvas");
const ctx = canvas.getContext("2d");
const btnSpin = document.getElementById("btn-spin");
const btnSoundToggle = document.getElementById("btn-sound-toggle");
const btnOpenManager = document.getElementById("btn-open-manager");
const btnCloseManager = document.getElementById("btn-close-manager");
const soundIconOn = document.getElementById("sound-icon-on");
const soundIconOff = document.getElementById("sound-icon-off");

// Estados de pantalla de juego
const gameStatusIdle = document.getElementById("game-status-idle");
const gameStatusSpinning = document.getElementById("game-status-spinning");
const questionCard = document.getElementById("question-card");
const statTotalPool = document.getElementById("stat-total-pool");
const statAnsweredCount = document.getElementById("stat-answered-count");
const statRegularCount = document.getElementById("stat-regular-count");
const statIncorrectCount = document.getElementById("stat-incorrect-count");
const btnResetGamePool = document.getElementById("btn-reset-game-pool");
const btnNewSession = document.getElementById("btn-new-session");
const btnFullscreen = document.getElementById("btn-fullscreen");

// Elementos de la tarjeta de preguntas
const questionHeaderColor = document.getElementById("question-header-color");
const questionBadgeUnit = document.getElementById("question-badge-unit");
const questionBadgeCategory = document.getElementById("question-badge-category");
const questionDisplayText = document.getElementById("question-display-text");
const btnToggleAnswer = document.getElementById("btn-toggle-answer");
const answerSuggested = document.getElementById("answer-suggested");
const answerDisplayText = document.getElementById("answer-display-text");
const timerCountdown = document.getElementById("timer-countdown");
const timerProgressBar = document.getElementById("timer-progress-bar");
const btnKeepQuestion = document.getElementById("btn-keep-question");
const btnRegularQuestion = document.getElementById("btn-regular-question");
const btnIncorrectQuestion = document.getElementById("btn-incorrect-question");
const btnDiscardQuestion = document.getElementById("btn-discard-question");

// Elementos de configuración y modal
const setupStudentName = document.getElementById("setup-student-name");
const setupYear = document.getElementById("setup-year");
const headerSubtitle = document.getElementById("header-subtitle");
const summaryModal = document.getElementById("summary-modal");
const summaryTitle = document.getElementById("summary-title");
const summaryCorrect = document.getElementById("summary-correct");
const summaryRegular = document.getElementById("summary-regular");
const summaryIncorrect = document.getElementById("summary-incorrect");
const btnCancelSummary = document.getElementById("btn-cancel-summary");
const btnConfirmNewSession = document.getElementById("btn-confirm-new-session");

// Elementos del Gestor (CRUD)
const questionsTableBody = document.getElementById("questions-table-body");
const dbTotalCount = document.getElementById("db-total-count");
const questionForm = document.getElementById("question-form");
const formTitle = document.getElementById("form-title");
const formQuestionId = document.getElementById("form-question-id");
const formYear = document.getElementById("form-year");
const formUnit = document.getElementById("form-unit");
const formCategory = document.getElementById("form-category");
const formText = document.getElementById("form-text");
const formAnswer = document.getElementById("form-answer");
const btnCancelEdit = document.getElementById("btn-cancel-edit");
const btnResetDefaults = document.getElementById("btn-reset-defaults");
const filterYear = document.getElementById("filter-year");
const filterUnit = document.getElementById("filter-unit");
const filterCategory = document.getElementById("filter-category");
const btnExportQuestions = document.getElementById("btn-export-questions");
const importFile = document.getElementById("import-file");

// --- 1. SÍNTESIS DE AUDIO (Web Audio API) ---

function initAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}

function playTickSound() {
  if (soundMuted) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.frequency.setValueAtTime(800, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.04);
}

function playWarningBeep() {
  if (soundMuted) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.frequency.setValueAtTime(1000, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.08);
}

function playBuzzerSound() {
  if (soundMuted) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = "sawtooth";
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.frequency.setValueAtTime(160, audioCtx.currentTime);
  osc.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.6);
  
  gainNode.gain.setValueAtTime(0.25, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.61);
}

function playFanfareSound() {
  if (soundMuted) return;
  initAudio();
  if (!audioCtx) return;
  
  const now = audioCtx.currentTime;
  const playNote = (freq, start, duration) => {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = "triangle";
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.frequency.setValueAtTime(freq, start);
    gainNode.gain.setValueAtTime(0.12, start);
    gainNode.gain.exponentialRampToValueAtTime(0.001, start + duration);
    
    osc.start(start);
    osc.stop(start + duration);
  };
  
  playNote(261.63, now, 0.12);        // C4
  playNote(329.63, now + 0.12, 0.12);  // E4
  playNote(392.00, now + 0.24, 0.12);  // G4
  playNote(523.25, now + 0.36, 0.35);  // C5
}

// --- 2. GESTIÓN DE LA BASE DE DATOS DE PREGUNTAS (LOCALSTORAGE) ---

function loadQuestionsFromStorage() {
  const stored = localStorage.getItem("ruleta_matematica_preguntas");
  if (stored) {
    try {
      questions = JSON.parse(stored);
      // Auto-update: si la longitud de localStorage es menor que DEFAULT_QUESTIONS,
      // forzamos la actualización para incorporar las nuevas preguntas.
      if (questions.length < DEFAULT_QUESTIONS.length) {
        console.log("Actualizando base de datos local con las nuevas preguntas...");
        questions = [...DEFAULT_QUESTIONS];
        saveQuestionsToStorage();
      }
    } catch (e) {
      console.error("Error al parsear preguntas de localStorage. Usando predeterminadas.");
      questions = [...DEFAULT_QUESTIONS];
    }
  } else {
    // Si es la primera vez, cargar las predeterminadas de questions.js
    questions = [...DEFAULT_QUESTIONS];
    saveQuestionsToStorage();
  }
  updateDbStats();
}

function saveQuestionsToStorage() {
  localStorage.setItem("ruleta_matematica_preguntas", JSON.stringify(questions));
  updateDbStats();
}

function updateDbStats() {
  dbTotalCount.textContent = questions.length;
}

// --- 3. DIBUJADO DE LA RULETA (CANVAS) ---

function drawWheel() {
  const numSlices = CATEGORIES.length;
  const sliceAngle = (2 * Math.PI) / numSlices;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = canvas.width / 2 - 15;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. Dibujar Sectores
  for (let i = 0; i < numSlices; i++) {
    const startAngle = i * sliceAngle + wheelRotation;
    const endAngle = (i + 1) * sliceAngle + wheelRotation;
    const category = CATEGORIES[i];

    // Fondo del sector
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = category.color;
    ctx.fill();

    // Bordes interiores (líneas divisorias) con brillo
    ctx.strokeStyle = "rgba(21, 18, 38, 0.5)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Dibujar texto del sector (rotado y centrado)
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(startAngle + sliceAngle / 2);
    
    // Configuración tipográfica para máxima legibilidad
    ctx.fillStyle = category.textDark ? "#0b0914" : "#ffffff";
    ctx.font = "900 11.5px 'Orbitron', sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    
    // Escribir texto
    ctx.fillText(category.label.toUpperCase(), radius - 30, 0);
    ctx.restore();
  }

  // 2. Dibujar borde exterior brillante
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = isSpinning ? "#00f3ff" : "#2f2954";
  ctx.lineWidth = 8;
  ctx.stroke();

  // 3. Dibujar centro (Hub de la ruleta)
  ctx.beginPath();
  ctx.arc(centerX, centerY, 35, 0, 2 * Math.PI);
  ctx.fillStyle = "#151226";
  ctx.strokeStyle = "#ffd700";
  ctx.lineWidth = 4;
  ctx.fill();
  ctx.stroke();
  
  // Detalle estético en el centro
  ctx.beginPath();
  ctx.arc(centerX, centerY, 10, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffd700";
  ctx.fill();
}

// --- 4. CUENTA REGRESIVA Y TEMPORIZADOR ---

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = timerMax;
  updateTimerUI();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();

    if (timeLeft <= 10 && timeLeft > 0) {
      playWarningBeep();
      // Efecto visual de urgencia en el contenedor
      timerCountdown.style.color = "#ff007f";
      timerProgressBar.style.stroke = "#ff007f";
      timerCountdown.classList.add("pulse-urgency");
    } else {
      timerCountdown.classList.remove("pulse-urgency");
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      playBuzzerSound();
      timerCountdown.textContent = "00";
      timerProgressBar.style.strokeDashoffset = timerCircumference;
      // Parpadeo visual de tiempo agotado
      timerCountdown.style.color = "#ff007f";
      questionCard.classList.add("border-verdadero_falso");
    }
  }, 1000);
}

function updateTimerUI() {
  timerCountdown.textContent = timeLeft < 10 ? `0${timeLeft}` : timeLeft;
  
  // Calcular el progreso del anillo circular
  const progressPercent = timeLeft / timerMax;
  const offset = timerCircumference * (1 - progressPercent);
  timerProgressBar.style.strokeDashoffset = offset;

  // Cambiar el color dinámico del anillo según el tiempo restante
  if (timeLeft > 30) {
    timerProgressBar.style.stroke = "#39ff14"; // Verde
    timerCountdown.style.color = "#39ff14";
  } else if (timeLeft > 10) {
    timerProgressBar.style.stroke = "#ff9e00"; // Naranja
    timerCountdown.style.color = "#ff9e00";
  }
}

function stopTimer() {
  clearInterval(timerInterval);
}

// --- 5. LÓGICA DE GIRO Y SELECCIÓN DE PREGUNTAS ---

function getLandingCategoryIndex() {
  // El puntero está en la parte superior (-PI/2 o 1.5 * PI).
  // La rotación suma ángulos en sentido horario.
  // El sector que está debajo del puntero es: (1.5 * PI - wheelRotation) % (2 * PI)
  let angle = (1.5 * Math.PI - wheelRotation) % (2 * Math.PI);
  if (angle < 0) {
    angle += 2 * Math.PI;
  }
  const sliceSize = (2 * Math.PI) / CATEGORIES.length;
  return Math.floor(angle / sliceSize);
}

// Sonido tictac dinámico al girar
let lastTickAngle = 0;
const tickSpacing = (2 * Math.PI) / CATEGORIES.length;

function checkPlayTick() {
  // Detectar cuándo se pasa de un sector a otro
  const currentNormalized = wheelRotation % (2 * Math.PI);
  const lastNormalized = lastTickAngle % (2 * Math.PI);
  
  // Si cruzó la frontera de tickSpacing
  const currentSector = Math.floor(currentNormalized / tickSpacing);
  const lastSector = Math.floor(lastNormalized / tickSpacing);
  
  if (currentSector !== lastSector) {
    playTickSound();
    lastTickAngle = wheelRotation;
  }
}

function spinWheel() {
  if (isSpinning) return;

  // Ocultar tarjetas previas
  questionCard.classList.add("hidden");
  gameStatusIdle.classList.add("hidden");
  gameStatusSpinning.classList.remove("hidden");

  isSpinning = true;
  btnSpin.disabled = true;

  // Fuerza inicial aleatoria
  spinVelocity = 0.25 + Math.random() * 0.15;
  lastTickAngle = wheelRotation;

  // Modificar borde de la ruleta visualmente
  document.querySelector(".wheel-outer-ring").classList.add("spinning");

  animateSpin();
}

function animateSpin() {
  if (!isSpinning) return;

  wheelRotation += spinVelocity;
  spinVelocity *= friction;

  checkPlayTick();
  drawWheel();

  if (spinVelocity < minSpinVelocity) {
    // Parar la ruleta
    isSpinning = false;
    btnSpin.disabled = false;
    document.querySelector(".wheel-outer-ring").classList.remove("spinning");
    
    // Obtener categoría ganadora
    const categoryIndex = getLandingCategoryIndex();
    const winningCategory = CATEGORIES[categoryIndex];
    
    handleLanding(winningCategory);
  } else {
    requestAnimationFrame(animateSpin);
  }
}

function handleLanding(category) {
  gameStatusSpinning.classList.add("hidden");
  
  // Buscar preguntas de la categoría ganadora en el pool activo Y de la unidad activa
  let available = activeGamePool.filter(q => 
    q.unit.toString() === currentActiveUnit && 
    q.category === category.id && 
    !answeredQuestions.has(q.id) && 
    !incorrectQuestions.has(q.id) && 
    !regularQuestions.has(q.id)
  );

  if (available.length === 0) {
    // Si no hay preguntas de esa categoría, buscar la categoría más cercana en sentido horario
    console.log(`Sin preguntas disponibles en ${category.label}. Buscando en otras categorías...`);
    let fallbackCategory = null;
    let index = CATEGORIES.findIndex(c => c.id === category.id);
    
    // Recorrer las categorías en círculo
    for (let i = 1; i < CATEGORIES.length; i++) {
      const nextIndex = (index + i) % CATEGORIES.length;
      const nextCat = CATEGORIES[nextIndex];
      const nextAvailable = activeGamePool.filter(q => 
        q.unit.toString() === currentActiveUnit && 
        q.category === nextCat.id && 
        !answeredQuestions.has(q.id) && 
        !incorrectQuestions.has(q.id) && 
        !regularQuestions.has(q.id)
      );
      
      if (nextAvailable.length > 0) {
        fallbackCategory = nextCat;
        available = nextAvailable;
        // Ajustar visualmente la ruleta para apuntar a la nueva categoría de forma inmediata o suave
        // Para que coincida con lo mostrado en pantalla, rotamos la ruleta
        const sliceAngle = (2 * Math.PI) / CATEGORIES.length;
        // Ajustar la rotación para que apunte al centro del nuevo sector
        // El puntero está en 1.5 * PI
        wheelRotation = 1.5 * Math.PI - (nextIndex * sliceAngle + sliceAngle / 2);
        drawWheel();
        break;
      }
    }
  }

  if (available.length === 0) {
    // Si no queda NINGUNA pregunta en todo el pool
    alert("¡Felicidades! Se han evaluado todas las preguntas disponibles para las unidades seleccionadas.");
    resetActiveGamePool();
    return;
  }

  // Seleccionar una al azar
  currentQuestion = available[Math.floor(Math.random() * available.length)];
  playFanfareSound();
  showQuestion(currentQuestion);
}

function showQuestion(q) {
  const cat = CATEGORIES.find(c => c.id === q.category);
  
  // Configurar colores y textos de la tarjeta
  questionCard.className = "question-container border-" + q.category;
  questionHeaderColor.className = "question-card-header header-" + q.category;
  
  questionBadgeUnit.textContent = `UNIDAD ${q.unit}`;
  questionBadgeCategory.textContent = cat.label;
  questionDisplayText.textContent = q.question;
  
  // Cargar respuesta
  if (q.answer && q.answer.trim() !== "") {
    answerDisplayText.textContent = q.answer;
    btnToggleAnswer.classList.remove("hidden");
    answerSuggested.classList.add("hidden");
    btnToggleAnswer.textContent = "Mostrar Respuesta Sugerida";
  } else {
    btnToggleAnswer.classList.add("hidden");
    answerSuggested.classList.add("hidden");
  }

  // Mostrar tarjeta
  questionCard.classList.remove("hidden");
  
  // Iniciar temporizador
  startTimer();
}

// --- 6. GESTIÓN DEL JUEGO ACTIVO (PANELES Y ESTADÍSTICAS) ---

function initGamePool(selectedYear, selectedUnits) {
  selectedUnitsArray = [...selectedUnits];
  currentActiveUnit = selectedUnitsArray[0];

  // Generar tabs
  const tabsContainer = document.getElementById("unit-tabs-container");
  if (tabsContainer) {
    tabsContainer.innerHTML = "";
    selectedUnitsArray.forEach(unit => {
      const tab = document.createElement("button");
      tab.className = "unit-tab";
      if (unit === currentActiveUnit) tab.classList.add("active");
      tab.textContent = `Unidad ${unit}`;
      tab.onclick = () => {
        document.querySelectorAll(".unit-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentActiveUnit = unit;
        updateGameStats();
        if (!isSpinning) {
          questionCard.classList.add("hidden");
          gameStatusIdle.classList.remove("hidden");
        }
      };
      tabsContainer.appendChild(tab);
    });
  }

  // Filtrar base de datos total por unidades seleccionadas Y activas
  activeGamePool = questions.filter(q => (q.year ? q.year.toString() : "1") === selectedYear && selectedUnitsArray.includes(q.unit.toString()) && q.active !== false);
  answeredQuestions.clear();
  incorrectQuestions.clear();
  regularQuestions.clear();
  updateGameStats();
  
  // Mostrar pantalla de juego
  viewSetup.classList.add("hidden");
  viewGame.classList.remove("hidden");
  gameStatusIdle.classList.remove("hidden");
  questionCard.classList.add("hidden");
  
  drawWheel();
}

function updateGameStats() {
  if (!currentActiveUnit) return;
  
  const unitPool = activeGamePool.filter(q => q.unit.toString() === currentActiveUnit);
  let unitAnswered = 0, unitIncorrect = 0, unitRegular = 0;
  
  unitPool.forEach(q => {
    if (answeredQuestions.has(q.id)) unitAnswered++;
    else if (incorrectQuestions.has(q.id)) unitIncorrect++;
    else if (regularQuestions.has(q.id)) unitRegular++;
  });
  
  const remaining = unitPool.length - unitAnswered - unitIncorrect - unitRegular;
  
  statTotalPool.textContent = remaining;
  statAnsweredCount.textContent = unitAnswered;
  if(statRegularCount) statRegularCount.textContent = unitRegular;
  if(statIncorrectCount) statIncorrectCount.textContent = unitIncorrect;
}

function resetActiveGamePool() {
  answeredQuestions.clear();
  incorrectQuestions.clear();
  regularQuestions.clear();
  updateGameStats();
  questionCard.classList.add("hidden");
  gameStatusIdle.classList.remove("hidden");
}

// --- 7. ADMINISTRACIÓN DE PREGUNTAS (VISTA CRUD) ---

function renderQuestionsTable() {
  questionsTableBody.innerHTML = "";
  
  const yearFilter = filterYear.value;
  const unitFilter = filterUnit.value;
  const categoryFilter = filterCategory.value;

  const filtered = questions.filter(q => {
    const matchesYear = (yearFilter === "all" || (q.year ? q.year.toString() : "1") === yearFilter);
    const matchesUnit = (unitFilter === "all" || q.unit.toString() === unitFilter);
    const matchesCategory = (categoryFilter === "all" || q.category === categoryFilter);
    return matchesYear && matchesUnit && matchesCategory;
  });

  filtered.forEach(q => {
    const tr = document.createElement("tr");
    const cat = CATEGORIES.find(c => c.id === q.category);
    const isActive = q.active !== false;
    
    tr.innerHTML = `
      <td style="text-align: center;">
        <input type="checkbox" class="toggle-active" data-id="${q.id}" ${isActive ? 'checked' : ''}>
      </td>
      <td>${q.year || 1}º Año</td>
      <td>U${q.unit}</td>
      <td>
        <span class="category-preview-tag cat-${q.category}" style="display:inline-flex;">
          ${cat ? cat.label : q.category}
        </span>
      </td>
      <td style="font-weight: 600;">${escapeHTML(q.question)}</td>
      <td style="color: var(--text-secondary); font-style: italic;">${escapeHTML(q.answer || 'Sin guía')}</td>
      <td>
        <div class="actions-cell">
          <button class="btn btn-info btn-action btn-sm btn-edit" data-id="${q.id}">Editar</button>
          <button class="btn btn-danger btn-action btn-sm btn-delete" data-id="${q.id}">Eliminar</button>
        </div>
      </td>
    `;
    questionsTableBody.appendChild(tr);
  });

  // Agregar listeners a botones de editar y eliminar
  document.querySelectorAll(".btn-edit").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      editQuestionForm(id);
    });
  });

  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      deleteQuestion(id);
    });
  });

  document.querySelectorAll(".toggle-active").forEach(checkbox => {
    checkbox.addEventListener("change", (e) => {
      const id = e.target.getAttribute("data-id");
      const isChecked = e.target.checked;
      const question = questions.find(q => q.id === id);
      if (question) {
        question.active = isChecked;
        saveQuestionsToStorage();
      }
    });
  });
}

function deleteQuestion(id) {
  if (confirm("¿Estás seguro de que querés eliminar esta pregunta?")) {
    questions = questions.filter(q => q.id !== id);
    saveQuestionsToStorage();
    renderQuestionsTable();
    // Si la pregunta eliminada estaba en el juego actual, resetear
    answeredQuestions.delete(id);
    incorrectQuestions.delete(id);
    regularQuestions.delete(id);
    activeGamePool = activeGamePool.filter(q => q.id !== id);
    updateGameStats();
  }
}

function editQuestionForm(id) {
  const q = questions.find(question => question.id === id);
  if (!q) return;

  formTitle.textContent = "Editar Pregunta";
  formQuestionId.value = q.id;
  if(formYear) formYear.value = q.year || 1;
  formUnit.value = q.unit;
  formCategory.value = q.category;
  formText.value = q.question;
  formAnswer.value = q.answer || "";
  
  btnCancelEdit.classList.remove("hidden");
  // Desplazar vista hacia el formulario
  document.querySelector(".form-container-card").scrollIntoView({ behavior: 'smooth' });
}

function clearQuestionForm() {
  formTitle.textContent = "Agregar Nueva Pregunta";
  formQuestionId.value = "";
  formText.value = "";
  formAnswer.value = "";
  btnCancelEdit.classList.add("hidden");
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// --- 8. IMPORTACIÓN Y EXPORTACIÓN DE PREGUNTAS ---

function exportQuestions() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "ruleta_preguntas_matematica.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

function importQuestions(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const imported = JSON.parse(evt.target.result);
      if (Array.isArray(imported)) {
        // Validar estructura básica
        const isValid = imported.every(q => q.unit && q.category && q.question);
        if (isValid) {
          if (confirm(`Se importarán ${imported.length} preguntas. Esto reemplazará tu base de datos actual. ¿Deseas continuar?`)) {
            questions = imported;
            saveQuestionsToStorage();
            renderQuestionsTable();
            alert("Preguntas importadas con éxito.");
          }
        } else {
          alert("El archivo JSON no tiene el formato de preguntas válido (requiere unidad, categoría y pregunta).");
        }
      } else {
        alert("El formato del archivo JSON debe ser una lista de preguntas.");
      }
    } catch (err) {
      alert("Error al leer el archivo JSON. Asegúrate de que sea un archivo válido.");
    }
  };
  reader.readAsText(file);
  // Resetear input file para permitir subir el mismo archivo
  importFile.value = "";
}

// --- 9. CONFIGURACIÓN DE LISTENERS ---

function setupEventListeners() {
  
  // Inicialización de audio en el primer clic
  document.body.addEventListener("click", () => {
    initAudio();
  }, { once: true });

  // Botón Girar
  btnSpin.addEventListener("click", () => {
    spinWheel();
  });

  // Alternar Sonido
  btnSoundToggle.addEventListener("click", () => {
    soundMuted = !soundMuted;
    if (soundMuted) {
      soundIconOn.classList.add("hidden");
      soundIconOff.classList.remove("hidden");
    } else {
      soundIconOn.classList.remove("hidden");
      soundIconOff.classList.add("hidden");
    }
  });

  // Pantalla Completa
  if (btnFullscreen) {
    btnFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
          console.error("Error al intentar pantalla completa:", err);
        });
      } else {
        document.exitFullscreen();
      }
    });
  }

  // Configuración de partida
  if (setupYear) {
    setupYear.addEventListener("change", (e) => {
      const year = e.target.value;
      const labelUnit1 = document.getElementById("label-unit-1");
      const labelUnit2 = document.getElementById("label-unit-2");
      if (year === "2") {
        labelUnit1.textContent = "Números Enteros y Operaciones";
        labelUnit2.textContent = "Números Racionales";
      } else {
        labelUnit1.textContent = "Números Naturales y Operaciones";
        labelUnit2.textContent = "Divisibilidad";
      }
    });
    // Trigger al inicio por si ya está seleccionado
    setupYear.dispatchEvent(new Event("change"));
  }

  setupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const checkedUnits = Array.from(setupForm.elements.units)
      .filter(input => input.checked)
      .map(input => input.value);
    
    if (checkedUnits.length === 0) {
      document.getElementById("setup-warning").classList.remove("hidden");
      return;
    }
    document.getElementById("setup-warning").classList.add("hidden");
    
    const selectedYear = setupYear.value;
    const studentName = setupStudentName ? setupStudentName.value.trim() : "";
    if (studentName && headerSubtitle) {
      headerSubtitle.textContent = `Evaluando a: ${studentName}`;
    } else if (headerSubtitle) {
      headerSubtitle.textContent = `Evaluación de Matemática - ${selectedYear}° Año`;
    }

    initGamePool(selectedYear, checkedUnits);
  });

  // Navegación del Gestor
  btnOpenManager.addEventListener("click", () => {
    stopTimer();
    viewSetup.classList.add("hidden");
    viewGame.classList.add("hidden");
    viewManager.classList.remove("hidden");
    renderQuestionsTable();
  });

  btnCloseManager.addEventListener("click", () => {
    viewManager.classList.add("hidden");
    // Volver a la pantalla correspondiente según si hay pool activo o no
    if (activeGamePool.length > 0) {
      viewGame.classList.remove("hidden");
      // Si la tarjeta de la pregunta estaba visible y el tiempo no se agotó, reanudar
      if (!questionCard.classList.contains("hidden") && timeLeft > 0) {
        startTimer();
      }
    } else {
      viewSetup.classList.remove("hidden");
    }
  });

  // Acciones de Tarjeta de Pregunta
  btnToggleAnswer.addEventListener("click", () => {
    if (answerSuggested.classList.contains("hidden")) {
      answerSuggested.classList.remove("hidden");
      btnToggleAnswer.textContent = "Ocultar Respuesta Sugerida";
    } else {
      answerSuggested.classList.add("hidden");
      btnToggleAnswer.textContent = "Mostrar Respuesta Sugerida";
    }
  });

  btnKeepQuestion.addEventListener("click", () => {
    stopTimer();
    if (currentQuestion) {
      answeredQuestions.add(currentQuestion.id);
    }
    updateGameStats();
    
    // Regresar al estado de espera de la ruleta
    questionCard.classList.add("hidden");
    gameStatusIdle.classList.remove("hidden");
  });

  btnRegularQuestion.addEventListener("click", () => {
    stopTimer();
    if (currentQuestion) {
      regularQuestions.add(currentQuestion.id);
    }
    updateGameStats();
    
    questionCard.classList.add("hidden");
    gameStatusIdle.classList.remove("hidden");
  });

  btnIncorrectQuestion.addEventListener("click", () => {
    stopTimer();
    if (currentQuestion) {
      incorrectQuestions.add(currentQuestion.id);
    }
    updateGameStats();
    
    questionCard.classList.add("hidden");
    gameStatusIdle.classList.remove("hidden");
  });

  btnDiscardQuestion.addEventListener("click", () => {
    stopTimer();
    // Regresar al estado de espera sin agregar al conjunto de respondidas
    questionCard.classList.add("hidden");
    gameStatusIdle.classList.remove("hidden");
  });

  btnResetGamePool.addEventListener("click", () => {
    if (confirm("¿Estás seguro de que querés reiniciar el mazo de esta partida? Esto reactivará las preguntas ya evaluadas.")) {
      resetActiveGamePool();
    }
  });

  btnNewSession.addEventListener("click", () => {
    // Preparar el resumen
    const studentName = setupStudentName ? setupStudentName.value.trim() : "";
    summaryTitle.textContent = studentName ? `Resultados de ${studentName}` : "Resumen de Evaluación";
    
    const resultsContainer = document.getElementById("summary-results-container");
    if (resultsContainer) {
      resultsContainer.innerHTML = "";
      selectedUnitsArray.forEach(unit => {
        const unitPool = activeGamePool.filter(q => q.unit.toString() === unit);
        let c = 0, i = 0, r = 0;
        unitPool.forEach(q => {
          if (answeredQuestions.has(q.id)) c++;
          else if (incorrectQuestions.has(q.id)) i++;
          else if (regularQuestions.has(q.id)) r++;
        });
        
        const div = document.createElement("div");
        div.className = "summary-results";
        div.style.marginBottom = "15px";
        div.innerHTML = `
          <h4 style="margin-bottom: 10px; color: var(--color-definicion);">Unidad ${unit}</h4>
          <div class="summary-item"><span class="label">Correctas:</span> <span class="value text-success">${c}</span></div>
          <div class="summary-item"><span class="label">Regulares:</span> <span class="value text-warning">${r}</span></div>
          <div class="summary-item"><span class="label">Incorrectas:</span> <span class="value text-danger">${i}</span></div>
        `;
        resultsContainer.appendChild(div);
      });
    }
    
    // Mostrar modal
    summaryModal.classList.remove("hidden");
  });

  btnCancelSummary.addEventListener("click", () => {
    summaryModal.classList.add("hidden");
  });

  btnConfirmNewSession.addEventListener("click", () => {
    stopTimer();
    summaryModal.classList.add("hidden");
    viewGame.classList.add("hidden");
    viewSetup.classList.remove("hidden");
    
    answeredQuestions.clear();
    incorrectQuestions.clear();
    regularQuestions.clear();
    activeGamePool = [];
    
    if (setupStudentName) setupStudentName.value = "";
    if (headerSubtitle) headerSubtitle.textContent = "Evaluación de Matemática";
  });

  // Filtros del gestor
  if (filterYear) filterYear.addEventListener("change", renderQuestionsTable);
  filterUnit.addEventListener("change", renderQuestionsTable);
  filterCategory.addEventListener("change", renderQuestionsTable);

  // Formulario Gestor (Agregar/Editar)
  questionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = formQuestionId.value;
    const year = parseInt(formYear ? formYear.value : 1);
    const unit = parseInt(formUnit.value);
    const category = formCategory.value;
    const questionText = formText.value.trim();
    const answerText = formAnswer.value.trim();

    if (id) {
      // Editar
      const idx = questions.findIndex(q => q.id === id);
      if (idx !== -1) {
        questions[idx] = { id, year, unit, category, question: questionText, answer: answerText };
      }
    } else {
      // Agregar
      const newId = "user-" + Date.now();
      questions.push({ id: newId, year, unit, category, question: questionText, answer: answerText });
    }

    saveQuestionsToStorage();
    clearQuestionForm();
    renderQuestionsTable();
    alert("Pregunta guardada con éxito.");
  });

  btnCancelEdit.addEventListener("click", () => {
    clearQuestionForm();
  });

  // Restaurar preguntas predeterminadas
  btnResetDefaults.addEventListener("click", () => {
    if (confirm("¿Estás seguro de que querés restaurar las preguntas predeterminadas? Se perderán todas tus modificaciones.")) {
      questions = [...DEFAULT_QUESTIONS];
      saveQuestionsToStorage();
      renderQuestionsTable();
      alert("Base de datos restaurada.");
    }
  });

  // Importar / Exportar
  btnExportQuestions.addEventListener("click", exportQuestions);
  importFile.addEventListener("change", importQuestions);
}

// --- 10. INICIO DE LA APLICACIÓN ---

window.addEventListener("DOMContentLoaded", () => {
  loadQuestionsFromStorage();
  setupEventListeners();
  drawWheel();
});
