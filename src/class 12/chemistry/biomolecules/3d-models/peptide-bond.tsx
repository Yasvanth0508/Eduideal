"use client";

import React from "react";
import { ABOUT } from "./about";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab, type Mode } from "../../organic/3d-models/stage";
import { ATOM, add, atom, bond, grow, halo, mix, smooth } from "./mol";

const mode = (id: string, first: string, second: string): Mode => ({
  id,
  label: `${first.slice(0, 3)}–${second.slice(0, 3)}`,
  steps: [
    {
      title: `${first} and ${second.toLowerCase()}`,
      text: "Each amino acid has an NH₂ end and a COOH end. The COOH of the first faces the NH₂ of the second.",
      set: { join: 0 },
    },
    {
      title: "One water molecule leaves",
      text: "OH comes from the COOH group and H from the NH₂ group. Together they leave as water.",
      set: { join: 55 },
    },
    {
      title: "The peptide linkage",
      text: "Carbon is now joined directly to nitrogen. This –CO–NH– group is the peptide linkage. Its atoms lie in one flat plane, shown in gold.",
      equation: "–CO–NH–",
      set: { join: 100 },
      view: { position: [0.4, 3.4, 7.6], target: [-0.2, 2.65, 0] },
    },
    {
      title: "The chain has a direction",
      text: "A free NH₂ remains at one end (N-terminal) and a free COOH at the other (C-terminal). More amino acids can join at either end.",
      set: { join: 100 },
    },
    {
      title: "Order matters",
      text: "Gly–Ala and Ala–Gly contain the same amino acids but are different compounds. Switch between the two above and look at where the CH₃ sits.",
      set: { join: 100 },
    },
  ],
  legend: [
    [ATOM.C, "Carbon"],
    [ATOM.N, "Nitrogen"],
    [ATOM.O, "Oxygen"],
    [ATOM.H, "Hydrogen"],
    [ATOM.R, "CH₃ side chain"],
    [ATOM.water, "Water"],
  ],
  takeaway:
    "Two amino acids give one peptide bond and one water molecule. A chain of n residues has n − 1 peptide bonds.",
});

