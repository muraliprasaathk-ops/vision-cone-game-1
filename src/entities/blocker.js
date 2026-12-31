export class MovingBlocker {
  constructor({ x, y, w, h, endX, endY, speed = 70 }) {
    this.startX = x;
    this.startY = y;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.endX = endX;
    this.endY = endY;
    this.speed = speed;
    this.forward = true;
  }

  update(dt) {
    const targetX = this.forward ? this.endX : this.startX;
    const targetY = this.forward ? this.endY : this.startY;
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 2) {
      this.x = targetX;
      this.y = targetY;
      this.forward = !this.forward;
      return;
    }

    const step = Math.min(this.speed * dt, dist);
    this.x += (dx / dist) * step;
    this.y += (dy / dist) * step;
  }

  render(ctx) {
    ctx.fillStyle = "#3b4252";
    ctx.strokeStyle = "#d29922";
    ctx.lineWidth = 2;
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.strokeRect(this.x, this.y, this.w, this.h);
  }
}
