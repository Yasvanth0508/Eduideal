import React from "react";
import { num, Tag, type Story } from "../../shared/frames";
import {
  BLUE,
  curveStory,
  GREEN,
  scale,
  steps,
  trace,
  Words,
} from "../../shared/graph";

const { sin, cos, exp, log, abs, sqrt, cbrt, sign, PI } = Math;
/** Slope of |x|. It has no value at the corner. */
const side = (x: number) => (abs(x) < 1e-9 ? NaN : sign(x));

export const one = {
  i: curveStory({
    title: "The parabola (2x − 1)² + 3 has its lowest point at 1/2",
    name: "f(x) = (2x − 1)² + 3",
    f: (x) => (2 * x - 1) ** 2 + 3,
    d: (x) => 4 * (2 * x - 1),
    x: [-1.3, 2.3],
    y: [-0.6, 12],
    turns: [{ x: 0.5, name: "1/2", kind: "min", tag: "minimum 3" }],
  }),
  ii: curveStory({
    title: "The parabola 9x² + 12x + 2 has its lowest point at −2/3",
    name: "f(x) = 9x² + 12x + 2",
    f: (x) => 9 * x * x + 12 * x + 2,
    d: (x) => 18 * x + 12,
    x: [-2.1, 0.8],
    y: [-6, 12],
    turns: [{ x: -2 / 3, name: "−2/3", kind: "min", tag: "minimum −2" }],
  }),
  iii: curveStory({
    title: "The parabola −(x − 1)² + 10 has its highest point at 1",
    name: "f(x) = −(x − 1)² + 10",
    f: (x) => 10 - (x - 1) ** 2,
    d: (x) => -2 * (x - 1),
    x: [-3, 5],
    y: [-3, 14],
    turns: [{ x: 1, name: "1", kind: "max", tag: "maximum 10" }],
  }),
  iv: curveStory({
    title: "The curve x³ + 1 climbs without end",
    name: "g(x) = x³ + 1",
    f: (x) => x ** 3 + 1,
    d: (x) => 3 * x * x,
    x: [-2.2, 2.2],
    y: [-9, 11],
    turns: [{ x: 0, name: "0", kind: "flat" }],
  }),
};
export const two = {
  i: curveStory({
    title: "The graph of |x + 2| − 1 is a V with its corner at −2",
    name: "f(x) = |x + 2| − 1",
    f: (x) => abs(x + 2) - 1,
    d: (x) => side(x + 2),
    x: [-6, 2],
    y: [-2.4, 4],
    turns: [{ x: -2, name: "−2", kind: "min", tag: "minimum −1" }],
  }),
  ii: curveStory({
    title: "The graph of −|x + 1| + 3 is an upside-down V",
    name: "g(x) = −|x + 1| + 3",
    f: (x) => 3 - abs(x + 1),
    d: (x) => -side(x + 1),
    x: [-5.5, 3.5],
    y: [-1.6, 5],
    turns: [{ x: -1, name: "−1", kind: "max", tag: "maximum 3" }],
  }),
  iii: curveStory({
    title: "sin 2x + 5 moves up and down between 4 and 6",
    name: "h(x) = sin 2x + 5",
    f: (x) => sin(2 * x) + 5,
    d: (x) => 2 * cos(2 * x),
    x: [-0.25, PI + 0.25],
    y: [2.4, 7.6],
    pi: true,
    turns: [
      { x: PI / 4, name: "π/4", kind: "max", tag: "maximum 6" },
      { x: (3 * PI) / 4, name: "3π/4", kind: "min", tag: "minimum 4" },
    ],
  }),
  iv: curveStory({
    title: "|sin 4x + 3| moves up and down between 2 and 4",
    name: "f(x) = |sin 4x + 3|",
    f: (x) => abs(sin(4 * x) + 3),
    d: (x) => 4 * cos(4 * x),
    x: [-0.12, PI / 2 + 0.12],
    y: [0.4, 5.6],
    pi: true,
    turns: [
      { x: PI / 8, name: "π/8", kind: "max", tag: "maximum 4" },
      { x: (3 * PI) / 8, name: "3π/8", kind: "min", tag: "minimum 2" },
    ],
  }),
  v: curveStory({
    title: "The line x + 1 without its two end points",
    name: "h(x) = x + 1",
    f: (x) => x + 1,
    d: () => 1,
    x: [-1.8, 1.8],
    y: [-0.8, 3.2],
    only: [-1, 1],
    ends: [false, false],
  }),
};
export const three = {
  i: curveStory({
    title: "The parabola x² has its lowest point at 0",
    name: "f(x) = x²",
    f: (x) => x * x,
    d: (x) => 2 * x,
    x: [-3, 3],
    y: [-2.6, 9],
    turns: [{ x: 0, name: "0", kind: "min", tag: "local min 0" }],
  }),
  ii: curveStory({
    title: "The cubic x³ − 3x has a hill at −1 and a valley at 1",
    name: "g(x) = x³ − 3x",
    f: (x) => x ** 3 - 3 * x,
    d: (x) => 3 * x * x - 3,
    x: [-2.3, 2.3],
    y: [-4.6, 5.4],
    turns: [
      { x: -1, name: "−1", kind: "max", tag: "local max 2" },
      { x: 1, name: "1", kind: "min", tag: "local min −2" },
    ],
  }),
  iii: curveStory({
    title: "sin x + cos x has its highest point at π/4",
    name: "h(x) = sin x + cos x",
    f: (x) => sin(x) + cos(x),
    d: (x) => cos(x) - sin(x),
    x: [-0.2, PI / 2 + 0.2],
    y: [-0.35, 2.1],
    only: [0, PI / 2],
    ends: [false, false],
    pi: true,
    turns: [{ x: PI / 4, name: "π/4", kind: "max", tag: "local max √2" }],
  }),
  iv: curveStory({
    title: "sin x − cos x has a hill at 3π/4 and a valley at 7π/4",
    name: "f(x) = sin x − cos x",
    f: (x) => sin(x) - cos(x),
    d: (x) => cos(x) + sin(x),
    x: [-0.4, 2 * PI + 0.4],
    y: [-2.6, 2.6],
    only: [0, 2 * PI],
    ends: [false, false],
    pi: true,
    turns: [
      { x: (3 * PI) / 4, name: "3π/4", kind: "max", tag: "local max √2" },
      { x: (7 * PI) / 4, name: "7π/4", kind: "min", tag: "local min −√2" },
    ],
  }),
  v: curveStory({
    title: "The cubic x³ − 6x² + 9x + 15 has a hill at 1 and a valley at 3",
    name: "f(x) = x³ − 6x² + 9x + 15",
    f: (x) => x ** 3 - 6 * x ** 2 + 9 * x + 15,
    d: (x) => 3 * (x - 1) * (x - 3),
    x: [-0.9, 4.9],
    y: [6, 26],
    turns: [
      { x: 1, name: "1", kind: "max", tag: "local max 19" },
      { x: 3, name: "3", kind: "min", tag: "local min 15" },
    ],
  }),
  vi: curveStory({
    title: "x/2 + 2/x has its lowest point at 2",
    name: "g(x) = x/2 + 2/x",
    f: (x) => (x > 0 ? x / 2 + 2 / x : NaN),
    d: (x) => (x > 0 ? 0.5 - 2 / (x * x) : NaN),
    x: [-0.6, 8],
    y: [-0.8, 6],
    only: [0.35, 8],
    turns: [
      { x: 0, name: "0", kind: "hole" },
      { x: 2, name: "2", kind: "min", tag: "local min 2" },
    ],
    start: 0.6,
  }),
  vii: curveStory({
    title: "1/(x² + 2) has its highest point at 0",
    name: "g(x) = 1/(x² + 2)",
    f: (x) => 1 / (x * x + 2),
    d: (x) => (-2 * x) / (x * x + 2) ** 2,
    x: [-4.5, 4.5],
    y: [-0.12, 0.78],
    turns: [{ x: 0, name: "0", kind: "max", tag: "local max 1/2" }],
  }),
  viii: curveStory({
    title: "x√(1 − x) has its highest point at 2/3",
    name: "f(x) = x√(1 − x)",
    f: (x) => (x <= 1 ? x * sqrt(1 - x) : NaN),
    d: (x) => (x < 1 ? (2 - 3 * x) / (2 * sqrt(1 - x)) : NaN),
    x: [-0.12, 1.12],
    y: [-0.08, 0.58],
    only: [0, 1],
    ends: [false, false],
    turns: [{ x: 2 / 3, name: "2/3", kind: "max", tag: "local max 2√3/9" }],
  }),
};
export const four = {
  i: curveStory({
    title: "The exponential curve never turns",
    name: "f(x) = eˣ",
    f: exp,
    d: exp,
    x: [-3, 2.4],
    y: [-1.2, 10],
  }),
  ii: curveStory({
    title: "The logarithm never turns",
    name: "g(x) = log x",
    f: (x) => (x > 0 ? log(x) : NaN),
    d: (x) => (x > 0 ? 1 / x : NaN),
    x: [-0.8, 9],
    y: [-2.8, 3.4],
    only: [0.08, 9],
    turns: [{ x: 0, name: "0", kind: "hole" }],
    start: 0.5,
  }),
  iii: curveStory({
    title: "The cubic x³ + x² + x + 1 never turns",
    name: "h(x) = x³ + x² + x + 1",
    f: (x) => x ** 3 + x ** 2 + x + 1,
    d: (x) => 3 * x * x + 2 * x + 1,
    x: [-2.4, 1.9],
    y: [-9, 13],
  }),
};
export const five = {
  i: curveStory({
    title: "x³ between −2 and 2",
    name: "f(x) = x³",
    f: (x) => x ** 3,
    d: (x) => 3 * x * x,
    x: [-2.6, 2.6],
    y: [-13, 13],
    only: [-2, 2],
    ends: [true, true],
    turns: [
      { x: -2, name: "−2", kind: "min", tag: "min −8" },
      { x: 0, name: "0", kind: "flat" },
      { x: 2, name: "2", kind: "max", tag: "max 8" },
    ],
  }),
  ii: curveStory({
    title: "sin x + cos x between 0 and π",
    name: "f(x) = sin x + cos x",
    f: (x) => sin(x) + cos(x),
    d: (x) => cos(x) - sin(x),
    x: [-0.4, PI + 0.4],
    y: [-2, 2.4],
    only: [0, PI],
    ends: [true, true],
    pi: true,
    turns: [
      { x: PI / 4, name: "π/4", kind: "max", tag: "max √2" },
      { x: PI, name: "π", kind: "min", tag: "min −1" },
    ],
  }),
  iii: curveStory({
    title: "4x − x²/2 between −2 and 9/2",
    name: "f(x) = 4x − x²/2",
    f: (x) => 4 * x - (x * x) / 2,
    d: (x) => 4 - x,
    x: [-3, 6],
    y: [-16, 14],
    only: [-2, 4.5],
    ends: [true, true],
    turns: [
      { x: -2, name: "−2", kind: "min", tag: "min −10" },
      { x: 4, name: "4", kind: "max", tag: "max 8" },
    ],
  }),
  iv: curveStory({
    title: "(x − 1)² + 3 between −3 and 1",
    name: "f(x) = (x − 1)² + 3",
    f: (x) => (x - 1) ** 2 + 3,
    d: (x) => 2 * (x - 1),
    x: [-4, 2.4],
    y: [-3, 26],
    only: [-3, 1],
    ends: [true, true],
    turns: [
      { x: -3, name: "−3", kind: "max", tag: "max 19" },
      { x: 1, name: "1", kind: "min", tag: "min 3" },
    ],
  }),
};
export const profit = curveStory({
  title: "The profit has its highest point at −2",
  name: "p(x) = 41 − 72x − 18x²",
  f: (x) => 41 - 72 * x - 18 * x * x,
  d: (x) => -72 - 36 * x,
  x: [-5, 1],
  y: [-60, 160],
  turns: [{ x: -2, name: "−2", kind: "max", tag: "max 113" }],
});
export const seven = curveStory({
  title: "A curve that falls to −39 at 2 and climbs to 16 at 3",
  name: "f(x) = 3x⁴ − 8x³ + 12x² − 48x + 25",
  f: (x) => 3 * x ** 4 - 8 * x ** 3 + 12 * x ** 2 - 48 * x + 25,
  d: (x) => 12 * (x - 2) * (x * x + 2),
  x: [-0.5, 3.4],
  y: [-65, 52],
  only: [0, 3],
  ends: [true, true],
  turns: [
    { x: 0, name: "0", kind: "max", tag: "max 25" },
    { x: 2, name: "2", kind: "min", tag: "min −39" },
  ],
});
export const eight = curveStory({
  title: "sin 2x reaches 1 at π/4 and at 5π/4",
  name: "f(x) = sin 2x",
  f: (x) => sin(2 * x),
  d: (x) => 2 * cos(2 * x),
  x: [-0.3, 2 * PI + 0.3],
  y: [-1.6, 2.1],
  only: [0, 2 * PI],
  ends: [true, true],
  pi: true,
  turns: [
    { x: PI / 4, name: "π/4", kind: "max", tag: "max 1" },
    { x: (3 * PI) / 4, name: "3π/4", kind: "flat" },
    { x: (5 * PI) / 4, name: "5π/4", kind: "max", tag: "max 1" },
    { x: (7 * PI) / 4, name: "7π/4", kind: "flat" },
  ],
});
export const nine = curveStory({
  title: "sin x + cos x never gets higher than √2",
  name: "f(x) = sin x + cos x",
  f: (x) => sin(x) + cos(x),
  d: (x) => cos(x) - sin(x),
  x: [-0.4, 2 * PI + 0.4],
  y: [-2.1, 2.7],
  pi: true,
  turns: [
    { x: PI / 4, name: "π/4", kind: "max", tag: "max √2" },
    { x: (5 * PI) / 4, name: "5π/4", kind: "flat" },
  ],
});
const cubic = (x: number) => 2 * x ** 3 - 24 * x + 107;
const ten = {
  name: "f(x) = 2x³ − 24x + 107",
  f: cubic,
  d: (x: number) => 6 * x * x - 24,
};
export const tenA = curveStory({
  ...ten,
  title: "The curve between 1 and 3",
  x: [0.4, 3.6],
  y: [60, 116],
  only: [1, 3],
  ends: [true, true],
  turns: [
    { x: 2, name: "2", kind: "flat" },
    { x: 3, name: "3", kind: "max", tag: "max 89" },
  ],
});
export const tenB = curveStory({
  ...ten,
  title: "The curve between −3 and −1",
  x: [-3.6, -0.4],
  y: [92, 160],
  only: [-3, -1],
  ends: [true, true],
  turns: [{ x: -2, name: "−2", kind: "max", tag: "max 139" }],
});
export const twelve = curveStory({
  title: "x + sin 2x between 0 and 2π",
  name: "f(x) = x + sin 2x",
  f: (x) => x + sin(2 * x),
  d: (x) => 1 + 2 * cos(2 * x),
  x: [-0.5, 2 * PI + 0.5],
  y: [-2, 8.6],
  only: [0, 2 * PI],
  ends: [true, true],
  pi: true,
  turns: [
    { x: 0, name: "0", kind: "min", tag: "min 0" },
    { x: PI / 3, name: "π/3", kind: "flat" },
    { x: (2 * PI) / 3, name: "2π/3", kind: "flat" },
    { x: (4 * PI) / 3, name: "4π/3", kind: "flat" },
    { x: (5 * PI) / 3, name: "5π/3", kind: "flat" },
    { x: 2 * PI, name: "2π", kind: "max", tag: "max 2π" },
  ],
});
export const fraction = curveStory({
  title: "(1 − x + x²)/(1 + x + x²) has its lowest point at 1",
  name: "f(x) = (1 − x + x²)/(1 + x + x²)",
  f: (x) => (1 - x + x * x) / (1 + x + x * x),
  d: (x) => (2 * (x * x - 1)) / (1 + x + x * x) ** 2,
  x: [-5, 5],
  y: [-0.55, 3.9],
  turns: [
    { x: -1, name: "−1", kind: "flat" },
    { x: 1, name: "1", kind: "min", tag: "min 1/3" },
  ],
});
export const cubeRoot = curveStory({
  title: "The cube root is largest at both ends of the interval",
  name: "f(x) = [x(x − 1) + 1]^(1/3)",
  f: (x) => cbrt(x * (x - 1) + 1),
  d: (x) => (2 * x - 1) / (3 * cbrt(x * (x - 1) + 1) ** 2),
  x: [-0.25, 1.25],
  y: [0.86, 1.05],
  only: [0, 1],
  ends: [true, true],
  turns: [
    { x: 0, name: "0", kind: "max", tag: "max 1" },
    { x: 0.5, name: "1/2", kind: "flat" },
    { x: 1, name: "1", kind: "max", tag: "max 1" },
  ],
  digits: 3,
});

