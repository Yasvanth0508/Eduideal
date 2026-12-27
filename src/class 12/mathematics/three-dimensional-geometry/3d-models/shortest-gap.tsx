"use client";

import React from "react";
import {
  num,
  rod,
  Stage,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { typeset } from "../../shared/plain-text";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, less, size, type Vec } from "../../shared/space";
import { layouts } from "../2d-frames/layouts";
import { line as equation } from "../tex";
import { ends, gaps, PAIRS } from "./controls";
import { LINE, room, viewOf } from "./room";

const VIEWS = {
  gap12: {
    k: 0.62,
    move: [-1.3, 1.5, -0.8],
    spans: [-0.6, 3, -0.4, 2],
    corner: [2.5, 0.6, 0.6] as V3,
  },
  gapM4: {
    k: 0.26,
    move: [0.2, 1.7, -0.3],
    spans: [-1.6, 2.2, -0.8, 2.2],
    corner: [-2.7, 1.1, 0] as V3,
  },
} as const;
const steps = (id: string, cross: string, answer: string) => [
  {
    title: "Two skew lines",
    text: "The lines do not meet and they are not parallel. P is on line 1 and Q is on line 2. The green rod is one way from line to line.",
    set: { [id]: 0 },
  },
  {
    title: "Move P and Q",
    text: "The rod gets shorter and shorter, until it stands at right angles to both lines.",
    equation: "PQ ⊥ b₁ and PQ ⊥ b₂",
    set: { [id]: 0.6 },
  },
  {
    title: "The shortest distance",
    text: "Now the rod has the direction of b₁ × b₂. No other way is shorter.",
    equation: `b₁ × b₂ = ${cross},  d = ${answer}`,
    set: { [id]: 1 },
  },
];
const legend: [string, string][] = [
  ["#C0222E", "Line 1"],
  ["#2563EB", "Line 2"],
  ["#16A34A", "Way PQ"],
];
export const lab: Lab = {
  title: "Shortest Distance of Two Lines",
  badge: "d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|",
  sky: SKY,
  view: viewOf(layouts.gap12.desktop, [-0.5, 1.8, -0.4], 9),
  ...connect(gaps),
  modes: [
    {
      id: "gap12",
      label: "Exercise 11.2, question 12",
      steps: steps("gap12", "(−3, 0, 3)", "3√2/2"),
      legend,
      takeaway: "The shortest way is at right angles to both lines.",
    },
    {
      id: "gapM4",
      label: "Miscellaneous, question 4",
      view: viewOf(layouts.gapM4.desktop, [0, 1.9, 0], 10.4),
      steps: steps("gapM4", "(8, 8, 4)", "9"),
      legend,
      takeaway: "The shortest way is at right angles to both lines.",
    },
  ],
  build(kit, mode) {
    const id = mode === "gapM4" ? "gapM4" : "gap12";
    const { a1, b1, a2, b2 } = PAIRS[id];
    const { k, move, spans, corner } = VIEWS[id];
    const space = room(kit, k, [...move]);
    space.corner(corner);
    kit.shadow(0, 0, 6, 5);
    const line = (a: Vec, b: Vec, from: number, to: number, color: string) => {
      const [start, end] = [space.at(add(a, b, from)), space.at(add(a, b, to))];
      rod(kit, color, LINE)(start, end);
      return [start, end] as const;
    };
    kit.callout(
      "top",
      "Line 1",
      "#C0222E",
    )(
      ...line(a1, b1, spans[0], spans[1], "#C0222E"),
      typeset(equation(a1, b1)),
    );
    kit.callout(
      "bottom",
      "Line 2",
      "#2563EB",
    )(
      ...line(a2, b2, spans[2], spans[3], "#2563EB"),
      typeset(equation(a2, b2, "\\mu")),
    );
    const middle = kit.group();
    const label = kit.label("", [0, 0, 0], { parent: middle, tone: "#16A34A" });
    const [p3, q3] = [space.point("#C0222E"), space.point("#2563EB")];
    const way = rod(kit, "#16A34A", LINE);
    // Small square at each end when the way is shortest.
    const marks = [0, 1, 2, 3].map(() => rod(kit, "#F59E0B", 0.022));
    return ({ v }) => {
      const share = v[mode];
      const [p, q] = ends(PAIRS[id], share);
      p3(p, "P", [-0.2, 0.22, 0]);
      q3(q, "Q", [-0.2, 0.22, 0]);
      way(space.at(p), space.at(q));
      const gap = less(q, p);
      const d = size(gap);
      middle.position.set(...space.at(add(p, gap, 0.5)));
      label(`PQ = ${num(d)}`);
      const done = share > 0.985;
      const s = 0.2 / k;
      [
        { from: p, along: b1, sign: 1 },
        { from: q, along: b2, sign: -1 },
      ].forEach(({ from, along, sign }, i) => {
        const u = add([0, 0, 0], along, s / size(along));
        const w = add([0, 0, 0], gap, (sign * s) / d);
        const corner = add(add(from, u), w);
        marks[2 * i](space.at(add(from, u)), space.at(corner), done);
        marks[2 * i + 1](space.at(add(from, w)), space.at(corner), done);
      });
    };
  },
};
export default function ShortestGap() {
  return <Stage lab={lab} />;
}
export const Gap12 = pictureOf(lab, "gap12");
export const GapM4 = pictureOf(lab, "gapM4");
