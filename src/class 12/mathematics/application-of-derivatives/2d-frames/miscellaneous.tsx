import React from "react";
import { chartStory } from "../../shared/chart-frame";
import { num, Outdoors, px, Tag, type Story } from "../../shared/frames";
import { Bench, BENCH, Can, Measure } from "../../shared/bench";
import { Split } from "../../shared/device";
import {
  BLUE,
  curveStory,
  GREEN,
  MiniGraph,
  RED,
  trace,
  Words,
} from "../../shared/graph";

const { sin, cos, tan, log, sqrt, cbrt, atan, PI } = Math;
const deg = PI / 180;

export const logOverX = curveStory({
  title: "log x divided by x has its highest point at e",
  name: "f(x) = (log x)/x",
  f: (x) => (x > 0 ? log(x) / x : NaN),
  d: (x) => (x > 0 ? (1 - log(x)) / (x * x) : NaN),
  x: [-0.7, 9],
  y: [-0.75, 0.75],
  only: [0.65, 9],
  turns: [
    { x: 0, name: "0", kind: "hole" },
    { x: Math.E, name: "e", kind: "max", tag: "max 1/e" },
  ],
  start: 1,
  digits: 3,
});
const swing = (x: number) => (4 * sin(x)) / (2 + cos(x)) - x;
export const swingStory = curveStory({
  title: "The curve climbs to π/2, falls to 3π/2 and climbs again",
  name: "f(x) = (4 sin x − 2x − x cos x)/(2 + cos x)",
  f: swing,
  d: (x) => (cos(x) * (4 - cos(x))) / (2 + cos(x)) ** 2,
  x: [-0.3, 2 * PI + 0.3],
  y: [-8, 3.6],
  only: [0, 2 * PI],
  ends: [true, true],
  pi: true,
  turns: [
    { x: PI / 2, name: "π/2", kind: "flat" },
    { x: (3 * PI) / 2, name: "3π/2", kind: "flat" },
  ],
});
export const reciprocal = curveStory({
  title: "x³ + 1/x³ falls only between −1 and 1",
  name: "f(x) = x³ + 1/x³",
  f: (x) => x ** 3 + x ** -3,
  d: (x) => 3 * x * x - 3 * x ** -4,
  x: [-2.2, 2.2],
  y: [-9, 9],
  turns: [
    { x: -1, name: "−1", kind: "flat" },
    { x: 0, name: "0", kind: "hole" },
    { x: 1, name: "1", kind: "flat" },
  ],
  start: -1.7,
});
export const inflexion = curveStory({
  title:
    "(x − 2)⁴(x + 1)³ with a hill at 2/7, a valley at 2 and a flat point at −1",
  name: "f(x) = (x − 2)⁴(x + 1)³",
  f: (x) => (x - 2) ** 4 * (x + 1) ** 3,
  d: (x) => (x - 2) ** 3 * (x + 1) ** 2 * (7 * x - 2),
  x: [-1.9, 3.1],
  y: [-14, 32],
  turns: [
    { x: -1, name: "−1", kind: "flat" },
    { x: 2 / 7, name: "2/7", kind: "max", tag: "local max" },
    { x: 2, name: "2", kind: "min", tag: "local min" },
  ],
  start: -1.4,
});
export const wave = curveStory({
  title: "cos²x + sin x between 0 and π",
  name: "f(x) = cos²x + sin x",
  f: (x) => cos(x) ** 2 + sin(x),
  d: (x) => cos(x) * (1 - 2 * sin(x)),
  x: [-0.3, PI + 0.3],
  y: [0.6, 1.62],
  only: [0, PI],
  ends: [true, true],
  pi: true,
  marks: [],
  turns: [
    { x: 0, name: "0", kind: "min", tag: "min 1" },
    { x: PI / 6, name: "π/6", kind: "max", tag: "max 5/4" },
    { x: PI / 2, name: "π/2", kind: "min", tag: "min 1" },
    { x: (5 * PI) / 6, name: "5π/6", kind: "max", tag: "max 5/4" },
    { x: PI, name: "π", kind: "min", tag: "min 1" },
  ],
});

