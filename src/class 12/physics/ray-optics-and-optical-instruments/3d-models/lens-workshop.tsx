"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab } from "../../shared/lab";
import {
  along,
  axis,
  beam,
  crystal,
  dashes,
  lensShape,
  RAY,
  sparks,
  tag,
  throughLens,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 10 cm. Curvature is given as 100/R in cm⁻¹. */
const HALF = 1.15;
const Y = 2.05;
const power = (a: number, b: number, mu: number, around = 1) =>
  (mu / around - 1) * (a - b);
const radius = (c: number) =>
  Math.abs(c) < 0.05
    ? "flat, R = ∞"
    : `${c > 0 ? "+" : "−"}${num(100 / Math.abs(c), 0)} cm`;
const kind = (a: number, b: number) => {
  const flat = Math.abs(a) < 0.05 || Math.abs(b) < 0.05;
  const curve = a - b;
  if (Math.abs(curve) < 0.05) return "Flat glass";
  const name = curve > 0 ? "convex" : "concave";
  if (flat) return `Plano-${name} lens`;
  if (a > 0 !== b > 0) return `Double ${name} lens`;
  return curve > 0 ? "Concavo-convex lens" : "Convexo-concave lens";
};

const lab: Lab = {
  title: "Lens Workshop",
  badge: "1/f = (μ − 1)(1/R₁ − 1/R₂)",
  night: true,
  view: { position: [-1.3, 3.1, 9.3], target: [0.2, 2, 0] },
  controls: [
    {
      id: "a",
      label: "First surface, 1/R₁",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 4,
      display: radius,
    },
    {
      id: "b",
      label: "Second surface, 1/R₂",
      min: -5,
      max: 5,
      step: 0.5,
      initial: -4,
      display: radius,
    },
    {
      id: "m",
      label: "Refractive index of the lens",
      min: 1.3,
      max: 2,
      step: 0.05,
      initial: 1.5,
      display: (value) => num(value, 2),
    },
    {
      id: "w",
      label: "The lens stands in",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["power"],
      display: (value) => (value ? "water, μ = 1.33" : "air, μ = 1"),
    },
  ],
  readouts: (v, mode) => {
    const p = power(v.a, v.b, v.m, mode === "power" && v.w ? 4 / 3 : 1);
    const none = Math.abs(p) < 0.05;
    return [
      ["Shape", kind(v.a, v.b)],
      [
        "Focal length f",
        none
          ? "infinity"
          : `${p > 0 ? "+" : "−"}${num(100 / Math.abs(p), 0)} cm`,
      ],
      [
        "Power 1/f",
        `${p > 0.05 ? "+" : p < -0.05 ? "−" : ""}${num(Math.abs(p), 1)} D`,
      ],
      [
        "Parallel light",
        none
          ? "goes straight on"
          : p > 0
            ? "is brought together"
            : "is spread out",
      ],
    ];
  },
  modes: [
    {
      id: "shape",
      label: "Grind a lens",
      steps: [
        {
          title: "Double convex",
          text: "Both faces bulge outwards. The lens is thicker in the middle and brings parallel light together at the focus. It is a converging lens.",
          equation: "R₁ > 0, R₂ < 0  →  f > 0",
          set: { a: 4, b: -4, m: 1.5 },
        },
        {
          title: "Plano-convex",
          text: "Make one face flat. The lens still converges, but only one surface does the work. The focal length becomes longer.",
          equation: "1/R₂ = 0",
          set: { a: 5, b: 0, m: 1.5 },
        },
        {
          title: "Concavo-convex",
          text: "Both faces bend the same way, but the middle is still thicker than the edge. So it is a weak converging lens. Spectacles have this form.",
          set: { a: 5, b: 1, m: 1.5 },
        },
        {
          title: "Double concave",
          text: "Both faces are hollow. The lens is thinner in the middle and spreads the light. The dashed lines show the focus on the side of the incoming light.",
          equation: "R₁ < 0, R₂ > 0  →  f < 0",
          set: { a: -4, b: 4, m: 1.5 },
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.green, "Focus F"],
        [RAY.image, "Extended rays"],
      ],
      takeaway:
        "Thicker in the middle: converging. Thinner in the middle: diverging.",
    },
    {
      id: "power",
      label: "Strong or weak",
      steps: [
        {
          title: "Weak curves",
          text: "Slightly curved faces bend the light only a little. The focus is far away and the power is small.",
          equation: "P = 1/f",
          set: { a: 2.5, b: -2.5, m: 1.5, w: 0 },
        },
        {
          title: "Strong curves",
          text: "A smaller radius means stronger curves. The focus comes near and the power grows.",
          equation: "Small R → short f → large P",
          set: { a: 5, b: -5, m: 1.5, w: 0 },
        },
        {
          title: "Better glass",
          text: "With a larger refractive index, thin lenses can also be strong. This glass is used for light spectacles.",
          equation: "Large μ → large P",
          set: { a: 3, b: -3, m: 2, w: 0 },
        },
        {
          title: "Under water",
          text: "Put the glass lens into water. The difference between lens and medium is now small, and the lens becomes about four times weaker.",
          equation: "1/f = (μ₂/μ₁ − 1)(1/R₁ − 1/R₂)",
          set: { a: 5, b: -5, m: 1.5, w: 1 },
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.green, "Focus F"],
        ["#3E9BE8", "Water"],
      ],
      takeaway:
        "The power depends on both radii, on the glass and on the medium around the lens.",
    },
  ],
  build(kit, mode) {
    axis(kit, -4.3, 4.4, Y);
    const lens = crystal(kit, lensShape(0.4, -0.4, HALF), [0, Y, 0], {
      opacity: 0.34,
    });
    kit.cylinder(0.05, 0.62, kit.metal("#64748B"), [0, 0.5, 0]);
    kit.cylinder(0.4, 0.1, kit.metal("#475569"), [0, 0.15, 0]);
    const water = kit.box(
      [8.6, 3.3, 2.3],
      kit.material("#2F86D6", { opacity: 0.2 }),
      [0.05, 1.75, 0],
    );
    water.userData.lift = 1.5;
    water.renderOrder = 6;
    const name = tag(kit, "");
    const focus = tag(kit, "F", RAY.green);
    const star = kit.halo("#9DFFC8", 0.75);
    star.userData.lift = 0.5;
    const heights = [0.86, 0.58, 0.28, -0.28, -0.58, -0.86];
    const rays = heights.map(() => ({
      line: beam(kit, RAY.sun, { parts: 3, radius: 0.018 }),
      run: sparks(kit, RAY.sun, 2, 0.22),
      back: dashes(kit, RAY.image),
    }));
    let built = "";
    return ({ t, v }) => {
      const wet = mode === "power" ? v.w : 0;
      const around = 1 + wet / 3;
      const [c1, c2] = [v.a / 10, v.b / 10];
      const key = `${c1.toFixed(3)}|${c2.toFixed(3)}`;
      if (key !== built) {
        built = key;
        lens.reshape(lensShape(c1, c2, HALF));
      }
      lens.material.opacity = 0.18 + 0.3 * (v.m - 1);
      water.visible = wet > 0.03;
      (water.material as THREE.MeshMatcapMaterial).opacity = 0.2 * wet;
      const p = power(v.a, v.b, v.m, around) / 10;
      const at = 1 / p;
      heights.forEach((height, i) => {
        const { line, run, back } = rays[i];
        const path = throughLens(
          [-4.2, height],
          [1, 0],
          0,
          [c1, c2, HALF],
          v.m / around,
          9,
        ).map(([x, y]): P => [x, y + Y]);
        const last = path.length - 1;
        const from = path[last - 1];
        const end = path[last];
        const way: P = [(end[0] - from[0]) / 9, (end[1] - from[1]) / 9];
        const stop = Math.min(
          (4.3 - from[0]) / way[0],
          way[1] < -0.01 ? (from[1] - 0.12) / -way[1] : 9,
          way[1] > 0.01 ? (4.2 - from[1]) / way[1] : 9,
        );
        path[last] = along(from, way, stop);
        line(path);
        run(path, t * 0.25 + i * 0.09);
        const reach = Math.min(4.2, -at) / Math.max(0.2, way[0]);
        back(from, along(from, way, -reach), p < -0.04);
      });
      const near = Math.abs(p) > 0.04 && at < 4.3 && at > -4.3;
      star.visible = near;
      star.position.set(near ? at : 0, Y, 0.05);
      star.scale.setScalar(0.65 + 0.1 * Math.sin(t * 5));
      focus([near ? at : 0, Y - 0.36], near);
      name(
        [0, Y + 1.62],
        true,
        kind(Math.round(v.a * 2) / 2, Math.round(v.b * 2) / 2),
      );
    };
  },
};

export default function LensWorkshop() {
  return <Stage lab={lab} />;
}
