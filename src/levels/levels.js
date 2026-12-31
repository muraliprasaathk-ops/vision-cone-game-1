export const LEVELS = [
  {
    name: "Level 1",
    playerStart: { x: 60, y: 300 },
    exit: { x: 880, y: 270, w: 50, h: 60 },
    safeZones: [
      { x: 40, y: 260, w: 60, h: 80 },
      { x: 350, y: 260, w: 60, h: 80 },
    ],
    paths: [
      { x: 40, y: 260, w: 200, h: 80 },
      { x: 200, y: 120, w: 80, h: 360 },
      { x: 280, y: 120, w: 400, h: 80 },
      { x: 280, y: 400, w: 400, h: 80 },
      { x: 680, y: 120, w: 80, h: 360 },
      { x: 760, y: 260, w: 160, h: 80 },
    ],
    walls: [
      // Center-left cover
      { x: 280, y: 220, w: 32, h: 160 },
      // Mid-corridor pillars
      { x: 460, y: 220, w: 40, h: 60 },
      { x: 460, y: 320, w: 40, h: 60 },
      // Center-right cover
      { x: 648, y: 220, w: 32, h: 160 },
    ],
    guards: [
      // Vertical patrol (left corridor)
      {
        x: 240,
        y: 160,
        angle: Math.PI / 2,
        range: 170,
        speed: 85,
        waypoints: [
          { x: 240, y: 140 },
          { x: 240, y: 460 },
        ],
      },
      // Horizontal patrol (top corridor)
      {
        x: 360,
        y: 160,
        angle: 0,
        range: 180,
        speed: 95,
        waypoints: [
          { x: 340, y: 160 },
          { x: 620, y: 160 },
        ],
      },
      // Horizontal patrol (bottom corridor, opposite direction)
      {
        x: 620,
        y: 440,
        angle: Math.PI,
        range: 180,
        speed: 95,
        waypoints: [
          { x: 620, y: 440 },
          { x: 340, y: 440 },
        ],
      },
      // Vertical patrol (right corridor)
      {
        x: 720,
        y: 440,
        angle: -Math.PI / 2,
        range: 170,
        speed: 85,
        waypoints: [
          { x: 720, y: 460 },
          { x: 720, y: 140 },
        ],
      },
      // Stationary sweeping lookout near center
      {
        x: 480,
        y: 300,
        angle: Math.PI,
        range: 160,
        sweepSpeed: 1.6,
        sweepRange: Math.PI / 2.2,
      },
    ],
  },
  {
    name: "Level 2",
    playerStart: { x: 60, y: 520 },
    exit: { x: 880, y: 50, w: 50, h: 60 },
    safeZones: [
      { x: 40, y: 490, w: 60, h: 70 },
      { x: 450, y: 270, w: 60, h: 60 },
    ],
    paths: [
      { x: 40, y: 490, w: 880, h: 70 },
      { x: 40, y: 50, w: 880, h: 70 },
      { x: 450, y: 50, w: 60, h: 510 },
    ],
    walls: [
      { x: 220, y: 180, w: 32, h: 240 },
      { x: 700, y: 180, w: 32, h: 240 },
      { x: 360, y: 180, w: 240, h: 32 },
      { x: 360, y: 388, w: 240, h: 32 },
    ],
    movingBlockers: [
      { x: 280, y: 260, w: 28, h: 80, endX: 280, endY: 420, speed: 85 },
      { x: 640, y: 340, w: 28, h: 80, endX: 640, endY: 160, speed: 85 },
      { x: 450, y: 120, w: 60, h: 26, endX: 450, endY: 220, speed: 95 },
    ],
    guards: [
      {
        x: 320,
        y: 525,
        angle: 0,
        fov: Math.PI / 2.8,
        range: 200,
        speed: 120,
        waypoints: [
          { x: 160, y: 525 },
          { x: 800, y: 525 },
        ],
      },
      {
        x: 640,
        y: 85,
        angle: Math.PI,
        fov: Math.PI / 2.8,
        range: 200,
        speed: 120,
        waypoints: [
          { x: 800, y: 85 },
          { x: 160, y: 85 },
        ],
      },
      {
        x: 480,
        y: 260,
        angle: Math.PI / 2,
        fov: Math.PI / 2.6,
        range: 185,
        sweepSpeed: 2.2,
        sweepRange: Math.PI / 1.7,
      },
      {
        x: 780,
        y: 300,
        angle: -Math.PI / 2,
        fov: Math.PI / 3,
        range: 175,
        speed: 105,
        waypoints: [
          { x: 780, y: 450 },
          { x: 780, y: 150 },
        ],
      },
    ],
  },
];
