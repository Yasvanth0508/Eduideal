"use client";

import React from "react";
import { num, rod, Stage, vector, type Lab } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, type Vec } from "../../shared/space";
import { running } from "./controls";
import { room } from "./room";

const O: Vec = [0, 0, 0];
const LINES: Record<string, { a: Vec; b: Vec; span: [number, number] }> = {
  run4: { a: [1, 2, 3], b: [3, 2, -2], span: [-1.6, 1.8] },
  run5: { a: [2, -1, 4], b: [1, 2, -1], span: [-2, 3] },
};
const steps = (id: string, a: string, next: string) => [
  {
    title: "Start at A",
    text: `For λ = 0 the point P stands at ${a}. The blue arrow a goes from the origin to A.`,
    equation: "r = a",
    set: { [id]: 0 },
  },
  {
    title: "One step along b",
    text: `For λ = 1 the point P has moved by the whole arrow b. It stands at ${next}.`,
    equation: "r = a + b",
    set: { [id]: 1 },
  },
  {
    title: "The other way",
    text: "A negative λ moves P to the other side. So all real numbers together give the whole line.",
    equation: "r = a + λ b",
    set: { [id]: -1 },
  },
];
const legend: [string, string][] = [
  ["#2563EB", "Position vector a"],
  ["#F59E0B", "Direction b"],
  ["#16A34A", "Point P"],
  ["#C0222E", "Line"],
];
export const lab: Lab = {
  title: "A Point Runs Along a Line",
  badge: "r = a + λ b",
  sky: SKY,
  view: { position: [5.4, 3.6, 7.2], target: [0.2, 1.7, 0] },
  ...connect(running),
  modes: [
    {
      id: "run4",
      label: "Question 4",
      view: { position: [7.4, 3.4, 4], target: [0.2, 1.7, 0] },
      steps: steps("run4", "(1, 2, 3)", "(4, 4, 1)"),
      legend,
      takeaway: "One point and one direction fix a line.",
    },
    {
      id: "run5",
      label: "Question 5",
      steps: steps("run5", "(2, −1, 4)", "(3, 1, 3)"),
      legend,
      takeaway: "One point and one direction fix a line.",
    },
  ],
  build(kit, mode) {
    const { a, b, span } = LINES[mode] ?? LINES.run4;
    const k = 0.36;
    const space = room(kit, k, [-0.5, 1, -0.6]);
    space.axes(5.6);
    kit.shadow(0, 0, 6, 5);
    rod(
      kit,
      "#C0222E",
      0.035,
    )(space.at(add(a, b, span[0] - 0.15)), space.at(add(a, b, span[1] + 0.15)));
    vector(kit, "#2563EB", 0.05)(space.at(O), space.at(a));
    kit.label("a", space.at(add(O, a, 0.55)), { tone: "#2563EB" });
    vector(kit, "#F59E0B", 0.065)(space.at(a), space.at(add(a, b)));
    kit.label("b", space.at(add(a, b, 0.5)), { tone: "#D97706" });
    space.point("#2563EB")(a, "A", [-0.22, 0.24, 0]);
    const run = space.point("#16A34A");
    const [reach] = [vector(kit, "#16A34A", 0.035)];
    const feet = [0, 1, 2].map(() => rod(kit, "#94A3B8", 0.014));
    return ({ v }) => {
      const p = add(a, b, v[mode]);
      run(
        p,
        `P (${p.map((n) => num(n, 1).replace("-", "−")).join(", ")})`,
        [0.2, 0.42, 0],
      );
      reach(space.at(O), space.at(p));
      const way: Vec[] = [O, [p[0], 0, 0], [p[0], p[1], 0], p];
      feet.forEach((line, i) => line(space.at(way[i]), space.at(way[i + 1])));
    };
  },
};
export default function RunningPoint() {
  return <Stage lab={lab} />;
}
export const Run4 = pictureOf(lab, "run4");
export const Run5 = pictureOf(lab, "run5");
