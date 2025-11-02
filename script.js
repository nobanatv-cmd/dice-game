let score = 0;
let specialNumber = 0;
let gameOver = false;
let ranking = [];

const scoreEl = document.getElementById('score');
const specialEl = document.getElementById('special');
const diceValueEl = document.getElementById('diceValue');
const messageEl = document.getElementById('message');
const rankingListEl = document.getElementById('rankingList');
const diceImg = document.getElementById('diceImg');

const rollBtn = document.getElementById('rollBtn');
const restartBtn = document.getElementById('restartBtn');

function generateSpecialNumber() {
  specialNumber = Math.floor(Math.random() * 6) + 1;
  specialEl.textContent = specialNumber;
}

function rollDice() {
  if(gameOver) return;

  const dice = Math.floor(Math.random() * 6) + 1;
  diceValueEl.textContent = dice;

  if(dice === 6) {
    gameOver = true;
    messageEl.textContent = "💥 폭탄! 게임 종료!";
    diceImg.src = "https://upload.wikimedia.org/wikipedia/commons/e/e3/Bomb_icon.svg";
    updateRanking();
    return;
  }

  diceImg.src = `https://upload.wikimedia.org/wikipedia/commons/${["1/1b","5/5a","f/fd","2/26","0/08","2/2c"][dice-1]}/Dice-${dice}-b.svg`;

  if(dice === specialNumber) {
    score += dice * 2;
    messageEl.textContent = "⭐ 특별 숫자! 점수 2배!";
  } else {
    score += dice;
    messageEl.textContent = "";
  }

  scoreEl.textContent = score;
  generateSpecialNumber();
}

function restartGame() {
  score = 0;
  gameOver = false;
  scoreEl.textContent = score;
  diceValueEl.textContent = "-";
  messageEl.textContent = "";
  diceImg.src = "https://upload.wikimedia.org/wikipedia/commons/1/1b/Dice-1-b.svg";
  generateSpecialNumber();
}

function updateRanking() {
  ranking.push(score);
  ranking.sort((a,b) => b - a);
  ranking = ranking.slice(0, 10);
  rankingListEl.innerHTML = "";
  ranking.forEach((s) => {
    const li = document.createElement('li');
    li.textContent = s;
    rankingListEl.appendChild(li);
  });
}

generateSpecialNumber();

rollBtn.addEventListener('click', rollDice);
restartBtn.addEventListener('click', restartGame);