/* ---------- Isosceles triangle with a fixed base ---------- */

const BASE = 10;
const heightOf = (s: number) => sqrt(Math.max(0, s * s - (BASE * BASE) / 4));
function Isosceles({ v: s }: { v: number }) {
  const h = heightOf(s);
  const k = 20;
  const [left, base] = [84, 336];
  const top: [number, number] = [left + (BASE * k) / 2, px(base - h * k)];
  const equal = Math.abs(s - BASE) < 0.06;
  const speed = (3 * BASE * s) / (4 * h);
  // The same triangle one third of a second later.
  const later = px(base - heightOf(s - 1) * k);
  return (
    <Bench
      id="isosceles"
      tint={["#FFF7ED", "#FFE4CC"]}
      graph={{
        f: (x) => (BASE / 2) * heightOf(x),
        x: [5, 16],
        y: [0, 80],
        v: s,
        names: ["side s (cm)", "Area (cm²)"],
      }}
      lines={[
        "b = 10 cm, ds/dt = −3 cm/s",
        `s = ${num(s, 1)} cm, h = ${num(h, 2)} cm`,
        "dA/dt = −3bs/(4h)",
        `= −${num(speed, 2)} cm²/s`,
      ]}
    >
      <path
        d={`M${left} ${base}H${left + BASE * k}L${top[0]} ${top[1]}Z`}
        fill="#FCA5A5"
        stroke="#B91C1C"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <path
        d={`M${left} ${base}H${left + BASE * k}L${top[0]} ${later}Z`}
        fill={equal ? "#86EFAC" : "#FDBA74"}
        stroke={equal ? GREEN : "#C2410C"}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <line
        x1={top[0]}
        x2={top[0]}
        y1={top[1]}
        y2={base}
        stroke="#1E293B"
        strokeWidth="2.5"
        strokeDasharray="6 5"
      />
      <Words x={top[0] + 8} y={(top[1] + base) / 2 + 30} anchor="start">
        h
      </Words>
      <Words
        x={left + 34}
        y={(top[1] + base) / 2}
        anchor="end"
        color="#B91C1C"
        size={17}
      >
        s
      </Words>
      <Words
        x={left + BASE * k - 34}
        y={(top[1] + base) / 2}
        anchor="start"
        color="#B91C1C"
        size={17}
      >
        s
      </Words>
      <Measure
        from={[left, 356]}
        to={[left + BASE * k, 356]}
        away={0}
        color={BLUE}
      >
        b
      </Measure>
      {equal && (
        <Tag x={184} y={26} color={GREEN}>
          s = b, all sides are equal
        </Tag>
      )}
    </Bench>
  );
}
export const isosceles: Story = {
  title: "The equal sides of a triangle get shorter while the base stays",
  control: {
    id: "s",
    label: "Length of the equal sides",
    unit: "cm",
    min: 6.2,
    max: 15,
    step: 0.1,
    initial: 14,
  },
  readouts: (s) => [
    ["Height √(s² − b²/4)", `${num(heightOf(s))} cm`],
    ["Area bh/2", `${num((BASE / 2) * heightOf(s), 1)} cm²`],
    ["dA/dt", `−${num((3 * BASE * s) / (4 * heightOf(s)))} cm²/s`],
  ],
  scene: Isosceles,
  phone: BENCH,
  caption: (s) =>
    Math.abs(s - BASE) < 0.06
      ? "Now the equal sides are as long as the base. The area shrinks b√3 cm² each second."
      : "The base stays. Both equal sides get 3 cm shorter each second, so the top comes down.",
};

/* ---------- Triangle in an ellipse ---------- */

