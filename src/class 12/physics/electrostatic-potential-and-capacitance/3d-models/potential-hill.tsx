"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  outline,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const K = 9; // kq in V m for q in nC
const HEIGHT = 0.0062; // scene units for one volt
const METRE = 9; // scene units for one metre
const volts = (q: number, r: number) => (K * q) / r;
const FLOOR = 1.9;

const lab: Lab = {
  title: "The Potential Hill",
  badge: "V = kq / r",
  view: { position: [0.4, 4.6, 8.8], target: [0, 1.7, 0] },
  controls: [
    {
      id: "q",
      label: "Charge q in the centre",
      unit: "nC",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 4,
      modes: ["hill"],
    },
    {
      id: "r",
      label: "Distance of the test charge",
      unit: "cm",
      min: 10,
      max: 38,
      step: 1,
      initial: 36,
      modes: ["hill"],
    },
    {
      id: "a",
      label: "Point A at",
      unit: "cm",
      min: 10,
      max: 20,
      step: 1,
      initial: 12,
      modes: ["difference"],
    },
    {
      id: "b",
      label: "Point B at",
      unit: "cm",
      min: 22,
      max: 38,
      step: 1,
      initial: 34,
      modes: ["difference"],
    },
  ],
  readouts: (v, mode) =>
    mode === "hill"
      ? [
          ["Potential V", `${num(volts(v.q, v.r / 100), 0)} V`],
          [
            "Work for each 1 nC brought here",
            `${num(volts(v.q, v.r / 100), 0)} nJ`,
          ],
          [
            "Force on the test charge",
            v.q > 0 ? "outwards" : v.q < 0 ? "inwards" : "none",
          ],
        ]
      : [
          ["V_A", `${num(volts(4, v.a / 100), 0)} V`],
          ["V_B", `${num(volts(4, v.b / 100), 0)} V`],
          [
            "V_A − V_B",
            `${num(volts(4, v.a / 100) - volts(4, v.b / 100), 0)} V`,
          ],
        ],
  modes: [
    {
      id: "hill",
      label: "One charge",
      steps: [
        {
          title: "Far away the land is low",
          text: "The height of this landscape is the potential. Far from the charge it sinks towards zero. A small positive test charge waits at the edge.",
          set: { q: 4, r: 38 },
        },
        {
          title: "Push it up the hill",
          text: "The central charge pushes back, so you must do work. The work for each coulomb is the potential at that point.",
          equation: "V = W / q",
          set: { r: 16 },
        },
        {
          title: "Half the distance, twice the height",
          text: "Close to the charge the hill rises steeply.",
          equation: "V = (1 / 4πε₀) · q / r",
          set: { r: 10 },
        },
        {
          title: "A negative charge makes a well",
          text: "Now the test charge is pulled in. The potential is negative and the landscape turns into a well.",
          set: { q: -4, r: 16 },
        },
      ],
      legend: [
        [INK.positive, "Positive charge and hill"],
        [INK.negative, "Negative charge and well"],
        ["#16A34A", "Positive test charge"],
        [INK.force, "Electric force"],
      ],
      takeaway:
        "Potential is a number, not an arrow. It falls as 1/r and goes to zero at infinity.",
    },
    {
      id: "difference",
      label: "Potential difference",
      steps: [
        {
          title: "Two points on the hill",
          text: "A is close to the charge and B is far from it. Each has its own height.",
          set: { a: 12, b: 34 },
        },
        {
          title: "Only the difference counts",
          text: "The purple arrow is the difference in height. It is the potential difference between A and B.",
          equation: "V_AB = V_A − V_B",
        },
        {
          title: "Any path will do",
          text: "One ball climbs straight up. The other goes round in a spiral. Both start at B and end at A. The tags show the work for each 1 nC: it is the same.",
        },
        {
          title: "Bring the points closer",
          text: "When A and B are nearly equally far from the charge, the difference is small.",
          set: { a: 20, b: 22 },
        },
      ],
      legend: [
        ["#16A34A", "Test charge on the straight path"],
        [INK.gold, "Test charge on the spiral path"],
        [INK.voltage, "Potential difference"],
      ],
      takeaway:
        "The work between two points does not depend on the path. The electrostatic force is conservative.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9.5, 7.6);
    const land = kit.group([0, FLOOR, 0]);
    const paint = kit.material(INK.positive, { roughness: 0.4 });
    const height = (r: number) => (K / r) * HEIGHT; // for 1 nC
    const RINGS = [0.085, 0.1, 0.12, 0.15, 0.19, 0.24, 0.31, 0.4];
    RINGS.forEach((r) => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(r * METRE, 0.028, 6, 48),
        paint,
        [0, height(r), 0],
        land,
      );
      ring.rotation.x = Math.PI / 2;
    });
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      const line: V3[] = Array.from({ length: 16 }, (_, k) => {
        const r = 0.085 + (0.315 * k * k) / 225;
        return [
          Math.cos(angle) * r * METRE,
          height(r),
          Math.sin(angle) * r * METRE,
        ];
      });
      const rib = outline(kit, line, "#ffffff", 0.018, false, land);
      rib.material = paint;
    }
    const core = kit.ion("+", INK.positive, 0.34);
    const pit = kit.ion("−", INK.negative, 0.34);
    const spot = (r: number, angle: number, q: number): V3 => [
      Math.cos(angle) * r * METRE,
      land.position.y + height(r) * q,
      Math.sin(angle) * r * METRE,
    ];
    const test = kit.ion("+", "#16A34A", 0.2);
    if (mode === "hill") {
      const force = vector(kit, INK.force, 0.055);
      const gauge = kit.label("", [0, 0.55, 0], {
        parent: test,
        tone: "#16A34A",
      });
      return ({ v }) => {
        const q = v.q;
        const sign = q < 0 ? -1 : 1;
        land.scale.y = Math.abs(q) < 0.05 ? 0.05 : q;
        land.position.y = FLOOR - 0.29 * q;
        paint.color.set(sign > 0 ? INK.positive : INK.negative);
        core.visible = q > 0.2;
        pit.visible = q < -0.2;
        for (const ball of [core, pit])
          ball.position.set(0, land.position.y + height(0.082) * q, 0);
        const r = v.r / 100;
        const at = spot(r, 0.5, q);
        test.position.set(at[0], at[1] + 0.2, at[2]);
        const push =
          clamp(Math.abs(q) / 5 / (r * r) / 60, 0, 1) * 1.6 +
          (Math.abs(q) > 0.2 ? 0.25 : 0);
        const from: V3 = [at[0], at[1] + 0.2, at[2]];
        force(
          from,
          [
            from[0] + Math.cos(0.5) * push * sign,
            from[1],
            from[2] + Math.sin(0.5) * push * sign,
          ],
          push > 0.2,
        );
        gauge(`${num(volts(q, r), 0)} V`);
      };
    }
    const Q = 4;
    land.scale.y = Q;
    land.position.y = FLOOR - 0.29 * Q;
    pit.visible = false;
    core.position.set(0, land.position.y + height(0.082) * Q, 0);
    const second = kit.ion("+", INK.gold, 0.2);
    const flagA = kit.group();
    const flagB = kit.group();
    kit.label("A", [0, 0.42, 0], { parent: flagA, tone: INK.voltage });
    kit.label("B", [0, 0.42, 0], { parent: flagB, tone: INK.voltage });
    for (const flag of [flagA, flagB]) kit.ion("", INK.voltage, 0.11, flag);
    const rise = vector(kit, INK.voltage, 0.045);
    const tags = [test, second].map((ball, i) =>
      kit.label("", [0, 0.42, 0], {
        parent: ball,
        tone: i ? INK.gold : "#16A34A",
      }),
    );
    return ({ t, v }) => {
      const a = v.a / 100;
      const b = v.b / 100;
      flagA.position.set(...spot(a, 0.5, Q));
      flagB.position.set(...spot(b, 0.5, Q));
      const u = clamp(((t * 0.2) % 1.25) * 1.0);
      const r = b + (a - b) * u;
      const direct = spot(r, 0.5, Q);
      const around = spot(r, 0.5 + u * Math.PI * 2, Q);
      test.position.set(direct[0], direct[1] + 0.2, direct[2]);
      second.position.set(around[0], around[1] + 0.2, around[2]);
      const low = spot(b, 0.5, Q);
      const high = spot(a, 0.5, Q);
      rise(
        [low[0] + 0.3, low[1], low[2] + 0.2],
        [low[0] + 0.3, high[1], low[2] + 0.2],
      );
      const work = volts(Q, r) - volts(Q, b);
      tags.forEach((tag) => tag(`${num(work, 0)} nJ`));
    };
  },
};

export default function PotentialHill() {
  return <Stage lab={lab} />;
}
