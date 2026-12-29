import React from "react";
import { Split } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { areaStory } from "../../shared/area";
import { MiniGraph, scale, steps, trace, Words } from "../../shared/graph";

const { sqrt, asin, cos, sin, abs, PI } = Math;
/** Area under the ellipse from 0 to x, in the first quadrant. */
const oval = (a: number, b: number) => ({
  f: (x: number) => b * sqrt(Math.max(0, 1 - (x / a) ** 2)),
  upTo: (x: number) =>
    (b / a) *
    ((x / 2) * sqrt(Math.max(0, a * a - x * x)) +
      ((a * a) / 2) * asin(Math.min(1, x / a))),
});

export const ellipse169 = areaStory({
  title: "The ellipse x²/16 + y²/9 = 1 has four equal quarters",
  name: "x²/16 + y²/9 = 1",
  ...oval(4, 3),
  x: [-6.6, 6.6],
  y: [-3.61, 3.61],
  from: 0,
  to: 4,
  oval: [4, 3],
  times: 4,
  total: "12π = 37.7",
});
export const ellipse49 = areaStory({
  title: "The ellipse x²/4 + y²/9 = 1 stands upright",
  name: "x²/4 + y²/9 = 1",
  ...oval(2, 3),
  x: [-6.6, 6.6],
  y: [-3.61, 3.61],
  from: 0,
  to: 2,
  oval: [2, 3],
  times: 4,
  total: "6π = 18.85",
});
export const quarterCircle = areaStory({
  title: "The circle x² + y² = 4 in the first quadrant",
  name: "x² + y² = 4",
  ...oval(2, 2),
  x: [-4.2, 4.2],
  y: [-2.295, 2.295],
  from: 0,
  to: 2,
  oval: [2, 2],
  total: "π = 3.14",
  ends: ["x = 0", "x = 2"],
});
export const sideways = areaStory({
  title: "The parabola y² = 4x, the y-axis and the line y = 3",
  name: "y² = 4x",
  f: (y) => (y * y) / 4,
  upTo: (y) => y ** 3 / 12,
  x: [-1.4, 5.2],
  y: [-0.75, 3.75],
  from: 0,
  to: 3,
  lying: true,
  total: "9/4 = 2.25",
  ends: ["", "y = 3"],
});
export const square = areaStory({
  title: "Area under y = x² from 1 to 2",
  name: "y = x²",
  f: (x) => x * x,
  upTo: (x) => (x ** 3 - 1) / 3,
  x: [-0.6, 2.9],
  y: [-0.9, 5.4],
  from: 1,
  to: 2,
  total: "7/3 = 2.33",
  ends: ["x = 1", "x = 2"],
});
export const fourth = areaStory({
  title: "Area under y = x⁴ from 1 to 5",
  name: "y = x⁴",
  f: (x) => x ** 4,
  upTo: (x) => (x ** 5 - 1) / 5,
  x: [-0.7, 6],
  y: [-90, 760],
  from: 1,
  to: 5,
  total: "3124/5 = 624.8",
  ends: ["x = 1", "x = 5"],
});
export const modulus = areaStory({
  title: "The graph of |x + 3| makes two equal triangles",
  name: "y = |x + 3|",
  f: (x) => abs(x + 3),
  upTo: (x) => (x <= -3 ? (9 - (x + 3) ** 2) / 2 : 4.5 + (x + 3) ** 2 / 2),
  x: [-7.4, 1.6],
  y: [-0.8, 4.1],
  from: -6,
  to: 0,
  total: "9",
  ends: ["x = −6", "x = 0"],
});
export const sineWave = areaStory({
  title: "The sine curve from 0 to 2π has one part above and one part below",
  name: "y = sin x",
  f: (x) => (abs(x - PI) < 1e-12 ? 0 : sin(x)),
  upTo: (x) => (x <= PI ? 1 - cos(x) : 3 + cos(x)),
  x: [-0.5, 2 * PI + 0.5],
  y: [-1.6, 1.9],
  from: 0,
  to: 2 * PI,
  total: "2 + 2 = 4",
  pi: true,
});
export const cubeCurve = areaStory({
  title: "Area between y = x³ and the x-axis from −2 to 1",
  name: "y = x³",
  f: (x) => x ** 3,
  upTo: (x) => (x <= 0 ? 4 - x ** 4 / 4 : 4 + x ** 4 / 4),
  x: [-2.7, 2.1],
  y: [-9, 4],
  from: -2,
  to: 1,
  total: "4 + 1/4 = 17/4",
  ends: ["x = −2", "x = 1"],
});
export const signedSquare = areaStory({
  title: "y = x|x| is below the axis on the left and above it on the right",
  name: "y = x|x|",
  f: (x) => x * abs(x),
  upTo: (x) => (x <= 0 ? (1 - abs(x) ** 3) / 3 : (1 + x ** 3) / 3),
  x: [-1.9, 1.9],
  y: [-1.35, 1.35],
  from: -1,
  to: 1,
  total: "1/3 + 1/3 = 2/3",
  ends: ["x = −1", "x = 1"],
});