const [A, B] = [5, 3];
function InEllipse({ v: t }: { v: number }) {
  const k = 34;
  const [cx, cy] = [194, 190];
  const [w, h] = [A * cos(t * deg) * k, B * sin(t * deg) * k];
  const best = Math.abs(t - 60) < 0.6;
  const area = A * B * sin(t * deg) * (1 + cos(t * deg));
  return (
    <Bench
      id="in-ellipse"
      tint={["#ECFEFF", "#CFF3F8"]}
      graph={{
        f: (x) => sin(x * deg) * (1 + cos(x * deg)),
        x: [0, 180],
        y: [0, 1.5],
        v: t,
        names: ["θ (°)", "Area ÷ ab"],
        best: [60, "60°"],
      }}
      lines={[
        "A = ab sin θ (1 + cos θ)",
        `= ${num(sin(t * deg) * (1 + cos(t * deg)), 3)} ab`,
        best ? "maximum: 3√3 ab/4" : `a = 5, b = 3: A = ${num(area, 2)}`,
      ]}
    >
      <ellipse
        cx={cx}
        cy={cy}
        rx={A * k}
        ry={B * k}
        fill="#fff"
        stroke="#0891B2"
        strokeWidth="5"
      />
      <path d={`M12 ${cy}H378M${cx} 60V322`} stroke="#64748B" strokeWidth="2" />
      <path
        d={`M${cx - A * k} ${cy}L${px(cx + w)} ${px(cy - h)}V${px(cy + h)}Z`}
        fill={best ? "#86EFAC" : "#A5F3FC"}
        fillOpacity="0.85"
        stroke={best ? GREEN : "#155E75"}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx={cx - A * k} cy={cy} r="7" fill="#C0222E" />
      <Words x={34} y={cy + 28} anchor="start" color="#C0222E" size={15}>
        (−a, 0)
      </Words>
      <circle cx={px(cx + w)} cy={px(cy - h)} r="7" fill="#C0222E" />
      {/* The name stands above, with a vertical arrow to its point. */}
      <path
        d={`M${px(cx + w)} 44V${px(cy - h - 18)}`}
        stroke="#0F172A"
        strokeWidth="1.5"
      />
      <path d={`M${px(cx + w)} ${px(cy - h - 10)}l-4 -9h8Z`} fill="#0F172A" />
      <Words
        x={Math.min(296, Math.max(84, cx + w))}
        y={36}
        color="#C0222E"
        size={15}
      >
        (a cos θ, b sin θ)
      </Words>
      <Words x={cx + A * k - 6} y={cy - 9} anchor="end" size={15}>
        a
      </Words>
      <Words x={cx + 9} y={cy + B * k - 10} anchor="start" size={15}>
        b
      </Words>
    </Bench>
  );
}
export const inEllipse: Story = {
  title: "An isosceles triangle inside an ellipse",
  control: {
    id: "t",
    label: "Angle θ",
    unit: "°",
    min: 5,
    max: 160,
    step: 1,
    initial: 20,
  },
  readouts: (t) => [
    ["Height a(1 + cos θ)", `${num(1 + cos(t * deg))} a`],
    ["Base 2b sin θ", `${num(2 * sin(t * deg))} b`],
    [
      "Area (greatest 1.299)",
      `${num(sin(t * deg) * (1 + cos(t * deg)), 3)} ab`,
    ],
  ],
  scene: InEllipse,
  phone: BENCH,
  caption: (t) =>
    Math.abs(t - 60) < 0.6
      ? "This is the largest triangle: θ = 60°."
      : t < 60
        ? "The triangle is long but thin. Make θ larger."
        : "The triangle is wide but short. Make θ smaller.",
};

/* ---------- Open tank ---------- */

