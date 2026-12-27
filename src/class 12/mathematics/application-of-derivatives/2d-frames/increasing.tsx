import React from "react";
import { num, px, Tag, type Story } from "../../shared/frames";
import {
  BLUE,
  curveStory,
  GREEN,
  RED,
  scale,
  steps,
  trace,
  Words,
} from "../../shared/graph";

const { sin, cos, tan, exp, log, abs, PI } = Math;

export const line = curveStory({
  title: "The line y = 3x + 17 climbs with the same slope everywhere",
  name: "f(x) = 3x + 17",
  f: (x) => 3 * x + 17,
  d: () => 3,
  x: [-9, 6],
  y: [-11, 36],
  start: -6,
});
export const exponential = curveStory({
  title: "The curve of e to the power 2x climbs faster and faster",
  name: "f(x) = e²ˣ",
  f: (x) => exp(2 * x),
  d: (x) => 2 * exp(2 * x),
  x: [-2, 1.2],
  y: [-0.8, 9],
  start: -1.5,
});
const sine = (title: string, only: [number, number]) =>
  curveStory({
    title,
    name: "f(x) = sin x",
    f: sin,
    d: cos,
    x: [-0.45, PI + 0.45],
    y: [-0.42, 1.35],
    only,
    ends: [false, false],
    pi: true,
    turns:
      only[0] < 1 && only[1] > 2
        ? [{ x: PI / 2, name: "π/2", kind: "flat" }]
        : [],
  });
