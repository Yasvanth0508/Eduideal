"use client";

import React from "react";
import {
  INK,
  num,
  rod,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";

const EMF = 12;
const TOP = 3.7;
const LOW = 0.7;
const COLORS = ["#D9363E", "#E9A20B", "#2F6FE0"];
const list = (v: Record<string, number>) => [v.r1, v.r2, v.r3];

const lab: Lab = {
  title: "Potential Slides: Series and Parallel",
  badge: "Height = potential",
  view: { position: [0.6, 3.9, 9.4], target: [0, 1.95, 0] },
  controls: [1, 2, 3].map((n, i) => ({
    id: `r${n}`,
    label: `R${"₁₂₃"[i]}`,
    unit: "Ω",
    min: 1,
    max: 10,
    step: 0.5,
    initial: [2, 3, 6][i],
  })),
  readouts: (v, mode) => {
    const r = list(v);
    const total =
      mode === "series"
        ? r[0] + r[1] + r[2]
        : 1 / (1 / r[0] + 1 / r[1] + 1 / r[2]);
    return [
      ["Total resistance", `${num(total)} Ω`],
      ["Current from the 12 V battery", `${num(EMF / total)} A`],
      mode === "series"
        ? [
            "Drops V₁, V₂, V₃",
            r.map((x) => num((x * EMF) / total, 1)).join(", ") + " V",
          ]
        : [
            "Currents I₁, I₂, I₃",
            r.map((x) => num(EMF / x, 1)).join(", ") + " A",
          ],
    ];
  },
  modes: [
    {
      id: "series",
      label: "Series",
      steps: [
        {
          title: "One path, three slides",
          text: "The battery lifts each charge to a height of 12 V. It then slides down through three resistors, one after the other.",
          set: { r1: 2, r2: 3, r3: 6 },
        },
        {
          title: "Same current, shared voltage",
          text: "Every ball uses all three slides, so the current is the same. The largest resistance has the longest drop.",
          equation: "V = V₁ + V₂ + V₃",
        },
        {
          title: "Resistances add",
          text: "Make R₃ larger. The current through the whole path becomes smaller.",
          equation: "R_s = R₁ + R₂ + R₃",
          set: { r3: 10 },
        },
      ],
      legend: [
        [COLORS[0], "R₁"],
        [COLORS[1], "R₂"],
        [COLORS[2], "R₃"],
        ["#16A34A", "Moving charge"],
      ],
      takeaway:
        "Series: same current, different voltages. The total is larger than the largest resistance.",
    },
    {
      id: "parallel",
      label: "Parallel",
      steps: [
        {
          title: "Three slides side by side",
          text: "All three slides start at the same height and end at the same level. So each resistor has the full 12 V.",
          set: { r1: 2, r2: 3, r3: 6 },
        },
        {
          title: "Same voltage, shared current",
          text: "More charge runs through the smallest resistance. The battery supplies the sum of all three streams.",
          equation: "I = I₁ + I₂ + I₃",
        },
        {
          title: "Another path always helps",
          text: "Even a large resistor adds a path. So the total is smaller than the smallest resistance.",
          equation: "1/R_p = 1/R₁ + 1/R₂ + 1/R₃",
          set: { r1: 2, r2: 2, r3: 2 },
        },
      ],
      legend: [
        [COLORS[0], "R₁"],
        [COLORS[1], "R₂"],
        [COLORS[2], "R₃"],
        ["#16A34A", "Moving charge"],
      ],
      takeaway:
        "Parallel: same voltage, different currents. The total is smaller than the smallest resistance.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 3.4);
    // Battery drawn as a lift that raises the charge.
    const lift = kit.box(
      [0.9, TOP - LOW + 0.2, 0.9],
      kit.material(INK.gold, { opacity: 0.35 }),
      [-3.55, (TOP + LOW) / 2, 0],
    );
    lift.renderOrder = 3;
    kit.ion("+", INK.positive, 0.24).position.set(-3.55, TOP + 0.5, 0);
    kit.ion("−", INK.negative, 0.24).position.set(-3.55, LOW - 0.35, 0.4);
    kit.label("Battery lifts by 12 V", [-3.05, 2.9, 0.9], { tone: INK.gold });
    const ball = () => kit.ion("+", "#16A34A", 0.14);
    const steel = "#94A3B8";
    if (mode === "series") {
      const flats = [0, 1, 2, 3].map(() => rod(kit, steel, 0.06));
      const slides = COLORS.map((color) => rod(kit, color, 0.12));
      const posts = [0, 1].map(() => rod(kit, "#CBD5E1", 0.04));
      const back = rod(kit, steel, 0.05);
      const tags = COLORS.map((tone) => {
        const group = kit.group();
        return {
          group,
          set: kit.label("", [0, 0, 0], { parent: group, tone }),
        };
      });
      const items = Array.from({ length: 20 }, ball);
      let phase = 0;
      return ({ dt, v }) => {
        const r = list(v);
        const total = r[0] + r[1] + r[2];
        const path: V3[] = [
          [-3.55, LOW, 0],
          [-3.55, TOP, 0],
        ];
        let y = TOP;
        r.forEach((value, i) => {
          const x = -2.7 + i * 2.15;
          path.push([x, y, 0]);
          y -= ((TOP - LOW) * value) / total;
          path.push([x + 1.45, y, 0]);
        });
        path.push([3.6, LOW, 0], [3.6, LOW, -1], [-3.55, LOW, -1]);
        flats[0](path[1], path[2]);
        flats[1](path[3], path[4]);
        flats[2](path[5], path[6]);
        flats[3](path[7], path[8]);
        back(path[9], path[10]);
        posts.forEach((draw, i) =>
          draw([path[3 + i * 2][0], 0.02, 0], path[3 + i * 2]),
        );
        r.forEach((value, i) => {
          const a = path[2 + i * 2];
          const b = path[3 + i * 2];
          slides[i](a, b);
          tags[i].group.position.set(
            (a[0] + b[0]) / 2 + 0.45,
            (a[1] + b[1]) / 2 + 0.52,
            0,
          );
          tags[i].set(`${num((value * EMF) / total, 1)} V`);
        });
        phase += dt * (EMF / total) * 0.07;
        place(items, path, phase);
      };
    }
    const lanes = [-1.15, 0, 1.15];
    kit.box([0.9, 0.1, 3], kit.material("#CBD5E1"), [-2.6, TOP - 0.12, 0]);
    kit.box([0.9, 0.1, 3], kit.material("#CBD5E1"), [2.7, LOW - 0.12, 0]);
    kit.box([0.12, TOP - 0.2, 0.12], kit.material("#CBD5E1"), [
      -2.6,
      TOP / 2 - 0.1,
      0,
    ]);
    lanes.forEach((z, i) =>
      rod(kit, COLORS[i], 0.12)([-2.2, TOP, z], [2.3, LOW, z]),
    );
    rod(kit, steel, 0.05)([-3.55, TOP, 0], [-2.9, TOP, 0]);
    rod(kit, steel, 0.05)([-3.55, LOW, -1.7], [2.7, LOW, -1.7]);
    const streams = lanes.map((z, i) => ({
      items: Array.from({ length: 9 }, ball),
      path: [
        [-3.55, LOW, -0.3],
        [-3.55, TOP, 0],
        [-2.6, TOP, z],
        [-2.2, TOP, z],
        [2.3, LOW, z],
        [2.7, LOW, z],
        [2.7, LOW, -1.7],
        [-3.55, LOW, -1.7],
      ] as V3[],
      phase: i * 0.3,
      tag: kit.label("", [0.2 + i * 0.75, 3.35 - i * 0.62, z], {
        tone: COLORS[i],
      }),
    }));
    return ({ dt, v }) => {
      list(v).forEach((value, i) => {
        const stream = streams[i];
        stream.phase += (dt * 0.16) / value;
        place(stream.items, stream.path, stream.phase);
        stream.tag(`I${"₁₂₃"[i]} = ${num(EMF / value, 1)} A`);
      });
    };
  },
};

/** Spreads the balls along straight pieces of track. */
function place(
  items: { position: { set: (x: number, y: number, z: number) => void } }[],
  path: V3[],
  phase: number,
) {
  const sizes = path
    .slice(1)
    .map((b, i) =>
      Math.hypot(b[0] - path[i][0], b[1] - path[i][1], b[2] - path[i][2]),
    );
  const whole = sizes.reduce((sum, size) => sum + size, 0);
  items.forEach((item, k) => {
    let along = wrap(phase + k / items.length) * whole;
    let i = 0;
    while (i < sizes.length - 1 && along > sizes[i]) along -= sizes[i++];
    const u = sizes[i] ? Math.min(1, along / sizes[i]) : 0;
    const [a, b] = [path[i], path[i + 1]];
    item.position.set(
      a[0] + (b[0] - a[0]) * u,
      a[1] + (b[1] - a[1]) * u + 0.2,
      a[2] + (b[2] - a[2]) * u,
    );
  });
}

export default function PotentialSlides() {
  return <Stage lab={lab} />;
}
