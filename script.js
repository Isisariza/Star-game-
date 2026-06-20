const star = document.getElementById("star");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const restartBtn = document.getElementById("restart");

let score = 0;
let time = 30;
let gameOver = false;

function moveStar() {
  if (gameOver) return;

  const gameArea = document.getElementById("game-area");

  const x = Math.random() * (gameArea.clientWidth - 50);
  const y = Math.random() * (gameArea.clientHeight - 50);

  star.style.left = x + "px";
  star.style.top = y + "px";
}

star.addEventListener("click", () => {
  if (gameOver) return;

  score++;
  scoreText.textContent = score;

  moveStar();
});

function startTimer() {
  const timer = setInterval(() => {
    time--;
    timeText.textContent = time;

    if (time <= 0) {
      clearInterval(timer);

      gameOver = true;

      alert("Game Over! Your score was " + score);
    }
  }, 1000);
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

moveStar();
startTimer();
