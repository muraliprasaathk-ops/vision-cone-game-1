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
    // Guard body
    ctx.fillStyle = "#f85149";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