export const lab: Lab = {
  title: "Making a Peptide Bond",
  badge: "6.1 · DIPEPTIDE",
  view: { position: [0.6, 3.6, 11.8], target: [0.15, 2.3, 0] },
  controls: [
    {
      id: "join",
      label: "Joining",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: (v, id) => [
    [
      "Product",
      v.join > 75
        ? id === "gly-ala"
          ? "Glycylalanine"
          : "Alanylglycine"
        : "Not joined yet",
    ],
    ["Water released", v.join > 75 ? "1 molecule" : "0"],
  ],
  modes: [
    mode("gly-ala", "Glycine", "Alanine"),
    mode("ala-gly", "Alanine", "Glycine"),
  ],
  build(kit, id) {
    const alanineFirst = id === "ala-gly";
    const O: V3 = [0.95, 2.1, 0];
    const at = (x: number, y: number, z = 0): V3 => add([x, y, z], O);
    const left = kit.group();
    const right = kit.group();
    const place = (
      parent: typeof left,
      text: string,
      p: V3,
      radius?: number,
      color?: string,
    ) => {
      const ball = atom(kit, text, parent, radius, color);
      ball.position.set(...p);
      return ball;
    };
    const join = (parent: typeof left, a: V3, b: V3, double = false) =>
      bond(kit, parent, "#94A0AF", 0.075).set(a, b, true, double);
    const side = (
      parent: typeof left,
      carbon: V3,
      way: number,
      methyl: boolean,
    ) => {
      const r = add(carbon, [0, way * 0.78, 0.45]);
      const h = add(carbon, [0, way * 0.62, -0.6]);
      place(
        parent,
        methyl ? "CH₃" : "H",
        r,
        methyl ? 0.3 : 0.17,
        methyl ? ATOM.R : undefined,
      );
      place(parent, "H", h, 0.17);
      join(parent, carbon, r);
      join(parent, carbon, h);
    };

    // First residue.
    const n1 = at(-4, 0);
    const a1 = at(-3, 0.5);
    const c1 = at(-2, 0);
    const o1 = at(-2, -0.95);
    place(left, "H₂N", n1, 0.33, ATOM.N);
    place(left, "C", a1, 0.24);
    place(left, "C", c1, 0.24);
    place(left, "O", o1, 0.25);
    join(left, n1, a1);
    join(left, a1, c1);
    join(left, c1, o1, true);
    side(left, a1, 1, alanineFirst);

    // Second residue.
    const n2 = at(-1, 0.5);
    const a2 = at(0, 0);
    const c2 = at(1, 0.5);
    const o2 = at(1, 1.45);
    const oh2 = at(2, 0);
    const hStay = at(-1, 1.28);
    place(right, "N", n2, 0.25);
    place(right, "H", hStay, 0.17);
    place(right, "C", a2, 0.24);
    place(right, "C", c2, 0.24);
    place(right, "O", o2, 0.25);
    place(right, "OH", oh2, 0.27);
    join(right, n2, hStay);
    join(right, n2, a2);
    join(right, a2, c2);
    join(right, c2, o2, true);
    join(right, c2, oh2);
    side(right, a2, -1, !alanineFirst);

    const hydroxyl = atom(kit, "OH", undefined, 0.27);
    const proton = atom(kit, "H", undefined, 0.17);
    const water = atom(kit, "H₂O", undefined, 0.32, ATOM.water);
    const oldBond = bond(kit, undefined, "#94A0AF", 0.075);
    const oldH = bond(kit, undefined, "#94A0AF", 0.075);
    const peptide = bond(kit, undefined, ATOM.gold, 0.1);
    const plane = kit.box(
      [1.75, 2.75, 0.03],
      kit.material("#FFD45A", { opacity: 0.34 }),
      at(-1.5, 0.2, -0.05),
    );
    const glow = halo(kit, 0.45);
    kit.shadow(0, 0, 8, 2.2);

    kit.label("Peptide linkage", at(-1.5, 2.1), {
      steps: [2],
      tone: ATOM.gold,
    });
    kit.label("N-terminal", at(-4.1, -0.75), { steps: [3], tone: ATOM.N });
    kit.label("C-terminal", at(2.2, -0.75), { steps: [3], tone: COLORS.brand });
    kit.label(alanineFirst ? "Alanine" : "Glycine", at(-4, -1.3), {
      steps: [0, 1, 4],
    });
    const second = kit.group();
    kit.label(alanineFirst ? "Glycine" : "Alanine", at(0.9, -1.3), {
      steps: [0, 1, 4],
      parent: second,
    });

    return ({ t, v, step }) => {
      const u = smooth(v.join / 100);
      const gap = 1.75 * (1 - smooth(u, 0.15, 0.95));
      right.position.x = gap;
      left.position.x = -gap * 0.35;
      second.position.x = gap;
      const carbon = add(c1, [left.position.x, 0, 0]);
      const nitrogen = add(n2, [gap, 0, 0]);

      // OH and H swing towards each other, merge and float up as water.
      const leave = smooth(u, 0.2, 0.55);
      const meet = add(mix(carbon, nitrogen, 0.5), [0, 1.35, 0.75]);
      const oh = mix(add(carbon, [0.95, 0.45, 0]), meet, leave);
      const h = mix(add(nitrogen, [-0.62, -0.42, 0.25]), meet, leave);
      const merged = smooth(u, 0.5, 0.62);
      hydroxyl.position.set(...oh);
      proton.position.set(...h);
      grow(hydroxyl, 1 - merged);
      grow(proton, 1 - merged);
      oldBond.set(carbon, oh, leave < 0.35);
      oldH.set(nitrogen, h, leave < 0.35);
      water.position.set(
        meet[0],
        meet[1] + 1.15 * smooth(u, 0.6, 1) + Math.sin(t * 1.5) * 0.04,
        meet[2],
      );
      grow(water, step < 2 ? merged : 0);
      peptide.set(carbon, nitrogen, u > 0.6);
      plane.visible = u > 0.97 && step >= 2 && step < 4;
      glow(carbon, step === 0 && u < 0.05, t);
    };
  },
};

export default function PeptideBond() {
  return <Stage lab={lab} about={ABOUT["peptide-bond"]} />;
}
