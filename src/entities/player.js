import { resolveCircleRect } from "../core/collision.js";

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 12;
    this.speed = 180;
    this.facing = 0; // Facing right (radians)
  }

  update(dt, input, walls, bounds) {
    let dx = 0;
    let dy = 0;

    if (input.isDown("w") || input.isDown("arrowup")) dy -= 1;
    if (input.isDown("s") || input.isDown("arrowdown")) dy += 1;
    if (input.isDown("a") || input.isDown("arrowleft")) dx -= 1;
    if (input.isDown("d") || input.isDown("arrowright")) dx += 1;

    if (dx === 0 && dy === 0) return;

    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;

    this.facing = Math.atan2(dy, dx);

    this.x += dx * this.speed * dt;
    this.y += dy * this.speed * dt;

    for (const wall of walls) {
      resolveCircleRect(this, wall);
    }

    this.x = Math.max(this.radius, Math.min(bounds.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(bounds.height - this.radius, this.y));
  }

  render(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.facing);

    // Subtle outer glow
    ctx.fillStyle = "rgba(88, 166, 255, 0.2)";
    ctx.beginPath();
    ctx.arc(0, 0, this.radius + 4, 0, Math.PI * 2);
    ctx.fill();

    // Player body
    ctx.fillStyle = "#58a6ff";
    ctx.strokeStyle = "#e6edf3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Directional indicator (visor)
    ctx.fillStyle = "#e6edf3";
    ctx.beginPath();
    ctx.arc(this.radius * 0.45, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
