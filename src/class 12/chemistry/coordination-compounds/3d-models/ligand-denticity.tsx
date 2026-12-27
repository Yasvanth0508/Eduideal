"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  ARM,
  arms,
  complex,
  DIRS,
  LIG,
  M,
  spot,
} from "../../inorganic/3d-models/complex";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import {
  a,
  at,
  ATOM,
  mixed,
  NEW,
  parts,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const DONOR = LIG.N[1];
/** EDTA: donor numbers follow DIRS.octa. 4 and 2 are nitrogen, the rest oxygen. */
const RINGS: [number, number][] = [
  [4, 2],
  [4, 0],
  [4, 3],
  [2, 1],
  [2, 5],
];
const NITROGEN = [2, 4];
const far = (i: number) =>
  NITROGEN.includes(i) ? [2.05, 1.2, 1.2] : [2.05, 1.85, 1.2];
const edta = parts(
  complex(
    "e",
    ["Ca", "#C08A3E", 0.5],
    DIRS.octa.map((_, i) => (NITROGEN.includes(i) ? LIG.N : LIG.O)),
    DIRS.octa,
    [0, 1, 2].map((f) => ({ far: DIRS.octa.map((_, i) => far(i)[f]) })),
    {
      orders: DIRS.octa.map((_, i) => (NITROGEN.includes(i) ? "011" : "001")),
      color: NEW,
    },
  ),
  ...RINGS.map(([p, q], k) => {
    const dirs = arms(DIRS.octa[p], DIRS.octa[q], 1);
    const poses = (n: number): V3[] =>
      [0, 1, 2].map((f) =>
        spot(
          dirs[n],
          1.18 *
            (far(p)[f] * (n ? 0.33 : 0.67) + far(q)[f] * (n ? 0.67 : 0.33)),
        ),
      );
    return {
      atoms: {
        [`c${k}a`]: a("", poses(0), { color: ARM, r: 0.17 }),
        [`c${k}b`]: a("", poses(1), { color: ARM, r: 0.17 }),
      },
      links: [
        [`e${p}`, `c${k}a`, "1", ARM],
        [`c${k}a`, `c${k}b`, "1", ARM],
        [`c${k}b`, `e${q}`, "1", ARM],
      ] as [string, string, string, string][],
    };
  }),
);

export const lab = processLab({
  title: "Denticity and Chelate Rings",
  badge: "3.2, 3.3, 4.2, 4.6 · HOW MANY BONDS CAN A LIGAND FORM?",
  view: { position: [0.1, 3.1, 9], target: [0, 2.15, 0] },
  modes: [
    reaction({
      id: "mono",
      label: "One bond: ammonia",
      final: 1,
      atoms: {
        M: a("Cu", [at(-1, 0)], { color: M.Cu[1], r: 0.6 }),
        N: a("NH₃", [at(1.9, 0), at(0.6, 0)], { color: LIG.NH3[1], r: 0.52 }),
      },
      links: [["M", "N", "01", NEW]],
      pairs: [["N", [-1, 0], "10"]],
      steps: [
        {
          f: 0,
          title: "One lone pair to give",
          text: "Ammonia has a single donor atom, nitrogen, with one lone pair.",
        },
        {
          f: 1,
          title: "Monodentate: one bond",
          text: "It holds the metal like a hand with one finger.",
          equation: "NH₃, H₂O, Cl⁻, OH⁻",
        },
      ],
      legend: [
        [M.Cu[1], "Metal ion"],
        [LIG.NH3[1], "Ammonia"],
        ["#FACC15", "Lone pair"],
        [NEW, "Coordinate bond"],
      ],
      takeaway:
        "Denticity is the number of coordinate bonds one ligand forms with the metal.",
    }),
    reaction({
      id: "bi",
      label: "Two bonds: en",
      final: 2,
      atoms: {
        M: a("Cu", [at(0, -0.95)], { color: M.Cu[1], r: 0.6 }),
        N1: a("NH₂", [at(-2.2, 1), at(-1, 0.25), at(-1, 0.25)], {
          color: DONOR,
          r: 0.4,
        }),
        C1: a("CH₂", [at(-0.8, 1.35), at(-0.75, 1.35), at(-0.6, 1.3)], {
          color: ARM,
          r: 0.36,
        }),
        C2: a("CH₂", [at(0.6, 1), at(0.55, 1.55), at(0.6, 1.3)], {
          color: ARM,
          r: 0.36,
        }),
        N2: a("NH₂", [at(2, 1.35), at(1.85, 1.3), at(1, 0.25)], {
          color: DONOR,
          r: 0.4,
        }),
      },
      links: [
        ["N1", "C1", "1", ARM],
        ["C1", "C2", "1", ARM],
        ["C2", "N2", "1", ARM],
        ["M", "N1", "011", NEW],
        ["M", "N2", "001", NEW],
      ],
      pairs: [
        ["N1", [0.3, -1], "100"],
        ["N2", [-0.3, -1], "110"],
      ],
      steps: [
        {
          f: 0,
          title: "Two donor atoms in one molecule",
          text: "Ethane-1,2-diamine, called en, has a nitrogen atom at each end. Both have a lone pair.",
          equation: "NH₂–CH₂–CH₂–NH₂",
        },
        {
          f: 1,
          title: "One end holds on",
          text: "The first nitrogen bonds to the metal. The other end is now close by.",
        },
        {
          f: 2,
          title: "The other end closes the ring",
          text: "Metal, two nitrogens and two carbons form a five-membered ring. This is a chelate ring.",
          equation: "Bidentate: 2 bonds",
        },
      ],
      legend: [
        [M.Cu[1], "Metal ion"],
        [DONOR, "Donor nitrogen"],
        [ARM, "Carbon"],
        ["#FACC15", "Lone pair"],
        [NEW, "Coordinate bond"],
      ],
      takeaway:
        "Chelate means claw. Rings make a complex more stable. Oxalate and glycinate are also bidentate.",
      labels: [["Chelate ring", at(0, 0.35, 0.1), [2], NEW]],
    }),
    mixed({
      id: "hexa",
      label: "Six bonds: EDTA",
      final: 2,
      ...edta,
      steps: [
        {
          f: 0,
          title: "EDTA surrounds the metal",
          text: "One EDTA ion has six donor atoms: two nitrogen and four oxygen. Grey balls are the carbon atoms that join them.",
          equation: "EDTA⁴⁻",
        },
        {
          f: 1,
          title: "Both nitrogen atoms bond",
          text: "The two nitrogen atoms take hold first. The four oxygen arms are still open.",
        },
        {
          f: 2,
          title: "Four oxygen arms close in",
          text: "The metal is fully wrapped by a single ligand. Five chelate rings have formed.",
          equation: "Hexadentate: 6 bonds",
        },
      ],
      legend: [
        ["#C08A3E", "Calcium ion"],
        [DONOR, "Donor nitrogen"],
        [ATOM.O, "Donor oxygen"],
        [ARM, "Carbon arm"],
        [NEW, "Coordinate bond"],
      ],
      takeaway:
        "EDTA holds metal ions very tightly. It is used to measure water hardness and to treat lead poisoning.",
    }),
  ],
});

export default function LigandDenticity() {
  return <Stage lab={lab} about={ABOUT["ligand-denticity"]} />;
}
