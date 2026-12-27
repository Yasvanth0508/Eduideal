"use client";

import React from "react";
import * as THREE from "three";
import { num, rod, Stage, type Lab } from "../../../physics/shared/lab";
import { slant, surface, tent } from "../2d-frames/optimum";
import {
  connect,
  drum,
  gauge,
  hat,
  measure,
  pictureOf,
} from "../../shared/model-parts";
import { SKY } from "../../shared/sky";

const PI = Math.PI;
const HOLD = 125 * Math.SQRT2;
const deg = PI / 180;
/** Radius, height, share for the tube and its text. */
const SHAPES: Record<
  string,
  {
    k: number;
    color: string;
    title: string;
    best: number;
    size: (v: number) => [r: number, h: number];
    level: (r: number, h: number, l: number) => [share: number, text: string];
  }
> = {
  tent: {
    k: 0.22,
    color: "#F97316",
    title: "Cloth",
    best: 136.03 / 200,
    size: (r) => [r, HOLD / (r * r)],
    level: (r, h, l) => [(PI * r * l) / 200, `${num(PI * r * l, 1)} cm²`],
  },
  slant: {
    k: 0.24,
    color: "#A855F7",
    title: "V =",
    best: 1 / 1.1,
    size: (a) => [10 * Math.sin(a * deg), 10 * Math.cos(a * deg)],
    level: (r, h) => [
      (PI * r * r * h) / 3 / 403.1 / 1.1,
      `${num((PI * r * r * h) / 3, 0)} cm³`,
    ],
  },
  surface: {
    k: 0.125,
    color: "#22C55E",
    title: "V =",
    best: 1 / 1.1,
    size: (r) => [r, Math.sqrt(Math.max(0, (144 / r) ** 2 - 288))],
    level: (r, h) => [
      (PI * r * r * h) / 3 / 639.8 / 1.1,
      `${num((PI * r * r * h) / 3, 0)} cm³`,
    ],
  },
};
export const lab: Lab = {
  title: "Three Cone Problems",
  badge: "V = (1/3)πr²h,  curved surface = πrl",
  sky: SKY,
  view: { position: [3, 3.4, 9.4], target: [0.4, 1.8, 0] },
  ...connect({ tent, slant, surface }),
  modes: [
    {
      id: "tent",
      label: "Same volume, least cloth",
      steps: [
        {
          title: "A high tent",
          text: "All these tents have the same room inside. A high and thin tent needs a lot of cloth.",
          equation: "h = 3V/(πr²)",
          set: { tent: 3.3 },
        },
        {
          title: "The least cloth",
          text: "The curved surface is smallest when the height is √2 times the radius.",
          equation: "h = √2 r",
          set: { tent: 5 },
        },
      ],
      legend: [
        ["#F97316", "Curved surface"],
        ["#2563EB", "Height h"],
        ["#C0222E", "Radius r"],
      ],
      takeaway: "Least curved surface for a given volume: h = √2 r.",
    },
    {
      id: "slant",
      label: "Same slant height, most volume",
      steps: [
        {
          title: "Open the cone",
          text: "The slant height stays 10 cm. The angle α opens the cone like an umbrella.",
          equation: "r = l sin α, h = l cos α",
          set: { slant: 20 },
        },
        {
          title: "Too flat",
          text: "Now the base is large, but there is almost no height left.",
          set: { slant: 82 },
        },
        {
          title: "The best angle",
          text: "The volume is largest at α = tan⁻¹√2, about 54.7°.",
          equation: "tan α = √2",
          set: { slant: 54.7 },
        },
      ],
      legend: [
        ["#A855F7", "Cone"],
        ["#16A34A", "Slant height l"],
        ["#F59E0B", "Greatest volume"],
      ],
      takeaway: "Most volume for a given slant height: tan α = √2.",
    },
    {
      id: "surface",
      label: "Same total surface, most volume",
      steps: [
        {
          title: "A high cone",
          text: "The base disc and the side together always have the surface 144π cm².",
          equation: "πr² + πrl = 144π",
          set: { surface: 4.5 },
        },
        {
          title: "The best cone",
          text: "The volume is largest when the slant height is 3 times the radius.",
          equation: "sin α = r/l = 1/3",
          set: { surface: 6 },
        },
      ],
      legend: [
        ["#22C55E", "Cone"],
        ["#16A34A", "Slant height l"],
        ["#F59E0B", "Greatest volume"],
      ],
      takeaway: "Most volume for a given total surface: sin α = 1/3.",
    },
  ],
  build(kit, mode) {
    const shape = SHAPES[mode] ?? SHAPES.tent;
    const x = -0.8;
    kit.shadow(x, 0, 5.4, 4.6);
    const cone = kit.mesh(
      hat(),
      kit.material(shape.color, { clearcoat: 1, side: THREE.DoubleSide }),
    );
    const base = kit.mesh(drum(), kit.material("#FEF3C7"));
    // Light stripes from the tip to the edge.
    const stripes = Array.from({ length: 10 }, () => rod(kit, "#FFFFFF", 0.02));
    const tip = kit.mesh(
      new THREE.SphereGeometry(0.1, 16, 12),
      kit.material("#FACC15", { clearcoat: 1 }),
    );
    const high = measure(kit, "#2563EB");
    const wide = measure(kit, "#C0222E");
    const side = measure(kit, "#16A34A", 0.03);
    const tube = gauge(
      kit,
      [2.9, 0, -0.4],
      "#0EA5E9",
      shape.title,
      shape.best,
      2.8,
    );
    return ({ v }) => {
      const [r, h] = shape.size(v[mode]);
      const l = Math.hypot(r, h);
      const [R, H] = [r * shape.k, h * shape.k];
      cone.scale.set(R, H, R);
      cone.position.set(x, H / 2 + 0.05, 0);
      base.scale.set(R, 0.03, R);
      base.position.set(x, 0.04, 0);
      tip.position.set(x, H + 0.08, 0);
      stripes.forEach((line, i) => {
        const a = (i / 10) * 2 * PI + 0.2;
        line(
          [x, H + 0.06, 0],
          [x + Math.cos(a) * R * 1.005, 0.06, Math.sin(a) * R * 1.005],
        );
      });
      high(
        [x - R - 0.3, 0.05, 0],
        [x - R - 0.3, H + 0.05, 0],
        `h = ${num(h, 1)}`,
        [-0.45, 0, 0],
      );
      wide(
        [x, 0.05, R + 0.25],
        [x + R, 0.05, R + 0.25],
        `r = ${num(r, 1)}`,
        [0, 0, 0.35],
      );
      const [nx, ny] = [(H / l / shape.k) * 0.18, (R / l / shape.k) * 0.18];
      side(
        [x + R + nx, 0.05 + ny, 0],
        [x + nx, H + 0.05 + ny, 0],
        `l = ${num(l, 1)}`,
        [0.4, 0.2, 0],
      );
      tube(...shape.level(r, h, l));
    };
  },
};
export default function ThreeCones() {
  return <Stage lab={lab} />;
}
export const Tent = pictureOf(lab, "tent");
export const Slant = pictureOf(lab, "slant");
export const Surface = pictureOf(lab, "surface");
