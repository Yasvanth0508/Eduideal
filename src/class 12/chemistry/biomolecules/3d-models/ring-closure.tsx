"use client";

import React from "react";
import { ABOUT } from "./about";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab, type Step } from "../../organic/3d-models/stage";
import {
  ATOM,
  SIX,
  FIVE,
  add,
  atom,
  bond,
  grow,
  halo,
  mix,
  smooth,
} from "./mol";

const Y = 2.1;
const SIZE = 1.15;

function steps(kind: "alpha" | "beta" | "fructose"): Step[] {
  const fructose = kind === "fructose";
  const anomeric = fructose ? "C-2" : "C-1";
  return [
    {
      title: "Start with the open chain",
      text: fructose
        ? "Fructose has a ketone at C-2 and an OH on C-5. Look at how close the two ends can come."
        : "Glucose has an aldehyde at C-1 and an OH on C-5. Look at how close the two ends can come.",
      set: { close: 0 },
    },
    {
      title: "The C-5 oxygen attacks",
      text: `The oxygen of the C-5 OH reaches ${anomeric}. The C=O double bond opens to make room for the new bond.`,
      set: { close: 45 },
    },
    {
      title: fructose ? "A five-membered ring" : "A six-membered ring",
      text: fructose
        ? "Four carbons and one oxygen form a furanose ring, named after furan. The old C=O oxygen is now an OH."
        : "Five carbons and one oxygen form a pyranose ring, named after pyran. The old C=O oxygen is now an OH.",
      set: { close: 100 },
    },
    {
      title: `${anomeric} is the anomeric carbon`,
      text:
        kind === "alpha"
          ? "The new OH points down, on the opposite side to CH₂OH. This is the α form. Switch to β and only this group changes."
          : kind === "beta"
            ? "The new OH points up, on the same side as CH₂OH. This is the β form. Switch to α and only this group changes."
            : "The new OH at C-2 points up, on the same side as the C-6 CH₂OH. This is β-D-fructofuranose, the form found in sucrose.",
      set: { close: 100 },
    },
    {
      title: "The ring can open again",
      text: fructose
        ? "In water the rings and the open chain exist in equilibrium."
        : "In water the α and β rings change into each other through the open chain. About one third is α and two thirds is β. Only a trace is open, so glucose fails Schiff’s test.",
      set: { close: 15 },
    },
  ];
}
const legend: [string, string][] = [
  [ATOM.C, "Carbon"],
  [ATOM.O, "Oxygen or OH"],
  ["#FFC93C", "Anomeric carbon"],
];

