"use client";

import React from "react";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { box18, box45 } from "../2d-frames/optimum";
import { connect, gauge, measure, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";

const SHEETS = {
  square: { long: 18, wide: 18, best: 3, most: 432, k: 0.19 },
  sheet: { long: 45, wide: 24, best: 5, most: 2450, k: 0.088 },
};
const ease = (u: number) => {
  const c = Math.min(1, Math.max(0, u));
  return c * c * (3 - 2 * c);
};
const steps = (small: number, best: number, size: string, volume: string) => [
  {
    title: "Cut and fold",
    text: "A small square is cut from each corner. Then the four flaps are folded up. The side of the square becomes the height of the box.",
    equation: "height = x",
    set: { square: small, sheet: small },
  },
  {
    title: "Too large is also bad",
    text: "A large square gives a high box, but the base gets very small. The volume is small again.",
    set: { square: best * 2.2, sheet: best * 2.1 },
  },
  {
    title: "The best box",
    text: `At x = ${best} cm the slope of the volume is zero. The box is ${size} cm.`,
    equation: `V′(x) = 0, V = ${volume} cm³`,
    set: { square: best, sheet: best },
  },
];
const legend: [string, string][] = [
  ["#60A5FA", "Base"],
  ["#CBD5E1", "Flaps"],
  ["#EF4444", "Squares that are cut off"],
];

export const lab: Lab = {
  title: "The Open Box",
  badge: "V = x(L − 2x)(B − 2x)",
  sky: SKY,
  view: { position: [3.6, 5.4, 8.6], target: [0.4, 0.9, 0] },
  ...connect({ square: box18, sheet: box45 }),
  modes: [
    {
      id: "square",
      label: "Sheet of 18 cm × 18 cm",
      steps: steps(1.2, 3, "12 × 12 × 3", "432"),
      legend,
      takeaway: "The largest box is not the highest and not the widest one.",
    },
    {
      id: "sheet",
      label: "Sheet of 45 cm × 24 cm",
      steps: steps(1.5, 5, "35 × 14 × 5", "2450"),
      legend,
      takeaway:
        "x = 18 also solves V′(x) = 0, but the sheet is too small for it.",
    },
  ],
  build(kit, mode) {
    const { long, wide, best, most, k } =
      SHEETS[mode as keyof typeof SHEETS] ?? SHEETS.square;
    const at: V3 = [-0.7, 0.1, 0];
    kit.shadow(at[0], 0, 6, 5);
    const blue = kit.material("#60A5FA", { clearcoat: 1 });
    const steel = kit.metal("#CBD5E1");
    const red = kit.material("#EF4444", { clearcoat: 1 });
    const inside = kit.box(
      [1, 1, 1],
      kit.material("#FDE68A", { opacity: 0.42 }),
      [0, 0, 0],
    );
    const base = kit.box([1, 0.05, 1], blue, [0, 0, 0]);
    const flaps = [0, 1, 2, 3].map(() => {
      const hinge = kit.group();
      return { hinge, plate: kit.box([1, 0.05, 1], steel, [0, 0, 0], hinge) };
    });
    const corners = [0, 1, 2, 3].map(() =>
      kit.box([1, 0.05, 1], red, [0, 0, 0]),
    );
    const height = measure(kit, "#C0222E");
    const tube = gauge(kit, [3.3, 0, -0.6], "#7C3AED", "V =", 1 / 1.1, 2.6);
    return ({ t, v }) => {
      const x = v[mode];
      const [l, b, h] = [(long - 2 * x) * k, (wide - 2 * x) * k, x * k];
      const time = t % 9;
      const fold = ease((time - 1.6) / 1.6) * (1 - ease((time - 8.2) / 0.8));
      const away = ease((time - 0.6) / 1) * (1 - ease((time - 8.2) / 0.8));
      const turn = (fold * Math.PI) / 2;
      base.position.set(...at);
      base.scale.set(l, 1, b);
      flaps.forEach(({ hinge, plate }, i) => {
        const side = i % 2 ? -1 : 1;
        const across = i < 2;
        hinge.position.set(
          at[0] + (across ? (side * l) / 2 : 0),
          at[1],
          across ? 0 : (side * b) / 2,
        );
        hinge.rotation.set(
          across ? 0 : -side * turn,
          0,
          across ? side * turn : 0,
        );
        plate.scale.set(across ? h : l * 0.996, 1, across ? b * 0.996 : h);
        plate.position.set(
          across ? (side * h) / 2 : 0,
          0,
          across ? 0 : (side * h) / 2,
        );
      });
      corners.forEach((piece, i) => {
        const [sx, sz] = [i % 2 ? -1 : 1, i < 2 ? 1 : -1];
        piece.scale.set(h * 0.97, 1, h * 0.97);
        piece.position.set(
          at[0] + sx * (l / 2 + h / 2 + away * 0.34),
          at[1] - away * 0.06,
          sz * (b / 2 + h / 2 + away * 0.34),
        );
      });
      inside.visible = fold > 0.97;
      inside.scale.set(l * 0.98, h * 0.98, b * 0.98);
      inside.position.set(at[0], at[1] + h / 2, 0);
      const front = b / 2 + 0.12 + (1 - fold) * h;
      height(
        [at[0] - l / 2 - 0.12, at[1], fold > 0.6 ? front : b / 2],
        fold > 0.6
          ? [at[0] - l / 2 - 0.12, at[1] + h, front]
          : [at[0] - l / 2 - 0.12, at[1], b / 2 + h],
        `x = ${num(x, 1)} cm`,
        [-0.5, 0.22, 0],
      );
      const volume = x * (long - 2 * x) * (wide - 2 * x);
      tube(
        volume / most / 1.1,
        `${num(volume, 0)} cm³${Math.abs(x - best) < 0.05 ? ", best" : ""}`,
      );
    };
  },
};
export default function OpenBox() {
  return <Stage lab={lab} />;
}
export const Square = pictureOf(lab, "square");
export const Sheet = pictureOf(lab, "sheet");
