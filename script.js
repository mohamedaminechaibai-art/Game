// 🎴 Emojis
const emojis = [
  "<img src='taoos.jpg'>",
  "<img src='alian.jpg'>",
  "<img src='bear.jpg'>",
  "<img src='cat.jpg'>",
  "<img src='cock.jpg'>",
  "<img src='shark.jpg'>",
  "<img src='tiger.jpg'>",
  "<img src='black tiger.jpg'>",
  "<img src='téléchargement (3).jpg'>",
  "<img src='eagle.jpg'>",
];

// 🧩 Game state
let cards = [];
let flippedCards = [];
let lockedBoard = false;
let moves = 0;
let matchedCards = 0;

// 🎯 DOM
const gameBoard = document.getElementById("game-board");
const movesDisplay = document.getElementById("moves");
const resetBtn = document.getElementById("reset");
const bestScoreDisplay = document.getElementById("best-score");
const recordDisplay = document.getElementById("record");

// 🔀 Shuffle
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// 🏗️ Create board
function createBoard() {
  gameBoard.innerHTML = "";
  moves = 0;
  matchedCards = 0;
  flippedCards = [];
  lockedBoard = false;
  movesDisplay.textContent = moves;

  cards = shuffle([...emojis, ...emojis]);

  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.className = "card perspective";
    card.dataset.index = index;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back">${emoji}</div>
      </div>
    `;

    card.addEventListener("click", () => flipCard(card));
    gameBoard.appendChild(card);
  });
}

// 🔄 Flip card
function flipCard(card) {
  if (lockedBoard) return;

  const inner = card.querySelector(".card-inner");
  if (inner.classList.contains("flipped")) return;

  inner.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    lockedBoard = true;
    moves++;
    movesDisplay.textContent = moves;
    setTimeout(checkMatch, 800);
  }
}

// ✅ Check match
function checkMatch() {
  const [card1, card2] = flippedCards;
  const i1 = card1.dataset.index;
  const i2 = card2.dataset.index;

  if (cards[i1] === cards[i2]) {
    matchedCards += 2;
  } else {
    card1.querySelector(".card-inner").classList.remove("flipped");
    card2.querySelector(".card-inner").classList.remove("flipped");
  }

  flippedCards = [];
  lockedBoard = false;

  // 🎯 GAME FINISHED → Update Best Score
  if (matchedCards === cards.length) {
    const currentBest = parseInt(bestScoreDisplay.textContent.split(" ")[1]) || 0;

    if (currentBest === 0 || moves < currentBest) {
      bestScoreDisplay.textContent = `Best: ${moves}`;

      // 💥 BOOM effect
      recordDisplay.classList.remove("show");
      void recordDisplay.offsetWidth; // Force reflow to restart animation
      recordDisplay.classList.add("show");

      setTimeout(() => {
        recordDisplay.classList.remove("show");
      }, 4500);
    }
  }
}

// 🔁 Restart
resetBtn.addEventListener("click", createBoard);

// ▶️ Start game
createBoard();
