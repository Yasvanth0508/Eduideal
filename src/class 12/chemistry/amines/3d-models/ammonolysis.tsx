"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import { at, HUE, L, NEW, R } from "./bits";

const COLORS = ["#2F6FE0", "#16A34A", "#E98A15", "#8B3FD9"];

/**
 * Shares of 1°, 2°, 3° amine and quaternary salt when every step is equally
 * fast and all R–X is used up. Real rates differ, so this shows the trend only.
 */
function shares(excess: number) {
  const parts = (s: number) => {
    const e = Math.exp(-s);
    const first = [e, s * e, (s * s * e) / 2, (s ** 3 * e) / 6];
    return [...first, 1 - first.reduce((sum, part) => sum + part, 0)];
  };
  const used = (s: number) =>
    parts(s).reduce((sum, part, i) => sum + part * i, 0);
  let low = 0;
  let high = 12;
  for (let i = 0; i < 40; i++) {
    const middle = (low + high) / 2;
    if (used(middle) < 1 / excess) low = middle;
    else high = middle;
  }
  const made = parts(low).slice(1);
  const total = made.reduce((sum, part) => sum + part, 0);
  return made.map((part) => part / total);
}

export const lab = processLab({
  title: "Ammonolysis Step by Step",
  badge: "3.4, 7.1 & 7.2 · ALKYLATION",
  view: { position: [0.3, 3, 9.2], target: [0.1, 2.1, 0] },
  controls: [
    {
      id: "excess",
      label: "NH₃ for each R–X",
      min: 1,
      max: 20,
      step: 1,
      initial: 1,
      modes: ["excess"],
      display: (v) => v.toFixed(0),
    },
  ],
  readouts: (v, mode) =>
    mode === "excess"
      ? shares(v.excess).map((part, i) => [
          ["1° amine", "2° amine", "3° amine", "4° salt"][i],
          `${(part * 100).toFixed(0)} %`,
        ])
      : [
          [
            "Now formed",
            ["Ammonia", "1° amine", "2° amine", "3° amine", "Quaternary salt"][
              Math.round((v.go / 100) * 4)
            ],
          ],
        ],
  modes: [
    reaction({
      id: "steps",
      label: "The four steps",
      final: 4,
      atoms: {
        N: { text: "N", r: 0.42, charge: "    +", at: [at(-0.6, 0)] },
        Hu: { text: "H", r: 0.21, at: [at(-0.6, 1), at(3, 1.55)] },
        Hl: { text: "H", r: 0.21, at: [at(-1.6, 0), at(-1.6, 0), at(3, 0.45)] },
        Hd: {
          text: "H",
          r: 0.21,
          at: [at(-0.6, -1), at(-0.6, -1), at(-0.6, -1), at(3, -0.65)],
        },
        R1: { text: "R", color: R, r: 0.36, at: [at(1.5, 0), at(0.55, 0)] },
        X1: {
          text: "X",
          color: HUE.Br,
          r: 0.34,
          at: [at(2.4, 0), at(3.6, 1.55)],
        },
        R2: {
          text: "R",
          color: R,
          r: 0.36,
          at: [0, at(0.75, 1.5), at(-0.6, 1.15)],
        },
        X2: {
          text: "X",
          color: HUE.Br,
          r: 0.34,
          at: [0, at(1.6, 1.5), at(3.6, 0.45)],
        },
        R3: {
          text: "R",
          color: R,
          r: 0.36,
          at: [0, 0, at(-2.75, 0), at(-1.75, 0)],
        },
        X3: {
          text: "X",
          color: HUE.Br,
          r: 0.34,
          at: [0, 0, at(-3.6, 0), at(3.6, -0.65)],
        },
        R4: {
          text: "R",
          color: R,
          r: 0.36,
          at: [0, 0, 0, at(0.75, -1.45), at(-0.6, -1.15)],
        },
        X4: {
          text: "X",
          color: HUE.Br,
          r: 0.34,
          charge: "    -",
          at: [0, 0, 0, at(1.6, -1.45), at(0.9, -1.1)],
        },
      },
      links: [
        ["N", "Hu", "10"],
        ["N", "Hl", "110"],
        ["N", "Hd", "1110"],
        ["R1", "X1", "10"],
        ["N", "R1", "01", NEW],
        ["Hu", "X1", "01", NEW],
        ["R2", "X2", "010"],
        ["N", "R2", "001", NEW],
        ["Hl", "X2", "001", NEW],
        ["R3", "X3", "0010"],
        ["N", "R3", "0001", NEW],
        ["Hd", "X3", "0001", NEW],
        ["R4", "X4", "00010"],
        ["N", "R4", "00001", NEW],
      ],
      pairs: [
        ["N", [1, 0], "10000"],
        ["N", [0, 1], "01000"],
        ["N", [-1, 0], "00100"],
        ["N", [0, -1], "00010"],
      ],
      steps: [
        {
          f: 0,
          title: "Ammonia meets R–X",
          text: "The lone pair of ammonia points at the alkyl halide. Alcoholic ammonia is used.",
          equation: "R–X + NH₃",
        },
        {
          f: 1,
          title: "Primary amine",
          text: "R joins nitrogen and one hydrogen leaves with the halogen. The new amine still has a lone pair, so it can react again.",
          equation: "R–X + NH₃ → R–NH₂ + HX",
        },
        {
          f: 2,
          title: "Secondary amine",
          text: "A second R–X reacts in the same way.",
          equation: "R–NH₂ + R–X → R₂NH + HX",
        },
        {
          f: 3,
          title: "Tertiary amine",
          text: "The last hydrogen is replaced. One lone pair remains.",
          equation: "R₂NH + R–X → R₃N + HX",
        },
        {
          f: 4,
          title: "Quaternary ammonium salt",
          text: "The tertiary amine gives its lone pair to a fourth R. There is no hydrogen left to lose, so nitrogen stays positive.",
          equation: "R₃N + R–X → R₄N⁺X⁻",
        },
      ],
      labels: [
        ["Hydrogen halide HX", at(3.3, 2.15), [1, 2, 3]],
        ["Next alkyl halide", ["R2", 0.45, 0.6], [1], R],
        ["Next alkyl halide", ["R3", -0.4, 0.65], [2], R],
        ["Next alkyl halide", ["R4", 0.45, 0.62], [3], R],
      ],
      legend: [L.N, L.H, L.R, [HUE.Br, "Halogen X"], L.pair, L.bond],
      takeaway:
        "Order of reactivity: RI > RBr > RCl. The last step, from 3° amine to salt, is also called the Menshutkin reaction.",
    }),
    reaction({
      id: "excess",
      label: "Use excess ammonia",
      final: 1,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Equal amounts give a mixture",
          text: "With one NH₃ for each R–X, the amine already formed keeps reacting. All four products appear.",
          set: { excess: 1 },
        },
        {
          f: 1,
          title: "Plenty of ammonia",
          text: "Now R–X almost always meets NH₃ first. The 1° amine becomes the main product.",
          set: { excess: 15 },
        },
      ],
      legend: ["1° amine", "2° amine", "3° amine", "Quaternary salt"].map(
        (name, i) => [COLORS[i], name],
      ),
      takeaway:
        "Excess ammonia favours the 1° amine. Values assume every step is equally fast, so read them as a trend.",
      view: { position: [0.2, 3.6, 9.2], target: [0, 1.75, 0] },
      extra(kit) {
        const columns = COLORS.map((color, i) => {
          const x = (i - 1.5) * 1.7;
          kit.label(
            ["1° amine", "2° amine", "3° amine", "4° salt"][i],
            [x, 0.1, 0.95],
            { tone: color },
          );
          return gauge(kit, [x, 0.2, 0], 3.3, color, 0.5);
        });
        return ({ v }) =>
          shares(Math.max(1, v.excess)).forEach((part, i) => columns[i](part));
      },
    }),
  ],
});

export default function Ammonolysis() {
  return <Stage lab={lab} about={ABOUT["ammonolysis"]} />;
}