const cost = (x: number) => 280 + 180 * (x + 4 / x);
function Tank({ v: x }: { v: number }) {
  const y = 4 / x;
  const k = 40;
  const [w, d, h] = [x * k, y * k, 2 * k * 1.1];
  const lean = 0.5;
  const [ox, oy] = [px(192 - (w + d * lean) / 2), 322];
  const at = (a: number, b: number, z: number) =>
    `${px(ox + a * w + b * d * lean)} ${px(oy - z * h - b * d * 0.42)}`;
  const face = (points: string[], fill: string, opacity = 1) => (
    <path
      d={`M${points.join("L")}Z`}
      fill={fill}
      fillOpacity={opacity}
      stroke="#0F172A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  );
  const best = Math.abs(x - 2) < 0.03;
  return (
    <Bench
      id="tank"
      tint={["#E0F2FE", "#D8F0D8"]}
      graph={{
        f: cost,
        x: [0.5, 5],
        y: [900, 1900],
        v: x,
        names: ["x (m)", "Cost (₹)"],
        best: [2, "2"],
        lowest: true,
      }}
      lines={[
        `base ${num(x)} × ${num(y)} = 4 m²`,
        `base: 4 × 70 = ₹ 280`,
        `sides: ${num(4 * (x + y))} × 45 = ₹ ${num(180 * (x + y), 0)}`,
        `total ₹ ${num(cost(x), 0)}`,
      ]}
    >
      <rect y="300" width="640" height="80" fill="#A7D59B" opacity="0.7" />
      {face([at(0, 0, 0), at(1, 0, 0), at(1, 1, 0), at(0, 1, 0)], "#94A3B8")}
      {face([at(0, 1, 0), at(1, 1, 0), at(1, 1, 1), at(0, 1, 1)], "#CBD5E1")}
      {face([at(0, 0, 0), at(0, 1, 0), at(0, 1, 1), at(0, 0, 1)], "#E2E8F0")}
      {face(
        [at(0, 0, 0.8), at(1, 0, 0.8), at(1, 1, 0.8), at(0, 1, 0.8)],
        "#38BDF8",
        0.85,
      )}
      {face(
        [at(1, 0, 0), at(1, 1, 0), at(1, 1, 1), at(1, 0, 1)],
        best ? "#4ADE80" : "#FB923C",
        0.72,
      )}
      {face(
        [at(0, 0, 0), at(1, 0, 0), at(1, 0, 1), at(0, 0, 1)],
        best ? "#86EFAC" : "#FDBA74",
        0.72,
      )}
      <Measure
        from={[ox, oy + 18]}
        to={[ox + w, oy + 18]}
        away={17}
        color={RED}
      >
        {`x = ${num(x)} m`}
      </Measure>
      <Measure
        from={[ox + w + 12, oy + 4]}
        to={[ox + w + d * lean + 12, oy - d * 0.42 + 4]}
        away={20}
        color={BLUE}
      >
        y
      </Measure>
      <Measure from={[ox - 14, oy]} to={[ox - 14, oy - h]} away={-10}>
        2 m
      </Measure>
      <Words x={16} y={30} anchor="start" size={16}>
        {best ? "Cheapest: a square base" : "Always 8 m³ of water"}
      </Words>
    </Bench>
  );
}
export const tank: Story = {
  title: "Open tanks of depth 2 m that all hold 8 m³",
  control: {
    id: "x",
    label: "Length of the base",
    unit: "m",
    min: 0.8,
    max: 5,
    step: 0.02,
    initial: 0.9,
    display: (x) => num(x),
  },
  readouts: (x) => [
    ["Breadth y = 4/x", `${num(4 / x)} m`],
    ["Area of the sides 4(x + y)", `${num(4 * (x + 4 / x))} m²`],
    ["Total cost", `₹ ${num(cost(x), 0)}`],
  ],
  scene: Tank,
  phone: BENCH,
  caption: (x) =>
    Math.abs(x - 2) < 0.03
      ? "The base is a square of 2 m × 2 m. This tank is the cheapest."
      : "All these tanks hold 8 m³. A long, narrow tank needs more wall, so it costs more.",
};

/* ---------- Circle and square with a fixed total perimeter ---------- */

const K = 40;
const bestR = K / (2 * PI + 8);
const bothAreas = (r: number) => PI * r * r + ((K - 2 * PI * r) / 4) ** 2;
function Pair({ v: r }: { v: number }) {
  const side = (K - 2 * PI * r) / 4;
  const k = 21;
  const best = Math.abs(r - bestR) < 0.03;
  return (
    <Bench
      id="pair"
      tint={["#FDF2F8", "#FBDDEC"]}
      graph={{
        f: bothAreas,
        x: [0, 6.36],
        y: [30, 130],
        v: r,
        names: ["r", "Sum of the areas"],
        best: [bestR, "2.8"],
        lowest: true,
      }}
      lines={[
        "2πr + 4x = k",
        `side x = ${num(side)}, r = ${num(r)}`,
        `x ÷ r = ${num(side / r)}`,
      ]}
    >
      <Words x={16} y={30} anchor="start" size={16}>
        {best ? "Least area: x = 2r" : "The sum of the perimeters is fixed"}
      </Words>
      <rect
        x="16"
        y={px(340 - side * k)}
        width={px(side * k)}
        height={px(side * k)}
        fill="#FBCFE8"
        stroke="#BE185D"
        strokeWidth="5"
      />
      <circle
        cx={px(368 - r * k)}
        cy={px(340 - r * k)}
        r={px(r * k)}
        fill="#DDD6FE"
        fillOpacity="0.85"
        stroke="#6D28D9"
        strokeWidth="5"
      />
      <path
        d={`M${px(368 - 2 * r * k)} ${px(340 - r * k)}H368`}
        stroke="#6D28D9"
        strokeWidth="3"
        strokeDasharray="6 5"
      />
      <Words x={368 - r * k} y={330 - r * k} color="#6D28D9">
        2r
      </Words>
      <Words x={16 + (side * k) / 2} y={332} color="#BE185D">
        x
      </Words>
    </Bench>
  );
}
export const pair: Story = {
  title: "A circle and a square share one fixed length of wire",
  control: {
    id: "r",
    label: "Radius of the circle",
    min: 1,
    max: 4.4,
    step: 0.02,
    initial: 1.2,
    display: (r) => num(r),
  },
  readouts: (r) => [
    ["Side of the square x", num((K - 2 * PI * r) / 4)],
    ["Diameter 2r", num(2 * r)],
    ["Sum of the areas (k = 40)", num(bothAreas(r), 1)],
  ],
  scene: Pair,
  phone: BENCH,
  caption: (r) =>
    Math.abs(r - bestR) < 0.03
      ? "The side of the square is as long as the diameter: x = 2r. The area is least."
      : "The wire has a fixed length. More wire for the circle means less wire for the square.",
};

/* ---------- Window ---------- */

const bestWindow = 20 / (PI + 4);
const upright = (x: number) => (10 - x - (PI * x) / 2) / 2;
const light = (x: number) => x * upright(x) + (PI * x * x) / 8;
function Window({ v: x }: { v: number }) {
  const y = upright(x);
  const k = 62;
  const [cx, base] = [190, 344];
  const [r, h] = [px((x / 2) * k), px(y * k)];
  const best = Math.abs(x - bestWindow) < 0.03;
  const [left, right, top] = [px(cx - r), px(cx + r), px(base - h)];
  return (
    <Bench
      id="window"
      tint={["#FDE8D7", "#F7CFAF"]}
      graph={{
        f: light,
        x: [0, 3.89],
        y: [0, 8.6],
        v: x,
        names: ["x (m)", "Area = light (m²)"],
        best: [bestWindow, "2.8"],
      }}
      lines={[
        "x + 2y + πx/2 = 10 m",
        `x = ${num(x)} m, y = ${num(y)} m`,
        `A = ${num(light(x))} m²`,
      ]}
    >
      <g stroke="#E2A47C" strokeWidth="2">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" x2="640" y1={i * 44 + 20} y2={i * 44 + 20} />
        ))}
      </g>
      <defs>
        <linearGradient id="window-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E0F7FF" />
          <stop offset="1" stopColor={best ? "#86EFAC" : "#7DD3FC"} />
        </linearGradient>
      </defs>
      <path
        d={`M${left} ${base}V${top}A${r} ${r} 0 0 1 ${right} ${top}V${base}Z`}
        fill="url(#window-glass)"
        stroke="#7C2D12"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <path
        d={`M${left} ${top}H${right}M${cx} ${px(top - r)}V${base}`}
        stroke="#7C2D12"
        strokeWidth="4"
      />
      <Measure from={[left, 366]} to={[right, 366]} away={0} color={RED}>
        x
      </Measure>
      <Measure
        from={[right + 20, base]}
        to={[right + 20, top]}
        away={12}
        color={BLUE}
      >
        y
      </Measure>
      <Words x={cx + r / 2} y={top - 9} color="#7C2D12">
        x/2
      </Words>
      {best && (
        <Tag x={cx} y={24} color={GREEN}>
          Most light
        </Tag>
      )}
    </Bench>
  );
}
export const windowStory: Story = {
  title: "A window: a rectangle with a semicircle on top, perimeter 10 m",
  control: {
    id: "x",
    label: "Length of the rectangle",
    unit: "m",
    min: 1,
    max: 3.7,
    step: 0.02,
    initial: 1.2,
    display: (x) => num(x),
  },
  readouts: (x) => [
    ["Breadth y", `${num(upright(x))} m`],
    ["Radius x/2", `${num(x / 2)} m`],
    ["Area of the window", `${num(light(x))} m²`],
  ],
  scene: Window,
  phone: BENCH,
  caption: (x) =>
    Math.abs(x - bestWindow) < 0.03
      ? "This window lets in the most light."
      : "The frame is always 10 m long. A wider window must be lower.",
};

