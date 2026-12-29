"use client";

import React from "react";
import { ABOUT } from "./about";
import {
  noise,
  smooth,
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
  pace,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM } from "../../biomolecules/3d-models/mol";
import { board, cycle, gauge, hill, rule, swarm, TONE } from "./parts";

/** Illustrative energies in kJ mol⁻¹. */
const REACTANTS = 40;
const THRESHOLD = 120;
const PRODUCTS = 25;
const LEVELS = { start: REACTANTS, peak: THRESHOLD, end: PRODUCTS };
const SCALE = 0.021;

type Outcome = "react" | "weak" | "turned";
/** H₂ and I₂ meeting: they react, bounce for lack of energy, or meet end-on. */
function meeting(kit: Kit, at: V3, scale: number, outcome: Outcome) {
  const group = kit.group(at);
  group.scale.setScalar(scale);
  const flat = outcome === "turned";
  const h = (x: number, side: number): V3 =>
    flat ? [x + side * 0.24, 0, 0] : [x, side * 0.24, 0];
  const near = outcome === "react" ? 0.34 : flat ? 0.62 : 0.6;
  const atoms: Record<string, Atom> = {
    H1: { text: "H", r: 0.22, at: [h(-1.9, 1), h(-near, 1), h(-1.9, 1)] },
    H2: { text: "H", r: 0.22, at: [h(-1.9, -1), h(-near, -1), h(-1.9, -1)] },
    I1: {
      text: "I",
      r: 0.42,
      at: [
        [1.5, 0.44, 0],
        [0.42, 0.44, 0],
        [1.5, 0.44, 0],
      ],
    },
    I2: {
      text: "I",
      r: 0.42,
      at: [
        [1.5, -0.44, 0],
        [0.42, -0.44, 0],
        [1.5, -0.44, 0],
      ],
    },
  };
  if (outcome === "react") {
    atoms.H1.at = [h(-1.9, 1), [-0.36, 0.38, 0], [-0.55, 1.02, 0]];
    atoms.H2.at = [h(-1.9, -1), [-0.36, -0.38, 0], [-0.55, -1.02, 0]];
    atoms.I1.at[1] = [0.42, 0.46, 0];
    atoms.I2.at[1] = [0.42, -0.46, 0];
    atoms.I1.at[2] = [0.1, 1.02, 0];
    atoms.I2.at[2] = [0.1, -1.02, 0];
  }
  const reacts = outcome === "react";
  const { update } = morph(
    kit,
    atoms,
    [
      ["H1", "H2", reacts ? "1.0" : "1"],
      ["I1", "I2", reacts ? "1.0" : "1"],
      ["H1", "I1", reacts ? "0.1" : "0", TONE.good],
      ["H2", "I2", reacts ? "0.1" : "0", TONE.good],
    ],
    group,
  );
  return { group, update };
}

const iodide: Mode["legend"] = [
  [ATOM.H, "Hydrogen"],
  [HUE.I, "Iodine"],
  [TONE.good, "New bond"],
];
const equation = "H₂ + I₂ → 2HI";
const front = {
  position: [0.2, 3.2, 9.9] as V3,
  target: [0.1, 1.95, 0] as V3,
};

