import { InputHandler } from "./core/input.js";
import { circleRectIntersects } from "./core/collision.js";
import { Player } from "./entities/player.js";
import { Guard } from "./entities/guard.js";
import { MovingBlocker } from "./entities/blocker.js";
import { LevelManager } from "./levels/levelManager.js";
import { HUD } from "./ui/hud.js";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 600;

function configureCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = LOGICAL_WIDTH * dpr;
  canvas.height = LOGICAL_HEIGHT * dpr;
  canvas.style.width = `${LOGICAL_WIDTH}px`;
  canvas.style.height = `${LOGICAL_HEIGHT}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

configureCanvas();

const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayMessage = document.getElementById("overlay-message");
const overlayBtn = document.getElementById("overlay-btn");
const restartBtn = document.getElementById("restart-btn");

const input = new InputHandler();
const levelManager = new LevelManager();
const hud = new HUD();

let player = null;
let guards = [];
let movingBlockers = [];
let gameState = "menu"; // "menu" | "playing" | "caught" | "won"
let levelTime = 0;
let totalScore = 0;
let wasAlerted = false;
let lastTime = 0;

function loadCurrentLevel() {
  const level = levelManager.getCurrentLevel();
  player = new Player(level.playerStart.x, level.playerStart.y);
  movingBlockers = (level.movingBlockers || []).map((b) => new MovingBlocker(b));
  const obstacles = [...level.walls, ...movingBlockers];
  guards = level.guards.map((g) => {
    const guard = new Guard(g);
    guard.computeVisionCone(obstacles);
    return guard;
  });
  levelTime = 0;
  wasAlerted = false;
  hud.setLevel(levelManager.currentIndex + 1, levelManager.getTotalLevels());
  hud.setTime(0);
  hud.setScore(totalScore);
}

function showOverlay(title, message, buttonText) {
  overlayTitle.textContent = title;
  overlayMessage.textContent = message;
  overlayBtn.textContent = buttonText;
  overlay.classList.remove("hidden");
}

function hideOverlay() {
  overlay.classList.add("hidden");
}

function startGame() {
  loadCurrentLevel();
  gameState = "playing";
  hud.setStatus("Stealth", "stealth");
  hideOverlay();
}

function handleOverlayAction() {
  if (gameState === "won") {
    if (levelManager.hasNextLevel()) {
      levelManager.nextLevel();
    } else {
      levelManager.reset();
      totalScore = 0;
    }
  }
  startGame();
}

overlayBtn.addEventListener("click", handleOverlayAction);
restartBtn.addEventListener("click", () => {
  restartBtn.blur();
  startGame();
});

window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "r" && gameState !== "menu") {
    startGame();
  } else if ((e.key === "Enter" || e.key === " ") && gameState !== "playing") {
    e.preventDefault();
    handleOverlayAction();
  }
});

function update(dt) {
  if (gameState !== "playing") return;

  const level = levelManager.getCurrentLevel();
  const bounds = { width: LOGICAL_WIDTH, height: LOGICAL_HEIGHT };

  levelTime += dt;
  hud.setTime(levelTime);

  for (const blocker of movingBlockers) {
    blocker.update(dt);
  }

  const obstacles = [...level.walls, ...movingBlockers];
  player.update(dt, input, obstacles, bounds);
  for (const guard of guards) {
    guard.update(dt, obstacles);
  }

  const inSafeZone =
    level.safeZones &&
    level.safeZones.some((zone) =>
      circleRectIntersects(player.x, player.y, player.radius, zone)
    );

  let anyAlerted = false;
  let caught = false;

  for (const guard of guards) {
    const seesPlayer = !inSafeZone && guard.canSeePlayer(player, obstacles);
    if (seesPlayer) {
      guard.alertProgress = Math.min(1, guard.alertProgress + dt * 2.8);
      anyAlerted = true;
      if (guard.alertProgress >= 1) {
        caught = true;
      }
    } else {
      guard.alertProgress = Math.max(0, guard.alertProgress - dt * 1.5);
    }
  }

  if (caught) {
    gameState = "caught";
    hud.setStatus("Detected!", "alert");
    showOverlay(
      "Caught!",
      "A guard spotted you in their vision cone.",
      "Try Again"
    );
    return;
  } else if (anyAlerted) {
    wasAlerted = true;
    hud.setStatus("Suspicious!", "alert");
  } else {
    hud.setStatus("Stealth", "stealth");
  }

  // Check exit point for level completion
  if (circleRectIntersects(player.x, player.y, player.radius, level.exit)) {
    gameState = "won";
    const timeBonus = Math.max(100, Math.round(1000 - levelTime * 15));
    const stealthBonus = wasAlerted ? 0 : 250;
    const levelScore = timeBonus + stealthBonus;
    totalScore += levelScore;
    hud.setScore(totalScore);
    hud.setStatus("Cleared!", "won");

    const summary = `Time: ${levelTime.toFixed(1)}s | Level Score: +${levelScore}${
      stealthBonus > 0 ? " (Unseen +250!)" : ""
    }`;

    if (levelManager.hasNextLevel()) {
      showOverlay(`${level.name} Complete!`, summary, "Next Level");
    } else {
      showOverlay(
        "Mission Complete!",
        `${summary} | Final Score: ${totalScore}`,
        "Play Again"
      );
    }
  }
}

function renderGrid() {
  ctx.strokeStyle = "#1c232d";
  ctx.lineWidth = 1;
  const gridSize = 40;

  for (let x = 0; x <= LOGICAL_WIDTH; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, LOGICAL_HEIGHT);
    ctx.stroke();
  }

  for (let y = 0; y <= LOGICAL_HEIGHT; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(LOGICAL_WIDTH, y);
    ctx.stroke();
  }
}

function render() {
  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  renderGrid();

  const level = levelManager.getCurrentLevel();

  // Paths / floor corridors
  if (level.paths) {
    ctx.fillStyle = "rgba(48, 54, 61, 0.25)";
    for (const path of level.paths) {
      ctx.fillRect(path.x, path.y, path.w, path.h);
    }
  }

  // Safe zones
  if (level.safeZones) {
    ctx.fillStyle = "rgba(56, 139, 253, 0.14)";
    ctx.strokeStyle = "rgba(88, 166, 255, 0.5)";
    ctx.lineWidth = 1.5;
    for (const zone of level.safeZones) {
      ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
      ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
      ctx.fillStyle = "#58a6ff";
      ctx.font = "600 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SAFE", zone.x + zone.w / 2, zone.y + zone.h / 2);
      ctx.fillStyle = "rgba(56, 139, 253, 0.14)";
    }
  }

  // Exit zone
  ctx.fillStyle = "rgba(46, 160, 67, 0.25)";
  ctx.strokeStyle = "#2ea043";
  ctx.lineWidth = 2;
  ctx.fillRect(level.exit.x, level.exit.y, level.exit.w, level.exit.h);
  ctx.strokeRect(level.exit.x, level.exit.y, level.exit.w, level.exit.h);

  ctx.fillStyle = "#3fb950";
  ctx.font = "600 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("EXIT", level.exit.x + level.exit.w / 2, level.exit.y + level.exit.h / 2);

  // Walls
  ctx.fillStyle = "#30363d";
  ctx.strokeStyle = "#484f58";
  ctx.lineWidth = 1.5;
  for (const wall of level.walls) {
    ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
    ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
  }

  // Moving blockers
  for (const blocker of movingBlockers) {
    blocker.render(ctx);
  }

  // Outer game boundaries
  ctx.strokeStyle = "#484f58";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, LOGICAL_WIDTH - 4, LOGICAL_HEIGHT - 4);

  // Entities
  for (const guard of guards) {
    guard.render(ctx);
  }
  if (player) {
    player.render(ctx);
  }
}

function gameLoop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
  lastTime = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

loadCurrentLevel();
showOverlay(
  "Vision Cone Game",
  "Reach the green exit zone without entering any guard's vision cone.",
  "Start Game"
);

requestAnimationFrame((timestamp) => {
  lastTime = timestamp;
  requestAnimationFrame(gameLoop);
});