/* ---------- Shortest hypotenuse ---------- */

const [NEAR, FAR] = [2, 3];
const hyp = (t: number) => NEAR / cos(t * deg) + FAR / sin(t * deg);
const bestSlope = atan(cbrt(FAR / NEAR)) / deg;
function Hypotenuse({ v: t }: { v: number }) {
  const k = 32;
  const [ox, oy] = [44, 344];
  // P is 2 away from the upright side and 3 away from the ground.
  const width = NEAR + FAR / tan(t * deg);
  const height = FAR + NEAR * tan(t * deg);
  const [X, Y] = [(x: number) => px(ox + x * k), (y: number) => px(oy - y * k)];
  const best = Math.abs(t - bestSlope) < 0.5;
  return (
    <Bench
      id="hypotenuse"
      tint={["#F5F3FF", "#E3DDFB"]}
      graph={{
        f: hyp,
        x: [20, 75],
        y: [5.5, 12.5],
        v: t,
        names: ["θ (°)", "Hypotenuse l"],
        best: [bestSlope, `${num(bestSlope, 1)}°`],
        lowest: true,
      }}
      lines={[
        "l = a sec θ + b cosec θ",
        `a = 2, b = 3: l = ${num(hyp(t), 3)}`,
        `least: ${num(hyp(bestSlope), 3)}`,
      ]}
    >
      <path
        d={`M${ox} ${oy}H${X(width)}L${ox} ${Y(height)}Z`}
        fill={best ? "#BBF7D0" : "#DDD6FE"}
        stroke="#4C1D95"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d={`M${ox} ${Y(height)}L${X(width)} ${oy}`}
        stroke={best ? GREEN : RED}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d={`M${ox} ${Y(FAR)}H${X(NEAR)}V${oy}`}
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
        strokeDasharray="7 5"
      />
      <path
        d={`M${ox} ${oy - 14}h14v14`}
        fill="none"
        stroke="#4C1D95"
        strokeWidth="2.5"
      />
      <circle
        cx={X(NEAR)}
        cy={Y(FAR)}
        r="8"
        fill="#F59E0B"
        stroke="#fff"
        strokeWidth="2.5"
      />
      <Words x={X(NEAR) + 12} y={Y(FAR) - 10} anchor="start" size={17}>
        P
      </Words>
      <Words x={X(NEAR / 2)} y={Y(FAR) - 9} color={BLUE}>
        a
      </Words>
      <Words x={X(NEAR) + 9} y={Y(FAR / 2) + 5} anchor="start" color={BLUE}>
        b
      </Words>
      <path
        d={`M${px(X(width) - 34)} ${oy}A34 34 0 0 1 ${px(X(width) - 34 * cos(t * deg))} ${px(oy - 34 * sin(t * deg))}`}
        fill="none"
        stroke="#C0222E"
        strokeWidth="3"
      />
      <Words
        x={X(width) - 50 * cos((t * deg) / 2)}
        y={oy - 50 * sin((t * deg) / 2) + 6}
        color="#C0222E"
        size={17}
      >
        θ
      </Words>
    </Bench>
  );
}
export const hypotenuse: Story = {
  title: "The point P stays, and the hypotenuse turns around it",
  control: {
    id: "t",
    label: "Angle θ at the base",
    unit: "°",
    min: 22,
    max: 68,
    step: 0.2,
    initial: 25,
    display: (t) => num(t, 1),
  },
  readouts: (t) => [
    ["Lower part b cosec θ", num(FAR / sin(t * deg))],
    ["Upper part a sec θ", num(NEAR / cos(t * deg))],
    ["Hypotenuse", num(hyp(t), 3)],
  ],
  scene: Hypotenuse,
  phone: BENCH,
  caption: (t) =>
    Math.abs(t - bestSlope) < 0.5
      ? "This is the shortest hypotenuse through P."
      : "P never moves. The red line turns around P. Look for its shortest length.",
};

