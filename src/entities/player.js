export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 12;
    this.speed = 180;
  }

  update(dt, input, walls, bounds) {
    // Player movement and wall collision will be implemented here
  }

  render(ctx) {
    ctx.fillStyle = "#58a6ff";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
