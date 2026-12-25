"use client";

import React from "react";
import * as THREE from "three";
import {
  charge,
  fieldLine,
  INK,
  lineOfForce,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import { barMagnet, poleField } from "../../shared/magnets";

const A = 0.85;
const field = poleField(A);
type Line = { points: V3[]; closed: boolean };
/** Counts how often a line leaves (+1) and enters (−1) a round bubble. */
const crossings = ({ points }: Line, x: number, y: number, r: number) => {
  let out = 0;
  let into = 0;
  const marks: { at: V3; out: boolean }[] = [];
  let before = Math.hypot(points[0][0] - x, points[0][1] - y) < r;
  for (let k = 1; k < points.length; k++) {
    const now = Math.hypot(points[k][0] - x, points[k][1] - y) < r;
    if (now !== before) {
      if (now) into += 1;
      else out += 1;
      marks.push({ at: points[k], out: !now });
    }
    before = now;
  }
  return { out, into, marks };
};
const legend: [string, string][] = [
  [INK.positive, "Line that leaves the bubble"],
  ["#16A34A", "Line that enters the bubble"],
  [INK.magnetic, "Field line"],
];

const lab: Lab = {
  title: "The Bubble That Always Counts Zero",
  badge: "∮ B · dS = 0",
  view: { position: [0.4, 3.1, 8.9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "x",
      label: "Move the bubble left and right",
      min: -2.6,
      max: 2.6,
      step: 0.1,
      initial: 0.9,
    },
    {
      id: "y",
      label: "Move the bubble up and down",
      min: -1.1,
      max: 1.1,
      step: 0.1,
      initial: 0,
    },
    {
      id: "r",
      label: "Size of the bubble",
      min: 0.5,
      max: 1.6,
      step: 0.1,
      initial: 0.7,
    },
  ],
  modes: [
    {
      id: "magnet",
      label: "Magnet",
      steps: [
        {
          title: "A closed surface",
          text: "The bubble encloses only the north pole. Many lines leave it through the front.",
          set: { x: 0.95, y: 0, r: 0.7 },
        },
        {
          title: "Count all of them",
          text: "The lines come back into the bubble through the magnet itself. Out and in are equal, so the net flux is zero.",
          equation: "φ = ∮ B · dS = 0",
        },
        {
          title: "Around the whole magnet",
          text: "Again every line that goes out comes in somewhere else.",
          set: { x: 0, r: 1.6 },
        },
        {
          title: "In empty space",
          text: "Lines simply pass through. Try any place and any size: the sum stays zero.",
          set: { x: 2.2, y: 0.8, r: 0.6 },
        },
      ],
      legend,
      takeaway:
        "The magnetic flux through any closed surface is zero, because single poles do not exist.",
    },
    {
      id: "charge",
      label: "Compare: a charge",
      steps: [
        {
          title: "Electric field lines start here",
          text: "A single positive charge sits in the bubble. All its lines go out and none comes in.",
          equation: "∮ E · dS = q / ε₀",
          set: { x: 0, y: 0, r: 0.9 },
        },
        {
          title: "Without the charge",
          text: "Move the bubble away. Now the count is zero for the electric field too.",
          set: { x: 2, y: 0.5, r: 0.7 },
        },
      ],
      legend: [
        [INK.positive, "Line that leaves the bubble"],
        ["#16A34A", "Line that enters the bubble"],
        [INK.field, "Electric field line"],
      ],
      takeaway:
        "Electric charges can be alone. Magnetic poles cannot. That is the difference between the two laws of Gauss.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    const stage = kit.group([0, 2.1, 0]);
    const lines: Line[] = [];
    if (mode === "magnet") {
      barMagnet(kit, [0, 0, 0], [2, 0.5, 0.5], stage);
      for (const degrees of [15, 38, 62, 88, 118]) {
        for (const side of [1, -1]) {
          const angle = (degrees * Math.PI) / 180;
          const outer = fieldLine(
            field,
            [A + Math.cos(angle) * 0.14, side * Math.sin(angle) * 0.14],
            (x, y) =>
              Math.hypot(x + A, y) < 0.13 ||
              Math.abs(x) > 3.9 ||
              Math.abs(y) > 1.95,
            0.04,
            900,
          );
          const [endX, endY] = outer[outer.length - 1];
          const complete = Math.hypot(endX + A, endY) < 0.2;
          // Lines that leave the picture come back on the other side.
          const back = complete
            ? []
            : outer.map(([x, y]): V3 => [-x, y, 0]).reverse();
          const last = (complete ? outer : back)[
            (complete ? outer : back).length - 1
          ];
          const inside: V3[] = Array.from({ length: 40 }, (_, k) => {
            const f = (k + 1) / 41;
            const lane = side * Math.min(0.2, 0.03 + degrees * 0.0014);
            const ease = Math.min(1, Math.min(f, 1 - f) * 8);
            return [
              last[0] + (outer[0][0] - last[0]) * f,
              last[1] * (1 - f) * (1 - ease) +
                outer[0][1] * f * (1 - ease) +
                lane * ease,
              0,
            ];
          });
          lineOfForce(kit, outer, INK.magnetic, {
            radius: 0.02,
            heads: [0.4],
            parent: stage,
          });
          if (!complete)
            lineOfForce(kit, back, INK.magnetic, {
              radius: 0.02,
              heads: [0.6],
              parent: stage,
            });
          lines.push({
            points: [...outer, ...back, ...inside, outer[0]],
            closed: true,
          });
        }
      }
    } else {
      const ball = charge(kit, 0.28, stage);
      ball.set(1);
      for (let k = 0; k < 14; k++) {
        const angle = (k * Math.PI) / 7 + 0.1;
        const points: V3[] = Array.from({ length: 50 }, (_, i) => [
          Math.cos(angle) * (0.28 + i * 0.075),
          Math.sin(angle) * (0.28 + i * 0.075),
          0,
        ]).filter((p): p is V3 => Math.abs(p[1]) < 1.95) as V3[];
        lineOfForce(kit, points, INK.field, {
          radius: 0.02,
          heads: [0.45],
          parent: stage,
        });
        lines.push({ points, closed: false });
      }
    }
    const bubble = kit.mesh(
      new THREE.SphereGeometry(1, 36, 24),
      kit.material("#A5B4FC", { opacity: 0.32 }),
      [0, 0, 0.2],
      stage,
    );
    bubble.renderOrder = 5;
    const marks = Array.from({ length: 34 }, () => ({
      out: kit.ion("", INK.positive, 0.075, stage),
      into: kit.ion("", "#16A34A", 0.075, stage),
    }));
    // Keep the marks in front of the lines although they lie in the same plane.
    marks.forEach(({ out, into }) => {
      out.children[0].userData.lift = into.children[0].userData.lift = 2;
    });
    const words = kit.label("", [0, 4.1, 0], { tone: INK.voltage });
    return ({ v }) => {
      bubble.position.set(v.x, v.y, 0.1);
      bubble.scale.setScalar(v.r);
      let out = 0;
      let into = 0;
      let used = 0;
      marks.forEach((mark) => {
        mark.out.visible = mark.into.visible = false;
      });
      lines.forEach((line) => {
        const count = crossings(line, v.x, v.y, v.r);
        out += count.out;
        into += count.into;
        for (const spot of count.marks) {
          const mark = marks[used++];
          if (!mark) break;
          const ball = spot.out ? mark.out : mark.into;
          ball.visible = true;
          ball.position.set(spot.at[0], spot.at[1], 0.1);
        }
      });
      // A line of a charge begins inside the bubble, so it is counted only once.
      words(`out ${out} − in ${into} = ${out - into}`);
    };
  },
};

export default function GaussBubble() {
  return <Stage lab={lab} />;
}
