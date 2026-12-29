/**
 * Rooms for the 3D models. Each one is painted once with a few lines of code,
 * so a new look costs no download.
 */
export type ThemeName =
  "lab" | "grey" | "space" | "ember" | "lagoon" | "neon" | "storm";

export type Paint = CanvasRenderingContext2D;
export interface Theme {
  /** CSS background behind the scene. */
  sky: () => string;
  /** Pattern of the floor on a square canvas. */
  floor: (paint: Paint, size: number) => void;
  /** Background and edge of the labels. */
  label: [fill: string, edge: string];
  /** Small lights that slowly pulse in front of the sky. */
  lights?: () => string;
}

/** Same numbers in every browser, so every student sees the same sky. */
export function dice(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

export function picture(
  width: number,
  height: number,
  draw: (paint: Paint) => void,
  clear = false,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const paint = canvas.getContext("2d");
  if (!paint) return "none";
  draw(paint);
  const url = clear
    ? canvas.toDataURL("image/png")
    : canvas.toDataURL("image/jpeg", 0.88);
  return `url(${url}) center / cover no-repeat`;
}

export function cloud(
  paint: Paint,
  [x, y, wide, tall]: [number, number, number, number],
  color: string,
  strength: number,
  turn = 0,
) {
  paint.save();
  paint.translate(x, y);
  paint.rotate(turn);
  paint.scale(wide, tall);
  const fade = paint.createRadialGradient(0, 0, 0, 0, 0, 1);
  fade.addColorStop(0, `rgba(${color},${strength})`);
  fade.addColorStop(0.5, `rgba(${color},${strength * 0.38})`);
  fade.addColorStop(1, `rgba(${color},0)`);
  paint.fillStyle = fade;
  paint.fillRect(-1, -1, 2, 2);
  paint.restore();
}

/** Fades everything drawn so far towards the edge of the floor. */
export function fadeOut(paint: Paint, size: number, from = 0.35) {
  const half = size / 2;
  const fade = paint.createRadialGradient(half, half, 0, half, half, half);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(from, "rgba(0,0,0,0.85)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  paint.globalCompositeOperation = "destination-in";
  paint.fillStyle = fade;
  paint.fillRect(0, 0, size, size);
  paint.globalCompositeOperation = "source-over";
}

/** Soft disc under a pattern. */
export function disc(paint: Paint, size: number, stops: [number, string][]) {
  const half = size / 2;
  const fade = paint.createRadialGradient(half, half, 6, half, half, half);
  for (const [at, color] of stops) fade.addColorStop(at, color);
  paint.globalCompositeOperation = "destination-over";
  paint.fillStyle = fade;
  paint.fillRect(0, 0, size, size);
  paint.globalCompositeOperation = "source-over";
}

/** Rows of screw holes, as on a real optical table. */
function table(holes: string, stops: [number, string][]) {
  return (paint: Paint, size: number) => {
    paint.fillStyle = holes;
    for (let x = 16; x < size; x += 20)
      for (let y = 16; y < size; y += 24) paint.fillRect(x, y, 2, 3);
    fadeOut(paint, size, 0.2);
    disc(paint, size, stops);
  };
}

function star(paint: Paint, x: number, y: number, size: number, color: string) {
  const glow = paint.createRadialGradient(x, y, 0, x, y, size * 5);
  glow.addColorStop(0, `rgba(${color},0.75)`);
  glow.addColorStop(1, `rgba(${color},0)`);
  paint.fillStyle = glow;
  paint.fillRect(x - size * 5, y - size * 5, size * 10, size * 10);
  paint.fillStyle = "#ffffff";
  paint.beginPath();
  paint.arc(x, y, size, 0, Math.PI * 2);
  paint.fill();
}

export const THEMES: Record<ThemeName, Theme> = {
  /** Blue laser lab. */
  lab: {
    sky: () =>
      "radial-gradient(ellipse at 50% 32%, #22355C 0%, #131E38 46%, #0A101F 100%)",
    floor: table("rgba(120,152,206,0.75)", [
      [0, "rgba(44,64,104,1)"],
      [0.55, "rgba(32,48,82,0.8)"],
      [1, "rgba(22,34,60,0)"],
    ]),
    label: ["rgba(15,23,42,0.85)", "rgba(255,255,255,0.2)"],
  },
  /** Black room with a soft white light in the middle. */
  grey: {
    sky: () =>
      "radial-gradient(ellipse at 50% 40%, #8E8E94 0%, #57575C 30%, #29292C 64%, #121213 100%)",
    floor: table("rgba(225,225,230,0.5)", [
      [0, "rgba(150,150,156,0.75)"],
      [0.55, "rgba(92,92,97,0.5)"],
      [1, "rgba(40,40,42,0)"],
    ]),
    label: ["rgba(15,23,42,0.85)", "rgba(255,255,255,0.2)"],
  },
  /** Deep space: stars, a band of milky light and two nebulae. */
  space: {
    sky: () =>
      picture(960, 640, (paint) => {
        const roll = dice(4217);
        const back = paint.createLinearGradient(0, 0, 960, 640);
        back.addColorStop(0, "#0B0820");
        back.addColorStop(0.5, "#120B2C");
        back.addColorStop(1, "#05040F");
        paint.fillStyle = back;
        paint.fillRect(0, 0, 960, 640);
        cloud(paint, [250, 210, 420, 190], "118,60,190", 0.5, -0.45);
        cloud(paint, [170, 330, 280, 150], "44,86,190", 0.36, -0.3);
        cloud(paint, [760, 170, 300, 170], "190,58,130", 0.34, 0.5);
        cloud(paint, [700, 470, 380, 170], "40,110,170", 0.3, -0.4);
        cloud(paint, [480, 300, 560, 110], "160,140,230", 0.2, -0.42);
        for (let i = 0; i < 520; i++) {
          const x = roll() * 960;
          const y = roll() * 640;
          const bright = roll();
          paint.fillStyle = `rgba(${220 + 35 * roll()},${215 + 30 * roll()},255,${0.18 + bright * 0.6})`;
          const size = 0.4 + bright ** 5 * 1.3;
          paint.fillRect(x, y, size * 1.6, size * 1.6);
        }
      }),
    lights: () =>
      picture(
        960,
        640,
        (paint) => {
          const roll = dice(991);
          for (let i = 0; i < 16; i++)
            star(
              paint,
              roll() * 960,
              roll() * 420,
              0.8 + roll() * 0.9,
              i % 3 ? "190,200,255" : "255,206,160",
            );
        },
        true,
      ),
    floor: (paint, size) => {
      // Faint orbits instead of a table.
      const half = size / 2;
      paint.lineWidth = 1.2;
      for (let i = 1; i <= 7; i++) {
        paint.strokeStyle = `rgba(168,150,255,${0.42 - i * 0.045})`;
        paint.setLineDash(i % 2 ? [] : [3, 9]);
        paint.beginPath();
        paint.arc(half, half, (half * i) / 7.4, 0, Math.PI * 2);
        paint.stroke();
      }
      disc(paint, size, [
        [0, "rgba(98,74,190,0.5)"],
        [0.4, "rgba(60,46,130,0.26)"],
        [1, "rgba(20,14,50,0)"],
      ]);
    },
    label: ["rgba(20,13,48,0.86)", "rgba(178,160,255,0.42)"],
  },
  /** Reactor hall: dark steel, strips of amber light and glowing hexagons. */
  ember: {
    sky: () =>
      picture(960, 640, (paint) => {
        const back = paint.createLinearGradient(0, 0, 0, 640);
        back.addColorStop(0, "#0A0D12");
        back.addColorStop(0.5, "#171C24");
        back.addColorStop(0.68, "#1C1B1D");
        back.addColorStop(1, "#0B0C0F");
        paint.fillStyle = back;
        paint.fillRect(0, 0, 960, 640);
        // Steel plates of the wall, with a light strip in every second gap.
        for (let i = -4; i <= 4; i++) {
          const x = 480 + i * 124;
          const plate = paint.createLinearGradient(x - 62, 0, x + 62, 0);
          plate.addColorStop(0, "rgba(150,176,205,0.13)");
          plate.addColorStop(0.08, "rgba(120,146,176,0.05)");
          plate.addColorStop(0.92, "rgba(0,0,0,0.12)");
          plate.addColorStop(1, "rgba(0,0,0,0.5)");
          paint.fillStyle = plate;
          paint.fillRect(x - 62, 0, 124, 400);
          for (const y of [96, 232])
            for (const side of [-46, 46]) {
              paint.fillStyle = "rgba(170,192,216,0.2)";
              paint.fillRect(x + side - 2, y, 4, 4);
            }
          if (i % 2 === 0) continue;
          const dim = 1 - Math.abs(i) * 0.12;
          cloud(paint, [x, 190, 44, 210], "255,138,44", 0.42 * dim);
          cloud(paint, [x, 190, 7, 190], "255,214,150", 0.95 * dim);
        }
        cloud(paint, [480, 410, 620, 90], "255,122,36", 0.42);
        cloud(paint, [480, 410, 420, 26], "255,196,120", 0.4);
      }),
    floor: (paint, size) => {
      const r = 26;
      const step = r * Math.sqrt(3);
      for (let row = -1; row * r * 1.5 < size + r; row++)
        for (let col = -1; col * step < size + step; col++) {
          const x = col * step + (row % 2 ? step / 2 : 0);
          const y = row * r * 1.5;
          paint.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = Math.PI / 6 + (k * Math.PI) / 3;
            paint.lineTo(x + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1));
          }
          paint.closePath();
          const kind = (((col * 7 + row * 5) % 13) + 13) % 13;
          paint.fillStyle = kind
            ? `rgba(${44 + kind},${52 + kind},${64 + kind},0.96)`
            : "rgba(255,138,44,0.32)";
          paint.fill();
          // The hot seams shine between the plates.
          paint.strokeStyle = "rgba(255,122,36,0.22)";
          paint.lineWidth = 5;
          paint.stroke();
          paint.strokeStyle = "rgba(255,176,96,0.62)";
          paint.lineWidth = 1.3;
          paint.stroke();
        }
      fadeOut(paint, size, 0.32);
      disc(paint, size, [
        [0, "rgba(40,46,58,0.95)"],
        [0.5, "rgba(28,31,40,0.7)"],
        [1, "rgba(12,14,18,0)"],
      ]);
    },
    label: ["rgba(16,19,26,0.9)", "rgba(255,166,84,0.5)"],
  },
  /** Under the sea: shafts of sunlight and a floor of ripples. */
  lagoon: {
    sky: () =>
      picture(960, 640, (paint) => {
        const back = paint.createLinearGradient(0, 0, 0, 640);
        back.addColorStop(0, "#0F7C84");
        back.addColorStop(0.3, "#0A5963");
        back.addColorStop(0.7, "#063843");
        back.addColorStop(1, "#03222B");
        paint.fillStyle = back;
        paint.fillRect(0, 0, 960, 640);
        cloud(paint, [480, -40, 620, 260], "150,240,225", 0.42);
        const roll = dice(77);
        for (let i = 0; i < 9; i++) {
          const x = 90 + i * 98 + roll() * 40;
          const wide = 16 + roll() * 34;
          const lean = (x - 480) * 0.42;
          const shaft = paint.createLinearGradient(0, 0, 0, 520);
          shaft.addColorStop(0, `rgba(190,255,240,${0.1 + roll() * 0.1})`);
          shaft.addColorStop(1, "rgba(190,255,240,0)");
          paint.fillStyle = shaft;
          paint.beginPath();
          paint.moveTo(x - wide / 3, 0);
          paint.lineTo(x + wide / 3, 0);
          paint.lineTo(x + lean + wide, 520);
          paint.lineTo(x + lean - wide, 520);
          paint.closePath();
          paint.fill();
        }
        for (let i = 0; i < 46; i++) {
          const size = 0.8 + roll() * 2.4;
          paint.strokeStyle = `rgba(210,255,246,${0.1 + roll() * 0.22})`;
          paint.beginPath();
          paint.arc(roll() * 960, roll() * 640, size, 0, Math.PI * 2);
          paint.stroke();
        }
      }),
    floor: (paint, size) => {
      const half = size / 2;
      paint.lineWidth = 2;
      for (let i = 1; i <= 15; i++) {
        paint.strokeStyle = `rgba(150,240,228,${0.36 - i * 0.017})`;
        paint.beginPath();
        for (let k = 0; k <= 120; k++) {
          const a = (k / 120) * Math.PI * 2;
          const r =
            (half * i) / 15.5 +
            3.4 * Math.sin(a * 5 + i * 1.7) +
            1.6 * Math.sin(a * 9 - i);
          paint.lineTo(half + Math.cos(a) * r, half + Math.sin(a) * r);
        }
        paint.stroke();
      }
      fadeOut(paint, size, 0.4);
      disc(paint, size, [
        [0, "rgba(30,128,132,0.8)"],
        [0.5, "rgba(16,84,94,0.55)"],
        [1, "rgba(6,40,48,0)"],
      ]);
    },
    label: ["rgba(3,38,46,0.88)", "rgba(150,240,228,0.45)"],
  },
  /** Quantum stage: violet night, a bright horizon and a grid of light. */
  neon: {
    sky: () =>
      picture(960, 640, (paint) => {
        const back = paint.createLinearGradient(0, 0, 0, 640);
        back.addColorStop(0, "#150627");
        back.addColorStop(0.46, "#3A1160");
        back.addColorStop(0.6, "#6E1F7E");
        back.addColorStop(0.64, "#2A0D49");
        back.addColorStop(1, "#0D0419");
        paint.fillStyle = back;
        paint.fillRect(0, 0, 960, 640);
        cloud(paint, [480, 385, 620, 120], "255,96,190", 0.42);
        cloud(paint, [480, 385, 300, 60], "255,190,230", 0.34);
        cloud(paint, [180, 150, 300, 160], "90,70,230", 0.32, -0.3);
        cloud(paint, [800, 130, 280, 150], "210,60,190", 0.22, 0.3);
        // Two waves far away on the horizon.
        for (const [color, shift, tall] of [
          ["110,235,255", 0, 26],
          ["255,140,220", 1.6, 18],
        ] as const) {
          paint.strokeStyle = `rgba(${color},0.22)`;
          paint.lineWidth = 1.6;
          paint.beginPath();
          for (let x = 0; x <= 960; x += 6)
            paint.lineTo(
              x,
              300 +
                tall *
                  Math.sin(x / 46 + shift) *
                  Math.exp(-(((x - 480) / 330) ** 2)),
            );
          paint.stroke();
        }
      }),
    floor: (paint, size) => {
      const lines = 16;
      for (const [wide, color] of [
        [5, "rgba(255,92,200,0.16)"],
        [1.6, "rgba(255,150,225,0.72)"],
      ] as const) {
        paint.lineWidth = wide;
        paint.strokeStyle = color;
        for (let i = 0; i <= lines; i++) {
          const at = (size * i) / lines;
          paint.beginPath();
          paint.moveTo(at, 0);
          paint.lineTo(at, size);
          paint.moveTo(0, at);
          paint.lineTo(size, at);
          paint.stroke();
        }
      }
      fadeOut(paint, size, 0.32);
      disc(paint, size, [
        [0, "rgba(86,28,120,0.9)"],
        [0.5, "rgba(52,18,84,0.65)"],
        [1, "rgba(20,8,36,0)"],
      ]);
    },
    label: ["rgba(34,10,58,0.88)", "rgba(255,150,225,0.45)"],
  },
  /** Night of a thunderstorm: heavy clouds, lightning and a wet slate floor. */
  storm: {
    sky: () =>
      picture(960, 640, (paint) => {
        const back = paint.createLinearGradient(0, 0, 0, 640);
        back.addColorStop(0, "#0E1622");
        back.addColorStop(0.45, "#22334A");
        back.addColorStop(0.64, "#2C4257");
        back.addColorStop(1, "#0C131C");
        paint.fillStyle = back;
        paint.fillRect(0, 0, 960, 640);
        const roll = dice(2741);
        // Bright holes first, then dark heaps of cloud in front of them.
        cloud(paint, [250, 210, 330, 150], "120,170,205", 0.42);
        cloud(paint, [770, 250, 300, 130], "110,160,200", 0.36);
        for (let i = 0; i < 46; i++) {
          const high = roll();
          cloud(
            paint,
            [
              roll() * 960,
              high * 210 - 20,
              90 + roll() * 170,
              34 + roll() * 46,
            ],
            i % 3 ? "10,16,26" : "78,104,132",
            i % 3 ? 0.6 : 0.3,
          );
        }
        cloud(paint, [480, 400, 640, 60], "150,196,220", 0.26);
        for (let i = 0; i < 260; i++) {
          const x = roll() * 960;
          const y = roll() * 520;
          const size = 8 + roll() * 16;
          paint.strokeStyle = `rgba(190,222,240,${0.05 + roll() * 0.12})`;
          paint.lineWidth = 0.8;
          paint.beginPath();
          paint.moveTo(x, y);
          paint.lineTo(x - size * 0.22, y + size);
          paint.stroke();
        }
      }),
    lights: () =>
      picture(
        960,
        640,
        (paint) => {
          const roll = dice(66);
          const bolt = (x: number, y: number, end: number, wide: number) => {
            const points: [number, number][] = [[x, y]];
            while (y < end) {
              x += (roll() - 0.5) * 44;
              y += 12 + roll() * 20;
              points.push([x, y]);
              if (wide > 1.5 && roll() < 0.2) bolt(x, y, y + 70, 0.9);
            }
            for (const [size, color] of [
              [wide * 7, "rgba(120,190,255,0.1)"],
              [wide * 3, "rgba(170,215,255,0.26)"],
              [wide, "rgba(245,251,255,0.95)"],
            ] as const) {
              paint.lineWidth = size;
              paint.strokeStyle = color;
              paint.lineJoin = "round";
              paint.beginPath();
              for (const point of points) paint.lineTo(...point);
              paint.stroke();
            }
          };
          cloud(paint, [150, 90, 220, 120], "150,205,255", 0.4);
          cloud(paint, [845, 100, 200, 110], "150,205,255", 0.36);
          bolt(150, 40, 360, 2.2);
          bolt(850, 50, 350, 1.8);
        },
        true,
      ),
    floor: (paint, size) => {
      // The branching trace that a discharge leaves on an insulator.
      const half = size / 2;
      const roll = dice(912);
      paint.lineCap = "round";
      const branch = (
        x: number,
        y: number,
        way: number,
        far: number,
        wide: number,
      ) => {
        let angle = way;
        for (let gone = 0; gone < far; gone += 9) {
          angle = way + (roll() - 0.5) * 1.1;
          const nx = x + Math.cos(angle) * 9;
          const ny = y + Math.sin(angle) * 9;
          for (const [line, color] of [
            [wide * 4, "rgba(96,190,255,0.09)"],
            [wide, "rgba(150,220,255,0.38)"],
          ] as const) {
            paint.lineWidth = line;
            paint.strokeStyle = color;
            paint.beginPath();
            paint.moveTo(x, y);
            paint.lineTo(nx, ny);
            paint.stroke();
          }
          [x, y] = [nx, ny];
          if (wide > 0.5 && roll() < 0.3)
            branch(
              x,
              y,
              way + (roll() < 0.5 ? -0.7 : 0.7),
              (far - gone) * 0.55,
              wide * 0.6,
            );
        }
      };
      for (let i = 0; i < 11; i++)
        branch(half, half, (i / 11) * Math.PI * 2 + 0.2, half * 0.86, 1.7);
      fadeOut(paint, size, 0.3);
      disc(paint, size, [
        [0, "rgba(58,86,110,0.9)"],
        [0.5, "rgba(38,58,78,0.68)"],
        [1, "rgba(14,22,32,0)"],
      ]);
    },
    label: ["rgba(13,22,34,0.9)", "rgba(140,212,255,0.48)"],
  },
};
