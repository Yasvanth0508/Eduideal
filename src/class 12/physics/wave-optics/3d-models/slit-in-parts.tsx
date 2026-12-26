"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import {
  along,
  beam,
  dashes,
  direction,
  deg,
  RAY,
  tag,
  type P,
} from "../../shared/optics";

const COUNT = 12;
const MID = 2.1;
const OPEN = 2.2;
const LEFT = -2.6;
const LONG = 0.3;
const TONES = [RAY.cyan, RAY.orange];
const amplitude = (p: number) => {
  const x = Math.PI * p;
  return x < 1e-4 ? 1 : Math.sin(x) / x;
};
const lab: Lab = {
  title: "Cut the Slit into Parts",
  badge: "a sin θ = nλ → dark",
  night: "lagoon",
  view: { position: [0.5, 2.9, 8.7], target: [0.1, 2.05, 0] },
  controls: [
    {
      id: "p",
      label: "Path difference BN = a sin θ",
      min: 0,
      max: 3,
      step: 0.05,
      initial: 0,
      display: (value) => `${num(value, 2)} λ`,
    },
  ],
  readouts: (v) => [
    ["Path difference a sin θ", `${num(v.p, 2)} λ`],
    ["Amplitude", `${Math.round(Math.abs(amplitude(v.p)) * 100)}%`],
    ["Intensity", `${num(amplitude(v.p) ** 2 * 100, 1)}%`],
  ],
  modes: [
    {
      id: "parts",
      label: "Why bright, why dark",
      steps: [
        {
          title: "Straight ahead",
          text: "Every point of the slit sends out a wavelet. Straight ahead all of them travel equally far. The small arrows on the right stand for their amplitudes. They all point in one direction and give a long sum.",
          equation: "θ = 0 → central maximum",
          set: { p: 0 },
        },
        {
          title: "Two halves cancel",
          text: "Look in the direction where the lowest wave goes one λ further than the highest wave. Each blue point has an orange partner half a slit below it, with a path difference of λ/2. All pairs cancel. The arrows close to a circle.",
          equation: "a sin θ = λ → first dark point",
          set: { p: 1 },
        },
        {
          title: "Three parts, one is left",
          text: "At 1.5 λ divide the slit into three parts. Two neighbouring parts cancel each other. Only the light of one third remains, so this maximum is weak: less than 5%.",
          equation: "a sin θ = 3λ/2 → weak maximum",
          set: { p: 1.45 },
        },
        {
          title: "Four quarters cancel",
          text: "At 2 λ there are four parts, which cancel in pairs. This is the second dark point. The arrows go round twice.",
          equation: "a sin θ = 2λ → second dark point",
          set: { p: 2 },
        },
      ],
      legend: [
        [RAY.cyan, "Parts of the slit"],
        [RAY.orange, "Parts which cancel the blue ones"],
        [RAY.violet, "Sum of all arrows"],
        [RAY.red, "Path difference BN"],
      ],
      takeaway:
        "Even number of half-wave parts: dark. Odd number: one part is left and gives weak light.",
    },
  ],
  build(kit) {
    const wall = kit.material("#B79C6C");
    for (const side of [-1, 1])
      kit.box([0.12, 0.85, 1.3], wall, [
        LEFT,
        MID + side * (OPEN / 2 + 0.47),
        0,
      ]);
    const points = Array.from({ length: COUNT }, (_, i) => {
      const y = MID + OPEN / 2 - (OPEN * (i + 0.5)) / COUNT;
      const skin = kit.material(RAY.cyan, { clearcoat: 1 });
      const dot = kit.mesh(new THREE.SphereGeometry(0.05, 14, 10), skin, [
        LEFT,
        y,
        0,
      ]);
      dot.userData.lift = 0.3;
      const rays = TONES.map((tone) =>
        beam(kit, tone, { parts: 1, radius: 0.011, halo: 0.12 }),
      );
      const arrows = TONES.map((tone) => vector(kit, tone, 0.028));
      return { y, skin, rays, arrows };
    });
    const waves = Array.from({ length: 5 }, () =>
      beam(kit, RAY.white, {
        parts: 1,
        radius: 0.014,
        heads: false,
        halo: 0.15,
      }),
    );
    const extra = beam(kit, RAY.red, {
      parts: 1,
      radius: 0.034,
      heads: false,
      lift: 0.6,
    });
    const front = dashes(kit, RAY.white);
    const axis = dashes(kit, RAY.normal);
    const total = vector(kit, RAY.violet, 0.05);
    kit.label("A", [LEFT - 0.3, MID + OPEN / 2, 0]);
    kit.label("B", [LEFT - 0.3, MID - OPEN / 2, 0]);
    const nameN = tag(kit, "N", RAY.red);
    const nameP = tag(kit, "to P", RAY.sun);
    kit.label("Add the arrows", [1.55, 4.05, 0]);
    const glow = kit.halo(RAY.sun, 1.5, [3.1, 2.05, 0]);
    const spot = kit.mesh(
      new THREE.SphereGeometry(0.16, 20, 14),
      new THREE.MeshBasicMaterial({ color: RAY.sun }),
      [3.1, 2.05, 0],
    );
    const bright = tag(kit, "", RAY.sun);
    const night = new THREE.Color("#1B2745");
    const day = new THREE.Color("#FFE9A6");
    return ({ t, v }) => {
      const sine = (v.p * LONG) / OPEN;
      const angle = Math.asin(sine);
      const way = direction(deg(angle));
      const parts = Math.max(1, Math.round(2 * v.p));
      const step = 3.3 / COUNT;
      const turn = (Math.PI * 2 * v.p) / COUNT;
      // Middle of the arrow chain stays in the middle of its field.
      const tips: P[] = [[0, 0]];
      points.forEach((_, i) => {
        const a = Math.PI / 2 + (i + 0.5) * turn;
        const [x, y] = tips[i];
        tips.push([x + Math.cos(a) * step, y + Math.sin(a) * step]);
      });
      const xs = tips.map(([x]) => x);
      const ys = tips.map(([, y]) => y);
      const cx = 1.55 - (Math.min(...xs) + Math.max(...xs)) / 2;
      const cy = 2.05 - (Math.min(...ys) + Math.max(...ys)) / 2;
      points.forEach(({ y, skin, rays, arrows }, i) => {
        const tone = v.p < 0.75 ? 0 : Math.floor((i * parts) / COUNT) % 2;
        skin.color.set(TONES[tone]);
        const from: P = [LEFT, y];
        rays.forEach((ray, k) =>
          ray([from, along(from, way, 2.5)], k === tone),
        );
        const a: V3 = [tips[i][0] + cx, tips[i][1] + cy, 0];
        const b: V3 = [tips[i + 1][0] + cx, tips[i + 1][1] + cy, 0];
        arrows.forEach((arrow, k) => arrow(a, b, k === tone));
      });
      const aside = v.p < 0.1 ? 0.16 : 0;
      total(
        [tips[0][0] + cx + aside, tips[0][1] + cy, 0.08],
        [tips[COUNT][0] + cx + aside, tips[COUNT][1] + cy, 0.08],
      );
      waves.forEach((line, n) => {
        const x = LEFT - 1.35 + ((n + ((t * 0.7) % 1)) / 4) * 1.3;
        line(
          [
            [x, MID - OPEN / 2 - 0.3],
            [x, MID + OPEN / 2 + 0.3],
          ],
          x < LEFT - 0.05,
        );
      });
      const A: P = [LEFT, MID + OPEN / 2];
      const B: P = [LEFT, MID - OPEN / 2];
      const N = along(B, way, OPEN * sine);
      extra([B, N], v.p > 0.1);
      front(A, N, v.p > 0.1);
      nameN([N[0] + 0.12, N[1] - 0.24, 0], v.p > 0.1);
      axis([LEFT, MID], [LEFT + 2.6, MID]);
      const end = along([LEFT, MID], way, 2.85);
      nameP([end[0], end[1] + 0.05, 0]);
      const light = amplitude(v.p) ** 2;
      glow.material.opacity = Math.sqrt(light);
      glow.visible = light > 0.002;
      (spot.material as THREE.MeshBasicMaterial).color
        .copy(night)
        .lerp(day, Math.sqrt(light));
      bright([3.1, 1.45, 0], true, `P: ${num(light * 100, 0)}%`);
    };
  },
};

export default function SlitInParts() {
  return <Stage lab={lab} />;
}
