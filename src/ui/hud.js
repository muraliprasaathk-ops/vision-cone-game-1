export class HUD {
  constructor() {
    this.levelEl = document.getElementById("level-display");
    this.timeEl = document.getElementById("time-display");
    this.scoreEl = document.getElementById("score-display");
    this.statusEl = document.getElementById("status-display");
  }

  setLevel(levelNumber, totalLevels) {
    if (this.levelEl) {
      this.levelEl.textContent = totalLevels ? `${levelNumber} / ${totalLevels}` : String(levelNumber);
    }
  }

  setTime(seconds) {
    if (this.timeEl) this.timeEl.textContent = `${seconds.toFixed(1)}s`;
  }

  setScore(score) {
    if (this.scoreEl) this.scoreEl.textContent = String(score);
  }

  setStatus(statusText, stateClass = "stealth") {
    if (this.statusEl) {
      this.statusEl.textContent = statusText;
      this.statusEl.className = `status-badge ${stateClass}`;
    }
  }
}