/** The slider changes a. The top of the curve moves along the interval. */
function FindTop({ v: a }: { v: number }) {
  const across: [number, number] = [-0.35, 2.35];
  const up: [number, number] = [-150, 185];
  const { X, Y } = scale(across, up, [18, 12, 604, 352]);
  const f = (x: number) => x ** 4 - 62 * x * x + a * x + 9;
  // Top of the curve: 4x³ − 124x + a = 0, found by halving.
  let [low, high] = [0, 2];
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (4 * mid ** 3 - 124 * mid + a > 0) low = mid;
    else high = mid;
  }
  const top = (low + high) / 2;
  const good = abs(top - 1) < 0.01;
  return (
    <>
      <rect width="640" height="380" fill="#EFF8FF" />
      <g stroke="#C7DDEE">
        {steps(across, 6).map(([x]) => (
          <line key={x} x1={X(x)} x2={X(x)} y1="12" y2="364" />
        ))}
        {steps(up, 6).map(([y]) => (
          <line key={y} x1="18" x2="622" y1={Y(y)} y2={Y(y)} />
        ))}
      </g>
      <rect width={X(0)} height="380" fill="#64748B" opacity="0.13" />
      <rect
        x={X(2)}
        width={640 - X(2)}
        height="380"
        fill="#64748B"
        opacity="0.13"
      />
      <line
        x1={X(1)}
        x2={X(1)}
        y1="12"
        y2="364"
        stroke={GREEN}
        strokeWidth="3"
        strokeDasharray="7 6"
      />
      <g stroke="#1E293B" strokeWidth="2">
        <line x1="12" x2="630" y1={Y(0)} y2={Y(0)} />
        <line x1={X(0)} x2={X(0)} y1="8" y2="368" />
      </g>
      {[1, 2].map((x) => (
        <Words key={x} x={X(x) + 12} y={Y(0) + 20} size={16} color="#475569">
          {num(x)}
        </Words>
      ))}
      {[-100, -50, 50, 100].map((y) => (
        <Words
          key={y}
          x={X(0) - 8}
          y={Y(y) + 5}
          size={14}
          anchor="end"
          color="#475569"
        >
          {num(y)}
        </Words>
      ))}
      <clipPath id="find-top">
        <rect x="18" y="12" width="604" height="352" />
      </clipPath>
      <path
        d={trace(f, [0, 2], X, Y, up)}
        fill="none"
        stroke={BLUE}
        strokeWidth="5"
        strokeLinecap="round"
        clipPath="url(#find-top)"
      />
      <path
        d={`M${X(top) - 48} ${Y(f(top))}h96`}
        stroke={good ? GREEN : "#C0222E"}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle
        cx={X(top)}
        cy={Y(f(top))}
        r="8"
        fill={good ? GREEN : "#C0222E"}
        stroke="#fff"
        strokeWidth="2.5"
      />
      <Tag
        x={X(top)}
        y={Y(f(top)) - 28}
        color={good ? GREEN : "#C0222E"}
      >{`highest at x = ${num(top)}`}</Tag>
      <Words x={320} y={352} size={17}>
        {`f(x) = x⁴ − 62x² + ${num(a, 0)}x + 9`}
      </Words>
    </>
  );
}
export const findTop: Story = {
  title: "The number a moves the highest point of the curve",
  control: {
    id: "a",
    label: "Value of a",
    min: 40,
    max: 190,
    step: 1,
    initial: 60,
  },
  readouts: (a) => [
    ["Slope at x = 1: a − 120", num(a - 120, 0)],
    ["f(1) = a − 52", num(a - 52, 0)],
  ],
  scene: FindTop,
};
