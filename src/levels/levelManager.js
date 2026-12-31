import { LEVELS } from "./levels.js";

export class LevelManager {
  constructor() {
    this.currentIndex = 0;
  }

  getCurrentLevel() {
    return LEVELS[this.currentIndex];
  }
}
