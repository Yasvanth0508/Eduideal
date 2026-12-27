"use client";

import React from "react";
import { num, Stage, vector, type Lab } from "../../../physics/shared/lab";
import { typeset } from "../../shared/callouts";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, angle, unit, type Vec } from "../../shared/space";
import { ijk, LINES_10 } from "../tex";
import { angles } from "./controls";
import { LINE, room } from "./room";

const O: Vec = [0, 0, 0];
export const lab: Lab = {
  title: "Angle Between Two Lines",
  badge: "cos θ = |b₁ · b₂| / (|b₁| |b₂|)",
  sky: SKY,
  view: { position: [5.3, 3.75, 8.9], target: [0, 1.85, 0] },
  ...connect(angles),
  modes: [
    {
      id: "angle8a",
      label: "Question 8 (i)",
      steps: [
        {
          title: "Only the directions count",
          text: "Move both lines until they start at one point. Their directions do not change, so the angle does not change either.",
          equation: "b₁ = (3, 2, 6), b₂ = (1, 2, 2)",
          set: { angle8a: 1 },
        },
        {
          title: "Turn the model",
          text: "Drag the model until you look straight at the violet fan. Then you see the true angle.",
          equation: "cos θ = 19/21, θ = 25.2°",
          set: { angle8a: 1 },
        },
      ],
      legend: [
        ["#C0222E", "Direction b₁"],
        ["#2563EB", "Direction b₂"],
        ["#7C3AED", "Angle θ"],
      ],
      takeaway:
        "The angle between two lines is the angle between their directions.",
    },
    {
      id: "searchP",
      label: "Question 10, find p",
      steps: [
        {
          title: "p turns both lines",
          text: "The number p stands in both directions. Move the slider and watch the angle.",
          equation: "b₁ = (−3, 2p/7, 2), b₂ = (−3p/7, 1, −5)",
          set: { searchP: 2 },
        },
        {
          title: "The right angle",
          text: "At p = 70/11 the sum of the products is zero. The lines are at right angles.",
          equation: "11p/7 = 10",
          set: { searchP: 6.36 },
        },
      ],
      legend: [
        ["#C0222E", "Line 1"],
        ["#2563EB", "Line 2"],
        ["#16A34A", "90°"],
      ],
      takeaway: "Perpendicular lines: a₁a₂ + b₁b₂ + c₁c₂ = 0.",
    },
  ],
  build(kit, mode) {
    const space = room(kit, 1.75, [0, 1.85, 0]);
    space.axes(1);
    kit.shadow(0, 0, 5, 4);
    const make = (color: string) => [
      vector(kit, color, LINE),
      vector(kit, color, LINE),
    ];
    const [one, two] = [make("#C0222E"), make("#2563EB")];
    const search = mode === "searchP";
    // Each box stands on the side of its line, so the arrows do not cross.
    const corners = ["top left", "top right"] as const;
    const boxes = [0, 1].map((i) =>
      kit.callout(
        corners[search ? 1 - i : i],
        search ? `Line ${i + 1}` : `Direction of line ${i + 1}`,
        ["#C0222E", "#2563EB"][i],
      ),
    );
    const fan = space.fan("#7C3AED", 0.6);
    const right = space.fan("#16A34A", 0.6);
    return ({ v }) => {
      const n = v[mode];
      const [b1, b2]: Vec[] = search
        ? [
            [-3, (2 * n) / 7, 2],
            [(-3 * n) / 7, 1, -5],
          ]
        : [
            [3, 2, 6],
            [1, 2, 2],
          ];
      const wide = angle(b1, b2);
      [one, two].forEach((pair, i) => {
        const u = unit([b1, b2][i]);
        pair[0](space.at(O), space.at(add(O, u, 1.05)));
        pair[1](space.at(O), space.at(add(O, u, -0.85)));
        boxes[i](
          space.at(add(O, u, -0.85)),
          space.at(add(O, u, 1.05)),
          typeset(
            search ? LINES_10[i] : `\\vec b_${i + 1} = ${ijk([b1, b2][i])}`,
          ),
        );
      });
      const exact = search && Math.abs(wide - 90) < 0.25;
      const open = search ? 1 : Math.max(0.02, n);
      const text = exact ? "90°" : `${num(wide * open, 1)}°`;
      fan(O, b1, b2, exact ? 0.001 : open, exact ? "" : text);
      right(O, b1, b2, exact ? 1 : 0.001, exact ? text : "");
    };
  },
};
export default function AngleLines() {
  return <Stage lab={lab} />;
}
export const Angle8a = pictureOf(lab, "angle8a");
export const SearchP = pictureOf(lab, "searchP");
