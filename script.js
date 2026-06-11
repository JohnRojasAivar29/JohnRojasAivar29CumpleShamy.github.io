const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let particles = [];
let rockets = [];

function randomColor() {
  const colors = [
    "#00ff99",
    "#00ffff",
    "#ff00ff",
    "#fff700",
    "#ff005d",
    "#00ff00",
    "#ffffff",
    "#ff7b00"
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

function launchRocket() {
  rockets.push({
    x: Math.random() * canvas.width,
    y: canvas.height,
    targetY: Math.random() * canvas.height * 0.45 + 40,
    speed: Math.random() * 5 + 7,
    color: randomColor()
  });
}

function createFirework(x, y) {
  for (let i = 0; i < 120; i++) {
    particles.push({
      x: x,
      y: y,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 7 + 2,
      radius: Math.random() * 2 + 1.5,
      alpha: 1,
      gravity: 0.04,
      color: randomColor()
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  rockets.forEach((r, index) => {
    r.y -= r.speed;

    ctx.beginPath();
    ctx.arc(r.x, r.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = r.color;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(r.x, r.y + 15);
    ctx.lineTo(r.x, r.y + 60);
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 3;
    ctx.stroke();

    if (r.y <= r.targetY) {
      createFirework(r.x, r.y);
      rockets.splice(index, 1);
    }
  });

  particles.forEach((p, index) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed + p.gravity;
    p.speed *= 0.97;
    p.alpha -= 0.011;

    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.alpha <= 0) {
      particles.splice(index, 1);
    }
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}

setInterval(launchRocket, 650);

setTimeout(() => createFirework(canvas.width * 0.75, 120), 600);
setTimeout(() => createFirework(canvas.width * 0.25, 160), 1200);
setTimeout(() => createFirework(canvas.width * 0.55, 130), 1800);

animate();

const openBtn = document.getElementById("openBtn");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

openBtn.addEventListener("click", () => {
  modal.classList.add("show");
  createFirework(canvas.width / 2, 120);
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});

/* Música de fondo */
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let musicPlaying = false;

function startMusic() {
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicBtn.textContent = "⏸ Pausar";
  }).catch(() => {
    musicBtn.textContent = "🎵 Música";
  });
}

musicBtn.addEventListener("click", (event) => {
  event.stopPropagation();

  if (musicPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🎵 Música";
    musicPlaying = false;
  } else {
    startMusic();
  }
});

document.addEventListener("click", () => {
  if (!musicPlaying) {
    startMusic();
  }
}, { once: true });