// ============================================================
//  game.js — Loop principal e gerenciamento de estado
// ============================================================

class Game {
  constructor() {
    this.canvas    = document.getElementById('gameCanvas');
    this.W         = this.canvas.width;
    this.H         = this.canvas.height;

    this.renderer  = new Renderer(this.canvas, CONFIG);
    this.physics   = new Physics(CONFIG.physics);
    this.particles = new Particles();
    this.titleSys  = new TitleSystem(CONFIG);

    // Estado
    this.state     = 'menu'; // 'menu' | 'playing' | 'gameover'
    this.startTime = 0;
    this.elapsed   = 0;
    this.bestTime  = 0;
    this.lastTime  = 0;

    // Input
    this.keys      = {};
    this.mouseDown = false;
    this.mouseX    = 0;
    this.touchLeft = false;
    this.touchRight= false;

    this._bindInput();
    this._bindUI();
    requestAnimationFrame(ts => { this.lastTime = ts; this._loop(ts); });
  }

  // ── INPUT ─────────────────────────────────────────────────
  _bindInput() {
    document.addEventListener('keydown', e => {
      this.keys[e.key] = true;
      if (e.key.startsWith('Arrow')) e.preventDefault();
    });
    document.addEventListener('keyup', e => { this.keys[e.key] = false; });

    this.canvas.addEventListener('mousedown', e => { this.mouseDown = true; this.mouseX = e.offsetX; });
    this.canvas.addEventListener('mousemove', e => { if (this.mouseDown) this.mouseX = e.offsetX; });
    this.canvas.addEventListener('mouseup',   () => { this.mouseDown = false; });

    this.canvas.addEventListener('touchstart', e => {
      this.mouseDown = true;
      this.mouseX = e.touches[0].clientX - this.canvas.getBoundingClientRect().left;
    }, { passive: true });
    this.canvas.addEventListener('touchmove', e => {
      this.mouseX = e.touches[0].clientX - this.canvas.getBoundingClientRect().left;
    }, { passive: true });
    this.canvas.addEventListener('touchend', () => { this.mouseDown = false; });

    document.getElementById('touchLeft').addEventListener('touchstart',  e => { this.touchLeft = true;  e.preventDefault(); }, { passive: false });
    document.getElementById('touchLeft').addEventListener('touchend',    () => { this.touchLeft = false; });
    document.getElementById('touchRight').addEventListener('touchstart', e => { this.touchRight = true; e.preventDefault(); }, { passive: false });
    document.getElementById('touchRight').addEventListener('touchend',   () => { this.touchRight = false; });
  }

  _bindUI() {
    document.getElementById('startBtn').addEventListener('click',  () => this.startGame());
    document.getElementById('retryBtn').addEventListener('click',  () => this.startGame());
  }

  _getInput() {
    let dir = 0;
    if (this.keys['ArrowLeft']  || this.keys['a'] || this.keys['A'] || this.touchLeft)  dir = -1;
    if (this.keys['ArrowRight'] || this.keys['d'] || this.keys['D'] || this.touchRight) dir =  1;
    if (this.mouseDown) dir = this.mouseX < this.W / 2 ? -1 : 1;
    return dir;
  }

  // ── GAME FLOW ─────────────────────────────────────────────
  startGame() {
    this.state     = 'playing';
    this.startTime = performance.now();
    this.elapsed   = 0;
    this.physics.reset();
    this.particles.reset();
    this.titleSys.reset();
    document.getElementById('menuScreen').style.display = 'none';
    document.getElementById('gameOverScreen').classList.remove('show');
    document.getElementById('titlePopup').classList.remove('show');
  }

  _gameOver() {
    this.state = 'gameover';
    if (this.elapsed > this.bestTime) this.bestTime = this.elapsed;

    const finalTitle = this.titleSys.getCurrent(this.elapsed);
    document.getElementById('finalScore').textContent     = this.elapsed.toFixed(1) + 's';
    document.getElementById('bestScore').textContent      = '🏆 Recorde: ' + this.bestTime.toFixed(1) + 's';
    document.getElementById('finalTitle').textContent     = finalTitle.title;
    document.getElementById('finalTitle').style.color     = finalTitle.color;
    document.getElementById('gameOverScreen').classList.add('show');

    // Splash onde o barril está
    const splashX = this.W / 2;
    const splashY = this.H - 92 + this.physics.bobY - 20;
    this.particles.spawnSplash(splashX, splashY);
  }

  // ── LOOP ──────────────────────────────────────────────────
  _loop(ts) {
    const dt = Math.min((ts - this.lastTime) / 1000, 0.05);
    this.lastTime = ts;

    this.renderer.clear();
    this.renderer.drawBackground(ts);

    if (this.state === 'menu') {
      const idleAngle = Math.sin(ts * 0.0008) * 0.13;
      const idleBob   = Math.sin(ts * 0.001) * 4;
      this.renderer.drawBarrel(idleBob);
      this.renderer.drawBoard(idleAngle, idleBob);
      this.renderer.drawDog(idleAngle, 0, idleBob);
      this.particles.update();
      this.particles.draw(this.renderer.ctx);

    } else if (this.state === 'playing') {
      this.elapsed = (ts - this.startTime) / 1000;

      const dir   = this._getInput();
      const fell  = this.physics.update(dt, dir, this.elapsed);

      if (fell) {
        this._gameOver();
      } else {
        // Atualiza títulos e HUD
        const currentTitle = this.titleSys.tick(this.elapsed);
        document.getElementById('timerDisplay').textContent = this.elapsed.toFixed(1) + 's';
        document.getElementById('currentTitle').textContent  = currentTitle.title;
        document.getElementById('currentTitle').style.color  = currentTitle.color;
      }

      const p = this.physics;
      this.renderer.drawBarrel(p.bobY);
      this.renderer.drawBoard(p.boardAngle, p.bobY);
      this.renderer.drawDog(p.boardAngle, p.dogX, p.bobY);
      this.renderer.drawBalanceBar(p.boardAngle);
      this.particles.update();
      this.particles.draw(this.renderer.ctx);

    } else if (this.state === 'gameover') {
      const p = this.physics;
      const tilt = Math.sign(p.boardAngle || 1) * (CONFIG.physics.maxAngleDeg * Math.PI / 180) * 1.15;
      this.renderer.drawBarrel(p.bobY);
      this.renderer.drawBoard(tilt, p.bobY);
      this.particles.update();
      this.particles.draw(this.renderer.ctx);
    }

    requestAnimationFrame(ts => this._loop(ts));
  }
}

// Inicializa quando DOM estiver pronto
window.addEventListener('DOMContentLoaded', () => { new Game(); });
