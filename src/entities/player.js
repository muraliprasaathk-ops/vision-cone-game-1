import { circleRectIntersects } from "../core/collision.js";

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

    const stepX = dx * this.speed * dt;
    const stepY = dy * this.speed * dt;

    // Move X and resolve wall/boundary collisions
    const nextX = Math.max(this.radius, Math.min(bounds.width - this.radius, this.x + stepX));
    if (!walls.some((wall) => circleRectIntersects(nextX, this.y, this.radius, wall))) {
      this.x = nextX;
    }

    // Move Y and resolve wall/boundary collisions
    const nextY = Math.max(this.radius, Math.min(bounds.height - this.radius, this.y + stepY));
    if (!walls.some((wall) => circleRectIntersects(this.x, nextY, this.radius, wall))) {
      this.y = nextY;
    }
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
