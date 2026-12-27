"use client";

import React from "react";
import { ABOUT } from "./about";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import {
  Stage,
  type Lab,
  type Mode,
} from "../../electrochemistry/3d-models/stage";
import {
  frames,
  GO,
  HUE,
  morph,
  pace,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM } from "../../biomolecules/3d-models/mol";
import { cycle, TONE } from "./parts";

type Parts = {
  atoms: Record<string, Atom>;
  links: [string, string, string, string?][];
};
const Y = 2.2;
const at = (x: number, y: number): V3 => [x, Y + y, 0];

const uni: Parts = {
  atoms: {
    N1: { text: "N", at: [at(-1.35, 0), at(-0.6, 0), at(-0.45, 0.95)] },
    N2: { text: "N", at: [at(1.25, 0), at(0.6, 0), at(0.45, 0.95)] },
    O1: { text: "O", at: [at(1.95, 0.75), at(0.95, 0.85), at(2.9, 0.15)] },
    O2: { text: "O", at: [at(1.95, -0.75), at(0.95, -0.85), at(-2.9, 0.15)] },
    H1: { text: "H", at: [at(-1.35, 0.8), at(-0.35, 0.85), at(2.35, -0.4)] },
    H2: { text: "H", at: [at(-2.1, 0.2), at(-1.35, 0.35), at(3.45, -0.4)] },
    H3: { text: "H", at: [at(-1.35, -0.8), at(-0.35, -0.85), at(-2.35, -0.4)] },
    H4: { text: "H", at: [at(-0.68, 0.1), at(-1.35, -0.35), at(-3.45, -0.4)] },
  },
  links: [
    ["N1", "H1", "110"],
    ["N1", "H2", "110"],
    ["N1", "H3", "110"],
    ["N1", "H4", "110"],
    ["N2", "O1", "210"],
    ["N2", "O2", "110"],
    ["N1", "N2", "0.3", TONE.good],
    ["O1", "H1", "0.1", TONE.good],
    ["O1", "H2", "001", TONE.good],
    ["O2", "H3", "0.1", TONE.good],
    ["O2", "H4", "001", TONE.good],
  ],
};
const bi: Parts = {
  atoms: {
    H1: {
      text: "H",
      at: [at(-2.5, 0.42), at(-0.32, 0.55), at(-1.9, 0.45)],
      r: 0.22,
    },
    I1: {
      text: "I",
      at: [at(-2.5, -0.5), at(-0.5, -0.55), at(1.15, -0.1)],
      r: 0.42,
    },
    H2: {
      text: "H",
      at: [at(2.5, 0.42), at(0.32, 0.55), at(-1.9, -0.25)],
      r: 0.22,
    },
    I2: {
      text: "I",
      at: [at(2.5, -0.5), at(0.5, -0.55), at(2.2, -0.1)],
      r: 0.42,
    },
  },
  links: [
    ["H1", "I1", "110"],
    ["H2", "I2", "110"],
    ["H1", "H2", "0.1", TONE.good],
    ["I1", "I2", "0.1", TONE.good],
  ],
};
const ter: Parts = {
  atoms: {
    N1: { text: "N", at: [at(-3, 0.35), at(-1.1, 0), at(-2, 0.35)] },
    A1: { text: "O", at: [at(-3.55, -0.35), at(-1.8, 0.5), at(-2.8, -0.15)] },
    N2: { text: "N", at: [at(3, 0.35), at(1.1, 0), at(2, 0.35)] },
    A2: { text: "O", at: [at(3.55, -0.35), at(1.8, 0.5), at(2.8, -0.15)] },
    O1: { text: "O", at: [at(-0.38, 1.55), at(-0.38, -0.15), at(-1.2, -0.15)] },
    O2: { text: "O", at: [at(0.38, 1.55), at(0.38, -0.15), at(1.2, -0.15)] },
  },
  links: [
    ["N1", "A1", "222"],
    ["N2", "A2", "222"],
    ["O1", "O2", "210"],
    ["N1", "O1", "0.1", TONE.good],
    ["N2", "O2", "0.1", TONE.good],
  ],
};
/** H₂O₂ + I⁻ → H₂O + IO⁻, then H₂O₂ + IO⁻ → H₂O + I⁻ + O₂. */
const mech: Parts = {
  atoms: {
    I: {
      text: "I",
      charge: "-   -",
      at: [
        at(-3.3, 0.9),
        at(-1.75, 0.5),
        at(-1.55, 0.5),
        at(-0.3, 0.55),
        at(-2.6, 0.7),
      ],
      r: 0.42,
      color: HUE.I,
    },
    O2: {
      text: "O",
      at: [
        at(-0.9, 0.05),
        at(-0.85, 0.15),
        at(-0.62, 0.4),
        at(0.55, 0.2),
        at(-0.25, -0.75),
      ],
    },
    O1: {
      text: "O",
      at: [
        at(-0.2, -0.45),
        at(0.05, -0.45),
        at(-2.9, -0.95),
        at(-2.9, -0.95),
        at(-2.9, -0.95),
      ],
    },
    H1: {
      text: "H",
      at: [
        at(0.4, -0.05),
        at(0.55, 0.0),
        at(-2.4, -1.35),
        at(-2.4, -1.35),
        at(-2.4, -1.35),
      ],
    },
    H2: {
      text: "H",
      at: [
        at(-1.45, -0.45),
        at(-0.65, -0.75),
        at(-3.4, -1.35),
        at(-3.4, -1.35),
        at(-3.4, -1.35),
      ],
    },
    O3: {
      text: "O",
      at: [
        at(2.5, 0.3),
        at(2.5, 0.3),
        at(2.5, 0.3),
        at(1.55, 0.35),
        at(1.75, 0.65),
      ],
    },
    O4: {
      text: "O",
      at: [
        at(3.2, -0.2),
        at(3.2, -0.2),
        at(3.2, -0.2),
        at(2.2, -0.25),
        at(2.65, 0.65),
      ],
    },
    H3: {
      text: "H",
      at: [
        at(1.95, -0.15),
        at(1.95, -0.15),
        at(1.95, -0.15),
        at(1.05, -0.35),
        at(0.3, -1.2),
      ],
    },
    H4: {
      text: "H",
      at: [
        at(3.8, 0.2),
        at(3.8, 0.2),
        at(3.8, 0.2),
        at(1.5, -0.8),
        at(-0.8, -1.2),
      ],
    },
  },
  links: [
    ["O1", "O2", "1.000"],
    ["O1", "H1", "11111"],
    ["O2", "H2", "1.000"],
    ["O1", "H2", "0.111", TONE.good],
    ["I", "O2", "0.1.0", TONE.good],
    ["O3", "O4", "11112"],
    ["O3", "H3", "111.0"],
    ["O4", "H4", "111.0"],
    ["O2", "H3", "000.1", TONE.good],
    ["O2", "H4", "000.1", TONE.good],
  ],
};
const reactions: Record<string, Parts> = { uni, bi, ter, mech };

