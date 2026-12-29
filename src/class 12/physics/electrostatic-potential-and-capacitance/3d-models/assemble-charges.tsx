"use client";

import React from "react";
import {
  charge,
  clamp,
  INK,
  num,
  rod,
  signed,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const pair = (a: number, b: number, r: number) => (9 * a * b) / r; // µJ for nC and mm-like units
const TRIO = [3, 2, -4];
const SPOTS: V3[] = [
  [-2.8, 1.1, 0],
  [0.4, 1.1, 0],
  [-1.2, 3.2, 0],
];
const side = (i: number, j: number) =>
  Math.hypot(SPOTS[i][0] - SPOTS[j][0], SPOTS[i][1] - SPOTS[j][1]);
const works = [
  0,
  pair(TRIO[0], TRIO[1], side(0, 1)),
  pair(TRIO[0], TRIO[2], side(0, 2)) + pair(TRIO[1], TRIO[2], side(1, 2)),
];
const outside = (x: number) => 20 - 5 * x; // outside potential in the third experiment

const lab: Lab = {
  title: "Bringing Charges Together",
  badge: "U = k q₁q₂ / r",
  view: { position: [0.3, 3.1, 9.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "q",
      label: "Second charge",
      min: -3,
      max: 3,
      step: 0.5,
      initial: 3,
      unit: "units",
      modes: ["two"],
    },
    {
      id: "r",
      label: "Distance",
      min: 1,
      max: 5,
      step: 0.1,
      initial: 5,
      unit: "units",
      modes: ["two"],
    },
    {
      id: "n",
      label: "Charges in place",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      modes: ["three"],
    },
    {
      id: "d",
      label: "Distance between them",
      min: 1,
      max: 4.4,
      step: 0.1,
      initial: 3,
      unit: "units",
      modes: ["field"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "two")
      return [
        ["Potential energy U", `${num(pair(3, v.q, v.r), 1)} units`],
        [
          "Force",
          v.q > 0 ? "pushes apart" : v.q < 0 ? "pulls together" : "none",
        ],
      ];
    if (mode === "three") {
      const n = Math.round(v.n);
      return [
        ["W₁", "0"],
        ["W₂", n > 1 ? num(works[1], 1) : "–"],
        ["W₃", n > 2 ? num(works[2], 1) : "–"],
        [
          "Total energy U",
          `${num(
            works.slice(0, n).reduce((a, b) => a + b, 0),
            1,
          )} units`,
        ],
      ];
    }
    const [a, b] = [-1.6 - v.d / 2, -1.6 + v.d / 2];
    return [
      ["q₁ V(r₁)", num(2 * outside(a), 0)],
      ["q₂ V(r₂)", num(2 * outside(b), 0)],
      ["k q₁q₂ / r₁₂", num(pair(2, 2, v.d), 0)],
      [
        "Total U",
        `${num(2 * outside(a) + 2 * outside(b) + pair(2, 2, v.d), 0)} units`,
      ],
    ];
  },
  modes: [
    {
      id: "two",
      label: "Two charges",
      steps: [
        {
          title: "Start far apart",
          text: "The first charge is fixed. No work was needed for it. The second one is far away, so the energy is almost zero.",
          set: { q: 3, r: 5 },
        },
        {
          title: "Push like charges together",
          text: "They repel. You must push, and your work is stored as positive energy.",
          equation: "U = k q₁q₂ / r₁₂",
          set: { r: 1.2 },
        },
        {
          title: "Unlike charges",
          text: "They attract, so they pull themselves together. The energy is negative. Work is needed to separate them.",
          set: { q: -3, r: 1.2 },
        },
      ],
      legend: [
        [INK.positive, "Positive charge or energy"],
        [INK.negative, "Negative charge or energy"],
        [INK.force, "Force"],
      ],
      takeaway:
        "Like charges: U is positive. Unlike charges: U is negative. At infinity U is zero.",
    },
    {
      id: "three",
      label: "Three charges",
      steps: [
        {
          title: "First charge: free of cost",
          text: "Nothing is there to push against, so W₁ is zero.",
          set: { n: 1 },
        },
        {
          title: "Second charge",
          text: "It must be pushed against the first charge.",
          equation: "W₂ = k q₁q₂ / r₁₂",
          set: { n: 2 },
        },
        {
          title: "Third charge",
          text: "It feels both charges, so two terms appear. This one is negative and is pulled in.",
          equation: "W₃ = k q₁q₃ / r₁₃ + k q₂q₃ / r₂₃",
          set: { n: 3 },
        },
        {
          title: "Count the links",
          text: "Three charges have three links. Every pair is counted once.",
          equation: "U = W₁ + W₂ + W₃",
        },
      ],
      legend: [
        [INK.positive, "Positive"],
        [INK.negative, "Negative"],
        [INK.gold, "One link, one energy term"],
      ],
      takeaway:
        "The energy of a system is the work done to bring its charges from infinity to their places.",
    },
    {
      id: "field",
      label: "In an outside field",
      steps: [
        {
          title: "A landscape from other charges",
          text: "The purple ramp is the potential of an outside field. Each charge has the energy q V at its place.",
          equation: "q₁V(r₁) + q₂V(r₂)",
          set: { d: 3.6 },
        },
        {
          title: "Add the pair",
          text: "The two charges also push on each other. This gives one more term.",
          equation: "U = q₁V(r₁) + q₂V(r₂) + k q₁q₂ / r₁₂",
          set: { d: 1.4 },
        },
      ],
      legend: [
        [INK.voltage, "Outside potential"],
        [INK.positive, "Positive charge or energy"],
      ],
      takeaway:
        "In an outside field, add the energy of each charge in the field to the energy of the pair.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1, 0, 7.4, 2.6);
    if (mode === "two") {
      const Y = 2;
      const first = charge(kit, 0.42);
      const second = charge(kit, 0.42);
      first.group.position.set(-3.2, Y, 0);
      const force = vector(kit, INK.force, 0.07);
      const line = rod(kit, "#94A3B8", 0.02);
      const bar = signed(kit, [3.6, 2, 0], 1.6, { radius: 0.26 });
      kit.label("Energy U", [3.6, 3.95, 0]);
      kit.label("Fixed", [-3.2, 1.25, 0.3]);
      const tag = kit.label("", [0, 0.72, 0], { parent: second.group });
      return ({ v }) => {
        const x = -3.2 + v.r * 1.05;
        second.group.position.set(x, Y, 0);
        second.set(Math.abs(v.q) < 0.2 ? 0 : Math.sign(v.q));
        line([-3.2, Y - 0.55, 0], [x, Y - 0.55, 0]);
        const f = clamp((v.q / (v.r * v.r)) * 0.75, -1.5, 1.5);
        force(
          [x, Y, 0.45],
          [x + f + Math.sign(f) * 0.3, Y, 0.45],
          Math.abs(f) > 0.03,
        );
        const u = pair(3, v.q, v.r);
        bar(u / 72);
        tag(`U = ${num(u, 0)}`);
      };
    }
    if (mode === "three") {
      const balls = TRIO.map((q, i) => {
        const ball = charge(kit, 0.38);
        ball.set(q);
        kit.label(`q${"₁₂₃"[i]} = ${q}`, [0, i === 2 ? 0.62 : -0.62, 0.2], {
          parent: ball.group,
        });
        return { ball, shown: 0 };
      });
      const links = [
        [0, 1],
        [0, 2],
        [1, 2],
      ].map(([a, b]) => ({ a, b, draw: rod(kit, INK.gold, 0.035) }));
      const bars = [1.75, 2.4, 3.05].map((x) =>
        signed(kit, [x, 2.2, 0], 1.5, { radius: 0.18 }),
      );
      const total = signed(kit, [3.85, 2.2, 0], 1.5, {
        radius: 0.24,
        up: "#16A34A",
        down: "#0F766E",
      });
      ["W₁", "W₂", "W₃"].forEach((name, i) =>
        kit.text(name, 0.55, INK.dark, [1.75 + i * 0.65, 0.45, 0.3]),
      );
      kit.text("U", 0.62, "#16A34A", [3.85, 0.45, 0.3]);
      return ({ dt, v }) => {
        const n = Math.round(v.n);
        balls.forEach((item, i) => {
          item.shown += ((i < n ? 1 : 0) - item.shown) * Math.min(1, dt * 2.4);
          // Every charge arrives from far away on its own side.
          const far: V3 = [
            [-7, 1.1, 0],
            [5, 0.2, 5],
            [-1.2, 7, 0],
          ][i] as V3;
          const s = item.shown;
          item.ball.group.position.set(
            far[0] + (SPOTS[i][0] - far[0]) * s,
            far[1] + (SPOTS[i][1] - far[1]) * s,
            far[2] * (1 - s),
          );
          item.ball.group.visible = s > 0.02;
        });
        links.forEach(({ a, b, draw }) =>
          draw(SPOTS[a], SPOTS[b], b < n && balls[b].shown > 0.96),
        );
        bars.forEach((set, i) =>
          set(i < n ? (works[i] * balls[i].shown) / 80 : 0),
        );
        total(
          works.reduce(
            (sum, w, i) => sum + (i < n ? w * balls[i].shown : 0),
            0,
          ) / 80,
        );
      };
    }
    const ramp = rod(kit, INK.voltage, 0.09);
    ramp([-4.1, 3.55, 0], [1, 1.2, 0]);
    const height = (x: number) => 3.55 + ((x + 4.1) * (1.2 - 3.55)) / 5.1;
    const balls = [0, 1].map((i) => {
      const ball = charge(kit, 0.34);
      kit.label(`q${"₁₂"[i]}`, [0, 0.55, 0], {
        parent: ball.group,
        tone: INK.positive,
      });
      return ball;
    });
    const link = rod(kit, INK.gold, 0.035);
    kit.label("Outside potential", [0.2, 0.85, 0.2], { tone: INK.voltage });
    const drops = [0, 1].map(() => rod(kit, "#A78BFA", 0.02));
    const bars = [1.9, 2.55, 3.2].map((x) =>
      signed(kit, [x, 0.7, 0], 2.7, { radius: 0.18 }),
    );
    const total = signed(kit, [3.95, 0.7, 0], 2.7, {
      radius: 0.24,
      up: "#16A34A",
    });
    ["q₁V₁", "q₂V₂", "pair"].forEach((name, i) =>
      kit.text(name, 0.62, INK.dark, [1.9 + i * 0.65, 0.35, 0.4]),
    );
    kit.text("U", 0.62, "#16A34A", [3.95, 0.35, 0.4]);
    return ({ v }) => {
      const xs = [-1.6 - v.d / 2, -1.6 + v.d / 2];
      xs.forEach((x, i) => {
        balls[i].group.position.set(x, height(x) + 0.42, 0);
        drops[i]([x, 0.05, 0], [x, height(x), 0]);
      });
      link([xs[0], height(xs[0]) + 0.42, 0], [xs[1], height(xs[1]) + 0.42, 0]);
      const terms = [2 * outside(xs[0]), 2 * outside(xs[1]), pair(2, 2, v.d)];
      terms.forEach((term, i) => bars[i](term / 170));
      total((terms[0] + terms[1] + terms[2]) / 170);
    };
  },
};

export default function AssembleCharges() {
  return <Stage lab={lab} />;
}
