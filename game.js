let canvas, ctx;
let hearts = [];
let score = 0;
let gameInterval;

function startGame() {
  canvas = document.getElementById("gameCanvas");
  ctx = canvas.getContext("2d");

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  canvas.addEventListener("touchstart", catchHeart);
  canvas.addEventListener("click", catchHeart);

  gameInterval = setInterval(updateGame, 30);
}

function resizeCanvas() {
  canvas.width = window.innerWidth * 0.9;
  canvas.height = window.innerHeight * 0.6;
}

function createHeart() {
  hearts.push({
    x: Math.random() * canvas.width,
    y: -30,
    size: 30,
    speed: 2 + Math.random() * 3
  });
}

function drawHeart(x, y, size) {
  ctx.shadowColor = "#00ff9c";
  ctx.shadowBlur = 15;
  ctx.font = size + "px Arial";
  ctx.fillText("💚", x, y);
  ctx.shadowBlur = 0;
}


function updateGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.03) createHeart();

  hearts.forEach(h => {
    h.y += h.speed;
    drawHeart(h.x, h.y, h.size);
  });

  hearts = hearts.filter(h => h.y < canvas.height + 40);
}

function catchHeart(e) {
  const rect = canvas.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

  hearts.forEach((h, index) => {
    if (
      x > h.x && x < h.x + h.size &&
      y > h.y - h.size && y < h.y
    ) {
      hearts.splice(index, 1);
      score++;
      document.getElementById("score").innerText = score;

      if (score === 25) {
        endGame();
      }
    }
  });
}

function endGame() {
  clearInterval(gameInterval);
  setTimeout(() => {
    startWrapped();
  }, 500);
}


