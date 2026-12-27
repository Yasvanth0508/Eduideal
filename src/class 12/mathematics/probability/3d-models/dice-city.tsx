"use client";

import React from "react";
import type * as THREE from "three";
import { Stage, type Lab } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { dice } from "./controls";

type Mode = keyof typeof dice;
const GIVEN: Record<Mode, (black: number, red: number) => boolean> = {
  nine: (black) => black === 5,
  eight: (_, red) => red < 4,
};
const HIT: Record<Mode, (sum: number) => boolean> = {
  nine: (sum) => sum > 9,
  eight: (sum) => sum === 8,
};
const PLATE: Record<Mode, number> = { nine: 9, eight: 8 };
const K = 0.25;
const GAP = 0.92;
const soft = (t: number) => {
  const s = Math.min(1, Math.max(0, t));
  return s * s * (3 - 2 * s);
};
const legend: [string, string][] = [
  ["#93C5FD", "all results"],
  ["#FBBF24", "given results"],
  ["#16A34A", "results that we count"],
];

export const lab: Lab = {
  title: "The City of 36 Towers",
  badge: "height = black + red",
  sky: SKY,
  view: { position: [-3.6, 9.5, 11.4], target: [-0.25, 0.35, 0.5] },
  ...connect(dice),
  modes: [
    {
      id: "nine",
      label: "Black 5, sum above 9",
      steps: [
        {
          title: "36 towers",
          text: "Every result of the two dice is one tower. The height of a tower is the sum of both numbers.",
          equation: "6 · 6 = 36 results",
          set: { nine: 1 },
        },
        {
          title: "Black shows 5",
          text: "This has happened. So all other rows go down. Only 6 towers are left.",
          equation: "n(F) = 6",
          set: { nine: 2 },
        },
        {
          title: "Higher than 9",
          text: "The glass plate lies at height 9. Two towers go through it: 5 + 5 = 10 and 5 + 6 = 11.",
          equation: "P(E | F) = 2/6 = 1/3",
          set: { nine: 3 },
        },
      ],
      legend,
      takeaway:
        "“Given” takes towers away. Then count only the towers that are left.",
    },
    {
      id: "eight",
      label: "Red below 4, sum 8",
      steps: [
        {
          title: "36 towers",
          text: "Every result of the two dice is one tower. The height of a tower is the sum of both numbers.",
          equation: "6 · 6 = 36 results",
          set: { eight: 1 },
        },
        {
          title: "Red shows 1, 2 or 3",
          text: "This has happened. Three columns stay: 18 towers.",
          equation: "n(F) = 6 · 3 = 18",
          set: { eight: 2 },
        },
        {
          title: "Exactly 8",
          text: "The glass plate lies at height 8. Two towers end exactly there: 5 + 3 and 6 + 2.",
          equation: "P(E | F) = 2/18 = 1/9",
          set: { eight: 3 },
        },
      ],
      legend,
      takeaway:
        "“Given” takes towers away. Then count only the towers that are left.",
    },
  ],
  build(kit, name) {
    const mode = (name in dice ? name : "nine") as Mode;
    const at = (n: number) => (n - 3.5) * GAP;
    // Black 6 stands at the back. So no tower hides a smaller one.
    const row = (n: number) => -at(n);
    kit.shadow(0, 0, 9, 9);
    kit.box(
      [6.5, 0.1, 6.5],
      kit.material("#E2E8F0", { roughness: 0.9 }),
      [0, -0.05, 0],
    );
    const blue = kit.material("#93C5FD", { clearcoat: 1 });
    const amber = kit.material("#FBBF24", { clearcoat: 1 });
    const green = kit.material("#16A34A", { clearcoat: 1 });
    // The numbers on the dice, in front of the rows and columns.
    const [dark, rose] = [kit.material("#1E293B"), kit.material("#C0222E")];
    for (let n = 1; n <= 6; n++) {
      kit.box([0.52, 0.52, 0.52], dark, [-3.75, 0.26, row(n)]);
      kit.text(String(n), 1.15, "#0F172A", [-4.3, 0.4, row(n) + 0.1]);
      kit.box([0.52, 0.52, 0.52], rose, [at(n), 0.26, 3.75]);
      kit.text(String(n), 1.15, "#C0222E", [at(n) - 0.12, 0.2, 4.5]);
    }
    const towers = Array.from({ length: 36 }, (_, i) => {
      const [black, red] = [Math.floor(i / 6) + 1, (i % 6) + 1];
      const sum = black + red;
      const given = GIVEN[mode](black, red);
      const box: THREE.Mesh = kit.box([0.72, 1, 0.72], blue, [
        at(red),
        0,
        row(black),
      ]);
      const top = kit.group([at(red), 0, row(black)]);
      if (given) kit.text(String(sum), 0.95, "#0F172A", [0, 0.3, 0], top);
      return { box, top, sum, given, hit: given && HIT[mode](sum) };
    });
    const plate = kit.box(
      [6.1, 0.03, 6.1],
      kit.material("#38BDF8", { opacity: 0.24, clearcoat: 1 }),
      [0, PLATE[mode] * K + 0.02, 0],
    );
    return ({ v, t: seconds }) => {
      const now = v[mode] ?? 0;
      const fall = soft(now - 1);
      const found = now - 2;
      for (const { box, top, sum, given, hit } of towers) {
        const grown = soft(now * 1.9 - ((sum - 2) / 10) * 0.9);
        const high = Math.max(0.05, sum * K * grown * (given ? 1 : 1 - fall));
        box.scale.y = high;
        box.position.y = high / 2;
        top.position.y = high;
        top.visible = grown > 0.9;
        box.material =
          hit && found > 0.4 ? green : given && fall > 0.3 ? amber : blue;
        const beat = hit && found > 0.4 ? Math.sin(seconds * 3) * 0.03 : 0;
        box.scale.x = 1 + beat;
        box.scale.z = 1 + beat;
      }
      plate.visible = found > 0.05;
    };
  },
};
export default function DiceCity() {
  return <Stage lab={lab} />;
}
export const Nine = pictureOf(lab, "nine");
export const Eight = pictureOf(lab, "eight");
