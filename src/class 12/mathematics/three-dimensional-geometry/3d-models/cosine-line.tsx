"use client";

import React from "react";
import { rod, Stage, vector, type Lab } from "../../../physics/shared/lab";
import { typeset } from "../../shared/plain-text";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { add, unit, type Vec } from "../../shared/space";
import { layouts } from "../2d-frames/layouts";
import { ijk, line } from "../tex";
import { cosines } from "./controls";
import { LINE, room, viewOf } from "./room";

const O: Vec = [0, 0, 0];
const AXES: [Vec, string][] = [
  [[1, 0, 0], "#DC2626"],
  [[0, 1, 0], "#16A34A"],
  [[0, 0, 1], "#2563EB"],
];
const LINES: Record<string, { d: Vec; names: string[] }> = {
  threeAngles: {
    d: [0, -Math.SQRT1_2, Math.SQRT1_2],
    names: ["α = 90°", "β = 135°", "γ = 45°"],
  },
  equalAngles: { d: [1, 1, 1], names: ["α", "α", "α"] },
  fromRatios: { d: [-18, 12, -4], names: ["α", "β", "γ"] },
};
export const lab: Lab = {
  title: "Angles with the Three Axes",
  badge: "l = cos α,  m = cos β,  n = cos γ",
  sky: SKY,
  view: viewOf(layouts.threeAngles.desktop, [0, 1.95, 0], 10),
  ...connect(cosines),
  modes: [
    {
      id: "threeAngles",
      label: "90°, 135°, 45°",
      steps: [
        {
          title: "Three angles",
          text: "A line in space makes one angle with each axis. Here the angles are 90°, 135° and 45°.",
          equation: "l, m, n = 0, −1/√2, 1/√2",
          set: { threeAngles: 1 },
        },
        {
          title: "The squares add up to 1",
          text: "This is always true. Use it to check your answer.",
          equation: "l² + m² + n² = 1",
          set: { threeAngles: 1 },
        },
      ],
      legend: [
        ["#7C3AED", "Line"],
        ["#DC2626", "Angle α with x"],
        ["#16A34A", "Angle β with y"],
        ["#2563EB", "Angle γ with z"],
      ],
      takeaway:
        "Direction cosines are the cosines of the angles with the axes.",
    },
    {
      id: "equalAngles",
      label: "Equal angles",
      view: viewOf(layouts.equalAngles.desktop, [0, 2.1, 0], 10),
      steps: [
        {
          title: "Diagonal of a cube",
          text: "The long diagonal of a cube makes the same angle with all three axes.",
          equation: "3 cos²α = 1, cos α = 1/√3",
          set: { equalAngles: 1 },
        },
      ],
      legend: [
        ["#7C3AED", "Line"],
        ["#94A3B8", "Cube"],
      ],
      takeaway: "Equal angles with the axes: 54.7° each.",
    },
    {
      id: "fromRatios",
      label: "Ratios −18, 12, −4",
      view: viewOf(layouts.fromRatios.desktop, [0, 1.95, 0], 10),
      steps: [
        {
          title: "Walk along the axes",
          text: "Go 18 back along x, 12 along y and 4 down along z. The arrow has the length 22.",
          equation: "√(324 + 144 + 16) = 22",
          set: { fromRatios: 1 },
        },
        {
          title: "Divide by the length",
          text: "The direction cosines are the ratios divided by 22.",
          equation: "−9/11, 6/11, −2/11",
          set: { fromRatios: 1 },
        },
      ],
      legend: [
        ["#7C3AED", "Vector"],
        ["#F59E0B", "Way along the axes"],
      ],
      takeaway: "Direction cosine = direction ratio ÷ length.",
    },
  ],
  build(kit, mode) {
    const { d, names } = LINES[mode] ?? LINES.threeAngles;
    const ratios = mode === "fromRatios";
    const k = ratios ? 0.15 : 1.75;
    const space = room(kit, k, [ratios ? -0.9 : 0, 1.8, ratios ? 1.2 : -0.3]);
    const long = ratios ? 11 : 1.25;
    space.axes(long);
    kit.shadow(0, 0, 5, 4);
    const end = ratios ? d : add(O, unit(d), 1.35);
    const arrow = vector(kit, "#7C3AED", LINE);
    arrow(space.at(O), space.at(end));
    if (mode === "threeAngles")
      rod(kit, "#7C3AED", LINE)(space.at(O), space.at(add(O, unit(d), -0.9)));
    const box = kit.callout("top", ratios ? "Vector" : "Line", "#7C3AED");
    const whole: Vec = mode === "threeAngles" ? [0, -1, 1] : d;
    box(
      space.at(O),
      space.at(end),
      typeset(ratios ? `\\vec v = ${ijk(d)}` : line(O, whole)),
    );
    if (mode === "equalAngles") {
      const c = 0.78;
      const corner = (i: number): Vec => [
        i & 1 ? c : 0,
        i & 2 ? c : 0,
        i & 4 ? c : 0,
      ];
      for (let i = 0; i < 8; i++)
        for (const bit of [1, 2, 4])
          if (!(i & bit))
            rod(
              kit,
              "#94A3B8",
              0.018,
            )(space.at(corner(i)), space.at(corner(i | bit)));
    }
    if (ratios) {
      const way: Vec[] = [O, [-18, 0, 0], [-18, 12, 0], d];
      ["18 back", "12 right", "4 down"].forEach((text, i) => {
        rod(kit, "#F59E0B", 0.03)(space.at(way[i]), space.at(way[i + 1]));
        kit.label(text, space.at(add(add(O, way[i], 0.5), way[i + 1], 0.5)), {
          tone: "#D97706",
        });
      });
    }
    if (ratios) {
      const legs = [18, 12, 4];
      return ({ v }) => {
        // The arrow ends where the walk along the axes has come to.
        let left = Math.max(0.02, v[mode]) * 34;
        const [x, y, z] = legs.map((leg) => {
          const part = Math.min(leg, left);
          left -= part;
          return part;
        });
        arrow(space.at(O), space.at([-x, y, -z]));
      };
    }
    const fans = AXES.map(([, color], i) =>
      space.fan(color, 0.52 * (1 - i * 0.16)),
    );
    return ({ v }) => {
      fans.forEach((fan, i) => {
        // The angles open one after the other, as in the 2D frame.
        const open = Math.min(1, Math.max(0.002, v[mode] * 3 - i));
        fan(O, AXES[i][0], d, open, open > 0.9 ? names[i] : "");
      });
    };
  },
};
export default function CosineLine() {
  return <Stage lab={lab} />;
}
export const ThreeAngles = pictureOf(lab, "threeAngles");
export const EqualAngles = pictureOf(lab, "equalAngles");
export const FromRatios = pictureOf(lab, "fromRatios");
