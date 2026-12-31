import { castRay } from "../core/collision.js";

export class Guard {
  constructor({
    x,
    y,
    angle = 0,
    fov = Math.PI / 3,
    range = 180,
    waypoints = [],
    speed = 80,
    turnSpeed = 6,
    sweepSpeed = 0,
    sweepRange = Math.PI / 2,
  }) {
    this.x = x;
    this.y = y;
    this.baseAngle = angle;
    this.angle = angle;
    this.fov = fov;
    this.range = range;
    this.waypoints = waypoints;
    this.currentWaypoint = 0;
    this.radius = 12;
    this.speed = speed;
    this.turnSpeed = turnSpeed;
    this.sweepSpeed = sweepSpeed;
    this.sweepRange = sweepRange;
    this.sweepTime = 0;
    this.waitTimer = 0;
    this.pauseDuration = 0.4;
    this.alertProgress = 0;
    this.visionPolygon = [];
  }

  update(dt, walls = []) {
    if (this.waypoints.length >= 2) {
      if (this.waitTimer > 0) {
        this.waitTimer = Math.max(0, this.waitTimer - dt);
      } else {
        const target = this.waypoints[this.currentWaypoint];
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 4) {
          this.currentWaypoint = (this.currentWaypoint + 1) % this.waypoints.length;
          this.waitTimer = this.pauseDuration;
        } else {
          const targetAngle = Math.atan2(dy, dx);
          let diff = targetAngle - this.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.angle += diff * Math.min(1, this.turnSpeed * dt);

          const step = Math.min(this.speed * dt, dist);
          this.x += (dx / dist) * step;
          this.y += (dy / dist) * step;
        }
      }
    } else if (this.sweepSpeed !== 0) {
      this.sweepTime += dt * this.sweepSpeed;
      this.angle = this.baseAngle + Math.sin(this.sweepTime) * this.sweepRange;
    }

    this.computeVisionCone(walls);
  }

  computeVisionCone(walls) {
    const rayCount = 40;
    const startAngle = this.angle - this.fov / 2;
    const stepAngle = this.fov / rayCount;
    const points = [{ x: this.x, y: this.y }];

    for (let i = 0; i <= rayCount; i++) {
      const rayAngle = startAngle + i * stepAngle;
      const hit = castRay(this.x, this.y, rayAngle, this.range, walls);
      points.push({ x: hit.x, y: hit.y });
    }

    this.visionPolygon = points;
  }

  canSeePlayer(player, walls) {
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const dist = Math.hypot(dx, dy);

    if (dist > this.range + player.radius) return false;

    const angleToPlayer = Math.atan2(dy, dx);
    let angleDiff = angleToPlayer - this.angle;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

    if (Math.abs(angleDiff) > this.fov / 2) return false;

    const hit = castRay(this.x, this.y, angleToPlayer, dist, walls);
    return hit.dist >= dist - player.radius;
  }

  render(ctx) {
    // Vision cone (intensifies as alertProgress rises)
    ctx.save();
    const alphaBoost = this.alertProgress * 0.25;
    const gradient = ctx.createRadialGradient(this.x, this.y, 8, this.x, this.y, this.range);
    gradient.addColorStop(0, `rgba(248, 81, 73, ${0.38 + alphaBoost})`);
    gradient.addColorStop(1, `rgba(248, 81, 73, ${0.10 + alphaBoost * 0.5})`);

    ctx.fillStyle = gradient;
    ctx.strokeStyle = this.alertProgress > 0 ? "rgba(255, 120, 110, 0.85)" : "rgba(248, 81, 73, 0.55)";
    ctx.lineWidth = this.alertProgress > 0 ? 2 : 1.5;

    ctx.beginPath();
    if (this.visionPolygon.length > 2) {
      ctx.moveTo(this.visionPolygon[0].x, this.visionPolygon[0].y);
      for (let i = 1; i < this.visionPolygon.length; i++) {
        ctx.lineTo(this.visionPolygon[i].x, this.visionPolygon[i].y);
      }
    } else {
      ctx.moveTo(this.x, this.y);
      ctx.arc(this.x, this.y, this.range, this.angle - this.fov / 2, this.angle + this.fov / 2);
    }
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
