"use client";

import React from "react";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { morph, type Atom } from "../../electrochemistry/3d-models/reaction";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ATOM } from "../../biomolecules/3d-models/mol";
import { HUE } from "../../electrochemistry/3d-models/reaction";
import { ABOUT } from "./about";
import { board, hill, rule, TONE } from "./parts";

/** Energies in kJ per mole, only an example. */
const LEVEL = { start: 40, peak: 100, end: 30 };
const WIDE = 6.4;
const SCALE = 0.021;
const flat = (list: [number, number][]) =>
  list.map(([x, y]): V3 => [x, y, 0]);
const atoms: Record<string, Atom> = {
  H1: { text: "H", r: 0.19, at: flat([[-0.42, 0.24], [-0.32, 0.3], [0.34, 0.42]]) },
  H2: { text: "H", r: 0.19, at: flat([[-0.42, -0.24], [-0.32, -0.3], [0.34, -0.42]]) },
  I1: { text: "I", r: 0.33, color: HUE.I, at: flat([[0.38, 0.36], [0.3, 0.42], [-0.22, 0.42]]) },
  I2: { text: "I", r: 0.33, color: HUE.I, at: flat([[0.38, -0.36], [0.3, -0.42], [-0.22, -0.42]]) },
};

export const lab: Lab = {
  title: ABOUT["energy-profile"].title,
  badge: "9.2 · REACTION PATHWAY",
  view: { position: [0.2, 3.3, 9.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "path",
      label: "Position on the reaction path",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: ({ path }) => [
    ["Now", path < 25 ? "Reactants" : path < 42 ? "Climbing" : path < 58 ? "Activated complex" : path < 78 ? "Rolling down" : "Products"],
    ["Activation energy Eₐ", `${LEVEL.peak - LEVEL.start} kJ mol⁻¹`],
    ["Energy change ΔH", `${LEVEL.end - LEVEL.start} kJ mol⁻¹`],
  ],
  modes: [
    {
      id: "path",
      label: "H₂ + I₂ → 2HI",
      steps: [
        {
          title: "Reactants",
          text: "H₂ and I₂ come close. Both old bonds are still whole. The molecules stand at the foot of the hill.",
          equation: "H₂ + I₂",
          set: { path: 0 },
        },
        {
          title: "Up the hill",
          text: "The collision gives energy. The old bonds H–H and I–I get longer and weaker. This costs energy.",
          set: { path: 34 },
        },
        {
          title: "The top: activated complex",
          text: "Here old bonds are half broken and new bonds are half formed. This state lives only for an instant and cannot be put in a bottle.",
          equation: "[H₂I₂]‡",
          set: { path: 50 },
        },
        {
          title: "Products",
          text: "Two HI molecules move away. They lie lower than the reactants, so a little energy is given out.",
          equation: "ΔH = 30 − 40 = −10 kJ mol⁻¹",
          set: { path: 100 },
        },
      ],
      legend: [
        [ATOM.H, "Hydrogen"],
        [HUE.I, "Iodine"],
        ["#E9A20B", "Half bond"],
        [TONE.good, "New bond, and Eₐ"],
      ],
      takeaway:
        "Eₐ is measured from the reactants to the top. ΔH is measured from the reactants to the products. The numbers here are only an example.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.6, 3);
    const axes = board(kit, [-WIDE / 2, 0.35, 0], WIDE, 3.6, [
      "Reaction path",
      "Energy",
    ]);
    const track = hill(kit, axes, WIDE, SCALE, "#3B4A5E", LEVEL);
    const low = LEVEL.start * SCALE;
    const high = LEVEL.peak * SCALE;
    const end = LEVEL.end * SCALE;
    rule(kit, "#94A3B8", axes, 0.03)([0, low, 0], [WIDE, low, 0]);
    const up = kit.arrow([0, 0, 0], [0, high - low, 0], TONE.good, 0.045);
    axes.add(up);
    up.position.set(WIDE / 2, low, 0.1);
    kit.label("Eₐ", [WIDE / 2 + 0.4, (low + high) / 2, 0.1], { parent: axes, tone: TONE.good });
    const down = kit.arrow([0, 0, 0], [0, end - low - 0.02, 0], TONE.product, 0.03);
    axes.add(down);
    down.position.set(WIDE - 0.35, low, 0.1);
    kit.label("ΔH", [WIDE - 0.02, low + 0.22, 0.1], { parent: axes, tone: TONE.product });
    kit.label("Reactants", [0.7, low - 0.34, 0.1], { parent: axes, tone: TONE.reactant });
    kit.label("Products", [WIDE - 1.25, end - 0.32, 0.1], { parent: axes, tone: TONE.product });
    const rider = kit.group([0, 0, 0], axes);
    const { update } = morph(
      kit,
      atoms,
      [
        ["H1", "H2", "1.0"],
        ["I1", "I2", "1.0"],
        ["H1", "I1", "0.1", TONE.good],
        ["H2", "I2", "0.1", TONE.good],
      ],
      rider,
    );
    const name = kit.label("", [0, 1.12, 0.2], { parent: rider, tone: "#E9A20B" });
    return ({ t, v }) => {
      const u = (v.path ?? 0) / 100;
      const [x, y] = track.at(u);
      track.roll(u);
      // The molecules float above the ball that marks the energy.
      const edge = Math.min(WIDE - 0.75, Math.max(0.75, x));
      rider.position.set(edge, y + 1.15 + 0.03 * Math.sin(t * 2), 0.35);
      rider.rotation.y = 0.18 * Math.sin(t * 0.7);
      update(Math.min(2, Math.max(0, (u - 0.18) / 0.32)));
      name(u < 0.25 ? "H₂ + I₂" : u < 0.42 ? "Bonds get weaker" : u < 0.58 ? "Activated complex [H₂I₂]‡" : u < 0.78 ? "New bonds form" : "2 HI");
    };
  },
};

export default function EnergyProfile() {
  return <Stage lab={lab} about={ABOUT["energy-profile"]} />;
}
