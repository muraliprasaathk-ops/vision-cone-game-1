export class Guard {
  constructor({ x, y, angle = 0, fov = Math.PI / 3, range = 180, waypoints = [] }) {
    this.x = x;
    this.y = y;
    this.angle = angle;
    this.fov = fov;
    this.range = range;
    this.waypoints = waypoints;
    this.radius = 12;
    this.speed = 80;
  }

  update(dt, walls) {
    // Patrol and vision cone logic will be implemented here
  }

  render(ctx) {
    // Vision cone
    ctx.save();
    ctx.fillStyle = "rgba(248, 81, 73, 0.22)";
    ctx.strokeStyle = "rgba(248, 81, 73, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.arc(this.x, this.y, this.range, this.angle - this.fov / 2, this.angle + this.fov / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Guard body
    ctx.fillStyle = "#f85149";
    ctx.strokeStyle = "#ffdcd7";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}
