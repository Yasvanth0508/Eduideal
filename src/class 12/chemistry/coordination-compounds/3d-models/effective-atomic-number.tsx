"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import { grow } from "../../biomolecules/3d-models/mol";
import { DIRS, LIG, M, model } from "../../inorganic/3d-models/complex";
import { processLab, reaction, type Tag } from "../../organic/3d-models/shapes";

const PAIR = "#FACC15";
interface Case {
  id: string;
  label: string;
  formula: string;
  metal: Tag;
  ligand: Tag;
  dirs: V3[];
  protons: number;
  lost: number;
  end: string;
  good: boolean;
}
/** Ligand pairs jump to the metal while the display counts every electron. */
const count = ({
  id,
  label,
  formula,
  metal,
  ligand,
  dirs,
  protons,
  lost,
  end,
  good,
}: Case) => {
  const own = protons - lost;
  const total = own + dirs.length * 2;
  return reaction({
    id,
    label,
    final: 2,
    atoms: {},
    links: [],
    steps: [
      {
        f: 0,
        title: lost ? "Start with the metal ion" : "Start with the metal atom",
        text: lost
          ? `${metal[0]} has ${protons} electrons as an atom. It has lost ${lost}, so ${own} are left.`
          : `${metal[0]} has oxidation number 0 here, so it still has all ${protons} electrons.`,
        equation: `${protons} − ${lost} = ${own}`,
      },
      {
        f: 1,
        title: `${dirs.length} ligands give ${dirs.length} pairs`,
        text: "Each ligand donates one lone pair. The yellow pairs move to the metal and the count goes up by two each time.",
        equation: `${dirs.length} × 2 = ${dirs.length * 2}`,
      },
      {
        f: 2,
        title: `Effective atomic number: ${total}`,
        text: end,
        equation: `EAN = ${own} + ${dirs.length * 2} = ${total}`,
      },
    ],
    legend: [
      [metal[1], "Metal"],
      [ligand[1], "Ligand"],
      [PAIR, "Donated electrons"],
      [good ? "#16A34A" : "#E98A15", "Electrons around the metal"],
    ],
    takeaway:
      "EAN = atomic number − electrons lost + 2 × coordination number. Many stable complexes reach the number of the next noble gas.",
    extra(kit) {
      const body = model(kit, {
        metal,
        ligands: dirs.map(() => ligand),
        dirs,
        far: 1.4,
        place: [-1.35, 2.25, 0],
      });
      const pairs = dirs.map(() =>
        [0, 1].map(() => kit.ion("", PAIR, 0.11, body.group)),
      );
      const fill = gauge(
        kit,
        [2.05, 0.25, 0],
        3.1,
        good ? "#16A34A" : "#E98A15",
        0.36,
      );
      const line = (36 / 40) * 3.1 + 0.27;
      kit.box([1.5, 0.05, 0.05], kit.material("#C0222E"), [2.05, line, 0.35]);
      kit.label("Krypton: 36", [3.05, line + 0.28, 0.2], { tone: "#C0222E" });
      const meter = kit.meter([2.05, 4.2, 0]);
      meter.group.scale.setScalar(0.8);
      kit.label(formula, [-1.35, 0.2, 0.6], { tone: metal[1] });
      return ({ t }, u) => {
        body.group.rotation.set(0.42, 0.52 + Math.sin(t * 0.4) * 0.25, 0);
        let electrons = own;
        pairs.forEach((pair, i) => {
          const go = smooth(u, 0.12 + i * 0.12, 0.42 + i * 0.12);
          if (go > 0.9) electrons += 2;
          const far = 1 - go * 0.55;
          const [x, y, z] = dirs[i];
          pair.forEach((ball, k) => {
            const side = k ? 0.12 : -0.12;
            ball.position.set(
              x * far + side * (y ? 1 : 0),
              y * far + side * (y ? 0 : 1),
              z * far + 0.05,
            );
            grow(ball, 1 - 0.25 * go);
          });
        });
        meter.set(String(electrons));
        fill(electrons / 40);
      };
    },
  });
};

export const lab = processLab({
  title: "Effective Atomic Number",
  badge: "5.1, 5.2 · COUNTING ELECTRONS",
  view: { position: [0.1, 3.3, 9.6], target: [0, 2.2, 0] },
  modes: [
    count({
      id: "iron",
      label: "[Fe(CN)₆]⁴⁻",
      formula: "[Fe(CN)₆]⁴⁻",
      metal: M.Fe,
      ligand: LIG.CN,
      dirs: DIRS.octa,
      protons: 26,
      lost: 2,
      end: "36 is the atomic number of krypton, the next noble gas. The complex is very stable.",
      good: true,
    }),
    count({
      id: "nickel",
      label: "Ni(CO)₄",
      formula: "Ni(CO)₄",
      metal: M.Ni,
      ligand: LIG.CO,
      dirs: DIRS.tetra,
      protons: 28,
      lost: 0,
      end: "Nickel also reaches 36, the same as krypton.",
      good: true,
    }),
    count({
      id: "copper",
      label: "[Cu(NH₃)₄]²⁺",
      formula: "[Cu(NH₃)₄]²⁺",
      metal: M.Cu,
      ligand: LIG.NH3,
      dirs: DIRS.square,
      protons: 29,
      lost: 2,
      end: "This stops at 35, one less than krypton, yet the complex is stable. So the EAN rule has exceptions.",
      good: false,
    }),
  ],
});

export default function EffectiveAtomicNumber() {
  return <Stage lab={lab} about={ABOUT["effective-atomic-number"]} />;
}
