"use client";

import React from "react";
import { num, Stage, vector, type Lab } from "../../../physics/shared/lab";
import { typeset } from "../../shared/plain-text";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, type Vec } from "../../shared/space";
import { layouts } from "../2d-frames/layouts";
import { ijk, line as equation } from "../tex";
import { running } from "./controls";
import { LINE, room, viewOf } from "./room";

const O: Vec = [0, 0, 0];
const LINES: Record<string, { a: Vec; b: Vec; span: [number, number] }> = {
  run4: { a: [1, 2, 3], b: [3, 2, -2], span: [-1.35, 2.4] },
  run5: { a: [2, -1, 4], b: [1, 2, -1], span: [-1.35, 2.6] },
};
const steps = (id: string, a: string, next: string) => [
  {
    title: "Start at A",
    text: `For λ = 0 the point P stands at ${a}. The green arrow r goes from the origin O to P.`,
    equation: "r = a",
    set: { [id]: 0 },
  },
  {
    title: "One step along b",
    text: `For λ = 1 the point P has moved as far as the orange arrow b is long. It stands at ${next}.`,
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
  ["#2563EB", "Given point A"],
  ["#F59E0B", "Direction b"],
  ["#16A34A", "Point P and its position r"],
  ["#C0222E", "Line"],
];
export const lab: Lab = {
  title: "A Point Runs Along a Line",
  badge: "r = a + λ b",
  sky: SKY,
  view: viewOf(layouts.run5.desktop, [-0.2, 1.75, 0], 9),
  ...connect(running),
  modes: [
    {
      id: "run4",
      label: "Question 4",
      view: {
        // Straight at the plane of the origin and the line.
        position: [-6.4, 4.4, 5.9],
        target: [0.3, 1.9, 0.3],
      },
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
    space.axes(3);
    kit.shadow(0, 0, 6, 5);
    const far = [span[0], span[1]].map((t) => space.at(add(a, b, t)));
    const middle = space.at(add(a, b, 0.5));
    vector(kit, "#C0222E", LINE)(middle, far[0]);
    vector(kit, "#C0222E", LINE)(middle, far[1]);
    // The same direction again, from the origin: no arrow hides the line.
    vector(kit, "#D97706", LINE)(space.at(O), space.at(b));
    kit.callout("top", "The line", "#C0222E")(
      far[0],
      far[1],
      typeset(equation(a, b)),
    );
    kit.callout("bottom", "Direction b", "#C2620A")(
      space.at(O),
      space.at(b),
      typeset(`\\vec b = ${ijk(b)}`),
    );
    const now = kit.callout("bottom", "Position of P", "#15803D");
    const start = space.point("#2563EB");
    const run = space.point("#16A34A");
    const reach = vector(kit, "#16A34A", LINE);
    const text = (p: Vec) =>
      `(${p.map((n) => num(n, 1).replace("-", "−")).join(", ")})`;
    return ({ v }) => {
      const p = add(a, b, v[mode]);
      const near = Math.abs(v[mode]) < 0.35;
      start(a, `A ${text(a)}`, [0, near && v[mode] >= 0 ? 0.36 : 0.3, 0]);
      run(p, `P ${text(p)}`, [0, near && v[mode] >= 0 ? -0.34 : 0.34, 0]);
      reach(space.at(O), space.at(p));
      const rounded = p.map((n) => Number(n.toFixed(1))) as Vec;
      now(space.at(O), space.at(p), typeset(`\\vec r = ${ijk(rounded)}`));
    };
  },
};
export default function RunningPoint() {
  return <Stage lab={lab} />;
}
export const Run4 = pictureOf(lab, "run4");
export const Run5 = pictureOf(lab, "run5");
