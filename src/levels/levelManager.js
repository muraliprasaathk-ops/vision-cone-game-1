import { LEVELS } from "./levels.js";

export class LevelManager {
  constructor() {
    this.currentIndex = 0;
  }

  getTotalLevels() {
    return LEVELS.length;
  }

  getCurrentLevel() {
    return LEVELS[this.currentIndex];
  }

  hasNextLevel() {
    return this.currentIndex < LEVELS.length - 1;
  }

  nextLevel() {
    if (this.hasNextLevel()) {
      this.currentIndex += 1;
      return true;
    }
    return false;
  }

  reset() {
    this.currentIndex = 0;
  }
}
