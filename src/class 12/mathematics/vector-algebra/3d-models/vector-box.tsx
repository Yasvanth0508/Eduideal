"use client";

import React from "react";
import {
  num,
  Stage,
  vector,
  type Kit,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { ball, connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { box } from "./controls";

const K = 1.15;
/** x to the front, y to the right, z up. */
const at = (x: number, y: number, z: number): V3 => [
  (y - 1) * K,
  z * K,
  (x - 0.5) * K,
];
const cap = (v: number) => Math.min(1, Math.max(0, v));
const RED = "#C0222E";
const GREEN = "#15803D";
const BLUE = "#1D4ED8";

function drone(kit: Kit) {
  const group = kit.group();
  const body = kit.mesh(
    ball(),
    kit.material(RED, { clearcoat: 1 }),
    [0, 0, 0],
    group,
  );
  body.scale.set(0.16, 0.08, 0.16);
  const arm = kit.material("#334155");
  const rotors = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].map(([a, b]) => {
    const bar = kit.box(
      [0.34, 0.03, 0.04],
      arm,
      [a * 0.14, 0, b * 0.14],
      group,
    );
    bar.rotation.y = (-a * b * Math.PI) / 4;
    const blade = kit.box(
      [0.3, 0.012, 0.045],
      kit.material("#60A5FA", { opacity: 0.85 }),
      [a * 0.26, 0.06, b * 0.26],
      group,
    );
    return blade;
  });
  return (spot: V3, seconds: number) => {
    group.position.set(spot[0], spot[1] + 0.12, spot[2]);
    rotors.forEach((blade, i) => {
      blade.rotation.y = seconds * 14 * (i % 2 ? 1 : -1);
    });
  };
}

export const lab: Lab = {
  title: "Three Steps, One Way",
  badge: "a = i + 2j + 3k",
  sky: SKY,
  view: { position: [4.4, 3.6, 7], target: [0, 1.6, 0] },
  ...connect({ box }),
  modes: [
    {
      id: "box",
      label: "i + 2j + 3k",
      steps: [
        {
          title: "One step to the front",
          text: "The number in front of i is 1. So the drone flies 1 unit along the x-axis.",
          equation: "1 · i",
          set: { box: 1 },
        },
        {
          title: "Two steps to the right",
          text: "The number in front of j is 2. So it flies 2 units along the y-axis.",
          equation: "i + 2j",
          set: { box: 2 },
        },
        {
          title: "Three steps up",
          text: "The number in front of k is 3. Now the drone is at the end of the vector.",
          equation: "i + 2j + 3k",
          set: { box: 3 },
        },
        {
          title: "The straight way",
          text: "The black arrow goes from the start directly to the end. Pythagoras gives its length.",
          equation: "|a| = √(1² + 2² + 3²) = √14",
          set: { box: 4 },
        },
      ],
      legend: [
        [RED, "x-step (i)"],
        [GREEN, "y-step (j)"],
        [BLUE, "z-step (k)"],
        ["#0F172A", "vector a"],
      ],
      takeaway:
        "The three numbers of a vector are three steps. Its length is the diagonal of the box.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 6, 5);
    kit.box(
      [4.8, 0.08, 3.6],
      kit.material("#DCFCE7", { roughness: 0.9 }),
      [0.1, -0.06, 0],
    );
    const line = kit.material("#94A3B8");
    const edge = (a: V3, b: V3) => {
      const size: V3 = [
        Math.abs(a[0] - b[0]) + 0.025,
        Math.abs(a[1] - b[1]) + 0.025,
        Math.abs(a[2] - b[2]) + 0.025,
      ];
      kit.box(size, line, [
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2,
        (a[2] + b[2]) / 2,
      ]);
    };
    for (const y of [0, 2])
      for (const z of [0, 3]) edge(at(0, y, z), at(1, y, z));
    for (const x of [0, 1])
      for (const z of [0, 3]) edge(at(x, 0, z), at(x, 2, z));
    for (const x of [0, 1])
      for (const y of [0, 2]) edge(at(x, y, 0), at(x, y, 3));
    const steps = [RED, GREEN, BLUE].map((tone) => vector(kit, tone, 0.05));
    const way = vector(kit, "#0F172A", 0.06);
    kit.label("x = 1", at(0.5, -0.25, 0.1), { tone: RED });
    kit.label("y = 2", at(1.3, 1, 0.05), { tone: GREEN });
    kit.label("z = 3", at(1, 2.35, 1.5), { tone: BLUE });
    const place = kit.group();
    const name = kit.label("", [0, 0, 0], { parent: place, tone: "#0F172A" });
    const fly = drone(kit);
    return ({ v, t: seconds }) => {
      const now = v.box ?? 0;
      const [p, q, r, s] = [0, 1, 2, 3].map((n) => cap(now - n));
      const a = at(p, 0, 0);
      const b = at(1, 2 * q, 0);
      const c = at(1, 2, 3 * r);
      const d = at(s, 2 * s, 3 * s);
      steps[0](at(0, 0, 0), p > 0.01 ? a : at(0.01, 0, 0));
      steps[1](at(1, 0, 0), q > 0.01 ? b : at(1, 0.01, 0));
      steps[2](at(1, 2, 0), r > 0.01 ? c : at(1, 2, 0.01));
      way(at(0, 0, 0), s > 0.01 ? d : at(0, 0, 0.01));
      place.position.set(d[0] - 0.35, d[1] * 0.55 + 0.2, d[2] * 0.55);
      name(s > 0.05 ? `length ${num(Math.sqrt(14) * s)}` : "");
      fly(s > 0 ? d : r > 0 ? c : q > 0 ? b : a, seconds);
    };
  },
};
export default function VectorBox() {
  return <Stage lab={lab} />;
}
export const Box = pictureOf(lab, "box");
