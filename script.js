
const grid = document.getElementById("grid");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const startBtn = document.getElementById("start");
const restartBtn = document.getElementById("restart");
const resultDisplay = document.getElementById("result");

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
let score = 0;
let timer = 0;
let interval;

const emojis = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥝", "🍉", "🍒"];
const doubleEmojis = [...emojis, ...emojis];

function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

function createBoard() {
  const shuffled = shuffle(doubleEmojis);
  grid.innerHTML = "";
  cards = [];

  shuffled.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.dataset.index = index;
    card.innerText = "";
    grid.appendChild(card);
    cards.push(card);
    card.addEventListener("click", () => flipCard(card));
  });
}

function flipCard(card) {
  if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

  card.innerText = card.dataset.emoji;
  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

  if (isMatch) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matchedPairs++;
    score += 10;
    updateStats();
    resetTurn();

    if (matchedPairs === emojis.length) {
      clearInterval(interval);
      resultDisplay.innerHTML = `🎉 You won in ${timer} seconds!<br>Your final score: ${score}`;
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.innerText = "";
      secondCard.innerText = "";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 1000);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function updateStats() {
  scoreEl.textContent = score;
}

function startGame() {
  score = 0;
  timer = 0;
  matchedPairs = 0;
  updateStats();
  createBoard();
  resultDisplay.innerHTML = "";

  clearInterval(interval);
  timerEl.textContent = 0;
  interval = setInterval(() => {
    timer++;
    timerEl.textContent = timer;
  }, 1000);
}

startBtn.addEventListener("click", () => {
  startGame();
  startBtn.style.display = "none";
  restartBtn.style.display = "inline-block";
});

restartBtn.addEventListener("click", () => {
  startGame();
});
