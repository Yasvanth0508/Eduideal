"use client";

import React from "react";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { show, valueOf, type Matrix } from "../../shared/matrix";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { T1, T7 } from "../data";
import { towers } from "./controls";

const CITY: Record<keyof typeof towers, Matrix> = {
  turn: T1.ii,
  sym: T7.i,
  skew: T7.ii,
};
const legend: [string, string][] = [
  ["#2563EB", "Positive number"],
  ["#F97316", "Negative number, below the plate"],
  ["#FACC15", "Diagonal: the mirror"],
];
const steps = (id: string, before: string, after: string, equation: string) => [
  {
    title: "Entries are towers",
    text: before,
    set: { [id]: 0 },
  },
  {
    title: "Over the mirror",
    text: "Every tower moves to its mirror place. The tower of row 1, column 2 goes to row 2, column 1.",
    set: { [id]: 0.5 },
  },
  { title: "The new city", text: after, equation, set: { [id]: 1 } },
];
export const lab: Lab = {
  title: "The Mirror City",
  badge: "transpose = mirror",
  sky: SKY,
  view: { position: [2.9, 8.8, 6.2], target: [0, 1.3, 0] },
  ...connect(towers),
  modes: [
    {
      id: "turn",
      label: "Transpose",
      steps: steps(
        "turn",
        "The height of a tower is the entry of the matrix. −1 hangs below the glass plate.",
        "The first row is now the first column.",
        "A → A′",
      ),
      legend,
      takeaway: "Towers on the yellow diagonal stay at their place.",
    },
    {
      id: "sym",
      label: "Symmetric",
      steps: steps(
        "sym",
        "Mirror places have towers of the same height.",
        "The city looks exactly like before. So the matrix is symmetric.",
        "A′ = A",
      ),
      legend,
      takeaway: "Symmetric: nothing changes when you turn the matrix.",
    },
    {
      id: "skew",
      label: "Skew symmetric",
      steps: steps(
        "skew",
        "Where one tower stands above the plate, its mirror tower hangs below.",
        "Now all towers point the other way. So the matrix is skew symmetric.",
        "A′ = −A",
      ),
      legend,
      takeaway: "On the diagonal only 0 is possible.",
    },
  ],
  build(kit, mode) {
    const m = CITY[mode as keyof typeof CITY] ?? CITY.sym;
    const n = m.length;
    const gap = 1.35;
    const at = (i: number, j: number): [number, number] => [
      (j - (n - 1) / 2) * gap,
      (i - (n - 1) / 2) * gap,
    ];
    const wide = n * gap + 0.5;
    const plate = 1.35;
    kit.shadow(0, 0, wide + 2, wide + 2);
    kit.box(
      [wide, 0.06, wide],
      kit.material("#BAE6FD", { opacity: 0.45, clearcoat: 1 }),
      [0, plate, 0],
    );
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        kit.cylinder(0.05, plate, kit.metal("#94A3B8"), [
          (a * wide) / 2 - a * 0.1,
          plate / 2,
          (b * wide) / 2 - b * 0.1,
        ]);
    const bar = kit.box([wide * 1.42, 0.03, 0.07], kit.material("#FACC15"), [
      0,
      plate + 0.05,
      0,
    ]);
    bar.rotation.y = -Math.PI / 4;
    const blue = kit.material("#2563EB", { clearcoat: 1 });
    const orange = kit.material("#F97316", { clearcoat: 1 });
    const gray = kit.material("#CBD5E1", { clearcoat: 1 });
    const all = m.flatMap((row, i) =>
      row.map((entry, j) => {
        const value = valueOf(entry);
        const high = Math.max(0.05, Math.abs(value) * 0.24);
        const group = kit.group([0, plate, 0]);
        kit.box(
          [0.82, high, 0.82],
          value > 0 ? blue : value < 0 ? orange : gray,
          [0, value < 0 ? -high / 2 - 0.03 : high / 2 + 0.03, 0],
          group,
        );
        kit.text(
          show(entry),
          1.1,
          "#0F172A",
          [0, (value < 0 ? 0 : high) + 0.5, 0],
          group,
        );
        const [x0, z0] = at(i, j);
        const [x1, z1] = at(j, i);
        return {
          group,
          from: [x0, 0, z0] as V3,
          to: [x1, 0, z1] as V3,
          side: i < j ? 1 : -1,
        };
      }),
    );
    return ({ v }) => {
      const t = Math.min(1, Math.max(0, v[mode] ?? 0));
      const s = t * t * (3 - 2 * t);
      const lift = Math.sin(Math.PI * s);
      for (const { group, from, to, side } of all) {
        const moves = from[0] !== to[0];
        // Both towers go around each other.
        const bow = moves ? lift * 0.55 * side : 0;
        group.position.set(
          from[0] + (to[0] - from[0]) * s + bow,
          plate + (moves ? lift * 0.5 : 0),
          from[2] + (to[2] - from[2]) * s + bow,
        );
      }
    };
  },
};
export default function MirrorCity() {
  return <Stage lab={lab} />;
}
export const Turn = pictureOf(lab, "turn");
export const Sym = pictureOf(lab, "sym");
export const Skew = pictureOf(lab, "skew");
