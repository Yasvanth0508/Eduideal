"use client";

import React from "react";
import { num, plot, Stage, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  bar,
  beam,
  crystal,
  dashes,
  deg,
  direction,
  pointer,
  rad,
  RAY,
  sparks,
  tag,
  toLine,
  type P,
} from "../../shared/optics";

const MU = 1.5;
const sine = (a: number) => Math.sin(rad(a));
/** Angles inside and behind the prism. NaN when the ray cannot leave. */
function through(i: number, apex: number, mu = MU) {
  const r1 = deg(Math.asin(sine(i) / mu));
  const r2 = apex - r1;
  const e = deg(Math.asin(mu * sine(r2)));
  return { r1, r2, e, turn: i + e - apex };
}
const least = (apex: number, mu = MU) =>
  2 * deg(Math.asin(mu * sine(apex / 2))) - apex;

const lab: Lab = {
  title: "Prism and Minimum Deviation",
  badge: "δ = i₁ + i₂ − A",
  night: true,
  view: { position: [0.4, 2.9, 9.4], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence i₁",
      unit: "°",
      min: 29,
      max: 80,
      step: 0.5,
      initial: 40,
      modes: ["angles", "least"],
      display: (value) => num(value, 1),
    },
    {
      id: "a",
      label: "Angle of the prism A",
      unit: "°",
      min: 4,
      max: 14,
      step: 1,
      initial: 8,
      modes: ["thin"],
    },
    {
      id: "m",
      label: "Refractive index",
      min: 1.3,
      max: 2,
      step: 0.05,
      initial: 1.5,
      modes: ["thin"],
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "thin")
      return [
        ["A(μ − 1)", `${num(v.a * (v.m - 1), 1)}°`],
        ["Angle of deviation δ", `${num(least(v.a, v.m), 1)}°`],
      ];
    const { r1, r2, e, turn } = through(v.i, 60);
    return [
      ["r₁ + r₂", `${num(r1, 1)}° + ${num(r2, 1)}° = 60°`],
      ["Angle of emergence i₂", `${num(e, 1)}°`],
      ["Deviation δ", `${num(turn, 1)}°`],
      ["Smallest possible δ", `${num(least(60), 1)}°`],
    ];
  },
  modes: [
    {
      id: "angles",
      label: "All the angles",
      steps: [
        {
          title: "Two refractions",
          text: "The ray bends towards the normal when it enters the prism and away from the normal when it leaves. Both times it turns towards the base.",
          set: { i: 48.5 },
        },
        {
          title: "Inside the prism",
          text: "The angles r₁ and r₂ lie between the ray in the glass and the two normals. Together they are always equal to the angle A at the top.",
          equation: "A = r₁ + r₂",
          set: { i: 48.5 },
        },
        {
          title: "Angle of deviation",
          text: "Extend the incident ray forwards and the emergent ray backwards. The angle between them is the deviation δ: the total turn of the ray.",
          equation: "δ = i₁ + i₂ − A",
          set: { i: 48.5 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray, i₁"],
        [RAY.sun, "Emergent ray, i₂"],
        [RAY.green, "Angles in the glass"],
        [RAY.cyan, "Deviation δ"],
      ],
      takeaway: "A glass prism in air always turns the ray towards its base.",
    },
    {
      id: "least",
      label: "Find the minimum",
      steps: [
        {
          title: "Small angle of incidence",
          text: "At i₁ = 32° the deviation is large. The point on the graph shows it.",
          set: { i: 32 },
        },
        {
          title: "Turn slowly",
          text: "Increase i₁ and watch the emergent ray. It moves back, stops and then turns round. At the stop the deviation is smallest. The ray inside the prism is now parallel to the base.",
          equation: "i₁ = i₂,  r₁ = r₂ = A/2",
          set: { i: 48.5 },
        },
        {
          title: "Beyond the minimum",
          text: "The deviation grows again. Every other deviation occurs for two angles of incidence, because the light can also go backwards on the same path.",
          set: { i: 70 },
        },
        {
          title: "Measure μ",
          text: "Return to the minimum. From A = 60° and the smallest deviation of 37.2° we get the refractive index of the glass.",
          equation: "μ = sin 48.6°/sin 30° = 1.5",
          set: { i: 48.5 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.sun, "Emergent ray"],
        [RAY.cyan, "Deviation δ"],
      ],
      takeaway:
        "At minimum deviation the path is symmetric. This gives the prism formula for μ.",
    },
    {
      id: "thin",
      label: "Thin prism",
      steps: [
        {
          title: "A very thin wedge",
          text: "When A is only a few degrees, all angles are small and Snell's law becomes i = μr. The deviation is then small too, and it no longer depends on the angle of incidence.",
          equation: "δ = A(μ − 1)",
          set: { a: 8, m: 1.5 },
        },
        {
          title: "Thicker or denser",
          text: "Double A or use a glass with a larger index, and the ray is turned more. The angles are drawn in their true size.",
          equation: "δ ∝ A and δ ∝ (μ − 1)",
          set: { a: 14, m: 1.9 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.sun, "Emergent ray"],
        [RAY.cyan, "Deviation δ"],
      ],
      takeaway:
        "For a thin prism of glass (μ = 1.5) the deviation is half of A.",
    },
  ],
  build(kit, mode) {
    const thin = mode === "thin";
    const graph = mode === "least";
    const centre = graph ? -1.95 : 0;
    const base = 0.95;
    const high = thin ? 2.4 : graph ? 1.9 : 2.2;
    const shape = (apex: number): P[] => {
      const half = high * Math.tan(rad(apex / 2));
      return [
        [centre - half, base],
        [centre + half, base],
        [centre, base + high],
      ];
    };
    const glass = crystal(kit, bar(shape(thin ? 8 : 60), 1.2), [0, 0, 0], {
      opacity: 0.34,
    });
    const torch = pointer(kit, RAY.red);
    const inward = beam(kit, RAY.red, { parts: 1, radius: 0.024 });
    const inside = beam(kit, RAY.orange, { parts: 1, radius: 0.024 });
    const outward = beam(kit, RAY.sun, { parts: 1, radius: 0.024 });
    const run = sparks(kit, "#FFD9A8", 4, 0.26);
    const extended = [dashes(kit, RAY.cyan), dashes(kit, RAY.cyan)];
    const normals = [
      dashes(kit, RAY.normal, { radius: 0.01 }),
      dashes(kit, RAY.normal, { radius: 0.01 }),
    ];
    const arcs = [RAY.red, RAY.green, RAY.green, RAY.sun].map((tone) =>
      angle(kit, tone),
    );
    const turnArc = angle(kit, RAY.cyan, 0.026);
    const apexArc = angle(kit, "#FFFFFF", 0.02);
    const names = [RAY.red, RAY.green, RAY.green, RAY.sun].map((tone) =>
      tag(kit, "", tone),
    );
    const turnName = tag(kit, "δ", RAY.cyan);
    const apexName = tag(kit, "A");
    const board = graph
      ? (() => {
          const chart = plot(
            kit,
            [0.95, 1.15, -0.2],
            2.75,
            2.1,
            ["Angle of incidence i₁", "Deviation δ"],
            [28, 82],
            [34, 54],
          );
          chart.curve("#C0222E", 0.035)(
            (x) => through(x, 60).turn,
            "δ",
            80,
            29,
          );
          const line = kit.box(
            [2.75, 0.02, 0.03],
            kit.material("#0E7490"),
            [0, 0, 0],
            chart.group,
          );
          line.position.set(1.375, chart.place(30, least(60))[1], -0.02);
          kit.label(
            "δ_m = 37.2°".replace("_m", "ₘ"),
            [1.0, chart.place(30, least(60))[1] - 0.2, 0.1],
            { parent: chart.group },
          );
          return chart.dot("#0EA5E9", 0.12);
        })()
      : null;
    let built = -1;
    return ({ t, v, step }) => {
      const apex = thin ? v.a : 60;
      const mu = thin ? v.m : MU;
      const half = apex / 2;
      const i = thin ? deg(Math.asin(mu * sine(half))) : v.i;
      const { r1, r2, e, turn } = through(i, apex, mu);
      const corners = shape(apex);
      const key = Math.round(apex * 10);
      if (key !== built) {
        built = key;
        glass.reshape(bar(corners, 1.2));
      }
      const [left, right, top] = corners;
      const middle = 0.5 + (graph || thin ? 0 : 0.02);
      const a: P = [
        left[0] + (top[0] - left[0]) * middle,
        left[1] + (top[1] - left[1]) * middle,
      ];
      const way = direction(-half + i);
      const within = direction(-half + r1);
      const b = along(a, within, toLine(a, within, right, top));
      const leave = direction(half - e);
      const long = graph ? 1.55 : 2.6;
      const start = along(
        a,
        way,
        -Math.min(long, (a[1] - 0.25) / Math.max(0.05, way[1])),
      );
      const end = along(
        b,
        leave,
        Math.min(long + 0.1, (b[1] - 0.12) / Math.max(0.05, -leave[1])),
      );
      torch.aim(start, way);
      inward([start, a]);
      inside([a, b]);
      outward([b, end]);
      run([start, a, b, end], t * 0.3);
      const inner = mode === "angles" && step >= 1;
      const outer = mode === "angles" && step !== 1;
      const small = thin ? 0 : 0.75;
      normals[0](
        along(a, direction(180 - half), small),
        along(a, direction(-half), small),
        !thin,
      );
      normals[1](
        along(b, direction(half), small),
        along(b, direction(180 + half), small),
        !thin,
      );
      const size = 0.5;
      arcs[0](a, size, 180 - half, 180 - half + i, !thin);
      arcs[3](b, size, half - e, half, !thin);
      arcs[1](a, size * 0.9, -half, -half + r1, inner);
      arcs[2](b, size * 0.9, 180 + half - r2, 180 + half, inner);
      const near = graph ? 0.72 : 0.78;
      names[0](
        along(a, direction(180 - half + i / 2), near + 0.1),
        !thin && (outer || graph),
        graph ? `${num(i, 0)}°` : "i₁",
      );
      names[3](
        along(b, direction(half + 17), near),
        !thin && (outer || graph),
        graph ? `${num(e, 0)}°` : "i₂",
      );
      names[1]([a[0] + 0.14, a[1] - 0.56], inner, "r₁");
      names[2]([b[0] - 0.14, b[1] - 0.56], inner, "r₂");
      const tip = graph || mode === "angles";
      apexArc(top, 0.32, 270 - half, 270 + half, tip);
      apexName([top[0], top[1] + 0.27], true, `A = ${num(apex, 0)}°`);
      // The two extended rays meet at the point where the total turn is seen.
      const meet = along(a, way, toLine(a, way, b, along(b, leave, 1)));
      const seen = thin || graph || step === 2;
      const far = graph ? 1.35 : thin ? 2.6 : 1.8;
      extended[0](meet, along(meet, way, far), seen);
      extended[1](meet, b, seen && !thin);
      turnArc(meet, far * 0.62, half - e, -half + i, seen);
      const label = thin
        ? along(meet, direction((i - e) / 2), far * 0.62 + 0.45)
        : along(meet, way, far + 0.12);
      turnName(
        [label[0] + (thin ? 0 : 0.2), label[1] + (thin ? 0 : 0.12)],
        seen,
        `δ = ${num(turn, thin ? 1 : 0)}°`,
      );
      board?.(i, turn);
    };
  },
};

export default function PrismDeviation() {
  return <Stage lab={lab} />;
}