/* ---------- From strips to the exact area ---------- */

const hill = (x: number) => 0.5 * x * x + 1;
/** Exact area under the hill: x³/6 + x from 0 to 3. */
const whole = 3 ** 3 / 6 + 3;
const sum = (n: number) => {
  const d = 3 / n;
  let total = 0;
  for (let i = 0; i < n; i++) total += hill(i * d) * d;
  return total;
};
function Strips({ v }: { v: number }) {
  const n = Math.max(1, Math.round(v));
  const { X, Y } = scale([-0.4, 3.5], [-0.8, 6.4], [14, 10, 380, 352]);
  const d = 3 / n;
  return (
    <Split
      from={0}
      to={[408, 12]}
      below={[90, 392]}
      left={
        <>
          <rect width="640" height="380" fill="#F0F9FF" />
          <g stroke="#D3E6F2">
            {steps([-0.4, 3.5], 4).map(([x]) => (
              <line key={x} x1={X(x)} x2={X(x)} y1="10" y2="362" />
            ))}
            {steps([-0.8, 6.4], 6).map(([y]) => (
              <line key={y} x1="14" x2="394" y1={Y(y)} y2={Y(y)} />
            ))}
          </g>
          {Array.from({ length: n }, (_, i) => (
            <rect
              key={i}
              x={X(i * d)}
              y={Y(hill(i * d))}
              width={px((X(1) - X(0)) * d)}
              height={px(Y(0) - Y(hill(i * d)))}
              fill={i % 2 ? "#60A5FA" : "#93C5FD"}
              stroke="#fff"
              strokeWidth={n > 24 ? 0.5 : 1.5}
            />
          ))}
          <path
            d={trace(hill, [0, 3], X, Y, [-0.8, 6.4])}
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d={`M12 ${Y(0)}H396M${X(0)} 8V366`}
            stroke="#1E293B"
            strokeWidth="2.4"
          />
          <Words x={X(0) - 10} y={Y(0) + 20}>
            a
          </Words>
          <Words x={X(3)} y={Y(0) + 20}>
            b
          </Words>
          <Words x={X(1.55)} y={Y(4.6)} size={17} color="#1E3A8A">
            y = f(x)
          </Words>
        </>
      }
      right={
        <>
          <MiniGraph
            box={[408, 12, 220, 210]}
            f={(u) => 3 + (9 * (u - 1) * (2 * u - 1)) / (4 * u * u)}
            x={[1, 40]}
            y={[2, 8.4]}
            v={v}
            names={["strips", "Sum of the strips"]}
          />
          <rect
            x="408"
            y="234"
            width="220"
            height="130"
            rx="14"
            fill="#fff"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          {[
            `${n} strips`,
            `sum = ${num(sum(n), 3)}`,
            `exact area = ${num(whole, 3)}`,
            `gap = ${num(whole - sum(n), 3)}`,
          ].map((line, i) => (
            <Words key={line} x={518} y={262 + i * 27} size={16} halo={false}>
              {line}
            </Words>
          ))}
        </>
      }
    />
  );
}
export const strips: Story = {
  title: "Thin strips under a curve: more strips give the exact area",
  control: {
    id: "n",
    label: "Number of strips",
    min: 2,
    max: 40,
    step: 1,
    initial: 4,
  },
  readouts: (n) => [
    ["Width of one strip dx", num(3 / n, 3)],
    ["Sum of all strips", num(sum(n), 3)],
    ["Exact area", num(whole, 3)],
  ],
  scene: Strips,
  phone: { view: [0, 0, 400, 760] },
  caption: (n) =>
    n < 10
      ? "The strips leave gaps below the curve. Take more strips."
      : "Many thin strips: the gaps nearly disappear. The sum comes close to the exact area.",
};
