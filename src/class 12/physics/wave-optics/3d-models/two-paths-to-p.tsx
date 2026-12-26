"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  along,
  beam,
  dashes,
  RAY,
  span,
  tag,
  towards,
  type P,
} from "../../shared/optics";
import { string } from "../../shared/waves";

const MID = 1.75;
const HALF = 0.6;
const LEFT = -3.2;
const RIGHT = 2.7;
const LONG = 0.2;
const D = RIGHT - LEFT;
/** Height of P for a path difference of n wavelengths. */
const height = (n: number) => {
  const a = (n * LONG) / 2;
  return a * Math.sqrt(1 + D ** 2 / (HALF ** 2 - a ** 2));
};
const lab: Lab = {
  title: "Two Paths to One Point",
  badge: "BP − AP = xd/D",
  night: "lagoon",
  view: { position: [0.7, 2.8, 8.7], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Path difference at P",
      min: 0,
      max: 2,
      step: 0.05,
      initial: 0,
      display: (value) => `${num(value, 2)} λ`,
    },
  ],
  readouts: (v) => [
    ["Path difference BP − AP", `${num(v.n, 2)} λ`],
    ["Phase difference", `${num(v.n * 360, 0)}°`],
    ["Brightness at P", `${Math.round(100 * Math.cos(v.n * Math.PI) ** 2)}%`],
  ],
  modes: [
    {
      id: "paths",
      label: "Follow both waves",
      steps: [
        {
          title: "The middle of the screen",
          text: "P lies in the middle. Both paths AP and BP are equally long. The waves arrive in step and the point is bright.",
          equation: "BP − AP = 0 → bright",
          set: { n: 0 },
        },
        {
          title: "Half a wavelength more",
          text: "Move P upwards. Now the lower path is longer by half a wavelength, the red piece BN. Crest meets trough at P: the first dark fringe.",
          equation: "BP − AP = λ/2 → dark",
          set: { n: 0.5 },
        },
        {
          title: "One whole wavelength more",
          text: "The lower wave is late by one full wave. It is in step again: the first bright fringe after the centre.",
          equation: "BP − AP = λ → bright",
          set: { n: 1 },
        },
        {
          title: "One and a half",
          text: "With 1.5 wavelengths crest meets trough again. This is the second dark fringe.",
          equation: "BP − AP = 3λ/2 → dark",
          set: { n: 1.5 },
        },
      ],
      legend: [
        [RAY.cyan, "Wave from A"],
        [RAY.orange, "Wave from B"],
        [RAY.red, "Extra path BN"],
      ],
      takeaway:
        "Whole wavelengths of extra path give light, half ones in between give darkness.",
    },
    {
      id: "triangles",
      label: "Calculate the path",
      steps: [
        {
          title: "Triangle BPF",
          text: "F lies opposite B on the screen. The triangle has the sides D and x + d/2. Pythagoras gives BP.",
          equation: "BP² = D² + (x + d/2)²",
          set: { n: 1.6 },
        },
        {
          title: "Triangle APE",
          text: "E lies opposite A. This triangle has the sides D and x − d/2.",
          equation: "AP² = D² + (x − d/2)²",
          set: { n: 1.6 },
        },
        {
          title: "Take the difference",
          text: "For a far screen the two roots become simple. Almost everything cancels and only one short term is left.",
          equation: "BP − AP = xd/D",
          set: { n: 1.6 },
        },
      ],
      legend: [
        [RAY.orange, "Triangle BPF"],
        [RAY.cyan, "Triangle APE"],
        [RAY.sun, "Height x of the point P"],
      ],
      takeaway: "Path difference = xd/D, as long as D is much larger than d.",
    },
  ],
  build(kit, mode) {
    const math = mode === "triangles";
    const A: P = [LEFT, MID + HALF];
    const B: P = [LEFT, MID - HALF];
    const wall = kit.material("#B79C6C");
    for (const [y, h] of [
      [MID, 2 * HALF - 0.14],
      [MID + HALF + 0.07 + 0.45, 0.9],
      [MID - HALF - 0.07 - 0.45, 0.9],
    ])
      kit.box([0.09, h, 1.2], wall, [LEFT, y, 0]);
    const board = kit.box([0.08, 4.1, 1.5], kit.material("#0F5562"), [
      RIGHT + 0.06,
      2.1,
      0,
    ]);
    board.userData.lift = -2;
    // Fringes painted on the screen as real strips of light.
    for (let i = -8; i <= 8; i++)
      for (let k = -2; k <= 2; k++) {
        const n = i / 4 + (k * 0.25) / 5;
        if (Math.abs(n) > 1.98) continue;
        const y = MID + Math.sign(n) * height(Math.abs(n));
        if (y < 0.1 || y > 4.1) continue;
        const light = Math.cos(n * Math.PI) ** 2;
        const strip = kit.box(
          [
            0.02,
            Math.abs(height(Math.abs(n) + 0.05) - height(Math.abs(n))) * 1.05,
            1.4,
          ],
          new THREE.MeshBasicMaterial({
            color: new THREE.Color("#0B1222").lerp(
              new THREE.Color(RAY.sun),
              light,
            ),
          }),
          [RIGHT + 0.01, y, 0],
        );
        strip.userData.lift = -1.8;
      }
    const waveA = string(kit, RAY.cyan, 0.026);
    const waveB = string(kit, RAY.orange, 0.026);
    const extra = beam(kit, RAY.red, {
      parts: 1,
      radius: 0.04,
      heads: false,
      lift: 0.5,
    });
    const lineA = beam(kit, RAY.cyan, { parts: 1, radius: 0.016 });
    const lineB = beam(kit, RAY.orange, { parts: 1, radius: 0.016 });
    const sideA = dashes(kit, RAY.cyan, { pitch: 0.26 });
    const sideB = dashes(kit, RAY.orange, { pitch: 0.26 });
    const axis = dashes(kit, RAY.normal, { pitch: 0.26 });
    const drop = dashes(kit, RAY.white, { pitch: 0.14 });
    const glow = kit.halo(RAY.sun, 1.2);
    glow.userData.lift = 1;
    const marks = { P: tag(kit, "P", RAY.sun), N: tag(kit, "N", RAY.red) };
    kit.label("A", [LEFT - 0.3, A[1], 0], { tone: RAY.cyan });
    kit.label("B", [LEFT - 0.3, B[1], 0], { tone: RAY.orange });
    if (math) {
      kit.label("E", [RIGHT + 0.4, A[1], 0]);
      kit.label("F", [RIGHT + 0.4, B[1], 0]);
      kit.label("C", [RIGHT + 0.4, MID, 0]);
      kit.label("O", [LEFT - 0.3, MID, 0]);
    }
    const bars = [
      span(kit, RAY.sun),
      span(kit, RAY.white),
      span(kit, RAY.white),
    ];
    const barNames = [tag(kit, "x", RAY.sun), tag(kit, "D"), tag(kit, "d")];
    return ({ t, v, step }) => {
      const end: P = [RIGHT, MID + height(v.n)];
      const longA = Math.hypot(end[0] - A[0], end[1] - A[1]);
      const longB = Math.hypot(end[0] - B[0], end[1] - B[1]);
      const train = (from: P, length: number): V3[] => {
        const way = towards(from, end);
        const side: P = [-way[1], way[0]];
        const count = Math.round(length / 0.028);
        return Array.from({ length: count + 1 }, (_, i) => {
          const s = (length * i) / count;
          const y =
            0.1 *
            Math.min(1, s * 6, (length - s) * 8 + 0.6) *
            Math.cos((s / LONG - t * 0.9) * Math.PI * 2);
          const [px, py] = along(from, way, s);
          return [px + side[0] * y, py + side[1] * y, 0];
        });
      };
      waveA.draw(train(A, longA), !math);
      waveB.draw(train(B, longB), !math);
      lineA([A, end], math);
      lineB([B, end], math);
      const N = along(B, towards(B, end), longB - longA);
      const seen = v.n > 0.04 && (!math || step === 2);
      extra([B, N], seen);
      drop(A, N, seen);
      marks.N([N[0] + 0.12, N[1] - 0.24, 0], seen);
      marks.P([end[0] + 0.42, end[1], 0]);
      glow.position.set(end[0] - 0.03, end[1], 0.1);
      glow.material.opacity = Math.cos(v.n * Math.PI) ** 2;
      glow.visible = glow.material.opacity > 0.03;
      sideB(B, [RIGHT, B[1]], math && step !== 1);
      sideA(A, [RIGHT, A[1]], math && step !== 0);
      axis([LEFT, MID], [RIGHT, MID]);
      const x = RIGHT - 0.32;
      bars[0]([x, MID], [x, end[1]], math);
      barNames[0]([x - 0.24, (MID + end[1]) / 2, 0], math);
      bars[1]([LEFT, 0.42], [RIGHT, 0.42], math);
      barNames[1]([0, 0.2, 0], math);
      bars[2]([LEFT + 0.35, B[1]], [LEFT + 0.35, A[1]], math);
      barNames[2]([LEFT + 0.58, MID + 0.2, 0], math);
    };
  },
};

export default function TwoPathsToP() {
  return <Stage lab={lab} />;
}
