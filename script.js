// 🎴 Card Deck (Supports your local images + automatic emoji fallback)
const cardItems = [
  { img: "taoos.jpg", fallback: "🦚", name: "Peacock" },
  { img: "alian.jpg", fallback: "👽", name: "Alien" },
  { img: "bear.jpg", fallback: "🐻", name: "Bear" },
  { img: "cat.jpg", fallback: "🐱", name: "Cat" },
  { img: "cock.jpg", fallback: "🐓", name: "Rooster" },
  { img: "shark.jpg", fallback: "🦈", name: "Shark" },
  { img: "tiger.jpg", fallback: "🐯", name: "Tiger" },
  { img: "black tiger.jpg", fallback: "🐆", name: "Panther" },
  { img: "téléchargement (3).jpg", fallback: "🦊", name: "Fox" },
  { img: "eagle.jpg", fallback: "🦅", name: "Eagle" },
];

// 🧩 Game State
let cards = [];
let flippedCards = [];
let lockedBoard = false;
let moves = 0;
let matchedPairs = 0;
let totalPairs = 10;
let timerInterval = null;
let secondsElapsed = 0;
let gameStarted = false;

// 🎯 DOM Elements
const gameBoard = document.getElementById("game-board");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const bestScoreDisplay = document.getElementById("best-score");
const difficultySelect = document.getElementById("difficulty");
const resetBtn = document.getElementById("reset");
const winModal = document.getElementById("win-modal");
const playAgainBtn = document.getElementById("play-again");
const finalMovesDisplay = document.getElementById("final-moves");
const finalTimeDisplay = document.getElementById("final-time");
const recordBadge = document.getElementById("record-badge");

// 🔀 Fisher-Yates Unbiased Shuffle
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ⏱️ Timer Helpers
function formatTime(secs) {
  const mins = Math.floor(secs / 60).toString().padStart(2, "0");
  const remSecs = (secs % 60).toString().padStart(2, "0");
  return `${mins}:${remSecs}`;
}

function startTimer() {
  if (gameStarted) return;
  gameStarted = true;
  timerInterval = setInterval(() => {
    secondsElapsed++;
    timerDisplay.textContent = formatTime(secondsElapsed);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

// 🏆 Best Score Helpers (Saved per difficulty in localStorage)
function getBestScoreKey() {
  return `memory_best_moves_${totalPairs}`;
}

function loadBestScore() {
  const saved = localStorage.getItem(getBestScoreKey());
  bestScoreDisplay.textContent = saved ? saved : "--";
}

// 🏗️ Create Board
function createBoard() {
  stopTimer();
  gameBoard.innerHTML = "";
  winModal.classList.add("hidden");
  winModal.classList.remove("flex");
  recordBadge.classList.add("hidden");

  totalPairs = parseInt(difficultySelect.value, 10);
  moves = 0;
  matchedPairs = 0;
  secondsElapsed = 0;
  flippedCards = [];
  lockedBoard = false;
  gameStarted = false;

  movesDisplay.textContent = "0";
  timerDisplay.textContent = "00:00";
  loadBestScore();

  // Adjust grid columns based on difficulty
  gameBoard.className =
    totalPairs === 6
      ? "grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-xl"
      : totalPairs === 8
      ? "grid grid-cols-4 gap-3 sm:gap-4 w-full max-w-xl"
      : "grid grid-cols-4 sm:grid-cols-5 gap-3 sm:gap-4 w-full max-w-2xl";

  const selectedDeck = shuffle(cardItems).slice(0, totalPairs);
  cards = shuffle([...selectedDeck, ...selectedDeck]);

  cards.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.index = index;
    card.dataset.name = item.name;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back">
          <img src="${item.img}" alt="${item.name}" onerror="this.replaceWith(Object.assign(document.createElement('span'), {className: 'fallback-emoji', textContent: '${item.fallback}'}))" />
        </div>
      </div>
    `;

    card.addEventListener("click", () => flipCard(card));
    gameBoard.appendChild(card);
  });
}

// 🔄 Flip Card
function flipCard(card) {
  if (lockedBoard) return;
  if (card.classList.contains("matched")) return;

  const inner = card.querySelector(".card-inner");
  if (inner.classList.contains("flipped")) return;

  startTimer();
  inner.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    lockedBoard = true;
    moves++;
    movesDisplay.textContent = moves;
    setTimeout(checkMatch, 750);
  }
}

// ✅ Check Match
function checkMatch() {
  const [card1, card2] = flippedCards;
  const isMatch = card1.dataset.name === card2.dataset.name;

  if (isMatch) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matchedPairs++;
  } else {
    card1.querySelector(".card-inner").classList.remove("flipped");
    card2.querySelector(".card-inner").classList.remove("flipped");
  }

  flippedCards = [];
  lockedBoard = false;

  // 🎯 Check Win Condition
  if (matchedPairs === totalPairs) {
    handleGameWin();
  }
}

// 🎉 Handle Win & Best Score
function handleGameWin() {
  stopTimer();

  const savedBest = parseInt(localStorage.getItem(getBestScoreKey()), 10);
  const isNewRecord = !savedBest || moves < savedBest;

  if (isNewRecord) {
    localStorage.setItem(getBestScoreKey(), moves);
    bestScoreDisplay.textContent = moves;
    recordBadge.classList.remove("hidden");
  }

  finalMovesDisplay.textContent = moves;
  finalTimeDisplay.textContent = formatTime(secondsElapsed);

  setTimeout(() => {
    winModal.classList.remove("hidden");
    winModal.classList.add("flex");
  }, 450);
}

// 🔁 Event Listeners
resetBtn.addEventListener("click", createBoard);
playAgainBtn.addEventListener("click", createBoard);
difficultySelect.addEventListener("change", createBoard);

// ▶️ Start Game
createBoard();