/* ---------- Mean value theorem ---------- */

const hill = (x: number) => 0.06 * x ** 3 - 0.2 * x * x + 0.9 * x + 1;
// Its slope is 0.18x² − 0.4x + 0.9, which is positive everywhere.
/** Slope from x₁ to x₂, and the place c where the tangent has this slope. */
const between = (x2: number) => {
  const slope = (hill(x2) - hill(1)) / (x2 - 1);
  return {
    slope,
    c: (0.4 + sqrt(Math.max(0, 0.16 - 0.72 * (0.9 - slope)))) / 0.36,
  };
};
export const proof: Story = chartStory({
  title: "The tangent at c is parallel to the line between two points",
  x: [0, 6.6],
  y: [-0.6, 12.6],
  yMarks: [],
  xMarks: (x2) => [
    [0.3, "a"],
    [1, "x₁", true],
    [between(x2).c, "c", true],
    [x2, "x₂", true],
    [6.2, "b"],
  ],
  control: {
    id: "x",
    label: "Second point x₂",
    min: 3.4,
    max: 5.6,
    step: 0.02,
    initial: 3.8,
    display: (x) => num(x),
  },
  readouts: (x) => [
    ["f(x₁)", num(hill(1))],
    ["f(x₂)", num(hill(x))],
    ["Is f(x₂) larger?", hill(x) > hill(1) ? "Yes" : "No"],
  ],
  cards: (x2) => [
    {
      name: "Blue line from x₁ to x₂",
      text: `slope ${num(between(x2).slope)}`,
      color: BLUE,
    },
    {
      name: "Red tangent at c",
      text: `f′(c) = ${num(between(x2).slope)} > 0`,
      color: "#C0222E",
    },
  ],
  caption: () =>
    "Both lines are parallel. The tangent climbs, because f′ > 0. So the blue line climbs too: f(x₂) > f(x₁).",
  draw: (x2, { X, Y, thick, pin }) => {
    const { slope, c } = between(x2);
    const reach = 1.1;
    return (
      <>
        <path
          d={trace(hill, [0.3, 6.2], X, Y, [-0.6, 12.6])}
          fill="none"
          stroke={GREEN}
          strokeWidth={thick}
          strokeLinecap="round"
        />
        <path
          d={`M${X(1)} ${Y(hill(1))}L${X(x2)} ${Y(hill(x2))}`}
          stroke={BLUE}
          strokeWidth={thick * 0.8}
        />
        <path
          d={`M${X(c - reach)} ${Y(hill(c) - slope * reach)}L${X(c + reach)} ${Y(hill(c) + slope * reach)}`}
          stroke="#C0222E"
          strokeWidth={thick * 0.8}
          strokeLinecap="round"
        />
        {(
          [
            [1, BLUE],
            [x2, BLUE],
            [c, "#C0222E"],
          ] as const
        ).map(([x, color]) => (
          <g key={x}>
            <line
              x1={X(x)}
              x2={X(x)}
              y1={Y(hill(x))}
              y2={Y(-0.6)}
              stroke={color}
              strokeWidth="1.8"
              strokeDasharray="6 5"
            />
            <circle
              cx={X(x)}
              cy={Y(hill(x))}
              r="7"
              fill={color}
              stroke="#fff"
              strokeWidth="2.4"
            />
          </g>
        ))}
        {pin({
          x: 1,
          y: hill(1),
          text: `f(x₁) = ${num(hill(1))}`,
          color: BLUE,
          side: "up",
        })}
        {pin({
          x: x2,
          y: hill(x2),
          text: `f(x₂) = ${num(hill(x2))}`,
          color: BLUE,
          side: "up",
          lean: -1,
        })}
      </>
    );
  },
});