export const lab: Lab = {
  title: "Activation and Threshold Energy",
  badge: "9.2–9.5 · ENERGY BARRIER",
  view: front,
  controls: [
    {
      id: "mean",
      label: "Average energy",
      unit: "kJ mol⁻¹",
      min: 40,
      max: 90,
      step: 5,
      initial: 40,
      modes: ["collision"],
    },
    {
      id: "energy",
      label: "Collision energy",
      unit: "kJ mol⁻¹",
      min: 40,
      max: 180,
      step: 5,
      initial: 70,
      modes: ["threshold"],
    },
    {
      id: "given",
      label: "Energy supplied",
      unit: "kJ mol⁻¹",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
      modes: ["activation"],
    },
    {
      id: "path",
      label: "Position on the path",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
      display: (v) => v.toFixed(0),
      modes: ["profile"],
    },
  ],
  readouts: (v, mode) => {
    const levels: [string, string][] = [
      ["Energy of reactants", `${REACTANTS} kJ mol⁻¹`],
      ["Activation energy", `${THRESHOLD - REACTANTS} kJ mol⁻¹`],
      ["Threshold energy", `${THRESHOLD} kJ mol⁻¹`],
    ];
    if (mode === "threshold")
      return [
        levels[2],
        [
          "Result",
          v.energy >= THRESHOLD ? "Effective · 2HI forms" : "Molecules bounce",
        ],
      ];
    if (mode === "activation")
      return [
        ...levels,
        [
          "Result",
          v.given >= THRESHOLD - REACTANTS
            ? "Crosses the barrier"
            : `${THRESHOLD - REACTANTS - v.given} kJ mol⁻¹ short`,
        ],
      ];
    if (mode === "profile")
      return [
        ...levels,
        ["Change in energy ΔH", `${PRODUCTS - REACTANTS} kJ mol⁻¹`],
      ];
    if (mode === "effective")
      return [
        ["A · end-on", "No product"],
        ["B · side by side", "2HI forms"],
      ];
    return [levels[2], ["Values", "Illustrative"]];
  },
  modes: [
    {
      id: "collision",
      label: "Collisions",
      steps: [
        {
          title: "Molecules collide all the time",
          text: "H₂ and I₂ molecules fly about and bump into each other. The first display counts every collision between them.",
          equation,
          set: { mean: 40 },
        },
        {
          title: "Most collisions fail",
          text: "Grey flashes are ineffective collisions. The molecules bounce apart unchanged.",
          set: { mean: 40 },
        },
        {
          title: "More energy, more success",
          text: "Heating raises the average energy. Green flashes become more frequent and red HI appears.",
          set: { mean: 85 },
        },
      ],
      legend: [
        [TONE.reactant, "H₂"],
        [HUE.I, "I₂"],
        [TONE.product, "HI"],
        [TONE.good, "Effective collision"],
        [TONE.bad, "Ineffective collision"],
      ],
      takeaway:
        "Molecules must collide to react, but only a small share of collisions gives a product.",
    },
    {
      id: "threshold",
      label: "Threshold energy",
      steps: [
        {
          title: "Too little energy",
          text: "The orange column stays below the red line. The molecules touch and bounce apart.",
          set: { energy: 70 },
        },
        {
          title: "Just enough",
          text: "The energy now reaches the red line. The bonds can break and two HI molecules form.",
          equation,
          set: { energy: 120 },
        },
        {
          title: "More than enough",
          text: "Any collision above the line has enough energy. Use the slider to find the change-over point.",
          set: { energy: 160 },
        },
      ],
      legend: [
        ...iodide,
        [TONE.energy, "Collision energy"],
        [TONE.product, "Threshold"],
      ],
      takeaway:
        "Threshold energy is the minimum energy the reactants need for an effective collision.",
    },
    {
      id: "activation",
      label: "Activation energy",
      steps: [
        {
          title: "Reactants already have some energy",
          text: "The ball rests at the energy of the reactants. A hill stands between it and the products.",
          set: { given: 0 },
        },
        {
          title: "Not enough yet",
          text: "Some energy is supplied. The ball climbs part of the way and rolls back.",
          set: { given: 45 },
        },
        {
          title: "Over the top",
          text: "With the full activation energy the ball reaches the threshold and rolls down to the products.",
          equation: "Threshold = energy of reactants + Eₐ",
          set: { given: 80 },
        },
      ],
      legend: [
        [TONE.energy, "Reacting molecules"],
        [TONE.product, "Threshold energy"],
        [TONE.good, "Activation energy Eₐ"],
      ],
      takeaway:
        "Activation energy is the extra energy reactants must gain to reach the threshold.",
    },
    {
      id: "effective",
      label: "Effective or not",
      steps: [
        {
          title: "Same molecules, same energy",
          text: "Both pairs have enough energy. Only the way they meet is different.",
        },
        {
          title: "A · End-on",
          text: "Here only one hydrogen atom faces the iodine. New bonds cannot form, so the molecules bounce.",
          view: { position: [-2.1, 2.9, 7.6], target: [-2.1, 1.6, 0] },
        },
        {
          title: "B · Side by side",
          text: "Each hydrogen faces an iodine. Old bonds break while two H–I bonds form.",
          equation,
          view: { position: [2.1, 2.9, 7.6], target: [2.1, 1.6, 0] },
        },
      ],
      legend: iodide,
      takeaway:
        "An effective collision needs enough energy and a suitable orientation. This is a simple one-step picture.",
    },
    {
      id: "profile",
      label: "Energy profile",
      view: { position: [0.3, 3.1, 10.6], target: [0.2, 1.9, 0] },
      steps: [
        {
          title: "Reactants",
          text: "H₂ and I₂ start on the left at their own energy level.",
          set: { path: 0 },
        },
        {
          title: "Activated complex",
          text: "At the top, old bonds are half broken and new ones half formed. This arrangement has high energy and is very unstable.",
          equation: "H₂ + I₂ → [H₂I₂]‡",
          set: { path: 50 },
        },
        {
          title: "Products",
          text: "The energy falls as 2HI forms. The products lie lower than the reactants, so energy is released.",
          equation,
          set: { path: 100 },
        },
      ],
      legend: [...iodide, [TONE.energy, "Position on the path"]],
      takeaway:
        "Eₐ is measured from the reactants to the peak. ΔH is measured from the reactants to the products.",
    },
  ],
  build(kit, mode) {
    if (mode === "collision") {
      kit.beaker([-1.5, 0, 0], 1.75, 3.3, "#EAF2FA", 0.02);
      const jar = swarm(
        kit,
        [-1.5, 0, 0],
        1.65,
        3.1,
        Array.from({ length: 18 }, (_, i) => (i % 2 ? HUE.I : TONE.reactant)),
        0.2,
      );
      const all = kit.meter([2.4, 2.5, 0]);
      const good = kit.meter([2.4, 1.05, 0]);
      kit.label("All H₂ + I₂ collisions", [2.4, 3.2, 0], { tone: TONE.bad });
      kit.label("Effective", [2.4, 1.75, 0], { tone: TONE.good });
      let total = 0;
      let effective = 0;
      let pause = 0;
      const changed = new Set<number>();
      return ({ dt, v }) => {
        const chance = Math.exp(-(THRESHOLD - v.mean) / 24);
        jar.move(dt, 0.9 + v.mean / 90, (a, b, place) => {
          if (a % 2 === b % 2 || changed.has(a) || changed.has(b)) return;
          total++;
          const reacts = noise(total, 3) < chance;
          jar.spark(place, reacts ? "#22C55E" : "#94A3B8");
          if (!reacts) return;
          effective++;
          for (const i of [a, b]) {
            changed.add(i);
            jar.items[i].paint(TONE.product);
          }
        });
        if (changed.size >= 14) {
          pause += dt;
          if (pause > 4) {
            pause = 0;
            changed.clear();
            jar.items.forEach(({ paint }, i) =>
              paint(i % 2 ? HUE.I : TONE.reactant),
            );
          }
        }
        all.set(String(total));
        good.set(String(effective));
      };
    }

    if (mode === "threshold") {
      const at: V3 = [-1.2, 2, 0];
      const weak = meeting(kit, at, 1.12, "weak");
      const strong = meeting(kit, at, 1.12, "react");
      kit.shadow(-1.2, 0, 5.4, 2.2);
      const column: V3 = [3, 0.15, 0];
      const fill = gauge(kit, column, 3.6, TONE.energy, 0.34);
      const line = 0.18 + (THRESHOLD / 180) * 3.6;
      kit.cylinder(0.56, 0.05, kit.material(TONE.product), [3, line, 0]);
      kit.label("Threshold energy", [3, line, 1.1], { tone: TONE.product });
      kit.label("Collision energy", [3, 0.2, 0.9], { tone: TONE.energy });
      return ({ t, v }) => {
        const enough = v.energy > THRESHOLD - 1;
        weak.group.visible = !enough;
        strong.group.visible = enough;
        const u = cycle(t, 4, enough ? 1.4 : 0.4) * 2;
        weak.update(u);
        strong.update(u);
        fill(v.energy / 180);
      };
    }

    if (mode === "effective") {
      const scenes = [
        meeting(kit, [-2.35, 1.95, 0], 0.88, "turned"),
        meeting(kit, [2.25, 1.95, 0], 0.88, "react"),
      ];
      [-2.35, 2.25].forEach((x, i) => {
        kit.shadow(x, 0, 4.2, 2);
        kit.cylinder(1.75, 0.12, kit.material(i ? "#DCFCE7" : "#E2E8F0"), [
          x,
          0.07,
          0,
        ]);
        kit.label(i ? "B · Product forms" : "A · No product", [x, 0.42, 1.5], {
          tone: i ? TONE.good : TONE.bad,
        });
      });
      return ({ t }) => {
        const u = cycle(t, 4, 1.2) * 2;
        scenes.forEach(({ update }) => update(u));
      };
    }

    const wide = 4.6;
    const profile = mode === "profile";
    const axes = board(kit, [profile ? -0.35 : -2.3, 0.45, 0], wide, 3.1, [
      "Reaction path",
      "Energy",
    ]);
    const track = hill(kit, axes, wide, SCALE, "#3B4A5E", LEVELS);
    const level = (energy: number): number => energy * SCALE;
    rule(
      kit,
      TONE.product,
      axes,
    )([0, level(THRESHOLD), 0], [wide, level(THRESHOLD), 0]);
    rule(
      kit,
      "#94A3B8",
      axes,
    )([0, level(REACTANTS), 0], [wide * 0.66, level(REACTANTS), 0]);
    const climbBar = kit.arrow(
      [0, 0, 0],
      [0, level(THRESHOLD - REACTANTS) - 0.06, 0],
      TONE.good,
      0.045,
    );
    axes.add(climbBar);
    climbBar.position.set(wide * 0.5, level(REACTANTS), 0.12);
    kit.label("Eₐ", [wide * 0.565, level(78), 0.1], {
      parent: axes,
      tone: TONE.good,
    });
    kit.label("Threshold energy", [wide * 0.2, level(THRESHOLD) + 0.2, 0.1], {
      parent: axes,
      tone: TONE.product,
    });
    kit.label("Reactants", [0.5, level(REACTANTS) - 0.26, 0.1], {
      parent: axes,
    });
    kit.label("Products", [wide - 0.45, level(PRODUCTS) - 0.24, 0.1], {
      parent: axes,
    });

    if (profile) {
      const pair = meeting(kit, [-2.55, 2.1, 0.2], 0.8, "react");
      const run = pace(26);
      return ({ dt, v }) => {
        const u = run(v.path, dt) / 100;
        track.roll(u);
        pair.update(Math.min(2, smooth(u, 0.05, 0.5) + smooth(u, 0.5, 0.92)));
      };
    }
    let along = 0;
    let shownEnergy = 0;
    return ({ t, dt, v }) => {
      const need = THRESHOLD - REACTANTS;
      if (v.given > need - 1.5) {
        along = Math.min(1.35, along + dt * 0.24);
        if (along >= 1.35) along = 0;
      } else {
        // Climbs until the supplied energy runs out, then rolls back.
        const top = v.given / need;
        shownEnergy = top * (0.5 - 0.5 * Math.cos(t * 1.7));
        let lo = 0.12;
        let hi = 0.5;
        for (let k = 0; k < 16; k++) {
          const mid = (lo + hi) / 2;
          if (smooth(mid, 0.12, 0.5) < shownEnergy) lo = mid;
          else hi = mid;
        }
        along = lo;
      }
      track.roll(along);
    };
  },
};

export default function ActivationThreshold() {
  return <Stage lab={lab} about={ABOUT["activation-threshold"]} />;
}
