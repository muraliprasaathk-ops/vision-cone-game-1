// Collision and line-of-sight geometry helpers

export function circleRectIntersects(cx, cy, radius, rect) {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < radius * radius;
}

export function resolveCircleRect(entity, rect) {
  const closestX = Math.max(rect.x, Math.min(entity.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(entity.y, rect.y + rect.h));
  const dx = entity.x - closestX;
  const dy = entity.y - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq >= entity.radius * entity.radius) return false;

  const dist = Math.sqrt(distSq);
  if (dist > 1e-6) {
    const overlap = entity.radius - dist;
    entity.x += (dx / dist) * overlap;
    entity.y += (dy / dist) * overlap;
  } else {
    // Center is inside the rect; push out along the shallowest axis
    const leftPen = entity.x - rect.x;
    const rightPen = rect.x + rect.w - entity.x;
    const topPen = entity.y - rect.y;
    const bottomPen = rect.y + rect.h - entity.y;
    const minPen = Math.min(leftPen, rightPen, topPen, bottomPen);

    if (minPen === leftPen) entity.x = rect.x - entity.radius;
    else if (minPen === rightPen) entity.x = rect.x + rect.w + entity.radius;
    else if (minPen === topPen) entity.y = rect.y - entity.radius;
    else entity.y = rect.y + rect.h + entity.radius;
  }

  return true;
}

function raySegmentIntersect(ox, oy, dx, dy, x1, y1, x2, y2) {
  const sx = x2 - x1;
  const sy = y2 - y1;
  const denom = dx * sy - dy * sx;
  if (Math.abs(denom) < 1e-8) return null;

  const qpx = x1 - ox;
  const qpy = y1 - oy;
  const t = (qpx * sy - qpy * sx) / denom;
  const u = (qpx * dy - qpy * dx) / denom;

  if (t >= 0 && u >= 0 && u <= 1) {
    return t;
  }
  return null;
}

export function castRay(ox, oy, angle, maxDist, walls) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  let minDist = maxDist;

  for (const w of walls) {
    const edges = [
      [w.x, w.y, w.x + w.w, w.y],
      [w.x + w.w, w.y, w.x + w.w, w.y + w.h],
      [w.x + w.w, w.y + w.h, w.x, w.y + w.h],
      [w.x, w.y + w.h, w.x, w.y],
    ];

    for (const [x1, y1, x2, y2] of edges) {
      const dist = raySegmentIntersect(ox, oy, dx, dy, x1, y1, x2, y2);
      if (dist !== null && dist < minDist) {
        minDist = dist;
      }
    }
  }

  return {
    x: ox + dx * minDist,
    y: oy + dy * minDist,
    dist: minDist,
  };
}
