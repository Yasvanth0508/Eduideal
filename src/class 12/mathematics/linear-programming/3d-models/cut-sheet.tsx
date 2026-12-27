"use client";

import React from "react";
import * as THREE from "three";
import { Stage, rod, type Lab } from "../../../physics/shared/lab";
import { connect } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { problems } from "../problems";
import { cut, type Problem, type Spot } from "../region";
import { sheets } from "./controls";

const COLORS = ["#60A5FA", "#FBBF24", "#A78BFA"];
const legend = (
  names: string[],
  left = "Feasible region",
): [string, string][] => [
  ["#22C55E", left],
  ...names.map((name, i): [string, string] => [
    COLORS[i],
    `Cut off by ${name}`,
  ]),
];
export const lab: Lab = {
  title: "Each Rule Cuts the Sheet",
  badge: "What is left is the feasible region",
  sky: SKY,
  view: { position: [2.4, 7.4, 6.8], target: [0, 0.3, 0] },
  ...connect(sheets),
  modes: [
    {
      id: "q5",
      label: "Question 5",
      steps: [
        {
          title: "All points with x ≥ 0 and y ≥ 0",
          text: "The green sheet is the first quadrant. Each rule cuts one piece away.",
          set: { q5: 0 },
        },
        {
          title: "First cut: x + 2y ≤ 10",
          text: "The blue piece breaks the rule x + 2y ≤ 10. It must go.",
          equation: "x + 2y ≤ 10",
          set: { q5: 1 },
        },
        {
          title: "Second cut: 3x + y ≤ 15",
          text: "What is left satisfies all rules. This is the feasible region with its four corner points.",
          equation: "(0, 0), (5, 0), (4, 3), (0, 5)",
          set: { q5: 2 },
        },
      ],
      legend: legend(["x + 2y ≤ 10", "3x + y ≤ 15"]),
      takeaway: "The feasible region satisfies every rule at the same time.",
    },
    {
      id: "q8",
      label: "Question 8",
      steps: [
        {
          title: "x + 2y ≥ 100",
          text: "Now the part near the origin breaks the rule.",
          set: { q8: 1 },
        },
        {
          title: "2x − y ≤ 0",
          text: "The points on the right of the line y = 2x go away.",
          set: { q8: 2 },
        },
        {
          title: "2x + y ≤ 200",
          text: "The last cut gives the feasible region.",
          equation: "(0, 50), (20, 40), (50, 100), (0, 200)",
          set: { q8: 3 },
        },
      ],
      legend: legend(["x + 2y ≥ 100", "2x − y ≤ 0", "2x + y ≤ 200"]),
      takeaway:
        "“≥” keeps the far side of the line, “≤” keeps the side of the origin.",
    },
    {
      id: "q10",
      label: "Question 10",
      steps: [
        {
          title: "x − y ≤ −1",
          text: "Only the points above the line y = x + 1 stay.",
          set: { q10: 1 },
        },
        {
          title: "−x + y ≤ 0",
          text: "This rule wants the points below the line y = x. Nothing is left.",
          equation: "no feasible region",
          set: { q10: 2 },
        },
      ],
      legend: legend(["x − y ≤ −1", "−x + y ≤ 0"], "Part that is left"),
      takeaway: "Rules can contradict each other. Then there is no solution.",
    },
  ],
  build(kit, mode) {
    const problem: Problem =
      problems[mode as "q5" | "q8" | "q10"] ?? problems.q5;
    const { rules, wide, high } = problem;
    const [kx, ky] = [4.6 / wide, 4.4 / high];
    const board = kit.group([0, 0, 0]);
    kit.shadow(0, 0, 7, 6.6);
    const solid = (points: Spot[], color: string, opacity = 1) => {
      if (points.length < 3) return null;
      const shape = new THREE.Shape(
        points.map(([x, y]) => new THREE.Vector2(x * kx - 2.3, y * ky - 2.2)),
      );
      const body = new THREE.ExtrudeGeometry(shape, {
        depth: 0.22,
        bevelEnabled: false,
      });
      body.rotateX(-Math.PI / 2);
      return kit.mesh(
        body,
        kit.material(color, { opacity, clearcoat: 1 }),
        [0, 0.05, 0],
        board,
      );
    };
    const left = [0, ...rules.map((_, i) => i + 1)].map((n) =>
      solid(cut(problem, n), "#22C55E"),
    );
    const pieces = rules.map((rule, i) => {
      const other = { ...rule, sign: rule.sign === "≤" ? "≥" : "≤" } as const;
      return solid(
        cut({ rules: [...rules.slice(0, i), other], wide, high }),
        COLORS[i],
      );
    });
    // The cutting lines and the axes lie on top of the sheet.
    const spot = (x: number, y: number): [number, number, number] => [
      x * kx - 2.3,
      0.3,
      2.2 - y * ky,
    ];
    rod(kit, "#334155", 0.03)(spot(0, 0), spot(wide * 1.08, 0));
    rod(kit, "#334155", 0.03)(spot(0, 0), spot(0, high * 1.08));
    kit.label("x", spot(wide * 1.13, 0), { tone: "#334155" });
    kit.label("y", spot(0, high * 1.13), { tone: "#334155" });
    const knives = rules.map(({ a, b, c, name }, i) => {
      const ends: Spot[] = [];
      for (const x of [0, wide]) {
        const y = b ? (c - a * x) / b : NaN;
        if (y >= -1e-9 && y <= high + 1e-9) ends.push([x, y]);
      }
      for (const y of [0, high]) {
        const x = a ? (c - b * y) / a : NaN;
        if (x >= -1e-9 && x <= wide + 1e-9) ends.push([x, y]);
      }
      const [from, to] = [ends[0], ends[ends.length - 1]];
      const place = kit.group([
        ...spot((from[0] + to[0]) / 2, (from[1] + to[1]) / 2),
      ]);
      const tag = kit.label("", [0, 0.25, 0], {
        parent: place,
        tone: COLORS[i],
      });
      const line = rod(kit, "#C0222E", 0.04);
      return (on: boolean) => {
        line(spot(...from), spot(...to), on);
        tag(on ? name : "");
        place.visible = on;
      };
    });
    return ({ v }) => {
      const n = v[mode];
      const whole = Math.min(rules.length, Math.floor(n + 0.02));
      left.forEach((sheet, i) => {
        if (sheet)
          sheet.visible = i === Math.min(rules.length, Math.ceil(n - 0.02));
      });
      pieces.forEach((piece, i) => {
        if (!piece) return;
        const part = Math.min(1, Math.max(0, n - i));
        piece.visible = part > 0.02 && part < 0.99;
        piece.position.set(0, 0.05 + part * part * 2.2, 0);
      });
      knives.forEach((knife, i) =>
        knife(i < Math.max(whole, Math.ceil(n - 0.02))),
      );
    };
  },
};
export default function CutSheet() {
  return <Stage lab={lab} />;
}
