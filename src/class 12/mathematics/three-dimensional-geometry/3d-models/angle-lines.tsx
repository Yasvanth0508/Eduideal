"use client";

import React from "react";
import { num, Stage, vector, type Lab } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, angle, unit, type Vec } from "../../shared/space";
import { angles } from "./controls";
import { room } from "./room";

const O: Vec = [0, 0, 0];
export const lab: Lab = {
  title: "Angle Between Two Lines",
  badge: "cos θ = |b₁ · b₂| / (|b₁| |b₂|)",
  sky: SKY,
  view: { position: [4.4, 3.4, 7.4], target: [0, 1.85, 0] },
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
      vector(kit, color, 0.055),
      vector(kit, color, 0.055),
    ];
    const [one, two] = [make("#C0222E"), make("#2563EB")];
    const names = ["#C0222E", "#2563EB"].map((color, i) => {
      const place = kit.group();
      kit.label(["b₁", "b₂"][i], [0, 0, 0], { parent: place, tone: color });
      return place;
    });
    const fan = space.fan("#7C3AED", 0.6);
    const right = space.fan("#16A34A", 0.6);
    return ({ v }) => {
      const n = v[mode];
      const [b1, b2]: Vec[] =
        mode === "searchP"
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
        names[i].position.set(...space.at(add(O, u, 1.2)));
      });
      const exact = mode === "searchP" && Math.abs(wide - 90) < 0.25;
      const open = mode === "searchP" ? 1 : Math.max(0.02, n);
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
