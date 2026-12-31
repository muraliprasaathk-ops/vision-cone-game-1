import { InputHandler } from "./core/input.js";
import { Player } from "./entities/player.js";
import { Guard } from "./entities/guard.js";
import { LevelManager } from "./levels/levelManager.js";
import { HUD } from "./ui/hud.js";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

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
let gameState = "menu"; // "menu" | "playing" | "caught" | "won"
let lastTime = 0;

function loadCurrentLevel() {
  const level = levelManager.getCurrentLevel();
  player = new Player(level.playerStart.x, level.playerStart.y);
  guards = level.guards.map((g) => new Guard(g));
  hud.setLevel(levelManager.currentIndex + 1);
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
  hud.setStatus("Stealth");
  hideOverlay();
}

overlayBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

function update(dt) {
  if (gameState !== "playing") return;

  const level = levelManager.getCurrentLevel();
  const bounds = { width: canvas.width, height: canvas.height };
  player.update(dt, input, level.walls, bounds);
  for (const guard of guards) {
    guard.update(dt, level.walls);
  }
}

function renderGrid() {
  ctx.strokeStyle = "#1c232d";
  ctx.lineWidth = 1;
  const gridSize = 40;

  for (let x = 0; x <= canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y <= canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  renderGrid();

  const level = levelManager.getCurrentLevel();

  // Exit zone
  ctx.fillStyle = "rgba(46, 160, 67, 0.25)";
  ctx.strokeStyle = "#2ea043";
  ctx.lineWidth = 2;
  ctx.fillRect(level.exit.x, level.exit.y, level.exit.w, level.exit.h);
  ctx.strokeRect(level.exit.x, level.exit.y, level.exit.w, level.exit.h);

  // Walls
  ctx.fillStyle = "#30363d";
  for (const wall of level.walls) {
    ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
  }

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