export const sineUp = sine("Sine climbs between 0 and π/2", [0, PI / 2]);
export const sineDown = sine("Sine falls between π/2 and π", [PI / 2, PI]);
export const sineBoth = sine("Sine climbs and then falls between 0 and π", [
  0,
  PI,
]);
export const parabola4 = curveStory({
  title: "The parabola 2x² − 3x falls, turns at 3/4 and climbs",
  name: "f(x) = 2x² − 3x",
  f: (x) => 2 * x * x - 3 * x,
  d: (x) => 4 * x - 3,
  x: [-1.2, 2.7],
  y: [-1.9, 6],
  turns: [{ x: 0.75, name: "3/4", kind: "flat" }],
});
export const cubic5 = curveStory({
  title: "A cubic curve with a hill at −2 and a valley at 3",
  name: "f(x) = 2x³ − 3x² − 36x + 7",
  f: (x) => 2 * x ** 3 - 3 * x ** 2 - 36 * x + 7,
  d: (x) => 6 * x * x - 6 * x - 36,
  x: [-5, 6],
  y: [-95, 82],
  turns: [
    { x: -2, name: "−2", kind: "flat" },
    { x: 3, name: "3", kind: "flat" },
  ],
});
export const six = {
  a: curveStory({
    title: "The parabola x² + 2x − 5 turns at −1",
    name: "f(x) = x² + 2x − 5",
    f: (x) => x * x + 2 * x - 5,
    d: (x) => 2 * x + 2,
    x: [-5, 3],
    y: [-7.5, 10],
    turns: [{ x: -1, name: "−1", kind: "flat" }],
  }),
  b: curveStory({
    title: "The parabola 10 − 6x − 2x² turns at −3/2",
    name: "f(x) = 10 − 6x − 2x²",
    f: (x) => 10 - 6 * x - 2 * x * x,
    d: (x) => -6 - 4 * x,
    x: [-5, 2],
    y: [-11, 20],
    turns: [{ x: -1.5, name: "−3/2", kind: "flat" }],
  }),
  c: curveStory({
    title: "A falling cubic that climbs only between −2 and −1",
    name: "f(x) = −2x³ − 9x² − 12x + 1",
    f: (x) => -2 * x ** 3 - 9 * x ** 2 - 12 * x + 1,
    d: (x) => -6 * (x + 1) * (x + 2),
    x: [-3.3, 0.3],
    y: [-2, 13],
    turns: [
      { x: -2, name: "−2", kind: "flat" },
      { x: -1, name: "−1", kind: "flat" },
    ],
  }),
  d: curveStory({
    title: "The parabola 6 − 9x − x² turns at −9/2",
    name: "f(x) = 6 − 9x − x²",
    f: (x) => 6 - 9 * x - x * x,
    d: (x) => -9 - 2 * x,
    x: [-11, 2],
    y: [-18, 34],
    turns: [{ x: -4.5, name: "−9/2", kind: "flat" }],
  }),
  e: curveStory({
    title: "The curve (x + 1)³(x − 3)³ turns only at 1",
    name: "f(x) = (x + 1)³(x − 3)³",
    f: (x) => ((x + 1) * (x - 3)) ** 3,
    d: (x) => 6 * (x + 1) ** 2 * (x - 3) ** 2 * (x - 1),
    x: [-2, 4],
    y: [-80, 90],
    turns: [
      { x: -1, name: "−1", kind: "flat" },
      { x: 1, name: "1", kind: "flat" },
      { x: 3, name: "3", kind: "flat" },
    ],
  }),
};
export const log7 = curveStory({
  title: "The curve climbs everywhere and is flat only at 0",
  name: "y = log(1 + x) − 2x/(2 + x)",
  f: (x) => log(1 + x) - (2 * x) / (2 + x),
  d: (x) => (x * x) / ((1 + x) * (2 + x) ** 2),
  x: [-1.35, 6],
  y: [-0.75, 0.75],
  only: [-0.95, 6],
  turns: [
    { x: -1, name: "−1", kind: "hole" },
    { x: 0, name: "0", kind: "flat" },
  ],
  letter: "x",
});
export const square8 = curveStory({
  title: "A curve with valleys at 0 and 2 and a hill at 1",
  name: "y = [x(x − 2)]²",
  f: (x) => (x * (x - 2)) ** 2,
  d: (x) => 4 * x * (x - 1) * (x - 2),
  x: [-0.75, 2.75],
  y: [-0.5, 3.2],
  turns: [
    { x: 0, name: "0", kind: "flat" },
    { x: 1, name: "1", kind: "flat" },
    { x: 2, name: "2", kind: "flat" },
  ],
});
export const theta9 = curveStory({
  title: "The curve climbs from 0 to π/2",
  name: "y = 4 sin θ/(2 + cos θ) − θ",
  f: (x) => (4 * sin(x)) / (2 + cos(x)) - x,
  d: (x) => (cos(x) * (4 - cos(x))) / (2 + cos(x)) ** 2,
  x: [-0.2, PI / 2 + 0.2],
  y: [-0.12, 0.62],
  only: [0, PI / 2],
  ends: [true, true],
  pi: true,
  marks: [
    [PI / 6, "π/6"],
    [PI / 3, "π/3"],
    [PI / 2, "π/2"],
  ],
  letter: "θ",
});
export const log10 = curveStory({
  title: "The logarithm climbs for every positive x",
  name: "f(x) = log x",
  f: (x) => (x > 0 ? log(x) : NaN),
  d: (x) => (x > 0 ? 1 / x : NaN),
  x: [-0.8, 9],
  y: [-2.8, 3.4],
  only: [0.08, 9],
  turns: [{ x: 0, name: "0", kind: "hole" }],
  start: 0.4,
});
export const parabola11 = curveStory({
  title: "The parabola x² − x + 1 turns inside the interval",
  name: "f(x) = x² − x + 1",
  f: (x) => x * x - x + 1,
  d: (x) => 2 * x - 1,
  x: [-1.5, 1.7],
  y: [-0.5, 4],
  only: [-1, 1],
  ends: [false, false],
  turns: [{ x: 0.5, name: "1/2", kind: "flat" }],
});
const quarter = {
  x: [-0.2, PI / 2 + 0.2] as [number, number],
  only: [0, PI / 2] as [number, number],
  ends: [false, false] as [boolean, boolean],
  pi: true,
  marks: [
    [PI / 6, "π/6"],
    [PI / 3, "π/3"],
    [PI / 2, "π/2"],
  ] as [number, string][],
};
export const twelve = {
  a: curveStory({
    ...quarter,
    title: "Cosine falls between 0 and π/2",
    name: "f(x) = cos x",
    f: cos,
    d: (x) => -sin(x),
    y: [-0.4, 1.35],
  }),
  b: curveStory({
    ...quarter,
    title: "Cosine of 2x falls between 0 and π/2",
    name: "f(x) = cos 2x",
    f: (x) => cos(2 * x),
    d: (x) => -2 * sin(2 * x),
    y: [-1.4, 1.5],
  }),
  c: curveStory({
    ...quarter,
    title: "Cosine of 3x falls to π/3 and then climbs",
    name: "f(x) = cos 3x",
    f: (x) => cos(3 * x),
    d: (x) => -3 * sin(3 * x),
    y: [-1.4, 1.5],
    turns: [{ x: PI / 3, name: "π/3", kind: "flat" }],
  }),
  d: curveStory({
    ...quarter,
    title: "Tangent climbs between 0 and π/2",
    name: "f(x) = tan x",
    f: tan,
    d: (x) => 1 / cos(x) ** 2,
    y: [-0.8, 6],
    only: [0, PI / 2 - 0.02],
    turns: [{ x: PI / 2, name: "π/2", kind: "hole" }],
  }),
};
export const power13 = curveStory({
  title: "The curve climbs slowly at first and almost straight up after 1",
  name: "f(x) = x¹⁰⁰ + sin x − 1",
  f: (x) => x ** 100 + sin(x) - 1,
  d: (x) => 100 * x ** 99 + cos(x),
  x: [-0.25, PI + 0.1],
  y: [-1.4, 3],
  only: [0, PI],
  ends: [false, false],
  marks: [
    [0.5, "0.5"],
    [1, "1"],
    [PI / 2, "π/2"],
    [PI, "π"],
  ],
  start: 0.3,
});
export const branch15 = curveStory({
  title: "x + 1/x climbs outside the interval from −1 to 1",
  name: "f(x) = x + 1/x",
  f: (x) => x + 1 / x,
  d: (x) => 1 - 1 / (x * x),
  x: [-4.4, 4.4],
  y: [-6, 6],
  turns: [
    { x: -1, name: "−1", kind: "flat" },
    { x: 0, name: "0", kind: "hole" },
    { x: 1, name: "1", kind: "flat" },
  ],
  start: -3,
});
export const logSin = curveStory({
  title: "log sin x climbs to π/2 and then falls",
  name: "f(x) = log sin x",
  f: (x) => (sin(x) > 0 ? log(sin(x)) : NaN),
  d: (x) => cos(x) / sin(x),
  x: [-0.35, PI + 0.35],
  y: [-3.2, 1.1],
  only: [0.04, PI - 0.04],
  pi: true,
  turns: [
    { x: 0, name: "0", kind: "hole" },
    { x: PI / 2, name: "π/2", kind: "flat" },
    { x: PI, name: "π", kind: "hole" },
  ],
  start: 0.4,
});
export const logCos = curveStory({
  title: "log of the size of cos x falls first and climbs at the end",
  name: "f(x) = log |cos x|",
  f: (x) => log(abs(cos(x))),
  d: (x) => -tan(x),
  x: [-0.3, 2 * PI + 0.3],
  y: [-3.2, 1.3],
  only: [0, 2 * PI],
  ends: [false, false],
  pi: true,
  turns: [
    { x: PI / 2, name: "π/2", kind: "hole" },
    { x: PI, name: "π", kind: "flat" },
    { x: (3 * PI) / 2, name: "3π/2", kind: "hole" },
  ],
  start: 0.4,
});
export const cubic18 = curveStory({
  title: "The cubic climbs everywhere and is flat only at 1",
  name: "f(x) = x³ − 3x² + 3x − 100",
  f: (x) => x ** 3 - 3 * x ** 2 + 3 * x - 100,
  d: (x) => 3 * (x - 1) ** 2,
  x: [-3.4, 5.4],
  y: [-195, 25],
  turns: [{ x: 1, name: "1", kind: "flat" }],
  digits: 1,
});
export const bump19 = curveStory({
  title: "x² times e to the power −x climbs only between 0 and 2",
  name: "y = x² e⁻ˣ",
  f: (x) => x * x * exp(-x),
  d: (x) => x * exp(-x) * (2 - x),
  x: [-1.1, 6.5],
  y: [-0.25, 1.6],
  turns: [
    { x: 0, name: "0", kind: "flat" },
    { x: 2, name: "2", kind: "flat" },
  ],
  start: -0.5,
});

