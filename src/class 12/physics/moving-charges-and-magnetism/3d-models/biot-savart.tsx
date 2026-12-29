"use client";

import React from "react";
import {
  column,
  INK,
  num,
  rod,
  scientific,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const field = (v: Record<string, number>) =>
  (1e-7 * v.i * 0.01 * Math.sin((v.a * Math.PI) / 180)) / (v.r / 100) ** 2;
const lab: Lab = {
  title: "The Field of One Small Element",
  badge: "dB = (μ₀/4π) I dl sinθ / r²",
  view: { position: [5.4, 4, 6.8], target: [0.1, 2.05, -0.2] },
  controls: [
    {
      id: "a",
      label: "Angle θ between dl and r",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 90,
    },
    {
      id: "r",
      label: "Distance r",
      unit: "cm",
      min: 5,
      max: 14,
      step: 0.5,
      initial: 8,
    },
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 1,
      max: 10,
      step: 1,
      initial: 5,
    },
  ],
  readouts: (v) => [
    ["sin θ", num(Math.sin((v.a * Math.PI) / 180), 2)],
    ["Element dl", "1 cm"],
    [
      "Field dB at P",
      `${scientific(Math.max(1e-12, field(v)))} T`.replace("1.00 × 10⁻¹²", "0"),
    ],
  ],
  modes: [
    {
      id: "element",
      label: "One element",
      steps: [
        {
          title: "Cut out a tiny piece",
          text: "The gold piece dl of the wire carries the current I. We look for its field at the point P.",
          set: { a: 90, r: 8, i: 5 },
        },
        {
          title: "At right angles: strongest",
          text: "P lies straight beside the element. The whole length dl is seen from P.",
          equation: "dB = (μ₀/4π) · I dl / r²",
        },
        {
          title: "Move P round",
          text: "Only the part of dl across the line r counts. This part is dl sinθ and it gets smaller.",
          equation: "dB ∝ sin θ",
          set: { a: 35 },
        },
        {
          title: "Straight ahead: nothing",
          text: "At θ = 0 the element points at P and gives no field there.",
          set: { a: 0 },
        },
        {
          title: "Go further away",
          text: "Twice the distance leaves only one fourth of the field.",
          equation: "dB ∝ 1 / r²",
          set: { a: 90, r: 14 },
        },
        {
          title: "Which direction?",
          text: "Turn dl towards r with the fingers of your right hand. The thumb shows dB. It stands at right angles to both.",
          equation: "dB = (μ₀/4π) · I (dl × r) / r³",
          set: { r: 6, a: 70 },
        },
      ],
      legend: [
        [INK.gold, "Element dl"],
        ["#94A3B8", "Line r to the point P"],
        [INK.magnetic, "Field dB"],
        [INK.heat, "Part dl sinθ"],
      ],
      takeaway:
        "The field of an element is perpendicular to the plane of dl and r.",
    },
  ],
  build(kit) {
    kit.shadow(-1.2, 0, 5, 3);
    const O: V3 = [-1.7, 2.1, 0];
    kit.cylinder(0.09, 4, kit.material(INK.copper, { opacity: 0.55 }), O);
    kit.cylinder(0.13, 0.62, kit.material(INK.gold), O);
    vector(
      kit,
      INK.gold,
      0.06,
    )([O[0] - 0.35, O[1] - 0.4, 0], [O[0] - 0.35, O[1] + 0.5, 0]);
    kit.label("I dl", [O[0] - 0.75, O[1] + 0.1, 0], { tone: INK.gold });
    // Sheet that holds dl and r.
    kit.box([4.6, 3.9, 0.02], kit.material("#BFDBFE", { opacity: 0.22 }), [
      O[0] + 1.8,
      2.1,
      -0.02,
    ]);
    const point = kit.ion("P", "#16A34A", 0.2);
    const line = rod(kit, "#94A3B8", 0.025);
    const field3 = vector(kit, INK.magnetic, 0.075);
    const part = vector(kit, INK.heat, 0.05);
    const tag = kit.group();
    const write = kit.label("", [0, 0, 0], { parent: tag, tone: INK.magnetic });
    const partTag = kit.group();
    kit.label("dl sinθ", [0, 0, 0], {
      parent: partTag,
      tone: INK.heat,
      steps: [2],
    });
    const gauge = column(kit, [3, 0.6, 0], 2.9, INK.magnetic, 0.25);
    kit.label("Size of dB", [3, 3.95, 0], { tone: INK.magnetic });
    return ({ v }) => {
      const angle = (v.a * Math.PI) / 180;
      const r = v.r * 0.21;
      const at: V3 = [
        O[0] + Math.sin(angle) * r,
        O[1] + Math.cos(angle) * r,
        0,
      ];
      point.position.set(...at);
      line(O, at);
      const strength = field(v) / field({ a: 90, r: 5, i: 10 });
      const size = strength < 0.004 ? 0 : 0.35 + Math.sqrt(strength) * 2.1;
      // dl × r points away from the viewer on this side of the wire.
      field3([at[0], at[1], -0.15], [at[0], at[1], -0.15 - size], size > 0);
      tag.position.set(at[0] + 0.1, at[1] + 0.42, -0.15 - size);
      write(size ? "dB" : "dB = 0");
      const s = Math.sin(angle) * 0.62;
      const from: V3 = [
        O[0] + 0.3 + (Math.cos(angle) * s) / 2,
        O[1] - (Math.sin(angle) * s) / 2,
        0.15,
      ];
      part(
        from,
        [from[0] - Math.cos(angle) * s, from[1] + Math.sin(angle) * s, 0.15],
        s > 0.05,
      );
      partTag.position.set(from[0] + 0.35, from[1] - 0.25, 0.15);
      gauge(strength ** 0.5);
    };
  },
};

export default function BiotSavart() {
  return <Stage lab={lab} />;
}
