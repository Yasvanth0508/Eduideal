"use client";

import React from "react";
import * as THREE from "three";
import { flow, INK, num, Stage, type Lab, type V3 } from "../../shared/lab";

const HEIGHT = 0.19; // scene units for one volt
const loop = (v: Record<string, number>) => (v.e1 + v.e2) / (v.r1 + v.r2);
const PARTS = [
  { name: "ε₁", color: INK.gold },
  { name: "R₁", color: INK.current },
  { name: "ε₂", color: "#7C3AED" },
  { name: "R₂", color: INK.negative },
];
const angle = (u: number) => Math.PI * (1.05 - 2 * u);
/** Potential along the loop. u runs once round the track. */
function potential(u: number, v: Record<string, number>) {
  const i = loop(v);
  const changes = [v.e1, -i * v.r1, v.e2, -i * v.r2];
  let total = 0;
  changes.forEach((change, k) => {
    const share = Math.min(1, Math.max(0, (u - (0.05 + k * 0.25)) / 0.15));
    total += change * share;
  });
  return total;
}
const spot = (u: number, v: Record<string, number>): V3 => [
  Math.cos(angle(u)) * 3.2,
  0.55 + potential(u, v) * HEIGHT,
  Math.sin(angle(u)) * 1.9,
];

const lab: Lab = {
  title: "Kirchhoff's Junction and Roller Coaster",
  badge: "ΣI = 0 and ΣΔV = 0",
  view: { position: [0.4, 3.6, 9.4], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "I₁ flowing in",
      unit: "A",
      min: 0,
      max: 6,
      step: 0.5,
      initial: 3,
      modes: ["junction"],
    },
    {
      id: "b",
      label: "I₂ flowing in",
      unit: "A",
      min: 0,
      max: 6,
      step: 0.5,
      initial: 2,
      modes: ["junction"],
    },
    {
      id: "c",
      label: "I₃ flowing out",
      unit: "A",
      min: 0,
      max: 6,
      step: 0.5,
      initial: 1,
      modes: ["junction"],
    },
    {
      id: "e1",
      label: "Battery ε₁",
      unit: "V",
      min: 6,
      max: 12,
      step: 0.5,
      initial: 12,
      modes: ["loop"],
    },
    {
      id: "e2",
      label: "Battery ε₂ (minus: reversed)",
      unit: "V",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 3,
      modes: ["loop"],
    },
    {
      id: "r1",
      label: "R₁",
      unit: "Ω",
      min: 1,
      max: 10,
      step: 0.5,
      initial: 3,
      modes: ["loop"],
    },
    {
      id: "r2",
      label: "R₂",
      unit: "Ω",
      min: 1,
      max: 10,
      step: 0.5,
      initial: 2,
      modes: ["loop"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "junction") {
      const rest = v.a + v.b - v.c;
      return [
        ["Flowing in, I₁ + I₂", `${num(v.a + v.b, 1)} A`],
        ["Flowing out, I₃ + I₄", `${num(v.a + v.b, 1)} A`],
        [
          "I₄ must be",
          rest < 0 ? `${num(-rest, 1)} A inwards` : `${num(rest, 1)} A`,
        ],
      ];
    }
    const i = loop(v);
    return [
      ["Current I", `${num(i)} A`],
      [
        "Climbs",
        `${num(v.e1, 1)} ${v.e2 < 0 ? "−" : "+"} ${num(Math.abs(v.e2), 1)} V`,
      ],
      ["Drops I R₁ + I R₂", `${num(i * v.r1, 1)} + ${num(i * v.r2, 1)} V`],
      ["Sum of all changes", "0 V"],
    ];
  },
  modes: [
    {
      id: "junction",
      label: "Junction rule",
      steps: [
        {
          title: "A meeting point of wires",
          text: "Charge arrives through two wires and leaves through two others. Nothing piles up in the middle.",
          set: { a: 3, b: 2, c: 1 },
        },
        {
          title: "In equals out",
          text: "3 A and 2 A enter. If 1 A leaves by one wire, the other must carry 4 A.",
          equation: "I₁ + I₂ = I₃ + I₄",
        },
        {
          title: "Change one, another follows",
          text: "Send more current out through I₃. The current I₄ becomes smaller at once.",
          set: { c: 4 },
        },
        {
          title: "A minus sign turns the arrow",
          text: "Now I₃ takes more than arrives. I₄ turns negative, which means that it flows into the junction.",
          set: { a: 2, b: 1, c: 5 },
        },
      ],
      legend: [
        [INK.current, "Current in"],
        [INK.negative, "Current out"],
        [INK.gold, "Junction"],
      ],
      takeaway: "The junction rule is the conservation of charge.",
    },
    {
      id: "loop",
      label: "Loop rule",
      view: { position: [0.6, 5.2, 9], target: [0, 1.75, 0] },
      steps: [
        {
          title: "A roller coaster of potential",
          text: "The height of the track is the potential. Ride with the charge once round the circuit.",
          set: { e1: 12, e2: 3, r1: 3, r2: 2 },
        },
        {
          title: "Batteries lift, resistors lower",
          text: "From minus to plus a battery lifts the charge by ε. Along the current a resistor lowers it by I R.",
          equation: "+ε₁ − I R₁ + ε₂ − I R₂ = 0",
        },
        {
          title: "Back to the same height",
          text: "After one full round the charge is at its starting potential. All the changes add up to zero.",
          equation: "Σ ΔV = 0",
        },
        {
          title: "Turn one battery round",
          text: "Now ε₂ is crossed from plus to minus, so it lowers the charge. The current becomes smaller, but the ride still closes.",
          set: { e2: -4 },
        },
      ],
      legend: PARTS.map(({ name, color }): [string, string] => [color, name]),
      takeaway: "The loop rule is the conservation of energy.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 4);
    if (mode === "junction") {
      const centre: V3 = [0, 2.15, 0];
      const ends: { at: V3; name: string; tag: V3 }[] = [
        { at: [-3.5, 3.6, 0], name: "I₁", tag: [-2.1, 3.75, 0.2] },
        { at: [-3.5, 0.7, 0], name: "I₂", tag: [-2.1, 0.72, 0.4] },
        { at: [3.5, 3.6, 0], name: "I₃", tag: [2.1, 3.75, 0.2] },
        { at: [3.5, 0.7, 0], name: "I₄", tag: [2.1, 0.72, 0.4] },
      ];
      kit.mesh(
        new THREE.SphereGeometry(0.55, 28, 20),
        kit.material(INK.gold, { opacity: 0.55 }),
        centre,
      );
      const branches = ends.map(({ at, tag }, k) => {
        const tone = k < 2 ? INK.current : INK.negative;
        const glass = kit.cylinder(
          0.24,
          Math.hypot(at[0], at[1] - centre[1]),
          kit.material("#BBD7EC", { opacity: 0.35 }),
          [at[0] / 2, (at[1] + centre[1]) / 2, 0],
        );
        glass.rotation.z = Math.atan2(at[1] - centre[1], at[0]) + Math.PI / 2;
        const curve = k < 2 ? kit.path([at, centre]) : kit.path([centre, at]);
        return {
          run: flow(kit, curve, 9, () => kit.ion("+", tone, 0.15), 0.08),
          tag: kit.label("", tag, { tone }),
        };
      });
      return ({ dt, v }) => {
        const rest = v.a + v.b - v.c;
        [v.a, v.b, v.c, rest].forEach((current, k) => {
          branches[k].run(dt, current * 0.085);
          const back = k === 3 && current < -0.02;
          branches[k].tag(
            `${ends[k].name} = ${num(current, 1)} A${back ? " (inwards)" : ""}`,
          );
        });
      };
    }
    const pieces = Array.from({ length: 9 }, (_, i) => {
      const part = (i - 1) / 2;
      const coloured = i % 2 === 1;
      const from = coloured
        ? 0.05 + part * 0.25
        : i === 0
          ? -0.05
          : 0.2 + (i / 2 - 1) * 0.25;
      const to = coloured
        ? from + 0.15
        : i === 8
          ? 0.95
          : 0.05 + (i / 2) * 0.25;
      const mesh = kit.mesh(
        new THREE.BufferGeometry(),
        kit.material(coloured ? PARTS[part].color : "#94A3B8", {
          roughness: 0.4,
        }),
      );
      return { mesh, from, to, wide: coloured ? 0.11 : 0.06 };
    });
    const posts = Array.from({ length: 12 }, () =>
      kit.cylinder(0.03, 1, kit.material("#CBD5E1"), [0, 0, 0]),
    );
    const tags = PARTS.map(({ color }) => {
      const group = kit.group();
      return {
        group,
        set: kit.label("", [0, 0.5, 0], { parent: group, tone: color }),
      };
    });
    const car = kit.ion("+", "#16A34A", 0.24);
    const carTag = kit.label("", [0, -0.5, 0.2], {
      parent: car,
      tone: "#16A34A",
    });
    let drawn = "";
    return ({ t, v }) => {
      const key = [v.e1, v.e2, v.r1, v.r2].map((x) => x.toFixed(2)).join();
      if (key !== drawn) {
        drawn = key;
        for (const { mesh, from, to, wide } of pieces) {
          const points = Array.from(
            { length: 9 },
            (_, i) =>
              new THREE.Vector3(...spot(from + ((to - from) * i) / 8, v)),
          );
          mesh.geometry.dispose();
          mesh.geometry = new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(points),
            32,
            wide,
            8,
            false,
          );
        }
        posts.forEach((post, i) => {
          const [x, y, z] = spot(i / 12, v);
          post.position.set(x, y / 2, z);
          post.scale.y = y;
        });
        const i = loop(v);
        [v.e1, -i * v.r1, v.e2, -i * v.r2].forEach((change, k) => {
          tags[k].group.position.set(...spot(0.125 + k * 0.25, v));
          tags[k].set(
            `${PARTS[k].name}: ${change < 0 ? "−" : "+"}${num(Math.abs(change), 1)} V`,
          );
        });
      }
      const u = (t * 0.075) % 1;
      const [x, y, z] = spot(u, v);
      car.position.set(x, y + 0.3, z);
      carTag(`${num(potential(u, v), 1)} V`);
    };
  },
};

export default function KirchhoffLaws() {
  return <Stage lab={lab} />;
}
