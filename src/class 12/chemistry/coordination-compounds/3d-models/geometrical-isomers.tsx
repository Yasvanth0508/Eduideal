"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond, grow } from "../../biomolecules/3d-models/mol";
import { DIRS, EDGE, LIG, M, model } from "../../inorganic/3d-models/complex";
import {
  processLab,
  reaction,
  stand,
  type Tag,
} from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
/** Flat square facing the viewer. */
const FLAT: V3[] = [
  [-0.75, 0.66, 0],
  [0.75, 0.66, 0],
  [0.75, -0.66, 0],
  [-0.75, -0.66, 0],
];
interface Isomer {
  name: string;
  ligands: Tag[];
  /** Pairs of like ligands to join with a golden bar. */
  marks?: [number, number][];
}
/** Isomers side by side. The golden bars show where like ligands sit. */
const gallery = (
  metal: Tag,
  dirs: V3[],
  isomers: Isomer[],
  gap: number,
  size = 1,
) =>
  function build(
    kit: Parameters<NonNullable<Parameters<typeof reaction>[0]["extra"]>>[0],
  ) {
    const flat = dirs === FLAT;
    const runs = isomers.map(({ name, ligands, marks = [] }, k) => {
      const x = (k - (isomers.length - 1) / 2) * gap;
      const { group } = model(kit, {
        metal,
        ligands,
        dirs,
        far: flat ? 1.3 : 1.25,
        place: [x, 2.35, 0],
      });
      group.scale.setScalar(size);
      stand(kit, x, name, undefined, Math.min(1.5, gap * 0.45));
      const bars = marks.map(([p, q]) => {
        const holder = kit.group([0, 0, 0], group);
        const far = flat ? 1.3 : 1.25;
        const end = (i: number) => dirs[i].map((value) => value * far) as V3;
        bond(kit, holder, EDGE, 0.075).set(end(p), end(q));
        return holder;
      });
      return { group, bars, k };
    });
    return ({ t, step }: { t: number; step: number }, u: number) =>
      runs.forEach(({ group, bars, k }) => {
        if (flat) group.rotation.set(-0.12, Math.sin(t * 0.5) * 0.4, 0);
        else group.rotation.set(0.42, 0.52 + Math.sin(t * 0.45) * 0.2, 0);
        const picked = isomers.length > 2 || step === 0 || step - 1 === k;
        group.scale.setScalar(size * (picked ? 1 : 0.92));
        bars.forEach((bar) =>
          grow(
            bar,
            step - 1 === k || step > isomers.length
              ? smooth(u, 0.2, 0.8) || 1
              : 0,
          ),
        );
      });
  };
const { NH3, Cl } = LIG;
const A: Tag = ["a", "#2F6FE0", 0.36];
const B: Tag = ["b", "#2E9E5B", 0.36];
const C: Tag = ["c", "#E08A1E", 0.36];
const D: Tag = ["d", "#C2557A", 0.36];

