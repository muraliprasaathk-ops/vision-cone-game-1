export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 12;
    this.speed = 180;
    this.facing = 0; // Facing right (radians)
  }

  update(dt, input, walls, bounds) {
    // Movement and wall collision will be implemented here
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
