export class HUD {
  constructor() {
    this.levelEl = document.getElementById("level-display");
    this.statusEl = document.getElementById("status-display");
  }

  setLevel(levelNumber) {
    if (this.levelEl) this.levelEl.textContent = String(levelNumber);
  }

  setStatus(statusText) {
    if (this.statusEl) this.statusEl.textContent = statusText;
  }
}