export const lab = processLab({
  title: "Geometrical Isomers: cis and trans",
  badge: "7.3 · SAME FORMULA, DIFFERENT POSITIONS",
  view: { position: [0.1, 3.3, 9.2], target: [0, 2, 0] },
  modes: [
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "square",
      label: "Square planar",
      steps: [
        {
          f: 0,
          title: "Two ways to arrange four ligands",
          text: "Both molecules are [Pt(NH₃)₂Cl₂]. Look at where the two green chlorides sit.",
          equation: "[Pt(NH₃)₂Cl₂]",
        },
        {
          f: 1,
          title: "Cis: side by side",
          text: "Like ligands are next to each other, 90° apart. Cisplatin, a cancer medicine, is this isomer.",
        },
        {
          f: 2,
          title: "Trans: opposite",
          text: "Like ligands are on opposite sides, 180° apart. This isomer does not work as a medicine.",
        },
      ],
      legend: [
        [M.Pt[1], "Platinum"],
        [NH3[1], "Ammonia"],
        [Cl[1], "Chloride"],
        [EDGE, "Joins like ligands"],
      ],
      takeaway:
        "Tetrahedral complexes have no cis and trans forms, because all four positions are next to each other.",
      extra: gallery(
        M.Pt,
        FLAT,
        [
          { name: "Cis", ligands: [NH3, Cl, Cl, NH3], marks: [[1, 2]] },
          { name: "Trans", ligands: [NH3, Cl, NH3, Cl], marks: [[1, 3]] },
        ],
        3.6,
      ),
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "mabcd",
      label: "Mabcd type",
      steps: [
        {
          f: 0,
          title: "Four different ligands",
          text: "Hold ligand a fixed and ask which ligand sits opposite to it.",
        },
        {
          f: 1,
          title: "Three isomers",
          text: "Opposite to a there can be c, b or d. So there are exactly three geometrical isomers.",
          equation: "Mabcd: 3 isomers",
        },
      ],
      legend: [
        [A[1], "Ligand a"],
        [B[1], "Ligand b"],
        [C[1], "Ligand c"],
        [D[1], "Ligand d"],
        [EDGE, "Joins a to its opposite"],
      ],
      takeaway: "An example is [Pt(NH₃)(Br)(Cl)(Py)].",
      extra(kit) {
        const show = gallery(
          M.Pt,
          FLAT,
          [
            { name: "a opposite c", ligands: [A, B, C, D], marks: [[0, 2]] },
            { name: "a opposite b", ligands: [A, C, B, D], marks: [[0, 2]] },
            { name: "a opposite d", ligands: [A, B, D, C], marks: [[0, 2]] },
          ],
          2.75,
          0.82,
        )(kit);
        return (frame, u) => show({ t: frame.t, step: frame.step ? 9 : 0 }, u);
      },
    }),
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "octahedral",
      label: "Octahedral Ma₄b₂",
      steps: [
        {
          f: 0,
          title: "[Co(NH₃)₄Cl₂]⁺ in two forms",
          text: "Each has four ammonia and two chloride ligands around cobalt. Their colours are different.",
        },
        {
          f: 1,
          title: "Cis: violet",
          text: "The two chlorides are neighbours, 90° apart.",
          equation: "cis-[Co(NH₃)₄Cl₂]⁺",
        },
        {
          f: 2,
          title: "Trans: green",
          text: "The two chlorides are on opposite sides of cobalt, 180° apart.",
          equation: "trans-[Co(NH₃)₄Cl₂]⁺",
        },
      ],
      legend: [
        [M.Co[1], "Cobalt"],
        [NH3[1], "Ammonia"],
        [Cl[1], "Chloride"],
        [EDGE, "Joins the chlorides"],
      ],
      takeaway:
        "Different positions give different colours and different reactions.",
      extra: gallery(
        M.Co,
        DIRS.octa,
        [
          {
            name: "Cis, violet",
            ligands: [Cl, NH3, Cl, NH3, NH3, NH3],
            marks: [[0, 2]],
          },
          {
            name: "Trans, green",
            ligands: [Cl, Cl, NH3, NH3, NH3, NH3],
            marks: [[0, 1]],
          },
        ],
        3.8,
      ),
    }),
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "facmer",
      label: "Fac and mer: Ma₃b₃",
      steps: [
        {
          f: 0,
          title: "Three of each ligand",
          text: "[Co(NH₃)₃(NO₂)₃] is an example. The red ligand b stands for NO₂.",
        },
        {
          f: 1,
          title: "Facial (fac)",
          text: "Three like ligands sit on the corners of one triangular face. Every pair is 90° apart.",
        },
        {
          f: 2,
          title: "Meridional (mer)",
          text: "Three like ligands lie in one line around the middle of the octahedron. Two of them are opposite each other.",
        },
      ],
      legend: [
        [A[1], "Ligand a"],
        ["#DB3A35", "Ligand b"],
        [EDGE, "Joins the b ligands"],
      ],
      takeaway:
        "Fac: one face. Mer: one line around the middle, like a meridian on a globe.",
      extra: gallery(
        M.Co,
        DIRS.octa,
        [
          {
            name: "Facial",
            ligands: [
              ["b", "#DB3A35", 0.36],
              A,
              ["b", "#DB3A35", 0.36],
              A,
              ["b", "#DB3A35", 0.36],
              A,
            ],
            marks: [
              [0, 2],
              [2, 4],
              [0, 4],
            ],
          },
          {
            name: "Meridional",
            ligands: [
              ["b", "#DB3A35", 0.36],
              ["b", "#DB3A35", 0.36],
              ["b", "#DB3A35", 0.36],
              A,
              A,
              A,
            ],
            marks: [
              [0, 2],
              [2, 1],
            ],
          },
        ],
        3.8,
      ),
    }),
  ],
});

export default function GeometricalIsomers() {
  return <Stage lab={lab} about={ABOUT["geometrical-isomers"]} />;
}
