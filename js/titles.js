// ============================================================
//  titles.js — Sistema de títulos por tempo de sobrevivência
// ============================================================

class TitleSystem {
  constructor(cfg) {
    // Ordena por threshold crescente
    this.titles = [...cfg.titles].sort((a, b) => a.minSeconds - b.minSeconds);
    this.lastTitle = null;
    this.popupEl = document.getElementById('titlePopup');
    this.popupTextEl = document.getElementById('titlePopupText');
    this._popupTimeout = null;
  }

  // Retorna o objeto de título atual para um dado tempo
  getCurrent(seconds) {
    let current = this.titles[0];
    for (const t of this.titles) {
      if (seconds >= t.minSeconds) current = t;
      else break;
    }
    return current;
  }

  // Chama a cada frame durante o jogo. Dispara popup quando muda de título.
  tick(seconds) {
    const current = this.getCurrent(seconds);
    if (!this.lastTitle || current.title !== this.lastTitle.title) {
      this.lastTitle = current;
      // Não mostra popup no título inicial (0s)
      if (current.minSeconds > 0) {
        this._showPopup(current);
      }
    }
    return current;
  }

  reset() {
    this.lastTitle = null;
    clearTimeout(this._popupTimeout);
    if (this.popupEl) this.popupEl.classList.remove('show');
  }

  _showPopup(titleObj) {
    if (!this.popupEl) return;
    clearTimeout(this._popupTimeout);
    this.popupTextEl.textContent = titleObj.title;
    this.popupTextEl.style.color = titleObj.color;
    this.popupEl.classList.add('show');
    this._popupTimeout = setTimeout(() => {
      this.popupEl.classList.remove('show');
    }, 2800);
  }
}
