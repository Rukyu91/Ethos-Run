const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const gravity = 0.6;
const friction = 0.8;

let keys = {};

const player = {
  x: 100,
  y: 300,
  width: 50,
  height: 50,
  vx: 0,
  vy: 0,
  speed: 3,
  jumpStrength: -12,
  grounded: false,
  img: new Image()
};

player.img.src = './assets/diamond.png';

const platforms = [
  { x: 0, y: 350, width: 800, height: 50 },
  { x: 200, y: 280, width: 100, height: 20 },
  { x: 400, y: 220, width: 120, height: 20 },
  { x: 600, y: 160, width: 80, height: 20 }
];

document.addEventListener('keydown', e => keys[e.code] = true);
document.addEventListener('keyup', e => keys[e.code] = false);

function update() {
  // horizontal movement
  if (keys['ArrowRight']) player.vx = player.speed;
  else if (keys['ArrowLeft']) player.vx = -player.speed;
  else player.vx *= friction;

  // jump
  if (keys['Space'] && player.grounded) {
    player.vy = player.jumpStrength;
    player.grounded = false;
  }

  // apply gravity
  player.vy += gravity;
  player.x += player.vx;
  player.y += player.vy;

  // collision detection
  player.grounded = false;
  for (let p of platforms) {
    if (
      player.x < p.x + p.width &&
      player.x + player.width > p.x &&
      player.y < p.y + p.height &&
      player.y + player.height > p.y
    ) {
      // landed on platform
      player.y = p.y - player.height;
      player.vy = 0;
      player.grounded = true;
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of platforms) {
    ctx.fillStyle = '#444';
    ctx.fillRect(p.x, p.y, p.width, p.height);
  }
  ctx.drawImage(player.img, player.x, player.y, player.width, player.height);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();