"use client";

import React from "react";
import { num, Stage, type Lab } from "../../../physics/shared/lab";
import { drink, tin } from "../2d-frames/optimum";
import {
  connect,
  drum,
  gauge,
  measure,
  pictureOf,
} from "../../shared/model-parts";
import { SKY } from "../../shared/sky";

const PI = Math.PI;
const BEST = Math.cbrt(50 / PI);
export const lab: Lab = {
  title: "The Best Can",
  badge: "V = πr²h,  S = 2πr² + 2πrh",
  sky: SKY,
  view: { position: [2.8, 3.6, 9.4], target: [0.3, 1.8, 0] },
  ...connect({ tin, drink }),
  modes: [
    {
      id: "tin",
      label: "Same metal, most volume",
      steps: [
        {
          title: "High and thin",
          text: "Every cylinder here is made from the same amount of metal, 150π cm². A thin one holds only a little water.",
          equation: "2πr² + 2πrh = 150π",
          set: { tin: 2.6 },
        },
        {
          title: "Low and wide",
          text: "Now most of the metal is in the two discs. The height is small, so it holds little water again.",
          set: { tin: 7.8 },
        },
        {
          title: "Height = diameter",
          text: "The volume is largest when the height is equal to the diameter. Seen from the side it is a square.",
          equation: "h = 2r = 10 cm",
          set: { tin: 5 },
        },
      ],
      legend: [
        ["#F87171", "Cylinder"],
        ["#0EA5E9", "Volume"],
        ["#F59E0B", "Greatest volume"],
      ],
      takeaway: "For a given surface the best cylinder has h = 2r.",
    },
    {
      id: "drink",
      label: "Same volume, least metal",
      steps: [
        {
          title: "Always 100 cm³",
          text: "Every can here holds the same drink, 100 cm³. A thin can needs a lot of metal for its high wall.",
          equation: "h = 100/(πr²)",
          set: { drink: 1.6 },
        },
        {
          title: "Too wide",
          text: "A wide can needs a lot of metal for its two discs.",
          set: { drink: 4.4 },
        },
        {
          title: "The least metal",
          text: "Here the slope of S is zero. Again the height is equal to the diameter.",
          equation: "r³ = 50/π, h = 2r",
          set: { drink: 2.52 },
        },
      ],
      legend: [
        ["#22C55E", "Can"],
        ["#0EA5E9", "Metal needed"],
        ["#F59E0B", "Least metal"],
      ],
      takeaway: "The can with the least metal also has h = 2r.",
    },
  ],
  build(kit, mode) {
    const cola = mode === "drink";
    const k = cola ? 0.3 : 0.135;
    const x = -0.9;
    kit.shadow(x, 0, 4, 3.4);
    const wall = kit.mesh(
      drum(),
      kit.material(cola ? "#22C55E" : "#F87171", { clearcoat: 1 }),
    );
    const band = kit.mesh(drum(), kit.material("#F8FAFC", { clearcoat: 1 }));
    const [top, bottom] = [0, 1].map(() =>
      kit.mesh(drum(), kit.metal("#CBD5E1")),
    );
    const tab = kit.box([0.3, 0.03, 0.13], kit.metal("#94A3B8"), [0, 0, 0]);
    tab.visible = cola;
    const high = measure(kit, "#2563EB");
    const wide = measure(kit, "#C0222E");
    const tube = gauge(
      kit,
      [2.7, 0, -0.4],
      "#0EA5E9",
      cola ? "Metal" : "V =",
      cola ? (2 * PI * BEST ** 2 + 200 / BEST) / 190 : 1 / 1.1,
      2.8,
    );
    return ({ v }) => {
      const r = v[mode];
      const h = cola ? 100 / (PI * r * r) : 75 / r - r;
      const [R, H] = [r * k, h * k];
      wall.scale.set(R, H, R);
      wall.position.set(x, H / 2 + 0.05, 0);
      band.scale.set(R * 1.004, H * 0.34, R * 1.004);
      band.position.set(x, H / 2 + 0.05, 0);
      top.scale.set(R * 1.02, 0.05, R * 1.02);
      top.position.set(x, H + 0.05, 0);
      bottom.scale.set(R * 1.02, 0.05, R * 1.02);
      bottom.position.set(x, 0.05, 0);
      tab.position.set(x + R * 0.25, H + 0.1, 0);
      high(
        [x - R - 0.25, 0.04, 0],
        [x - R - 0.25, H + 0.06, 0],
        `h = ${num(h, 1)}`,
        [-0.45, 0, 0],
      );
      wide(
        [x - R, 0.05, R + 0.3],
        [x + R, 0.05, R + 0.3],
        `2r = ${num(2 * r, 1)}`,
        [0, 0, 0.4],
      );
      const metal = 2 * PI * r * r + 200 / r;
      const volume = PI * r * r * h;
      if (cola) tube(metal / 190, `${num(metal, 1)} cm²`);
      else tube(volume / 785.4 / 1.1, `${num(volume, 0)} cm³`);
    };
  },
};
export default function TinCan() {
  return <Stage lab={lab} />;
}
export const Tin = pictureOf(lab, "tin");
export const Drink = pictureOf(lab, "drink");
