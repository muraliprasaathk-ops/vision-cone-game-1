export class HUD {
  constructor() {
    this.levelEl = document.getElementById("level-display");
    this.statusEl = document.getElementById("status-display");
  }

  setLevel(levelNumber) {
    if (this.levelEl) this.levelEl.textContent = String(levelNumber);
  }

  setStatus(statusText, stateClass = "stealth") {
    if (this.statusEl) {
      this.statusEl.textContent = statusText;
      this.statusEl.className = `status-badge ${stateClass}`;
    }
  }
}