export const lab: Lab = {
  title: "How Glucose Closes into a Ring",
  badge: "2.11 – 2.16 · ANOMERS",
  view: { position: [1.4, 5.3, 8.2], target: [0.2, 2.05, 0] },
  controls: [
    {
      id: "close",
      label: "Ring closing",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: (v, mode) => [
    [
      "Form",
      v.close < 60
        ? "Open chain"
        : mode === "fructose"
          ? "β-D-fructofuranose"
          : `${mode === "alpha" ? "α" : "β"}-D-glucopyranose`,
    ],
    ["Free carbonyl", v.close < 60 ? "Yes" : "No"],
  ],
  modes: [
    {
      id: "alpha",
      label: "α-Glucose",
      steps: steps("alpha"),
      legend,
      takeaway:
        "α: OH on C-1 points down. The small H atoms on the ring are left out to keep it clear.",
    },
    {
      id: "beta",
      label: "β-Glucose",
      steps: steps("beta"),
      legend,
      takeaway:
        "β: OH on C-1 points up. α and β glucose are anomers: they differ only at C-1.",
    },
    {
      id: "fructose",
      label: "β-Fructose",
      steps: steps("fructose"),
      legend,
      takeaway:
        "Glucose usually closes to a six-membered ring. In sucrose, fructose has a five-membered ring.",
    },
  ],
  build(kit, mode) {
    const fructose = mode === "fructose";
    const up = mode !== "alpha";
    const shape = fructose ? FIVE : SIX;
    const last = shape.length - 1;
    const at = (p: V3): V3 => [p[0] * SIZE, Y, p[2] * SIZE];
    const closed = shape.map(at);
    // Open form: the carbonyl carbon swings outwards and the C-5 oxygen turns away.
    const open = closed.map((p) => [...p] as V3);
    open[0] = fructose ? [1.85, Y + 0.1, 0.72] : [1.72, Y + 0.1, 1.2];
    open[last] = fructose ? [-0.75, Y + 0.1, -1.45] : [0.15, Y + 0.1, -1.95];

    const first = fructose ? 2 : 1;
    const ring = shape.map((_, i) =>
      i === last ? null : atom(kit, `C${first + i}`, undefined, 0.2),
    );
    const ringO = atom(kit, "O", undefined, 0.2);
    const ringOH = atom(kit, "OH", undefined, 0.22);
    const links = shape.map((_, i) =>
      bond(kit, undefined, i === last ? COLORS.brand : "#7B8796", 0.08),
    );

    const arms = fructose
      ? [
          { on: 1, up: true, text: "OH" },
          { on: 2, up: false, text: "OH" },
          { on: 3, up: true, text: "CH₂OH" },
        ]
      : [
          { on: 1, up: false, text: "OH" },
          { on: 2, up: true, text: "OH" },
          { on: 3, up: false, text: "OH" },
          { on: 4, up: true, text: "CH₂OH" },
        ];
    arms.forEach((arm) => {
      const end = add(closed[arm.on], [0, arm.up ? 0.82 : -0.82, 0]);
      atom(kit, arm.text).position.set(...end);
      bond(kit).set(closed[arm.on], end);
    });

    const carbonyl = atom(kit, "O", undefined, 0.22);
    const hydroxyl = atom(kit, "OH", undefined, 0.23, COLORS.brand);
    const stick = bond(kit);
    // The fourth group on the anomeric carbon: H for glucose, CH₂OH (C-1) for fructose.
    const fourth = atom(kit, fructose ? "CH₂OH" : "H");
    const fourthStick = bond(kit);
    const mark = halo(kit, 0.4);
    kit.shadow(0, 0, 4, 2.6);

    kit.label(
      fructose ? "Ketone" : "Aldehyde",
      fructose ? [3.5, Y + 0.75, 0.9] : [3.4, Y + 0.7, 1.4],
      { steps: [0], tone: COLORS.brand },
    );
    kit.label(
      "OH of C-5",
      fructose ? [-1.7, Y + 0.7, -1.9] : [0.2, Y + 0.95, -2.1],
      { steps: [0, 1] },
    );
    kit.label(
      `${fructose ? "C-2" : "C-1"} · anomeric carbon`,
      [2.75, Y + 0.05, -0.1],
      { steps: [2, 3], tone: "#FFC93C" },
    );
    kit.label(
      up ? "OH up: β" : "OH down: α",
      [closed[0][0] + 0.95, Y + (up ? 1.0 : -0.95), closed[0][2]],
      { steps: [3], tone: COLORS.brand },
    );

    return ({ t, v, step }) => {
      const u = smooth(v.close / 100);
      const points = closed.map((p, i) => mix(open[i], p, u));
      points[last][1] += Math.sin(u * Math.PI) * 0.12;
      ring.forEach((ball, i) => ball?.position.set(...points[i]));
      const joined = u > 0.72;
      ringO.position.set(...points[last]);
      ringOH.position.set(...points[last]);
      ringO.visible = joined;
      ringOH.visible = !joined;
      points.forEach((p, i) =>
        links[i].set(p, points[(i + 1) % points.length], i !== last || joined),
      );

      const c = points[0];
      const away: V3 = fructose ? [0.72, 0.1, 0.5] : [0.75, 0.12, 0.42];
      const oxygen = add(c, mix(away, [0, up ? 0.82 : -0.82, 0], u));
      carbonyl.position.set(...oxygen);
      hydroxyl.position.set(...oxygen);
      grow(carbonyl, joined ? 0 : 1);
      grow(hydroxyl, joined ? 1 : 0);
      stick.set(c, oxygen, true, !joined);
      const other = add(
        c,
        mix(
          fructose ? [0.35, -0.3, -0.85] : [0.1, 0.05, 0.72],
          [0, up ? -0.76 : 0.6, 0],
          u,
        ),
      );
      fourth.position.set(...other);
      fourthStick.set(c, other);
      mark(c, step >= 1, t);
    };
  },
};

export default function RingClosure() {
  return <Stage lab={lab} about={ABOUT["ring-closure"]} />;
}
