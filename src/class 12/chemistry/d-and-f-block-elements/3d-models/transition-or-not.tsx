"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  blob,
  boxes,
  D_BOX,
  DOWN,
  hund,
  S_BOX,
  SERIES,
  spins,
  UP,
} from "../../inorganic/3d-models/orbitals";
import type { Spin } from "../../inorganic/3d-models/orbitals";
import type { Kit, V3 } from "../../electrochemistry/3d-models/kit";
import { processLab, reaction, stand } from "../../organic/3d-models/shapes";

const none = { final: 2, atoms: {}, links: [] };
const metal = (symbol: string) => SERIES.find(({ x }) => x === symbol)!;

/** One element: 3d and 4s boxes above a metal ball. */
function element(
  kit: Kit,
  symbol: string,
  x: number,
  size: number,
  plan: (spots: { d: V3[]; s: V3[]; away: V3 }) => Spin[],
) {
  const d = boxes(kit, { at: [x, 3.55, 0], size });
  const s = boxes(kit, { at: [x, 2.62, 0], count: 1, size, color: S_BOX });
  const list = plan({
    d: Array.from({ length: 10 }, (_, i) => d(i % 5, i < 5)),
    s: [s(0, true), s(0, false)],
    away: [x + 1.15, 2.2, 0.5],
  });
  blob(kit, symbol, metal(symbol).color, 0.5, [x, 1.35, 0]);
  return spins(kit, list, size / 0.6);
}

const IONS = [
  { x: "Fe", d: 6, good: true, word: "Fe²⁺ · 3d⁶ · yes" },
  { x: "Cu", d: 9, good: true, word: "Cu²⁺ · 3d⁹ · yes" },
  { x: "Zn", d: 10, good: false, word: "Zn²⁺ · 3d¹⁰ · no" },
];

export const lab = processLab({
  title: "Is It a Transition Element?",
  badge: "1.2–1.6 · d ORBITALS",
  view: { position: [0.1, 3.5, 9.8], target: [0, 2.25, 0] },
  modes: [
    reaction({
      ...none,
      id: "ions",
      label: "Transition or not",
      steps: [
        {
          f: 0,
          title: "Look at the d boxes",
          text: "Each box is one orbital. Blue arrows spin up, pink arrows spin down. All three metals are in the d-block.",
        },
        {
          f: 1,
          title: "Form the +2 ion",
          text: "The 4s electrons leave first. Copper has only one 4s electron, so it must also give one 3d electron.",
          equation: "M → M^(2+) + 2e⁻",
        },
        {
          f: 2,
          title: "Is any d box half empty?",
          text: "Fe²⁺ and Cu²⁺ still have unpaired d electrons, so they are transition metals. In Zn²⁺ every d box is full, so zinc is not.",
        },
      ],
      legend: [
        [D_BOX, "3d orbitals"],
        [S_BOX, "4s orbital"],
        [UP, "Spin up"],
        [DOWN, "Spin down"],
      ],
      takeaway:
        "Zn, Cd and Hg are d-block elements but not transition elements, because their d orbitals are always full.",
      extra(kit) {
        const places = [-2.65, 0, 2.65];
        const runs = IONS.map(({ x: symbol, d }, k) => {
          stand(
            kit,
            places[k],
            symbol === "Zn" ? "Zinc" : symbol === "Cu" ? "Copper" : "Iron",
            undefined,
            1.05,
          );
          return element(
            kit,
            symbol,
            places[k],
            0.42,
            ({ d: slots, s, away }) => {
              const { d: before, s: outer } = metal(symbol);
              const leaves = (slot: V3, k: number): Spin["at"] => [
                slot,
                [away[0] - 0.1, away[1] - k * 0.5, away[2]],
                0,
              ];
              return [
                ...hund(before).map(([, up], i) => ({
                  up,
                  at: i < d ? [slots[i]] : leaves(slots[i], 1),
                })),
                ...s.slice(0, outer).map((slot, i) => ({
                  up: i === 0,
                  at: leaves(slot, i),
                })),
              ];
            },
          );
        });
        IONS.forEach(({ word, good }, k) =>
          kit.label(word, [places[k], 0.36, 1], {
            steps: [2],
            tone: good ? "#16A34A" : "#C0222E",
          }),
        );
        return (_, u) => runs.forEach((run) => run(u));
      },
    }),
    reaction({
      ...none,
      final: 1,
      id: "borrow",
      label: "Cr and Cu exceptions",
      steps: [
        {
          f: 0,
          title: "What we expect",
          text: "Going across the series we expect 3d⁴ 4s² for chromium and 3d⁹ 4s² for copper.",
          equation: "Expected: Cr 3d⁴ 4s², Cu 3d⁹ 4s²",
        },
        {
          f: 1,
          title: "One 4s electron moves to 3d",
          text: "The two levels are very close in energy. Moving one electron gives a half-filled or a full d level, which is extra stable.",
          equation: "Actual: Cr 3d⁵ 4s¹, Cu 3d¹⁰ 4s¹",
        },
      ],
      legend: [
        [D_BOX, "3d orbitals"],
        [S_BOX, "4s orbital"],
        [UP, "Spin up"],
        [DOWN, "Spin down"],
      ],
      takeaway:
        "Half-filled d⁵ and full d¹⁰ levels are extra stable. Palladium goes further: 4d¹⁰ 5s⁰.",
      extra(kit) {
        const runs = [
          { symbol: "Cr", x: -1.95, d: 4 },
          { symbol: "Cu", x: 1.95, d: 9 },
        ].map(({ symbol, x, d }) => {
          stand(
            kit,
            x,
            symbol === "Cr" ? "Chromium" : "Copper",
            undefined,
            1.3,
          );
          return element(kit, symbol, x, 0.62, ({ d: slots, s }) => [
            ...hund(d).map(([, up], i) => ({ up, at: [slots[i]] })),
            { up: true, at: [s[0], d === 4 ? slots[4] : s[0]] },
            { up: false, at: [s[1], d === 4 ? 0 : slots[9]] },
            ...(d === 4 ? [{ up: true, at: [0, s[0]] as Spin["at"] }] : []),
          ]);
        });
        kit.label("Half filled", [-1.95, 4.2, 0], {
          steps: [1],
          tone: "#16A34A",
        });
        kit.label("Completely filled", [1.95, 4.2, 0], {
          steps: [1],
          tone: "#16A34A",
        });
        return (_, u) => runs.forEach((run) => run(u));
      },
    }),
  ],
});

export default function TransitionOrNot() {
  return <Stage lab={lab} about={ABOUT["transition-or-not"]} />;
}
