export const LEVELS = [
  {
    name: "Level 1",
    playerStart: { x: 60, y: 300 },
    exit: { x: 880, y: 270, w: 50, h: 60 },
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
      { x: 400, y: 300, angle: Math.PI, range: 180 },
    ],
  },
];
