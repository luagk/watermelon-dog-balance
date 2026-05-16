// ============================================================
//  physics.js — Lógica de física da prancha e do cachorro
// ============================================================

class Physics {
  constructor(cfg) {
    this.cfg = cfg;
    this.maxAngle = cfg.maxAngleDeg * Math.PI / 180;
    this.reset();
  }

  reset() {
    this.boardAngle   = 0;
    this.boardAngVel  = 0;
    this.boardAngAcc  = 0;
    this.dogX         = 0;   // -1 (esquerda) a +1 (direita)
    this.bobPhase     = 0;
    this.bobY         = 0;
    this.perturbTimer = 0;
    this.difficulty   = 1;
    this.elapsed      = 0;
  }

  // Retorna true se caiu (game over)
  update(dt, inputDir, elapsed) {
    this.elapsed   = elapsed;
    this.difficulty = 1 + elapsed / this.cfg.difficultyRampSeconds;

    // Bob do barril
    this.bobPhase += dt * 1.25;
    this.bobY = Math.sin(this.bobPhase) * 4;

    // Movimento do cachorro
    this.dogX += inputDir * this.cfg.dogSpeed * 60 * dt;
    this.dogX = Math.max(-1, Math.min(1, this.dogX));

    // Perturbação aleatória
    this.perturbTimer += dt;
    if (this.perturbTimer > this.cfg.perturbInterval) {
      this.perturbTimer = 0;
      this.boardAngAcc += (Math.random() - 0.5) * this.cfg.basePerturb * this.difficulty;
    }

    // Torque do cachorro
    this.boardAngAcc += this.dogX * this.cfg.dogMass * this.difficulty;

    // Componente gravitacional da inclinação
    this.boardAngAcc += Math.sin(this.boardAngle) * 0.00028;

    // Integração
    this.boardAngVel += this.boardAngAcc;
    this.boardAngVel *= this.cfg.damping;
    this.boardAngle  += this.boardAngVel;
    this.boardAngAcc  = 0;

    return Math.abs(this.boardAngle) > this.maxAngle;
  }
}