/** The slider changes a. The interval from 1 to 2 stays. */
function FindA({ v: a }: { v: number }) {
  const across: [number, number] = [-1.2, 4];
  const up: [number, number] = [-6.5, 9];
  const { X, Y } = scale(across, up, [18, 12, 604, 344]);
  const f = (x: number) => x * x + a * x + 1;
  const low = -a / 2;
  const good = a >= -2;
  const cut = Math.min(2, Math.max(1, low));
  return (
    <>
      <rect width="640" height="380" fill="#EFF8FF" />
      <rect
        x={X(1)}
        y="12"
        width={X(2) - X(1)}
        height="344"
        fill={good ? "#BBF7D0" : "#FECACA"}
        opacity="0.65"
      />
      <g stroke="#C7DDEE">
        {steps(across, 6).map(([x]) => (
          <line key={x} x1={X(x)} x2={X(x)} y1="12" y2="356" />
        ))}
        {steps(up, 6).map(([y]) => (
          <line key={y} x1="18" x2="622" y1={Y(y)} y2={Y(y)} />
        ))}
      </g>
      <g stroke="#1E293B" strokeWidth="2">
        <line x1="12" x2="630" y1={Y(0)} y2={Y(0)} />
        <line x1={X(0)} x2={X(0)} y1="8" y2="362" />
      </g>
      {[-1, 1, 2, 3].map((x) => (
        <Words key={x} x={X(x)} y={Y(0) + 19} size={15} color="#475569">
          {num(x)}
        </Words>
      ))}
      <clipPath id="find-a">
        <rect x="18" y="12" width="604" height="344" />
      </clipPath>
      <g clipPath="url(#find-a)" fill="none" strokeLinecap="round">
        <path d={trace(f, across, X, Y, up)} stroke="#94A3B8" strokeWidth="4" />
        {cut > 1 && (
          <path
            d={trace(f, [1, cut], X, Y, up, 40)}
            stroke={RED}
            strokeWidth="7"
          />
        )}
        {cut < 2 && (
          <path
            d={trace(f, [cut, 2], X, Y, up, 40)}
            stroke={GREEN}
            strokeWidth="7"
          />
        )}
      </g>
      <circle
        cx={X(low)}
        cy={Y(f(low))}
        r="8"
        fill={BLUE}
        stroke="#fff"
        strokeWidth="2.5"
      />
      <Tag
        x={X(low)}
        y={px(Math.min(352, Y(f(low)) + 28))}
        color={BLUE}
      >{`lowest at x = ${num(low)}`}</Tag>
      <Words x={24} y={318} anchor="start" size={18}>
        {abs(a) < 0.005
          ? "f(x) = x² + 1"
          : `f(x) = x² ${a < 0 ? "−" : "+"} ${num(abs(a))}x + 1`}
      </Words>
      <Words
        x={24}
        y={344}
        anchor="start"
        size={16}
        color={good ? "#15803D" : "#B91C1C"}
      >
        {good
          ? "increasing on all of [1, 2]"
          : low >= 2
            ? "falls on all of [1, 2]"
            : "falls first inside [1, 2]"}
      </Words>
      <Words x={(X(1) + X(2)) / 2} y={32} size={15}>
        [1, 2]
      </Words>
    </>
  );
}
export const findA: Story = {
  title: "The number a moves the parabola to the left and to the right",
  control: {
    id: "a",
    label: "Value of a",
    min: -5,
    max: 2,
    step: 0.1,
    initial: -5,
  },
  readouts: (a) => [
    ["Lowest point x = −a/2", num(-a / 2)],
    ["Slope at x = 1: 2 + a", num(2 + a)],
    ["Slope at x = 2: 4 + a", num(4 + a)],
  ],
  scene: FindA,
};
