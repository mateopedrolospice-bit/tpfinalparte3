/* Minijuegos — La Casa de Asterión */

// ========== ECO DEL LABERINTO ==========
(function () {
  const canvas = document.getElementById('ecoCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('eco-score');
  const startBtn = document.getElementById('eco-start');

  let ecos = [];
  let score = 0;
  let timeLeft = 30;
  let running = false;
  let lastSpawn = 0;
  let timerId = null;
  let animId = null;

  function resize() {
    // keep internal resolution
  }

  function spawnEco() {
    ecos.push({
      x: 40 + Math.random() * (canvas.width - 80),
      y: 40 + Math.random() * (canvas.height - 80),
      r: 18 + Math.random() * 14,
      life: 1.4 + Math.random() * 0.8,
      maxLife: 1.4 + Math.random() * 0.8,
      hit: false
    });
  }

  function draw() {
    ctx.fillStyle = '#0a0806';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // subtle grid / stone feel
    ctx.strokeStyle = 'rgba(74,64,53,0.25)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
    }
    for (let j = 0; j < canvas.height; j += 40) {
      ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(canvas.width, j); ctx.stroke();
    }

    ecos.forEach(e => {
      if (e.hit) return;
      const alpha = Math.max(0, e.life / e.maxLife);
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 180, 90, ${0.15 + alpha * 0.55})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(184, 148, 58, ${0.4 + alpha * 0.6})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      // inner ring
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * 0.45, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232, 217, 184, ${alpha * 0.7})`;
      ctx.stroke();
    });

    if (!running) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#e8d9b8';
      ctx.font = '20px Cinzel, serif';
      ctx.textAlign = 'center';
      ctx.fillText(timeLeft <= 0 && score > 0 ? 'Fin — ' + score + ' puntos' : 'Presioná Comenzar', canvas.width / 2, canvas.height / 2);
    }
  }

  function update(dt) {
    if (!running) return;
    ecos.forEach(e => { e.life -= dt; });
    ecos = ecos.filter(e => e.life > 0 && !e.hit);

    lastSpawn += dt;
    if (lastSpawn > 0.55) {
      spawnEco();
      lastSpawn = 0;
    }
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
    animId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('click', (ev) => {
    if (!running) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (ev.clientX - rect.left) * scaleX;
    const my = (ev.clientY - rect.top) * scaleY;

    for (let i = ecos.length - 1; i >= 0; i--) {
      const e = ecos[i];
      const dx = mx - e.x, dy = my - e.y;
      if (dx * dx + dy * dy <= e.r * e.r) {
        e.hit = true;
        score += Math.ceil(10 * (e.life / e.maxLife) + 5);
        scoreEl.textContent = `Puntos: ${score} · Tiempo: ${timeLeft}`;
        break;
      }
    }
  });

  startBtn.addEventListener('click', () => {
    score = 0;
    timeLeft = 30;
    ecos = [];
    running = true;
    lastSpawn = 0;
    scoreEl.textContent = `Puntos: 0 · Tiempo: 30`;
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      timeLeft--;
      scoreEl.textContent = `Puntos: ${score} · Tiempo: ${timeLeft}`;
      if (timeLeft <= 0) {
        running = false;
        clearInterval(timerId);
      }
    }, 1000);
  });

  draw();
  animId = requestAnimationFrame(loop);
})();


// ========== PASILLOS INFINITOS ==========
(function () {
  const canvas = document.getElementById('pasilloCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('pasillo-score');
  const startBtn = document.getElementById('pasillo-start');

  const W = canvas.width, H = canvas.height;
  let player = { x: W / 2, y: H - 50, w: 22, h: 28 };
  let obstacles = [];
  let dist = 0;
  let lives = 3;
  let speed = 2.2;
  let running = false;
  let keys = {};
  let invuln = 0;
  let spawnTimer = 0;
  let animId = null;

  function reset() {
    player.x = W / 2;
    obstacles = [];
    dist = 0;
    lives = 3;
    speed = 2.2;
    invuln = 0;
    spawnTimer = 0;
    scoreEl.textContent = `Distancia: 0 · Vidas: 3`;
  }

  function spawnObstacle() {
    const lane = Math.floor(Math.random() * 5);
    const laneW = W / 5;
    obstacles.push({
      x: lane * laneW + laneW * 0.25,
      y: -40,
      w: laneW * 0.5,
      h: 28
    });
  }

  function draw() {
    // background
    ctx.fillStyle = '#0c0a08';
    ctx.fillRect(0, 0, W, H);

    // vertical corridor lines
    ctx.strokeStyle = 'rgba(58, 50, 40, 0.7)';
    ctx.lineWidth = 2;
    for (let i = 1; i < 5; i++) {
      const x = (W / 5) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }

    // floor perspective feel
    ctx.fillStyle = 'rgba(42, 35, 28, 0.4)';
    ctx.fillRect(0, H - 60, W, 60);

    // obstacles (columns)
    obstacles.forEach(o => {
      ctx.fillStyle = '#3d3428';
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.strokeStyle = '#b8943a';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(o.x, o.y, o.w, o.h);
      // top cap
      ctx.fillStyle = '#5a4a30';
      ctx.fillRect(o.x - 2, o.y - 6, o.w + 4, 8);
    });

    // player (Asterion silhouette-ish)
    ctx.save();
    if (invuln > 0 && Math.floor(invuln * 10) % 2 === 0) {
      ctx.globalAlpha = 0.4;
    }
    ctx.fillStyle = '#c4a050';
    ctx.fillRect(player.x - player.w / 2, player.y - player.h / 2, player.w, player.h);
    ctx.strokeStyle = '#e8d9b8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(player.x - player.w / 2, player.y - player.h / 2, player.w, player.h);
    // horns hint
    ctx.beginPath();
    ctx.moveTo(player.x - 8, player.y - player.h / 2);
    ctx.lineTo(player.x - 12, player.y - player.h / 2 - 10);
    ctx.moveTo(player.x + 8, player.y - player.h / 2);
    ctx.lineTo(player.x + 12, player.y - player.h / 2 - 10);
    ctx.strokeStyle = '#d4b45a';
    ctx.stroke();
    ctx.restore();

    if (!running) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#e8d9b8';
      ctx.font = '18px Cinzel, serif';
      ctx.textAlign = 'center';
      const msg = lives <= 0 ? `Caíste · Distancia: ${Math.floor(dist)}` : 'Presioná Comenzar';
      ctx.fillText(msg, W / 2, H / 2);
    }
  }

  function update() {
    if (!running) return;

    if (keys['ArrowLeft'] || keys['a'] || keys['A']) player.x -= 4.5;
    if (keys['ArrowRight'] || keys['d'] || keys['D']) player.x += 4.5;
    player.x = Math.max(player.w / 2 + 4, Math.min(W - player.w / 2 - 4, player.x));

    speed = 2.2 + dist / 400;
    dist += speed * 0.15;

    spawnTimer++;
    if (spawnTimer > Math.max(25, 55 - dist / 50)) {
      spawnObstacle();
      spawnTimer = 0;
    }

    obstacles.forEach(o => { o.y += speed; });
    obstacles = obstacles.filter(o => o.y < H + 20);

    if (invuln > 0) invuln -= 1 / 60;
    else {
      for (const o of obstacles) {
        if (
          player.x + player.w / 2 > o.x &&
          player.x - player.w / 2 < o.x + o.w &&
          player.y + player.h / 2 > o.y &&
          player.y - player.h / 2 < o.y + o.h
        ) {
          lives--;
          invuln = 1.2;
          scoreEl.textContent = `Distancia: ${Math.floor(dist)} · Vidas: ${lives}`;
          if (lives <= 0) running = false;
          break;
        }
      }
    }

    scoreEl.textContent = `Distancia: ${Math.floor(dist)} · Vidas: ${lives}`;
  }

  function loop() {
    update();
    draw();
    animId = requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', e => {
    keys[e.key] = true;
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  });
  window.addEventListener('keyup', e => { keys[e.key] = false; });

  startBtn.addEventListener('click', () => {
    reset();
    running = true;
  });

  draw();
  animId = requestAnimationFrame(loop);
})();
