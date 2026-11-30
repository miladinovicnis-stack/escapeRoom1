
/*
  ESCAPE ROOM CHALLENGE

  Menjaš samo podatke u nizu ZADACI:
  - predpitanje: pitanje, tri odgovora i indeks tačnog odgovora (0, 1 ili 2)
  - slika: putanja do slike u folderu images
  - pitanje: tekst glavnog pitanja
  - odgovor: tačan odgovor
  - prihvaceniOdgovori: opcioni dodatni prihvatljivi odgovori
  - hint1 i hint2: tekst pomoći
*/

const ZADACI = [
  {
    naslov: "Pronađi tajni broj",
    predpitanje: {
      pitanje: "KAKO SE NAZIVA TAČNO  ODREĐEN I LOGIČKI UREĐEN NIZ  KORAKA ZA REŠAVANJE PROBLEMA?",
      odgovori: ["PROGRAM", "ALGORITAM", "APLIKACIJA"],
      tacanOdgovor: 1
    },
    slika: "images/Soba1.jpg",
    pitanje: "Nisam program, ali imam korake. Ne koristim kod, ali vodim do rezultata. Pronađi me!",
    odgovor: "28",
    prihvaceniOdgovori: [],
    hint1: "Nisam osoba, a pomažem ti da nešto napraviš od početka do kraja.",
    hint2: "Imam sastojke, mere i redosled. Bez mene bi jelo bilo lutrija."
  },
  {
    naslov: "Drugi trag",
    predpitanje: {
      pitanje: "KAKO SE NAZIVA STRUKTURA KOJA OMOGUĆAVA DA SE NIZ NAREDBI IZVRŠAVA VIŠE PUTA?",
      odgovori: ["PETLJA", "PROMENLJIVA", "KOMENTAR"],
      tacanOdgovor: 0
    },
    slika: "images/Soba2.jpg",
    pitanje: "Nemam početak ni kraj, vraćam se u krug i čuvam prirodu. Šta sam ja?",
    odgovor: "11",
    prihvaceniOdgovori: [],
    hint1: "Ne bacam se, nego se ponovo koristim. Papir, plastika, staklo — svi me znaju.",
    hint2: "Tri strelice koje jure jedna drugu u krug. Kad me vidiš, znaš da nešto može ponovo da se iskoristi."
  },
  {
    naslov: "Treći trag",
    predpitanje: {
      pitanje: "KOJA STRUKTURA OMOGUĆAVA IZVRŠENJE NAREDBE SAMO AKO JE ISPUNJEN ODREĐEN USLOV?",
      odgovori: ["SEKVENCIJALNO IZVRŠAVANJE", "USLOVNO GRANANJE", "CIKLIČNA STRUKTURA"],
      tacanOdgovor: 1
    },
    slika: "images/Soba3.jpg",
    pitanje: "Imam tri boje i odlučujem kada treba stati, kada biti oprezan, a kada krenuti.",
    odgovor: "12",
    prihvaceniOdgovori: [],
    hint1: "Ne vozim auto, a odlučujem o saobraćaju.",
    hint2: "Crvenaznačistani, žuta — pripremi se, zelena — kreni. Ko sam ja?"
  },
  {
    naslov: "Četvrti trag",
    predpitanje: {
      pitanje: "KAKO SE NAZIVA MEMORIJSKA LOKACIJA U PROGRAMU U KOJEM SEČUVA VREDNOST KOJA SE MOŽE MENJATI TOKOM IZVRŠAVANJA PROGRAMA?",
      odgovori: ["PROMENJIVA", "KONSTANTA", "FUNKCIJA"],
      tacanOdgovor: 0
    },
    slika: "images/Soba4.jpg",
    pitanje: "Mala sam, a pamtim mnogo. Nosiš me u džepu, a čuvam ti uspomene.",
    odgovor: "5",
    prihvaceniOdgovori: [],
    hint1: "Nisamt elefon, a čuvam tvoje slike i dokumente.",
    hint2: "Priključim se na računar da bih prenela podatke. Bez mene, njihovo prebacivanje bilo bi mnogo teže."
  },
  {
    naslov: "Peti trag",
    predpitanje: {
      pitanje: "KAKO SE U PROGRAMIRANJU NAZIVA GREŠKA U PROGRAMSKOM KODU?",
      odgovori: ["DATA", "LOOP", "BUG"],
      tacanOdgovor: 2
    },
    slika: "images/Soba5.jpg",
    pitanje: "U računaru sam nepoželjan gost, a u prirodi imam svoje mesto.",
    odgovor: "10",
    prihvaceniOdgovori: [],
    hint1: "Programer me se plaši, a baštovan me voli.",
    hint2: "U programu sam greška, u travi sam insekt sa tačkicama."
  },
  {
    naslov: "Šesti trag",
    predpitanje: {
      pitanje: "KOJE DVE CIFRE SE KORISTE U BINARNOM BROJNOM SISTEMU?",
      odgovori: ["0 i 1", "1 i 2", "0 i 2"],
      tacanOdgovor: 0
    },
    slika: "images/Soba6.jpg",
    pitanje: "Nisam zid, a mogu da zaustavim ulazak. Nisam stražar, a odlučujem ko može da prođe.",
    odgovor: "18",
    prihvaceniOdgovori: [],
    hint1: "Ne koristim ključ, nego šifru.",
    hint2: "Ako ne znaš kombinaciju, ne možeš da me otvoriš. Čuvam ono što je važno."
  }
];


