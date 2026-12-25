"use client";

import React from "react";
import * as THREE from "three";
import {
  fieldLine,
  INK,
  lineOfForce,
  noise,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const R = 1;
/** Drawn permeabilities. Real para- and diamagnets differ from 1 only in the fifth decimal. */
const DRAWN: Record<string, number> = { para: 1.9, dia: 0.35, ferro: 40 };
/** Uniform field with a ball of relative permeability mu. */
const around =
  (mu: number) =>
  (x: number, y: number): [number, number] => {
    const r = Math.hypot(x, y);
    if (r < R) return [1, 0];
    const g = ((mu - 1) / (mu + 2)) * (R / r) ** 3;
    const c = x / r;
    const s = y / r;
    const radial = (1 + 2 * g) * c;
    const turn = -(1 - g) * s;
    return [radial * c - turn * s, radial * s + turn * c];
  };
const slide = {
  id: "b",
  label: "Field on or off",
  min: 0,
  max: 1,
  step: 1,
  initial: 1,
  display: (value: number) => (value > 0.5 ? "On" : "Off"),
};
const line = (
  first: string,
  second: string,
  third: string,
): [string, string][] => [
  ["Susceptibility χ", first],
  ["Relative permeability", second],
  ["Examples", third],
];
const lab: Lab = {
  title: "Three Answers to a Magnetic Field",
  badge: "Para, dia, ferro",
  view: { position: [0.3, 2.9, 8.9], target: [0, 2.05, 0] },
  controls: [slide],
  readouts: (_, mode) =>
    mode === "para"
      ? line(
          "small, positive",
          "slightly more than 1",
          "aluminium, sodium, oxygen",
        )
      : mode === "dia"
        ? line(
            "small, negative",
            "slightly less than 1",
            "water, copper, silicon, gold",
          )
        : line(
            "very large, positive",
            "much more than 1",
            "iron, cobalt, nickel",
          ),
  modes: [
    {
      id: "para",
      label: "Paramagnetic",
      steps: [
        {
          title: "Small magnets in disorder",
          text: "Every atom is a small magnet. Without a field heat turns them in all directions, so the ball is not magnetic.",
          set: { b: 0 },
        },
        {
          title: "Partly in line",
          text: "In a field some of them turn along it. The field lines are pulled in and become denser inside.",
          set: { b: 1 },
        },
        {
          title: "Pulled to the stronger field",
          text: "The ball is weakly attracted by a magnet.",
        },
      ],
      legend: [
        [INK.magnetic, "Field line"],
        [POLE.N, "Atomic magnet"],
      ],
      takeaway:
        "Paramagnetic: weakly attracted, χ small and positive, falls when heated.",
    },
    {
      id: "dia",
      label: "Diamagnetic",
      steps: [
        {
          title: "No magnets at first",
          text: "In each atom the moments of the electrons cancel. There is nothing to turn.",
          set: { b: 0 },
        },
        {
          title: "Moments against the field",
          text: "The field changes the motion of the electrons a little. Each atom gets a small moment opposite to the field, and the lines are pushed out.",
          set: { b: 1 },
        },
        {
          title: "Pushed to the weaker field",
          text: "The ball is weakly repelled by a magnet. A superconductor does this perfectly, with χ = −1.",
        },
      ],
      legend: [
        [INK.magnetic, "Field line"],
        [POLE.S, "Moment made by the field"],
      ],
      takeaway:
        "Diamagnetic: weakly repelled, χ small and negative, does not depend on temperature.",
    },
    {
      id: "ferro",
      label: "Ferromagnetic",
      steps: [
        {
          title: "Domains",
          text: "The atoms hold each other in line inside small regions called domains. The domains point in different directions.",
          set: { b: 0 },
        },
        {
          title: "All together",
          text: "In a field the domains line up. The field lines crowd into the ball and meet its surface almost at right angles.",
          set: { b: 1 },
        },
        {
          title: "Strongly attracted",
          text: "The ball jumps to the strongest part of the field, to a pole.",
        },
      ],
      legend: [
        [INK.magnetic, "Field line"],
        [POLE.N, "Atomic magnet"],
      ],
      takeaway: "Ferromagnetic: strongly attracted, χ very large and positive.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 2.4);
    const stage = kit.group([0, 2.1, 0]);
    const tint = { para: "#CBD5E1", dia: "#C7E3F5", ferro: "#94A3B8" }[mode]!;
    const ball = kit.mesh(
      new THREE.SphereGeometry(R, 36, 24),
      kit.material(tint, { opacity: 0.45 }),
      [0, 0, 0],
      stage,
    );
    ball.renderOrder = 2;
    const mu = DRAWN[mode];
    const bent = kit.group([0, 0, 0], stage);
    for (const y of [0.12, 0.42, 0.74, 1.08, 1.48, 1.85]) {
      for (const side of [1, -1]) {
        const points = fieldLine(
          around(mu),
          [-3.7, y * side],
          (x) => x > 3.7,
          0.05,
          300,
        );
        lineOfForce(kit, points, INK.magnetic, {
          radius: 0.022,
          heads: [0.16, 0.86],
          parent: bent,
        });
      }
    }
    const atoms = Array.from({ length: 29 }, (_, i) => {
      const row = Math.floor(i / 7) - 2;
      const x = ((i % 7) - 3) * 0.29 + (row % 2 ? 0.14 : 0);
      const y = row * 0.34;
      const domain = (x > 0.05 ? 1 : 0) + (y > 0.05 ? 2 : 0);
      const start =
        mode === "ferro"
          ? [2.4, -1.9, -2.7, 1.2][domain]
          : noise(i, 7) * Math.PI * 2 - Math.PI;
      return {
        x,
        y,
        start,
        draw: vector(kit, mode === "dia" ? POLE.S : POLE.N, 0.032, stage),
        order: 0,
      };
    }).filter(({ x, y }) => Math.hypot(x, y) < 0.86);
    const pull = vector(kit, INK.force, 0.08);
    const word = kit.label("", [0, 0.4, 0.8], { tone: INK.force });
    return ({ dt, t, v, step }) => {
      const on = v.b > 0.5;
      bent.visible = on;
      atoms.forEach((atom, i) => {
        const goal = on ? { para: 0.6, dia: 1, ferro: 0.98 }[mode]! : 0;
        atom.order += (goal - atom.order) * Math.min(1, dt * 2.6);
        const jitter = mode === "ferro" ? 0.05 : 0.35 * (1 - atom.order * 0.6);
        const angle =
          mode === "dia"
            ? Math.PI
            : atom.start * (1 - atom.order) +
              Math.sin(t * 2.8 + i * 2.1) * jitter;
        const size = mode === "dia" ? 0.13 * atom.order : 0.14;
        atom.draw(
          [
            atom.x - Math.cos(angle) * size,
            atom.y - Math.sin(angle) * size,
            0.55,
          ],
          [
            atom.x + Math.cos(angle) * size,
            atom.y + Math.sin(angle) * size,
            0.55,
          ],
          size > 0.02,
        );
      });
      const show = step === 2;
      const force = { para: 0.7, dia: -0.7, ferro: 1.7 }[mode]!;
      pull(
        [force > 0 ? 1.15 : -1.15, 0.75, 0.6],
        [force > 0 ? 1.15 + force : -1.15 + force, 0.75, 0.6],
        show,
      );
      word(
        show
          ? {
              para: "Weak pull to the stronger field →",
              dia: "← Weak push to the weaker field",
              ferro: "Strong pull to the stronger field →",
            }[mode]!
          : on
            ? "Field on"
            : "Field off",
      );
    };
  },
};

export default function MaterialResponse() {
  return <Stage lab={lab} />;
}
