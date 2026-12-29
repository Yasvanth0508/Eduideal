"use client";

import React from "react";
import { ABOUT } from "./about";
import {
  COLORS,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import {
  Stage,
  type Lab,
  type Mode,
} from "../../electrochemistry/3d-models/stage";
import {
  HUE,
  morph,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM } from "../../biomolecules/3d-models/mol";
import { cycle, gauge, swarm, TONE } from "./parts";

const NEED = 100;
type Outcome = "react" | "weak" | "wrong";

/** OH⁻ meeting CH₃Cl. Only the side away from chlorine leads to a product. */
function attack(kit: Kit, at: V3, scale: number, outcome: Outcome) {
  const group = kit.group(at);
  group.scale.setScalar(scale);
  const ok = outcome === "react";
  const hydrogens = (x: number): V3[] => [
    [x, 0.92, 0.1],
    [x, -0.5, 0.8],
    [x, -0.5, -0.8],
  ];
  const sets = [-0.36, ok ? 0 : -0.36, ok ? 0.36 : -0.36].map(hydrogens);
  const path: Record<Outcome, V3[]> = {
    react: [
      [-3, 0, 0],
      [-1.55, 0, 0],
      [-1.25, 0, 0],
    ],
    weak: [
      [-3, 0, 0],
      [-1.75, 0, 0],
      [-3, 0, 0],
    ],
    wrong: [
      [3.4, 0, 0],
      [2.45, 0, 0],
      [3.4, 0.5, 0],
    ],
  };
  const atoms: Record<string, Atom> = {
    C: { text: "C", r: 0.36, at: [[0, 0, 0]] },
    Cl: {
      text: "Cl",
      r: 0.42,
      charge: ok ? "  -" : undefined,
      at: [
        [1.35, 0, 0],
        ok ? [1.6, 0, 0] : [1.35, 0, 0],
        ok ? [3.1, 0, 0] : [1.35, 0, 0],
      ],
    },
    O: {
      text: "OH",
      charge: ok ? "-- " : "-",
      r: 0.38,
      color: ATOM.O,
      at: path[outcome],
    },
    H1: { text: "H", r: 0.2, at: sets.map((set) => set[0]) },
    H2: { text: "H", r: 0.2, at: sets.map((set) => set[1]) },
    H3: { text: "H", r: 0.2, at: sets.map((set) => set[2]) },
  };
  const { update } = morph(
    kit,
    atoms,
    [
      ["C", "Cl", ok ? "1.0" : "1"],
      ["O", "C", ok ? "0.1" : "0", TONE.good],
      ["C", "H1", "1"],
      ["C", "H2", "1"],
      ["C", "H3", "1"],
    ],
    group,
  );
  return { group, update };
}

const legend: Mode["legend"] = [
  [ATOM.C, "Carbon"],
  [ATOM.H, "Hydrogen"],
  [HUE.Cl, "Chlorine"],
  [ATOM.O, "Hydroxide OH⁻"],
];
const equation = "CH₃Cl + OH⁻ → CH₃OH + Cl⁻";
const energyModes = ["energy", "complete"];
const sideModes = ["orientation", "complete"];

export const lab: Lab = {
  title: "Collision Theory",
  badge: "9.7–9.9 · EFFECTIVE COLLISIONS",
  view: { position: [0.2, 3.2, 10.4], target: [0.1, 1.85, 0] },
  controls: [
    {
      id: "number",
      label: "Molecules in the jar",
      min: 10,
      max: 36,
      step: 2,
      initial: 12,
      modes: ["frequency"],
      display: (v) => v.toFixed(0),
    },
    {
      id: "temp",
      label: "Temperature",
      unit: "K",
      min: 300,
      max: 900,
      step: 50,
      initial: 300,
      modes: ["frequency"],
    },
    {
      id: "energy",
      label: "Collision energy",
      unit: "kJ mol⁻¹",
      min: 40,
      max: 160,
      step: 5,
      initial: 60,
      modes: energyModes,
    },
    {
      id: "side",
      label: "OH⁻ comes from",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: sideModes,
      display: (v) => (v > 0.5 ? "Chlorine side" : "Opposite side"),
    },
  ],
  readouts: (v, mode) => {
    const energy = v.energy >= NEED;
    const side = v.side < 0.5;
    if (mode === "frequency")
      return [
        [
          "Collisions compared with 12 at 300 K",
          `${((v.number / 12) ** 2 * Math.sqrt(v.temp / 300)).toFixed(1)} ×`,
        ],
      ];
    if (mode === "energy")
      return [
        ["Threshold energy", `${NEED} kJ mol⁻¹`],
        ["Result", energy ? "CH₃OH forms" : "No product"],
      ];
    if (mode === "orientation")
      return [
        ["Energy", "Enough"],
        ["Result", side ? "CH₃OH forms" : "Repelled · no product"],
      ];
    if (mode === "complete")
      return [
        ["Energy", energy ? "Enough" : "Too low"],
        ["Orientation", side ? "Suitable" : "Unsuitable"],
        ["Result", energy && side ? "Effective collision" : "No product"],
      ];
    if (mode === "effective")
      return [
        ["A", "Low energy · no product"],
        ["B", "Enough energy and right side"],
      ];
    return [["Model", "Molecules as hard spheres"]];
  },
  modes: [
    {
      id: "intro",
      label: "Theory",
      steps: [
        {
          title: "Molecules as hard spheres",
          text: "Collision theory treats molecules as hard balls that move and strike each other.",
        },
        {
          title: "Many collisions, few products",
          text: "Grey flashes show collisions that fail. Green flashes show effective collisions, where red product forms.",
        },
        {
          title: "What makes a collision effective",
          text: "The molecules must have the threshold energy and must meet with a suitable orientation.",
        },
      ],
      legend: [
        [TONE.reactant, "Reactant A"],
        [TONE.other, "Reactant B"],
        [TONE.product, "Product"],
        [TONE.good, "Effective collision"],
      ],
      takeaway:
        "No collision, no reaction. But not every collision is effective.",
    },
    {
      id: "frequency",
      label: "Frequency",
      steps: [
        {
          title: "Count the collisions",
          text: "The display shows collisions per second in this small jar. This number per unit volume is the collision frequency Z.",
          set: { number: 12, temp: 300 },
        },
        {
          title: "Add more molecules",
          text: "In a crowded jar the molecules meet far more often.",
          set: { number: 30, temp: 300 },
        },
        {
          title: "Raise the temperature",
          text: "Faster molecules also collide more often, but the effect is smaller than you might expect.",
          equation: "Speed ∝ √T",
          set: { number: 30, temp: 900 },
        },
      ],
      legend: [
        [TONE.reactant, "Molecule"],
        ["#FFFFFF", "Collision"],
      ],
      takeaway:
        "Collision frequency Z is the number of collisions per second per unit volume of the reaction mixture.",
    },
    {
      id: "effective",
      label: "A or B",
      steps: [
        {
          title: "Two collisions compared",
          text: "The same reactants meet in A and B. Only B gives a product.",
          equation,
        },
        {
          title: "A · Ineffective",
          text: "OH⁻ arrives slowly. It cannot reach the threshold energy and moves away again.",
          view: { position: [-2.3, 2.9, 7.6], target: [-2.3, 1.5, 0] },
        },
        {
          title: "B · Effective",
          text: "OH⁻ arrives with enough energy from the side opposite to chlorine. A new C–O bond forms and Cl⁻ leaves.",
          view: { position: [2.3, 2.9, 7.6], target: [2.3, 1.5, 0] },
        },
      ],
      legend,
      takeaway: "Only collisions that form products count as effective.",
    },
    {
      id: "energy",
      label: "Energy barrier",
      steps: [
        {
          title: "Below the threshold",
          text: "The orientation is right but the energy is too low. OH⁻ comes near and turns back.",
          set: { energy: 60, side: 0 },
        },
        {
          title: "Above the threshold",
          text: "Now the energy passes the red line. The C–Cl bond breaks as the C–O bond forms.",
          equation,
          set: { energy: 130, side: 0 },
        },
      ],
      legend: [...legend, [TONE.energy, "Collision energy"]],
      takeaway:
        "Below the threshold energy there is no effective collision, however often the molecules meet.",
    },
    {
      id: "orientation",
      label: "Orientation",
      steps: [
        {
          title: "From the chlorine side",
          text: "Chlorine carries a small negative charge and repels OH⁻. No product forms, even with enough energy.",
          equation: "Cᵟ⁺–Clᵟ⁻ ← OH⁻",
          set: { side: 1 },
        },
        {
          title: "From the opposite side",
          text: "Carbon carries a small positive charge and attracts OH⁻. This approach works.",
          set: { side: 0 },
        },
        {
          title: "The molecule turns inside out",
          text: "While OH⁻ joins and Cl⁻ leaves, the three hydrogen atoms flip over like an umbrella.",
          equation,
          set: { side: 0 },
          view: { position: [2.4, 3.4, 8.6], target: [0.35, 1.9, 0] },
        },
      ],
      legend,
      takeaway: "Proper orientation is as necessary as energy.",
    },
    {
      id: "complete",
      label: "Both together",
      steps: [
        {
          title: "Right side, too little energy",
          text: "The energy lamp stays grey. OH⁻ bounces back.",
          set: { energy: 60, side: 0 },
        },
        {
          title: "Enough energy, wrong side",
          text: "The orientation lamp stays grey. Chlorine repels OH⁻.",
          set: { energy: 130, side: 1 },
        },
        {
          title: "Both conditions met",
          text: "Both lamps are green and methanol forms. Rate therefore depends on collisions, energy and orientation.",
          equation: "Rate = P Z_AB e^(−Eₐ/RT)",
          set: { energy: 130, side: 0 },
        },
      ],
      legend: [...legend, [TONE.good, "Condition met"]],
      takeaway:
        "P is the probability (steric) factor, Z_AB the collision frequency and e^(−Eₐ/RT) the share with enough energy.",
    },
  ],
  build(kit, mode) {
    if (mode === "intro" || mode === "frequency") {
      const counting = mode === "frequency";
      const x = counting ? -1.4 : 0;
      kit.beaker([x, 0, 0], 1.95, 3.4, "#EAF2FA", 0.02);
      const jar = swarm(
        kit,
        [x, 0, 0],
        1.85,
        3.2,
        Array.from({ length: counting ? 36 : 20 }, (_, i) =>
          !counting && i % 2 ? TONE.other : TONE.reactant,
        ),
        counting ? 0.17 : 0.2,
      );
      const meter = counting ? kit.meter([2.7, 1.9, 0]) : null;
      if (counting)
        kit.label("Collisions per second", [2.7, 2.62, 0], {
          tone: COLORS.brand,
        });
      let hits = 0;
      let rate = 0;
      let window = 0;
      let windowHits = 0;
      const changed = new Set<number>();
      return ({ dt, v }) => {
        if (counting)
          jar.items.forEach(({ ball }, i) => {
            ball.visible = i < Math.round(v.number);
          });
        jar.move(
          dt,
          counting ? 1.25 * Math.sqrt(v.temp / 300) : 1.3,
          (a, b, place) => {
            if (counting) {
              windowHits++;
              jar.spark(place, "#ffffff");
              return;
            }
            if (a % 2 === b % 2 || changed.has(a) || changed.has(b)) return;
            const works = ++hits % 6 === 0;
            jar.spark(place, works ? "#22C55E" : "#94A3B8");
            if (!works) return;
            for (const i of [a, b]) {
              changed.add(i);
              jar.items[i].paint(TONE.product);
            }
            if (changed.size > 13) {
              changed.clear();
              jar.items.forEach(({ paint }, i) =>
                paint(i % 2 ? TONE.other : TONE.reactant),
              );
            }
          },
        );
        window += dt;
        if (window > 1) {
          const seen = windowHits / window;
          rate = rate ? rate * 0.4 + seen * 0.6 : seen;
          window = windowHits = 0;
        }
        meter?.set(rate ? rate.toFixed(0) : "…");
      };
    }

    if (mode === "effective") {
      const scenes = [
        attack(kit, [-2.35, 1.85, 0], 0.66, "weak"),
        attack(kit, [2.35, 1.85, 0], 0.66, "react"),
      ];
      [-2.45, 2.35].forEach((x, i) => {
        kit.shadow(x, 0, 4.6, 2.2);
        kit.cylinder(1.9, 0.12, kit.material(i ? "#DCFCE7" : "#E2E8F0"), [
          x,
          0.07,
          0,
        ]);
        kit.label(i ? "B · Effective" : "A · Ineffective", [x, 0.42, 1.7], {
          tone: i ? TONE.good : TONE.bad,
        });
      });
      return ({ t }) => {
        const u = cycle(t, 4.2, 1.4) * 2;
        scenes.forEach(({ update }) => update(u));
      };
    }

    const both = mode === "complete";
    const showEnergy = mode !== "orientation";
    const at: V3 = [showEnergy ? -0.9 : 0, 2.05, 0];
    const size = showEnergy ? 0.92 : 1.05;
    const scenes = {
      react: attack(kit, at, size, "react"),
      weak: attack(kit, at, size, "weak"),
      wrong: attack(kit, at, size, "wrong"),
    };
    kit.shadow(at[0], 0, 7, 2.4);
    kit.label("δ⁺", [at[0], at[1] + 0.62, 0.3], { steps: both ? [] : [0, 1] });
    kit.label("δ⁻", [at[0] + 1.35 * size, at[1] + 0.68, 0.3], {
      steps: both ? [] : [0, 1],
    });
    const fill = showEnergy
      ? gauge(kit, [3.7, 0.15, 0], 3.3, TONE.energy, 0.28)
      : null;
    if (showEnergy) {
      const line = 0.18 + (NEED / 160) * 3.3;
      kit.cylinder(0.48, 0.05, kit.material(TONE.product), [3.7, line, 0]);
      kit.label("Threshold", [3.7, line, 0.9], { tone: TONE.product });
    }
    const lamps = both
      ? ["Energy", "Orientation"].map((name, i) => {
          const x = at[0] - 1.1 + i * 2.2;
          const material = kit.material("#CBD5E1");
          kit.cylinder(0.3, 0.14, kit.metal("#64748B"), [x, 0.08, 1.2]);
          kit.cylinder(0.24, 0.12, material, [x, 0.19, 1.2]);
          kit.label(name, [x, 0.55, 1.2]);
          return material;
        })
      : [];
    return ({ t, v }) => {
      const energy = mode === "orientation" || v.energy > NEED - 1;
      const side = mode === "energy" || v.side < 0.5;
      const outcome: Outcome = !side ? "wrong" : energy ? "react" : "weak";
      const u = cycle(t, 4.2, outcome === "react" ? 1.5 : 0.4) * 2;
      for (const name of ["react", "weak", "wrong"] as const) {
        scenes[name].group.visible = name === outcome;
        scenes[name].update(u);
      }
      fill?.(v.energy / 160);
      [energy, side].forEach((met, i) =>
        lamps[i]?.color.set(met ? "#22C55E" : "#CBD5E1"),
      );
    };
  },
};

export default function CollisionTheory() {
  return <Stage lab={lab} about={ABOUT["collision-theory"]} />;
}