// PODEŠAVANJA IGRE

const TRAJANJE_IGRE = 15 * 60;
const TRAJANJE_PAУЗЕ = 60;
const MAKS_POGRESNIH = 5;


// POVEZIVANJE SA HTML ELEMENTIMA

const el = (id) => document.getElementById(id);

const welcomeScreen = el("welcome-screen");
const gameScreen = el("game-screen");
const resultScreen = el("result-screen");
const answerInput = el("answer-input");


// POPUP ZA PREDPITANJA

const predPanel = document.createElement("div");

predPanel.id = "pre-question-panel";
predPanel.className = "pre-modal-overlay hidden";
predPanel.setAttribute("role", "dialog");
predPanel.setAttribute("aria-modal", "true");
predPanel.setAttribute("aria-labelledby", "pre-question-heading");

document.body.appendChild(predPanel);

let predOptionButtons = [];


// PROMENLJIVE IGRE

let currentTask = 0;
let currentPhase = "pre";

let score = 0;
let solved = 0;

let totalMistakes = 0;
let consecutiveMistakes = 0;

let remainingSeconds = TRAJANJE_IGRE;
let elapsedSeconds = 0;
let pauseSeconds = 0;

let taskPoints = 3;

let hint1Used = false;
let hint2Used = false;

let gameInterval = null;
let gameStarted = false;
let gameFinished = false;