/* ---------- Wheat tank ---------- */

function Wheat({ v: t }: { v: number }) {
  const depth = (314 * t) / (PI * 100);
  const k = 13;
  const [cx, base] = [236, 344];
  const r = 10 * k;
  const high = depth * 25;
  return (
    <Split
      from={56}
      to={[424, 100]}
      below={[74, 392]}
      left={
        <>
          <Outdoors ground={300} id="wheat" />
          <Can
            id="wheat-fill"
            cx={cx}
            base={base}
            r={r}
            h={high}
            fill="#F59E0B"
            edge="#92400E"
            top="#FCD34D"
          />
          <Can
            id="wheat-tank"
            cx={cx}
            base={base}
            r={r + 4}
            h={225}
            fill="#CBD5E1"
            edge="#475569"
            top="#F1F5F9"
            opacity={0.38}
          />
          <path d={`M${cx - 10} 20h20v66h-20Z`} fill="#475569" />
          <rect
            x={cx - 6}
            y="84"
            width="12"
            height={px(base - high - 84)}
            fill="#FBBF24"
          />
          <path d={`M${cx - 26} 0h52l-14 26h-24Z`} fill="#334155" />
          <Measure
            from={[cx - r - 24, base]}
            to={[cx - r - 24, base - Math.max(6, high)]}
            away={-8}
            color="#92400E"
          >
            h
          </Measure>
          <Measure
            from={[cx, base - high]}
            to={[cx + r, base - high]}
            away={-14}
            color={RED}
          >
            10 m
          </Measure>
        </>
      }
      right={
        <>
          <MiniGraph
            box={[424, 100, 204, 176]}
            f={(x) => (314 * x) / (PI * 100)}
            x={[0, 8]}
            y={[0, 8]}
            v={t}
            names={["t (h)", "Depth h (m)"]}
          />
          <Tag x={526} y={310} color="#92400E">
            {`h = ${num(depth)} m after ${num(t, 1)} h`}
          </Tag>
          <Tag x={526} y={346} color="#C0222E">
            dh/dt = 314/(100π) = 1 m/h
          </Tag>
        </>
      }
    />
  );
}
export const wheat: Story = {
  title: "Wheat runs into a cylindrical tank of radius 10 m",
  control: {
    id: "t",
    label: "Time",
    unit: "h",
    min: 0,
    max: 8,
    step: 0.1,
    initial: 1,
  },
  readouts: (t) => [
    ["Wheat filled in 314t", `${num(314 * t, 0)} m³`],
    ["Depth", `${num((314 * t) / (PI * 100))} m`],
    ["Depth grows", "1 m/h"],
  ],
  scene: Wheat,
  phone: { view: [0, 0, 352, 666] },
  caption: (t) =>
    `The tank is equally wide everywhere, so the wheat rises 1 m each hour. After ${num(t, 1)} h it is ${num((314 * t) / (PI * 100), 1)} m deep.`,
};
