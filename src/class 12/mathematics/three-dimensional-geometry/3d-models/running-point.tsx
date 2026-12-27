"use client";

import React from "react";
import { num, rod, Stage, vector, type Lab } from "../../../physics/shared/lab";
import { typeset } from "../../shared/callouts";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, type Vec } from "../../shared/space";
import { ijk, line as equation } from "../tex";
import { running } from "./controls";
import { LINE, room } from "./room";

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
  view: { position: [6.6, 4.1, 8.8], target: [0.2, 1.75, 0] },
  ...connect(running),
  modes: [
    {
      id: "run4",
      label: "Question 4",
      view: { position: [9, 3.8, 4.9], target: [0.2, 1.75, 0] },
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
    const far = [span[0] - 0.15, span[1] + 0.15].map((t) =>
      space.at(add(a, b, t)),
    );
    rod(kit, "#C0222E", LINE * 0.8)(far[0], far[1]);
    vector(kit, "#2563EB", LINE)(space.at(O), space.at(a));
    vector(kit, "#F59E0B", LINE)(space.at(a), space.at(add(a, b)));
    kit.callout("top left", "Line", "#C0222E")(
      far[0],
      far[1],
      typeset(equation(a, b)),
    );
    kit.callout("top right", "Direction", "#D97706")(
      space.at(a),
      space.at(add(a, b)),
      typeset(`\\vec b = ${ijk(b)}`),
    );
    kit.callout("left", "Position of A", "#2563EB")(
      space.at(O),
      space.at(a),
      typeset(`\\vec a = ${ijk(a)}`),
    );
    const now = kit.callout("right", "Position of P now", "#16A34A");
    space.point("#2563EB")(a, "A", [-0.22, 0.24, 0]);
    const run = space.point("#16A34A");
    const reach = vector(kit, "#16A34A", LINE);
    const feet = [0, 1, 2].map(() => rod(kit, "#94A3B8", 0.014));
    return ({ v }) => {
      const p = add(a, b, v[mode]);
      run(
        p,
        `P (${p.map((n) => num(n, 1).replace("-", "−")).join(", ")})`,
        [0.2, 0.42, 0],
      );
      reach(space.at(O), space.at(p));
      const rounded = p.map((n) => Number(n.toFixed(1))) as Vec;
      now(space.at(O), space.at(p), typeset(`\\vec r = ${ijk(rounded)}`));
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
