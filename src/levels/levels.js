export const LEVELS = [
  {
    name: "Level 1",
    playerStart: { x: 60, y: 300 },
    exit: { x: 880, y: 270, w: 50, h: 60 },
    walls: [
      { x: 260, y: 120, w: 30, h: 220 },
      { x: 520, y: 260, w: 30, h: 220 },
    ],
    guards: [
      { x: 400, y: 300, angle: Math.PI, range: 180 },
    ],
  },
];