const atoms: [string, string][] = [
  [ATOM.N, "Nitrogen"],
  [ATOM.O, "Oxygen"],
  [ATOM.H, "Hydrogen"],
];
const iodine: [string, string] = [HUE.I, "Iodine"];
const formed: [string, string] = [TONE.good, "New bond"];

const single = (
  id: string,
  label: string,
  equation: string,
  texts: [string, string, string],
  legend: Mode["legend"],
  takeaway: string,
): Mode => ({
  id,
  label,
  steps: frames(2, [
    { f: 0, title: "Before the step", text: texts[0], equation },
    { f: 1, title: "Bonds change together", text: texts[1] },
    { f: 2, title: "Products", text: texts[2], equation },
  ]),
  legend,
  takeaway,
});

export const lab: Lab = {
  title: "Molecularity of a Reaction",
  badge: "5.1–5.5 · ELEMENTARY STEPS",
  view: { position: [0, 3, 9.2], target: [0, 2, 0] },
  controls: [{ ...GO, modes: ["uni", "bi", "ter", "mech"] }],
  readouts: (_, mode) =>
    mode === "intro"
      ? [["Possible values", "1, 2 or 3"]]
      : mode === "mech"
        ? [
            ["Molecularity of slow step", "2"],
            ["Rate law", "k[H₂O₂][I⁻]"],
            ["Order", "2"],
          ]
        : [
            ["Reacting particles", { uni: "1", bi: "2", ter: "3" }[mode] ?? ""],
            [
              "Molecularity",
              { uni: "Unimolecular", bi: "Bimolecular", ter: "Trimolecular" }[
                mode
              ] ?? "",
            ],
          ],
  modes: [
    {
      id: "intro",
      label: "1, 2 or 3",
      steps: [
        {
          title: "Count the particles that react",
          text: "Molecularity is the number of atoms, ions or molecules that must collide at the same time in one elementary step.",
        },
        {
          title: "One particle",
          text: "A single particle breaks up or rearranges on its own.",
          view: { position: [-2.1, 3, 7.2], target: [-2.1, 1.55, 0] },
        },
        {
          title: "Two particles",
          text: "Two particles meet and react. Most elementary steps are of this kind.",
          view: { position: [0, 3, 7.2], target: [0, 1.55, 0] },
        },
        {
          title: "Three particles",
          text: "Three particles must arrive at the same instant. This is uncommon, and more than three is very rare.",
          view: { position: [2.1, 3, 7.2], target: [2.1, 1.55, 0] },
        },
      ],
      legend: [
        [TONE.reactant, "Reacting particle"],
        [TONE.product, "Product"],
      ],
      takeaway:
        "Molecularity is always a whole number. It is never zero, negative or a fraction.",
    },
    single(
      "uni",
      "Unimolecular",
      "NH₄NO₂ → N₂ + 2H₂O",
      [
        "One unit of ammonium nitrite is heated. No other particle is needed.",
        "N–H and N–O bonds loosen while the two nitrogen atoms draw together.",
        "One nitrogen molecule and two water molecules leave.",
      ],
      [...atoms, formed],
      "One reacting species gives molecularity 1.",
    ),
    single(
      "bi",
      "Bimolecular",
      "2HI → H₂ + I₂",
      [
        "Two hydrogen iodide molecules move towards each other.",
        "They collide. Both H–I bonds stretch while H–H and I–I begin to form.",
        "One H₂ and one I₂ molecule move apart.",
      ],
      [[ATOM.H, "Hydrogen"], iodine, formed],
      "Two species collide at the same time, so the molecularity is 2.",
    ),
    single(
      "ter",
      "Trimolecular",
      "2NO + O₂ → 2NO₂",
      [
        "Two NO molecules and one O₂ molecule must reach the same place.",
        "All three meet at the same moment. The O=O bond opens and each NO takes one oxygen atom.",
        "Two NO₂ molecules form.",
      ],
      [atoms[0], atoms[1], formed],
      "Three species must collide together, which is why such steps are few.",
    ),
    {
      id: "mech",
      label: "Slowest step",
      steps: frames(4, [
        {
          f: 0,
          title: "Peroxide breaks up in two steps",
          text: "Iodide ion helps hydrogen peroxide to decompose. Watch what happens to the iodide.",
          equation: "2H₂O₂ → 2H₂O + O₂",
        },
        {
          f: 1,
          title: "Step 1 begins · slow",
          text: "I⁻ meets the first H₂O₂ molecule. This step has the higher barrier, so it is slow.",
          equation: "H₂O₂ + I⁻ → H₂O + IO⁻",
        },
        {
          f: 2,
          title: "IO⁻ is an intermediate",
          text: "Water leaves. The hypoiodite ion IO⁻ is made here and used up in the next step.",
        },
        {
          f: 3,
          title: "Step 2 · fast",
          text: "IO⁻ reacts quickly with the second H₂O₂ molecule.",
          equation: "H₂O₂ + IO⁻ → H₂O + I⁻ + O₂",
        },
        {
          f: 4,
          title: "Iodide comes back",
          text: "Oxygen and water are formed and I⁻ is free again. The slow first step sets the overall rate.",
          equation: "Rate = k[H₂O₂][I⁻]",
        },
      ]),
      legend: [atoms[1], atoms[2], iodine, formed],
      takeaway:
        "The slowest step is the rate determining step. Order comes from experiment, molecularity from one elementary step.",
    },
  ],
  build(kit, mode) {
    if (mode === "intro") {
      const groups = [1, 2, 3].map((count, k) => {
        const x = (k - 1) * 2.4;
        kit.shadow(x, 0, 2.6, 2.6);
        kit.cylinder(
          0.85,
          0.22,
          kit.material("#E2E8F0", { roughness: 0.6 }),
          [x, 0.11, 0],
          undefined,
          0.8,
        );
        kit.label(
          ["Unimolecular", "Bimolecular", "Trimolecular"][k],
          [x, 0.62, 0.8],
          { tone: TONE.reactant },
        );
        const inward = Array.from({ length: count }, () =>
          kit.ion("", TONE.reactant, 0.24),
        );
        const outward = Array.from({ length: count === 1 ? 2 : 1 }, () =>
          kit.ion("", TONE.product, count === 1 ? 0.18 : 0.24 + count * 0.05),
        );
        return { x, count, inward, outward };
      });
      return ({ t }) => {
        const u = cycle(t, 3.6, 1);
        groups.forEach(({ x, count, inward, outward }) => {
          const before = u < 0.55;
          const near = Math.max(0, 1 - u / 0.55);
          inward.forEach((ball, i) => {
            ball.visible = before;
            const angle = Math.PI / 2 + (i * 2 * Math.PI) / count;
            const reach = count === 1 ? 0 : 0.27 + near * 0.62;
            ball.position.set(
              x + Math.cos(angle) * reach,
              2 + Math.sin(angle) * reach,
              0,
            );
            ball.scale.setScalar(
              count === 1 ? 1 + 0.08 * Math.sin(t * 22) * (1 - near) : 1,
            );
          });
          const apart = Math.min(1, Math.max(0, (u - 0.55) / 0.45));
          outward.forEach((ball, i) => {
            ball.visible = !before;
            const way = count === 1 ? (i ? 1 : -1) : 0;
            ball.position.set(
              x + way * (0.2 + apart * 0.5),
              2 + apart * 0.35,
              0,
            );
          });
        });
      };
    }
    const { atoms: parts, links } = reactions[mode];
    const scene = kit.group();
    const { update } = morph(kit, parts, links, scene);
    kit.shadow(0, 0, 7.4, 2.4);
    if (mode === "uni") {
      kit.label("Ammonium nitrite", at(0.1, -1.55), {
        steps: [0],
        parent: scene,
      });
      kit.label("N₂", at(0, 1.6), { steps: [2], tone: ATOM.N, parent: scene });
      for (const x of [-2.9, 2.9])
        kit.label("H₂O", at(x, 0.75), {
          steps: [2],
          tone: ATOM.water,
          parent: scene,
        });
      const plate = kit.cylinder(1.5, 0.16, kit.metal("#64748B"), [0, 0.1, 0]);
      plate.renderOrder = 0;
      kit.cylinder(1.25, 0.05, kit.material("#F97316"), [0, 0.2, 0]);
      kit.label("Heat", [0, 0.42, 1.4], { steps: [0, 1], tone: "#F97316" });
    }
    if (mode === "bi") {
      for (const x of [-2.5, 2.5])
        kit.label("HI", at(x, 1), { steps: [0], parent: scene });
      kit.label("H₂", at(-1.9, 1.05), { steps: [2], parent: scene });
      kit.label("I₂", at(1.7, 0.75), {
        steps: [2],
        tone: HUE.I,
        parent: scene,
      });
    }
    if (mode === "ter") {
      for (const x of [-3.2, 3.2])
        kit.label("NO", at(x, 0.95), { steps: [0], parent: scene });
      kit.label("O₂", at(0, 2.1), { steps: [0], parent: scene });
      for (const x of [-2, 2])
        kit.label("NO₂", at(x, 0.95), { steps: [2], parent: scene });
    }
    if (mode === "mech") {
      kit.label("H₂O₂", at(-0.55, -1.15), { steps: [0], parent: scene });
      kit.label("H₂O₂", at(2.9, -0.8), { steps: [0, 1, 2], parent: scene });
      kit.label("Slow step", at(-1.1, 1.35), {
        steps: [1],
        tone: TONE.product,
        parent: scene,
      });
      kit.label("IO⁻ intermediate", at(-1.1, 1.3), {
        steps: [2],
        tone: HUE.I,
        parent: scene,
      });
      kit.label("Fast step", at(0.7, 1.35), {
        steps: [3],
        tone: TONE.good,
        parent: scene,
      });
      kit.label("H₂O", at(-2.9, -0.45), {
        steps: [2, 3, 4],
        tone: ATOM.water,
        parent: scene,
      });
      kit.label("H₂O", at(-0.25, -0.25), {
        steps: [4],
        tone: ATOM.water,
        parent: scene,
      });
      kit.label("O₂", at(2.2, 1.2), {
        steps: [4],
        tone: ATOM.O,
        parent: scene,
      });
      kit.label("I⁻ unchanged", at(-2.6, 1.4), {
        steps: [4],
        tone: HUE.I,
        parent: scene,
      });
    }
    const final = mode === "mech" ? 4 : 2;
    const run = pace(0.6);
    return ({ t, dt, v }) => {
      update(run((v.go / 100) * final, dt));
      scene.rotation.y = Math.sin(t * 0.6) * 0.1;
    };
  },
};

export default function Molecularity() {
  return <Stage lab={lab} about={ABOUT["molecularity"]} />;
}