// FORMATIRANJE VREMENA

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");

  const secs = (seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${mins}:${secs}`;
}


// POKRETANJE IGRE

function startGame() {
  if (gameStarted) return;

  gameStarted = true;

  welcomeScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  renderTask();

  updateScore();
  updateTimer();

  gameInterval = setInterval(tick, 1000);
}


// TAJMER

function tick() {
  if (gameFinished) return;

  elapsedSeconds++;
  remainingSeconds--;

  if (pauseSeconds > 0) {
    pauseSeconds--;
  }

  updateTimer();
  updateLockMessage();

  if (remainingSeconds <= 0) {
    finishGame(false);
  }
}


function updateTimer() {
  el("timer").textContent =
    formatTime(Math.max(0, remainingSeconds));

  el("timer").parentElement.classList.toggle(
    "urgent",
    remainingSeconds <= 60
  );
}


// POENI

function updateScore() {
  el("score").textContent = score;
}


// NAPREDOVANJE KROZ ZADATKE

function renderProgress() {
  const track = el("task-track");

  track.innerHTML = "";

  for (let i = 0; i < ZADACI.length; i++) {
    const step = document.createElement("div");

    step.className = "track-step";

    if (i < currentTask) {
      step.classList.add("done");
    } else if (i === currentTask && !gameFinished) {
      step.classList.add("current");
    }

    track.appendChild(step);
  }

  el("progress-label").textContent =
    `${solved} / ${ZADACI.length} rešeno`;
}


// PRIKAZ ZADATKA

function renderTask() {
  const task = ZADACI[currentTask];

  currentPhase = "pre";

  el("task-kicker").textContent =
    `ZADATAK ${currentTask + 1} OD ${ZADACI.length}`;

  el("task-title").textContent = task.naslov;

  el("task-number").textContent =
    String(currentTask + 1).padStart(2, "0");

  el("task-question").textContent = task.pitanje;

  const img = el("task-image");
  const placeholder = el("image-placeholder");

  img.alt = `Slika za zadatak ${currentTask + 1}`;

  img.onerror = () => {
    img.classList.add("hidden");

    if (currentPhase === "main") {
      placeholder.classList.remove("hidden");
    } else {
      placeholder.classList.add("hidden");
    }
  };

  img.src = task.slika;

  img.classList.add("hidden");
  placeholder.classList.add("hidden");

  // Sakrivamo okvir slike i naslov dok je popup otvoren.

  img.parentElement.classList.add("hidden");
  el("task-title").classList.add("hidden");

  answerInput.value = "";
  answerInput.disabled = true;

  el("answer-form").classList.add("hidden");
  el("task-question").classList.add("hidden");

  el("hint1-button").classList.add("hidden");
  el("hint2-button").classList.add("hidden");

  el("hint1-text").classList.add("hidden");
  el("hint2-text").classList.add("hidden");

  el("hint-points").classList.add("hidden");

  el("feedback").textContent = "";
  el("feedback").className = "feedback";

  el("mistakes").textContent =
    `${consecutiveMistakes} / ${MAKS_POGRESNIH}`;

  el("hint1-text").textContent = task.hint1;
  el("hint2-text").textContent = task.hint2;

  el("hint1-button").disabled = false;
  el("hint2-button").disabled = true;

  el("hint-points").textContent = "Do 3 poena";

  taskPoints = 3;

  hint1Used = false;
  hint2Used = false;

  pauseSeconds = 0;

  renderPreQuestion(task);

  updateLockMessage();
  renderProgress();
}


// KREIRANJE POPUP PROZORA

function renderPreQuestion(task) {
  predPanel.innerHTML = "";

  predPanel.classList.remove("hidden");

  predOptionButtons = [];

  const dialog = document.createElement("div");

  dialog.className = "pre-question-dialog";


  // Oznaka predpitanja

  const topLine = document.createElement("p");

  topLine.className = "pre-question-label";

  topLine.textContent =
    `PREDPITANJE ${currentTask + 1} / ${ZADACI.length}`;


  // Naslov popup prozora

  const heading = document.createElement("h2");

  heading.id = "pre-question-heading";
  heading.className = "pre-question-heading";

  heading.textContent = "Otključaj sledeći trag";


  // Tekst predpitanja

  const question = document.createElement("p");

  question.className = "pre-question-text";
  question.textContent = task.predpitanje.pitanje;


  // Ponuđeni odgovori

  const options = document.createElement("div");

  options.className = "pre-options";

  task.predpitanje.odgovori.forEach((answer, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "pre-option";


    const letter = document.createElement("span");

    letter.className = "pre-option-letter";

    letter.textContent =
      `${String.fromCharCode(65 + index)}.`;


    button.appendChild(letter);

    button.appendChild(
      document.createTextNode(` ${answer}`)
    );


    button.addEventListener("click", () => {
      checkPreAnswer(index);
    });


    options.appendChild(button);

    predOptionButtons.push(button);
  });


  // Napomena o oduzimanju vremena

  const note = document.createElement("p");

  note.className = "pre-question-note";

  note.textContent =
    "Pogrešan odgovor oduzima 20 sekundi.";


  // Poruka o tačnosti odgovora

  const message = document.createElement("p");

  message.id = "pre-question-feedback";

  message.className = "pre-question-feedback";

  message.setAttribute("aria-live", "polite");


  dialog.append(
    topLine,
    heading,
    question,
    options,
    note,
    message
  );

  predPanel.appendChild(dialog);
}


// PRIKAZ GLAVNOG PITANJA

function showMainQuestion() {
  if (gameFinished) return;

  currentPhase = "main";

  predPanel.classList.add("hidden");

  const img = el("task-image");
  const placeholder = el("image-placeholder");

  // Vraćamo naslov i okvir slike.

  img.parentElement.classList.remove("hidden");
  el("task-title").classList.remove("hidden");

  el("task-question").classList.remove("hidden");

  el("answer-form").classList.remove("hidden");

  el("hint1-button").classList.remove("hidden");
  el("hint2-button").classList.remove("hidden");

  el("hint-points").classList.remove("hidden");


  // Provera da li je slika uspešno učitana.

  if (img.complete && img.naturalWidth === 0) {

    img.classList.add("hidden");

    placeholder.classList.remove("hidden");

  } else {

    img.classList.remove("hidden");

    placeholder.classList.add("hidden");
  }


  answerInput.disabled = false;

  updateLockMessage();

  answerInput.focus();
}


// PROVERA ODGOVORA NA PREDPITANJE

function checkPreAnswer(selectedIndex) {

  if (
    gameFinished ||
    currentPhase !== "pre" ||
    pauseSeconds > 0
  ) {
    return;
  }

  const task = ZADACI[currentTask];


  // TAČAN ODGOVOR

  if (selectedIndex === task.predpitanje.tacanOdgovor) {

    predOptionButtons.forEach(button => {
      button.disabled = true;
    });

    showFeedback(
      "Tačno! Sada otključavaš glavnu zagonetku.",
      "good"
    );

    setTimeout(showMainQuestion, 650);

    return;
  }


  // NETAČAN ODGOVOR

  totalMistakes++;

  consecutiveMistakes++;


  // Oduzimanje 20 sekundi.

  remainingSeconds = Math.max(
    0,
    remainingSeconds - 20
  );

  updateTimer();

  el("mistakes").textContent =
    `${consecutiveMistakes} / ${MAKS_POGRESNIH}`;

  showFeedback(
    "Netačno! Oduzeto je 20 sekundi. Pokušaj ponovo.",
    "bad"
  );


  // Provera da li je vreme isteklo.

  if (remainingSeconds <= 0) {
    finishGame(false);
    return;
  }


  // Pet uzastopnih grešaka = pauza od 60 sekundi.

  if (consecutiveMistakes >= MAKS_POGRESNIH) {

    consecutiveMistakes = 0;

    pauseSeconds = TRAJANJE_PAУЗЕ;

    updateLockMessage();

    showFeedback(
      "Dostigao/la si 5 uzastopnih grešaka. Pauza traje 60 sekundi.",
      "bad"
    );
  }
}


// NORMALIZACIJA ODGOVORA

function normalizeAnswer(value) {
  return value.trim().toLocaleLowerCase("sr");
}


// PROVERA GLAVNOG ODGOVORA

function checkAnswer(event) {
  event.preventDefault();

  if (gameFinished || currentPhase !== "main") {
    return;
  }

  if (pauseSeconds > 0) {

    showFeedback(
      `Sačekaj još ${pauseSeconds} sekundi.`,
      "bad"
    );

    return;
  }

  const entered = normalizeAnswer(answerInput.value);

  if (!entered) return;

  const task = ZADACI[currentTask];

  const validAnswers = [
    task.odgovor,
    ...(task.prihvaceniOdgovori || [])
  ].map(normalizeAnswer);


  // TAČAN ODGOVOR

  if (validAnswers.includes(entered)) {

    score += taskPoints;

    solved++;

    updateScore();

    showFeedback(
      `Tačno! Osvojio/la si ${taskPoints} poena.`,
      "good"
    );

    answerInput.disabled = true;

    el("hint1-button").disabled = true;
    el("hint2-button").disabled = true;

    renderProgress();


    setTimeout(() => {

      if (gameFinished) return;

      if (currentTask === ZADACI.length - 1) {

        finishGame(true);

      } else {

        currentTask++;

        consecutiveMistakes = 0;

        renderTask();
      }

    }, 850);


  } else {

    // NETAČAN ODGOVOR

    totalMistakes++;

    consecutiveMistakes++;

    el("mistakes").textContent =
      `${consecutiveMistakes} / ${MAKS_POGRESNIH}`;

    showFeedback(
      "Odgovor nije tačan. Pokušaj ponovo!",
      "bad"
    );

    answerInput.select();


    // Pet uzastopnih grešaka = pauza od 60 sekundi.

    if (consecutiveMistakes >= MAKS_POGRESNIH) {

      consecutiveMistakes = 0;

      pauseSeconds = TRAJANJE_PAУЗЕ;

      updateLockMessage();

      showFeedback(
        "Dostigao/la si 5 uzastopnih grešaka. Pauza traje 60 sekundi.",
        "bad"
      );
    }
  }
}


// KORIŠĆENJE POMOĆI

function useHint(number) {

  if (
    gameFinished ||
    currentPhase !== "main" ||
    pauseSeconds > 0
  ) {
    return;
  }


  // PRVA POMOĆ

  if (number === 1 && !hint1Used) {

    hint1Used = true;

    taskPoints = 2;

    el("hint1-text").classList.remove("hidden");

    el("hint1-button").disabled = true;

    el("hint2-button").disabled = false;

    el("hint-points").textContent =
      "Trenutno: 2 poena";


  // DRUGA POMOĆ

  } else if (
    number === 2 &&
    hint1Used &&
    !hint2Used
  ) {

    hint2Used = true;

    taskPoints = 1;

    el("hint2-text").classList.remove("hidden");

    el("hint2-button").disabled = true;

    el("hint-points").textContent =
      "Trenutno: 1 poen";
  }
}


// KONTROLA PAUZE

function updateLockMessage() {

  if (pauseSeconds > 0) {

    el("lock-message").textContent =
      `Pauza: ${pauseSeconds}s`;

    answerInput.disabled = true;

    el("hint1-button").disabled = true;
    el("hint2-button").disabled = true;

    predOptionButtons.forEach(button => {
      button.disabled = true;
    });


  } else {

    el("lock-message").textContent = "";

    if (!gameFinished && gameStarted) {

      if (currentPhase === "pre") {

        answerInput.disabled = true;

        el("hint1-button").disabled = true;
        el("hint2-button").disabled = true;

        predOptionButtons.forEach(button => {
          button.disabled = false;
        });


      } else {

        answerInput.disabled = false;

        el("hint1-button").disabled = hint1Used;

        el("hint2-button").disabled =
          !hint1Used || hint2Used;
      }
    }
  }
}


// PORUKE O TAČNOSTI ODGOVORA

function showFeedback(message, type) {

  // Ako je popup otvoren, poruku prikazujemo u popup prozoru.

  if (currentPhase === "pre") {

    const popupFeedback =
      el("pre-question-feedback");

    if (popupFeedback) {

      popupFeedback.textContent = message;

      popupFeedback.className =
        `pre-question-feedback ${type || ""}`;
    }

    return;
  }


  // U suprotnom poruku prikazujemo ispod glavnog pitanja.

  const feedback = el("feedback");

  feedback.textContent = message;

  feedback.className =
    `feedback ${type || ""}`;
}


// ZAVRŠETAK IGRE

function finishGame(completed) {

  if (gameFinished) return;

  gameFinished = true;

  clearInterval(gameInterval);

  // Zatvaramo popup ako je još otvoren.

  predPanel.classList.add("hidden");

  gameScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");


  // Konačni rezultati.

  el("final-score").textContent = score;

  el("final-time").textContent =
    formatTime(TRAJANJE_IGRE - remainingSeconds);

  el("final-solved").textContent =
    `${solved} / ${ZADACI.length}`;

  el("final-mistakes").textContent =
    totalMistakes;


  // Uspešno završena igra.

  if (completed) {

    el("result-icon").textContent = "✦";

    el("result-title").textContent =
      "Misija završena!";

    el("result-subtitle").textContent =
      "Uspešno si rešio/la svih šest zadataka.";

    el("result-message").textContent =
      "Odličan rad! Svi tajni brojevi su pronađeni.";


  // Isteklo vreme.

  } else {

    el("result-icon").textContent = "⌛";

    el("result-title").textContent =
      "Vreme je isteklo!";

    el("result-subtitle").textContent =
      "Vremensko ograničenje od 15 minuta je završeno.";

    el("result-message").textContent =
      "Prikazani su poeni osvojeni na zadacima koje si uspešno rešio/la.";
  }
}


// PONOVNO POKRETANJE IGRE

function restartGame() {

  clearInterval(gameInterval);

  currentTask = 0;

  currentPhase = "pre";

  score = 0;
  solved = 0;

  totalMistakes = 0;
  consecutiveMistakes = 0;

  remainingSeconds = TRAJANJE_IGRE;

  elapsedSeconds = 0;

  pauseSeconds = 0;

  taskPoints = 3;

  hint1Used = false;
  hint2Used = false;

  gameStarted = false;
  gameFinished = false;

  resultScreen.classList.add("hidden");

  gameScreen.classList.add("hidden");

  welcomeScreen.classList.remove("hidden");

  predPanel.classList.add("hidden");

  el("timer").textContent = "15:00";

  el("score").textContent = "0";

  el("timer").parentElement.classList.remove("urgent");
}


// DOGAĐAJI NA DUGMADIMA

el("start-button").addEventListener(
  "click",
  startGame
);

el("answer-form").addEventListener(
  "submit",
  checkAnswer
);

el("hint1-button").addEventListener(
  "click",
  () => useHint(1)
);

el("hint2-button").addEventListener(
  "click",
  () => useHint(2)
);

el("restart-button").addEventListener(
  "click",
  restartGame
);

