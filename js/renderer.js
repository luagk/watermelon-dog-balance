// ============================================================
//  renderer.js — Toda a renderização no canvas
// ============================================================

const BOARD_PIVOT_Y_OFFSET = 145; // px acima do fundo do canvas
const BARREL_Y_OFFSET      = 92;  // px acima do fundo do canvas

class Renderer {
  constructor(canvas, cfg) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.W      = canvas.width;
    this.H      = canvas.height;
    this.cfg    = cfg;

    this.PIVOT_Y  = this.H - BOARD_PIVOT_Y_OFFSET;
    this.BARREL_Y = this.H - BARREL_Y_OFFSET;

    this.dogImg = new Image();
    this.dogImg.src = cfg.dogImageSrc;
  }

  clear() {
    this.ctx.clearRect(0, 0, this.W, this.H);
  }

  drawBackground(ts) {
    const { ctx, W, H, cfg } = this;
    const sky = cfg.colors.sky;

    const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.62);
    skyG.addColorStop(0,   sky[0]);
    skyG.addColorStop(0.5, sky[1]);
    skyG.addColorStop(1,   sky[2]);
    ctx.fillStyle = skyG;
    ctx.fillRect(0, 0, W, H * 0.62);

    // Estrelas
    const stars = [[42,28],[118,14],[198,46],[318,18],[418,36],[62,82],[382,68],[242,92],[460,48],[165,105],[88,55],[300,70]];
    stars.forEach(([sx, sy]) => {
      const pulse = 0.5 + Math.sin(ts * 0.001 + sx) * 0.5;
      ctx.fillStyle = `rgba(255,255,255,${0.4 + pulse * 0.6})`;
      ctx.beginPath(); ctx.arc(sx, sy, 1 + pulse * 0.8, 0, Math.PI * 2); ctx.fill();
    });

    // Lua
    const moonG = ctx.createRadialGradient(390, 58, 0, 390, 58, 36);
    moonG.addColorStop(0,    '#fffbe0');
    moonG.addColorStop(0.55, '#ffe070');
    moonG.addColorStop(1,    'rgba(255,200,50,0)');
    ctx.fillStyle = moonG;
    ctx.beginPath(); ctx.arc(390, 58, 36, 0, Math.PI * 2); ctx.fill();

    // Água
    const wtr = cfg.colors.water;
    const waterG = ctx.createLinearGradient(0, H * 0.59, 0, H);
    waterG.addColorStop(0,   wtr[0]);
    waterG.addColorStop(0.3, wtr[1]);
    waterG.addColorStop(1,   wtr[2]);
    ctx.fillStyle = waterG;
    ctx.fillRect(0, H * 0.59, W, H);

    // Ondas
    const t = ts * 0.001;
    for (let w = 0; w < 5; w++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(120,210,255,${0.06 + w * 0.04})`;
      ctx.lineWidth   = 1 + w * 0.3;
      const wy = H * 0.61 + w * 26;
      ctx.moveTo(0, wy);
      for (let x = 0; x <= W; x += 6) {
        ctx.lineTo(x, wy + Math.sin(x * 0.022 + t + w) * (5 + w * 2) + Math.sin(x * 0.04 - t * 1.4) * 2.5);
      }
      ctx.stroke();
    }

    // Brilho na água
    for (let i = 0; i < 7; i++) {
      const sx = (i * 73 + t * 25) % W;
      const sy = H * 0.66 + (i * 37) % (H * 0.28);
      ctx.strokeStyle = `rgba(160,235,255,${0.08 + Math.sin(t + i) * 0.04})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 18, sy); ctx.stroke();
    }
  }

  drawBarrel(bobY) {
    const { ctx, W, cfg } = this;
    const BW = cfg.barrel.width, BH = cfg.barrel.height;
    const by = this.BARREL_Y + bobY;

    ctx.save();
    ctx.translate(W / 2, by);

    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(0, BH / 2 + 6, BW * 0.52, 9, 0, 0, Math.PI * 2); ctx.fill();

    // Corpo
    const bg = ctx.createLinearGradient(-BW / 2, 0, BW / 2, 0);
    bg.addColorStop(0,    cfg.colors.barrelDark);
    bg.addColorStop(0.28, '#8b4513');
    bg.addColorStop(0.6,  cfg.colors.barrelLight);
    bg.addColorStop(1,    cfg.colors.barrelDark);
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(-BW / 2, -BH / 2, BW, BH, [6, 6, 9, 9]); ctx.fill();

    // Veio da madeira
    ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * 13, -BH / 2 + 5); ctx.lineTo(i * 13, BH / 2 - 5); ctx.stroke();
    }

    // Aros metálicos
    [-BH * 0.3, 0, BH * 0.3].forEach(ry => {
      const rg = ctx.createLinearGradient(-BW / 2, 0, BW / 2, 0);
      rg.addColorStop(0, '#555'); rg.addColorStop(0.5, '#ddd'); rg.addColorStop(1, '#444');
      ctx.fillStyle = rg;
      ctx.fillRect(-BW / 2 - 2, ry - 4, BW + 4, 8);
    });

    // Tampa
    ctx.fillStyle = '#5e2a0a'; ctx.beginPath(); ctx.ellipse(0, -BH / 2, BW / 2, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.ellipse(-7, -BH / 2, BW / 3, 6, 0, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  drawBoard(angle, bobY) {
    const { ctx, W, cfg } = this;
    const BW = cfg.board.width, BH = cfg.board.height;
    const maxAngle = cfg.maxAngleDeg * Math.PI / 180;

    ctx.save();
    ctx.translate(W / 2, this.PIVOT_Y + bobY);
    ctx.rotate(angle);

    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(-BW / 2 + 4, 4, BW, BH);

    // Madeira
    const bg = ctx.createLinearGradient(0, -BH / 2, 0, BH / 2);
    bg.addColorStop(0,   cfg.colors.boardTop);
    bg.addColorStop(0.4, cfg.colors.boardMid);
    bg.addColorStop(1,   cfg.colors.boardBot);
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(-BW / 2, -BH / 2, BW, BH, 4); ctx.fill();

    // Tábuas
    ctx.strokeStyle = 'rgba(0,0,0,0.14)'; ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(i * 42, -BH / 2 + 2); ctx.lineTo(i * 42, BH / 2 - 2); ctx.stroke();
    }

    // Brilho no topo
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(-BW / 2 + 4, -BH / 2 + 2, BW - 8, 3);

    // Zona de perigo (vermelho)
    const danger = Math.max(0, (Math.abs(angle) / maxAngle - 0.6) / 0.4);
    if (danger > 0) {
      ctx.fillStyle = `rgba(255,50,50,${danger * 0.38})`;
      ctx.beginPath(); ctx.roundRect(-BW / 2, -BH / 2, BW, BH, 4); ctx.fill();
    }

    ctx.restore();
  }

  drawDog(angle, relX, bobY) {
    const { ctx, W, cfg } = this;
    const localX = relX * (cfg.board.width / 2 - 26);
    const worldX = W / 2 + localX * Math.cos(angle);
    const worldY = this.PIVOT_Y + bobY + localX * Math.sin(angle);

    ctx.save();
    ctx.translate(worldX, worldY);
    ctx.rotate(angle);

    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 4, 24, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Imagem
    if (this.dogImg.complete && this.dogImg.naturalWidth > 0) {
      ctx.drawImage(this.dogImg, -cfg.dogDrawWidth / 2, -cfg.dogDrawHeight, cfg.dogDrawWidth, cfg.dogDrawHeight);
    }

    ctx.restore();
  }

  drawBalanceBar(angle) {
    const { ctx, W, H, cfg } = this;
    const maxAngle = cfg.maxAngleDeg * Math.PI / 180;
    const bw = 130, bh = 10, bx = W / 2 - 65, by = H - 28;

    ctx.save(); ctx.globalAlpha = 0.75;
    ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.roundRect(bx-2, by-2, bw+4, bh+4, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 5); ctx.fill();

    const pct = Math.max(-1, Math.min(1, angle / maxAngle));
    const fillW = (bw / 2) * Math.abs(pct);
    const fillX = pct >= 0 ? W / 2 : W / 2 - fillW;
    const hue   = 120 - Math.abs(pct) * 120;
    ctx.fillStyle = `hsl(${hue},80%,52%)`;
    ctx.beginPath(); ctx.roundRect(fillX, by, fillW, bh, 5); ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2, by - 2); ctx.lineTo(W / 2, by + bh + 2); ctx.stroke();

    const dotX = W / 2 + pct * bw / 2;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(dotX, by + bh / 2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `hsl(${hue},80%,52%)`; ctx.beginPath(); ctx.arc(dotX, by + bh / 2, 5, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }
}
