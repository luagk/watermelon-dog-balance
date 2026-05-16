// ============================================================
//  particles.js — Sistema de partículas (splash d'água)
// ============================================================

class Particles {
  constructor() {
    this.list = [];
  }

  spawnSplash(x, y) {
    for (let i = 0; i < 30; i++) {
      const ang = -Math.PI * 0.9 + Math.random() * Math.PI * 1.8;
      const spd = 2.5 + Math.random() * 6;
      this.list.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2,
        life:  1,
        decay: 0.022 + Math.random() * 0.018,
        r:     4 + Math.random() * 8,
        hue:   195 + Math.random() * 25,
      });
    }
  }

  update() {
    this.list = this.list.filter(p => p.life > 0);
    this.list.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += 0.22;
      p.life -= p.decay;
    });
  }

  draw(ctx) {
    this.list.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.life * 0.9;
      ctx.fillStyle   = `hsl(${p.hue},80%,65%)`;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r, p.r * 0.55, Math.atan2(p.vy, p.vx), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  reset() {
    this.list = [];
  }
}
