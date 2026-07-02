const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const ringsEl = document.getElementById('rings');

let score = 0;
let rings = 0;
let gameSpeed = 4;

// Sonic
const sonic = {
  x: 100,
  y: 250,
  width: 50,
  height: 50,
  speedY: 0,
  jumping: false,
  frame: 0
};

// Gravidade e pulo
const gravity = 0.8;
const jumpPower = -18;

// Obstáculos e rings
let obstacles = [];
let ringItems = [];

// Controles
const keys = {};

window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);

// Loop principal
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Fundo simples
  ctx.fillStyle = '#5C94FC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Chão
  ctx.fillStyle = '#00C800';
  ctx.fillRect(0, 300, canvas.width, 100);

  // Sonic (desenho simples por enquanto)
  ctx.fillStyle = 'white';
  ctx.fillRect(sonic.x, sonic.y, sonic.width, sonic.height);
  
  // Olhos
  ctx.fillStyle = 'white';
  ctx.fillRect(sonic.x + 10, sonic.y + 10, 15, 15);
  ctx.fillRect(sonic.x + 30, sonic.y + 10, 15, 15);

  // Movimento
  if (keys[' '] && !sonic.jumping) {
    sonic.speedY = jumpPower;
    sonic.jumping = true;
  }

  sonic.speedY += gravity;
  sonic.y += sonic.speedY;

  // Colisão com chão
  if (sonic.y >= 250) {
    sonic.y = 250;
    sonic.speedY = 0;
    sonic.jumping = false;
  }

  // Gerar obstáculos e rings
  if (Math.random() < 0.02) {
    obstacles.push({
      x: canvas.width,
      y: 250,
      width: 40,
      height: 50
    });
  }

  if (Math.random() < 0.03) {
    ringItems.push({
      x: canvas.width,
      y: 150 + Math.random() * 100,
      width: 25,
      height: 25,
      collected: false
    });
  }

  // Atualizar e desenhar obstáculos
  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obs = obstacles[i];
    obs.x -= gameSpeed;
    ctx.fillStyle = '#F00';
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

    // Colisão
    if (
      sonic.x < obs.x + obs.width &&
      sonic.x + sonic.width > obs.x &&
      sonic.y < obs.y + obs.height &&
      sonic.y + sonic.height > obs.y
    ) {
      alert('Game Over! Score: ' + score);
      location.reload();
    }

    if (obs.x < -50) obstacles.splice(i, 1);
  }

  // Anéis
  for (let i = ringItems.length - 1; i >= 0; i--) {
    const ring = ringItems[i];
    ring.x -= gameSpeed;
    
    ctx.fillStyle = '#FF0';
    ctx.beginPath();
    ctx.arc(ring.x + 12, ring.y + 12, 12, 0, Math.PI * 2);
    ctx.fill();

    // Coleta
    if (
      sonic.x < ring.x + ring.width &&
      sonic.x + sonic.width > ring.x &&
      sonic.y < ring.y + ring.height &&
      sonic.y + sonic.height > ring.y
    ) {
      rings++;
      ringsEl.textContent = rings;
      ringItems.splice(i, 1);
    }

    if (ring.x < -50) ringItems.splice(i, 1);
  }

  score++;
  scoreEl.textContent = score;

  // Aumentar dificuldade
  if (score % 500 === 0) gameSpeed += 0.5;

  requestAnimationFrame(gameLoop);
}

gameLoop();
