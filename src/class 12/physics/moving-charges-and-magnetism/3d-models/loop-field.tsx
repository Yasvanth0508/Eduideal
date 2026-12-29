"use client";

import React from "react";
import * as THREE from "three";
import {
  fieldLine,
  flow,
  INK,
  lineOfForce,
  num,
  plot,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { coilField } from "../../shared/magnets";

const MU = 4e-7 * Math.PI;
/** Field in µT on the axis: loop of 10 cm radius. */
const onAxis = (i: number, x: number) =>
  ((MU * i * 0.01) / (2 * (0.01 + (x / 100) ** 2) ** 1.5)) * 1e6;

const lab: Lab = {
  title: "Inside and Outside a Current Loop",
  badge: "B = μ₀Ia² / 2(a² + r²)^(3/2)",
  view: { position: [2.4, 3.4, 8.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: -8,
      max: 8,
      step: 1,
      initial: 5,
      modes: ["centre"],
    },
    {
      id: "n",
      label: "Number of turns",
      min: 1,
      max: 6,
      step: 1,
      initial: 1,
      modes: ["centre"],
    },
    {
      id: "x",
      label: "Distance r along the axis",
      unit: "cm",
      min: -20,
      max: 20,
      step: 1,
      initial: 0,
      modes: ["axis"],
    },
  ],
  readouts: (v, mode) =>
    mode === "centre"
      ? [
          ["Radius", "10 cm"],
          [
            "Field at the centre μ₀NI / 2r",
            `${num(Math.abs(v.n * onAxis(v.i, 0)), 1)} µT`,
          ],
          [
            "Seen from the right",
            v.i > 0
              ? "current anticlockwise, field towards you"
              : v.i < 0
                ? "current clockwise, field away from you"
                : "no field",
          ],
        ]
      : [
          ["Field at the centre", `${num(onAxis(5, 0), 1)} µT`],
          ["Field at P", `${num(onAxis(5, v.x), 1)} µT`],
        ],
  modes: [
    {
      id: "centre",
      label: "At the centre",
      steps: [
        {
          title: "Every element at the same distance",
          text: "Each small piece of the loop is at the distance r from the centre and at right angles to it.",
          equation: "dB = (μ₀/4π) I dl / r²",
          set: { i: 5, n: 1 },
        },
        {
          title: "All pieces agree",
          text: "They all give a field in the same direction, along the axis. Add up the whole length 2πr.",
          equation: "B = μ₀I / 2r",
        },
        {
          title: "Closed field lines",
          text: "At the centre the line is straight. Near the wire the lines are small rings.",
        },
        {
          title: "More turns",
          text: "Every new turn adds its own share.",
          equation: "B = μ₀NI / 2r",
          set: { n: 5 },
        },
        {
          title: "Reverse the current",
          text: "The whole field turns round.",
          set: { i: -5, n: 1 },
        },
      ],
      legend: [
        [INK.current, "Current in the loop"],
        [INK.magnetic, "Magnetic field"],
      ],
      takeaway:
        "A current loop acts like a thin magnet with one north face and one south face.",
    },
    {
      id: "axis",
      label: "Along the axis",
      steps: [
        {
          title: "Two opposite elements",
          text: "The top and the bottom of the loop give the thin arrows at P. They lean to opposite sides.",
          set: { x: 10 },
        },
        {
          title: "Sideways parts cancel",
          text: "The parts dB cosφ across the axis are equal and opposite. Only the parts dB sinφ along the axis add up.",
          equation: "B = Σ dB sinφ",
        },
        {
          title: "Far away",
          text: "The distance grows and the arrows turn sideways, so the field drops quickly.",
          set: { x: 20 },
        },
        {
          title: "Back to the centre",
          text: "At r = 0 the formula becomes the simple one.",
          equation: "B = μ₀I / 2a",
          set: { x: 0 },
        },
      ],
      legend: [
        [INK.current, "Current in the loop"],
        [INK.gold, "Field of one element"],
        [INK.magnetic, "Total field"],
      ],
      takeaway:
        "The field on the axis is largest at the centre and equal on both sides.",
    },
  ],
  build(kit, mode) {
    const axisMode = mode === "axis";
    const C: V3 = [axisMode ? -2 : 0, 2.1, 0];
    kit.shadow(C[0], 0, 6.5, 3);
    const stage = kit.group(C);
    const R = 1.05;
    const rings = Array.from({ length: axisMode ? 1 : 6 }, () => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(R, 0.06, 9, 56),
        kit.metal(INK.copper),
        [0, 0, 0],
        stage,
      );
      ring.rotation.y = Math.PI / 2;
      return ring;
    });
    // Current turns the way a right hand curls round +x.
    const path = new THREE.CatmullRomCurve3(
      Array.from({ length: 24 }, (_, k) => {
        const angle = (k * Math.PI) / 12;
        return new THREE.Vector3(0, Math.cos(angle) * R, Math.sin(angle) * R);
      }),
      true,
    );
    const run = flow(
      kit,
      path,
      14,
      () => kit.ion("+", INK.current, 0.12, stage),
      0.001,
    );
    if (!axisMode) {
      const field = coilField([0], R, 28);
      const ahead = kit.group([0, 0, 0], stage);
      const back = kit.group([0, 0, 0], stage);
      for (const [group, sign] of [
        [ahead, 1],
        [back, -1],
      ] as const) {
        const turned = (x: number, y: number): [number, number] => {
          const [bx, by] = field(x, y);
          return [bx * sign, by * sign];
        };
        for (const y of [0.3, 0.58, 0.8]) {
          for (const side of [1, -1]) {
            let left = false;
            const line = fieldLine(
              turned,
              [0, y * side],
              (px, py) => {
                if (Math.hypot(px, py - y * side) > 0.3) left = true;
                return (
                  (left && Math.hypot(px, py - y * side) < 0.06) ||
                  Math.abs(px) > 3.4 ||
                  Math.abs(py) > 2.05
                );
              },
              0.05,
              900,
            );
            lineOfForce(kit, line, INK.magnetic, {
              radius: 0.02,
              heads: [0.12, 0.5],
              parent: group,
            });
            const [endX, endY] = line[line.length - 1];
            if (Math.hypot(endX, endY - y * side) > 0.1)
              lineOfForce(
                kit,
                line.map(([px, py]): V3 => [-px, py, 0]).reverse(),
                INK.magnetic,
                { radius: 0.02, heads: [0.85], parent: group },
              );
          }
        }
        lineOfForce(
          kit,
          Array.from({ length: 31 }, (_, k): V3 => [
            sign * (-3.3 + k * 0.22),
            0,
            0,
          ]),
          INK.magnetic,
          { radius: 0.035, heads: [0.35, 0.75], parent: group },
        );
      }
      kit.label("Straight at the centre", [0, 0.35, 0.3], {
        parent: stage,
        tone: INK.magnetic,
        steps: [2],
      });
      return ({ dt, v }) => {
        const n = Math.round(v.n);
        rings.forEach((ring, k) => {
          ring.visible = k < n;
          ring.position.x = (k - (n - 1) / 2) * 0.13;
        });
        run(dt, v.i * 0.022, Math.abs(v.i) > 0.3);
        ahead.visible = v.i > 0.3;
        back.visible = v.i < -0.3;
      };
    }
    const axis = kit.cylinder(
      0.014,
      4.4,
      kit.material("#94A3B8"),
      [0, 0, 0],
      stage,
    );
    axis.rotation.z = Math.PI / 2;
    const point = kit.ion("P", "#16A34A", 0.17, stage);
    const thin = [1, -1].map((side) => ({
      side,
      draw: vector(kit, INK.gold, 0.035, stage),
      sight: vector(kit, "#CBD5E1", 0.012, stage),
    }));
    const total = vector(kit, INK.magnetic, 0.07, stage);
    const graph = plot(
      kit,
      [1, 0.75, 0],
      2.9,
      2.6,
      ["Place on the axis (cm)", "Field (µT)"],
      [-20, 20],
      [0, 36],
    );
    graph.curve(INK.magnetic, 0.05)((x) => onAxis(5, x));
    const dot = graph.dot("#16A34A", 0.15);
    return ({ dt, v }) => {
      run(dt, 0.09);
      const x = v.x * 0.105;
      point.position.set(x, 0, 0);
      const far = Math.hypot(x, R);
      const size = 0.95 / (0.4 + (far / R) ** 2 * 0.6);
      thin.forEach(({ side, draw, sight }) => {
        sight([0, side * R, 0], [x, 0, 0]);
        // dB is perpendicular to the line from the element to P.
        draw(
          [x, 0, 0.12],
          [x + (R / far) * size, (side * x * size) / far, 0.12],
        );
      });
      total(
        [x, -0.42, 0.2],
        [x + (onAxis(5, v.x) / onAxis(5, 0)) * 1.6, -0.42, 0.2],
      );
      dot(v.x, onAxis(5, v.x));
    };
  },
};

export default function LoopField() {
  return <Stage lab={lab} />;
}
