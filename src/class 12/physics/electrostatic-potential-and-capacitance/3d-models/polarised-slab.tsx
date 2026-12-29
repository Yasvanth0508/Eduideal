"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const lab: Lab = {
  title: "How a Dielectric Weakens the Field",
  badge: "K = E₀ / E = 1 + χ",
  view: { position: [0.3, 3, 9.1], target: [0, 2, 0] },
  controls: [
    {
      id: "x",
      label: "Susceptibility χ of the slab",
      min: 0,
      max: 9,
      step: 0.5,
      initial: 0,
    },
    {
      id: "e",
      label: "Applied field E₀",
      unit: "kV/m",
      min: 20,
      max: 100,
      step: 10,
      initial: 100,
    },
  ],
  readouts: (v) => [
    ["Dielectric constant K = 1 + χ", num(1 + v.x, 1)],
    ["Field inside E = E₀ / K", `${num(v.e / (1 + v.x), 1)} kV/m`],
    ["Opposing field E_in", `${num(v.e - v.e / (1 + v.x), 1)} kV/m`],
    [
      "Polarisation P = ε₀χE",
      `${num((8.854 * v.x * v.e) / (1 + v.x) / 1000, 3)} µC/m²`,
    ],
  ],
  modes: [
    {
      id: "slab",
      label: "Slab between plates",
      steps: [
        {
          title: "Empty space first",
          text: "With χ = 0 the slab behaves like vacuum. The field passes through unchanged.",
          equation: "E = E₀",
          set: { x: 0, e: 100 },
        },
        {
          title: "Charges appear on the faces",
          text: "The molecules are polarised. Inside, plus and minus neighbours cancel. On the two faces some charge is left over.",
          equation: "P = ε₀ χ E",
          set: { x: 2 },
        },
        {
          title: "A field against the field",
          text: "The face charges make the orange field E_in. It points against E₀, so the total field in the slab is smaller.",
          equation: "E = E₀ − E_in",
        },
        {
          title: "Large K, small field",
          text: "With χ = 9 the dielectric constant is 10. Only one tenth of the field is left inside.",
          equation: "K = E₀ / E = 1 + χ",
          set: { x: 9 },
        },
      ],
      legend: [
        [INK.field, "Applied field E₀"],
        [INK.heat, "Opposing field E_in"],
        [INK.voltage, "Total field E inside"],
        ["#F472B6", "Bound charge on the faces"],
      ],
      takeaway:
        "A dielectric does not remove the field like a conductor. It makes it K times weaker.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 2.6);
    kit.box(
      [0.14, 3.2, 1.6],
      kit.material(INK.positive, { opacity: 0.75 }),
      [-3.4, 2.1, 0],
    );
    kit.box(
      [0.14, 3.2, 1.6],
      kit.material(INK.negative, { opacity: 0.75 }),
      [3.4, 2.1, 0],
    );
    const slab = kit.box(
      [3.4, 2.9, 1.4],
      kit.material("#BAE6FD", { opacity: 0.35 }),
      [0, 2.1, 0],
    );
    slab.renderOrder = 1;
    const faces = [-1, 1].map((side) =>
      Array.from({ length: 9 }, (_, i) => {
        const ball = kit.ion(
          side < 0 ? "−" : "+",
          side < 0 ? "#818CF8" : "#F472B6",
          0.14,
        );
        ball.position.set(
          side * 1.7,
          0.95 + (i % 5) * 0.58,
          0.35 - Math.floor(i / 5) * 0.7,
        );
        return ball;
      }),
    );
    const pairs = Array.from({ length: 12 }, (_, i) => {
      const at: V3 = [
        -1.14 + (i % 4) * 0.76,
        1.25 + Math.floor(i / 4) * 0.85,
        -0.25,
      ];
      const plus = kit.ion("+", "#F9A8D4", 0.11);
      const minus = kit.ion("−", "#A5B4FC", 0.11);
      return { at, plus, minus };
    });
    const outside = [-1, 1].flatMap((side) =>
      [1.05, 2.1, 3.15].map((y) => ({
        side,
        y,
        draw: vector(kit, INK.field, 0.045),
      })),
    );
    const applied = vector(kit, INK.field, 0.06);
    const against = vector(kit, INK.heat, 0.06);
    const rest = vector(kit, INK.voltage, 0.075);
    const tags = [INK.field, INK.heat, INK.voltage].map((tone, i) =>
      kit.label("", [0, 3.42 - i * 0.95, 0.9], { tone }),
    );
    return ({ v }) => {
      const k = 1 + v.x;
      const unit = 1.35 * (v.e / 100);
      const share = 1 - 1 / k;
      faces.forEach((set) =>
        set.forEach(
          (ball, i) =>
            (ball.visible = i < Math.round(share * 10 * (v.e / 100))),
        ),
      );
      const pull = clamp(share) * 0.17;
      pairs.forEach(({ at, plus, minus }) => {
        plus.position.set(at[0] + 0.03 + pull, at[1], at[2]);
        minus.position.set(at[0] - 0.03 - pull, at[1], at[2] + 0.02);
      });
      outside.forEach(({ side, y, draw }) => {
        const size = 0.3 + 0.4 * (v.e / 100);
        draw([side * 2.55 - size, y, 0.5], [side * 2.55 + size, y, 0.5]);
      });
      applied([-unit, 3.05, 0.85], [unit, 3.05, 0.85]);
      against(
        [unit * share, 2.1, 0.85],
        [-unit * share, 2.1, 0.85],
        share > 0.03,
      );
      rest([-unit / k, 1.15, 0.85], [unit / k, 1.15, 0.85]);
      tags[0](`E₀ = ${num(v.e, 0)}`);
      tags[1](
        share > 0.03
          ? `against it: ${num(v.e * share, 0)}`
          : "no opposing field",
      );
      tags[2](`left inside: ${num(v.e / k, 0)} kV/m`);
    };
  },
};

export default function PolarisedSlab() {
  return <Stage lab={lab} />;
}
