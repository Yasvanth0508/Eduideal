"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab, type Mode } from "../../organic/3d-models/stage";
import {
  ATOM,
  FIVE,
  add,
  atom,
  bond,
  follower,
  grow,
  halo,
  mix,
  smooth,
  sugar,
} from "./mol";

const BASES: Record<string, string> = {
  T: "#D9534A",
  A: "#2E9E5B",
  U: "#B9649A",
};

const upper = { position: [1.7, 6.4, 7.8] as V3, target: [0, 4.35, 0] as V3 };
const spread = { position: [1.7, 6.4, 9.8] as V3, target: [0, 4.5, 0] as V3 };

const make = (dna: boolean): Mode => ({
  id: dna ? "dna" : "rna",
  label: dna ? "DNA" : "RNA",
  steps: [
    {
      view: upper,
      title: dna ? "Start with 2-deoxyribose" : "Start with ribose",
      text: dna
        ? "The sugar is a five-membered ring. Its carbons are numbered 1′ to 5′. At 2′ there is only H, no OH: that is what “deoxy” means."
        : "The sugar is a five-membered ring. Its carbons are numbered 1′ to 5′. At 2′ there is an OH group. DNA has only H here.",
    },
    {
      title: "Add a base at 1′: nucleoside",
      view: upper,
      text: `${dna ? "Thymine" : "Uracil"} joins the sugar at carbon 1′. Sugar plus base is called a nucleoside.`,
      equation: "Sugar + base = nucleoside",
    },
    {
      title: "Add phosphate at 5′: nucleotide",
      view: upper,
      text: "A phosphate group joins at carbon 5′. This is one complete building block of a nucleic acid.",
      equation: "Nucleoside + phosphate = nucleotide",
    },
    {
      title: "Link 3′ to 5′",
      text: "The phosphate of the next nucleotide bonds to the 3′ oxygen. This phosphodiester linkage, in gold, repeats along the whole strand.",
      equation: "3′ – O – P – O – 5′",
    },
    {
      title: "Hydrolysis gives three parts",
      view: spread,
      text: `Complete hydrolysis breaks each nucleotide into ${dna ? "2-deoxyribose, thymine" : "ribose, uracil"} and phosphoric acid.`,
    },
  ],
  legend: [
    [ATOM.C, "Sugar carbon"],
    [ATOM.O, "Oxygen or OH"],
    [ATOM.P, "Phosphate"],
    [BASES[dna ? "T" : "U"], dna ? "Thymine" : "Uracil"],
    [BASES.A, "Adenine"],
  ],
  takeaway: dna
    ? "DNA: deoxyribose with A, G, C and T."
    : "RNA: ribose with A, G, C and U.",
});

export const lab: Lab = {
  title: "Building a Nucleotide",
  badge: "9.2 – 9.4 · 10.8 · NUCLEIC ACIDS",
  view: { position: [1.8, 4.6, 10.4], target: [0.1, 2.75, 0] },
  modes: [make(true), make(false)],
  build(kit, mode) {
    const dna = mode === "dna";
    const size = 0.95;
    const unit = (y: number, letter: string, ringCount: number) => {
      const ring = sugar(
        kit,
        [0, y, 0],
        FIVE,
        1,
        [
          { on: 1, up: false, text: dna ? "H" : "OH" },
          { on: 2, up: false, text: "OH" },
          { on: 3, up: true, text: "C5′" },
        ],
        size,
        "′",
      );
      const base = kit.group([0, 0, 0], ring.group);
      const paint = kit.material(BASES[letter], {
        roughness: 0.35,
        clearcoat: 0.4,
      });
      const tile = kit.mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 0.16, 6),
        paint,
        [0, 0, 0],
        base,
      );
      tile.rotation.x = Math.PI / 2;
      if (ringCount === 2) {
        const small = kit.mesh(
          new THREE.CylinderGeometry(0.4, 0.4, 0.16, 5),
          paint,
          [0.72, 0.1, 0],
          base,
        );
        small.rotation.set(Math.PI / 2, Math.PI / 2, 0);
      }
      kit.text(letter, 0.95, "#ffffff", [0, 0, 0.12], base);
      const phosphate = kit.group([0, 0, 0], ring.group);
      atom(kit, "P", phosphate, 0.32);
      (
        [
          [-0.52, 0.32, 0.1],
          [-0.5, -0.28, 0.25],
        ] as V3[]
      ).forEach((p) => {
        atom(kit, "O", phosphate, 0.18).position.set(...p);
        bond(kit, phosphate).set([0, 0, 0], p);
      });
      return {
        ring,
        base,
        phosphate,
        toBase: bond(kit, ring.group, "#7B8796", 0.075),
        toPhosphate: bond(kit, ring.group, "#7B8796", 0.075),
      };
    };
    const first = unit(4.0, dna ? "T" : "U", 1);
    const second = unit(1.25, "A", 2);
    const link = [
      bond(kit, undefined, ATOM.gold, 0.1),
      bond(kit, undefined, ATOM.gold, 0.1),
    ];
    const linkO = atom(kit, "O", undefined, 0.2, ATOM.gold);
    const mark = halo(kit, 0.36);
    kit.shadow(0, 0, 4.4, 2.2);

    kit.label(dna ? "2′ carries H" : "2′ carries OH", [2.3, 3.1, 0.9], {
      to: [0.72, 3.45, 0.8],
      steps: [0],
      tone: COLORS.brand,
    });
    kit.label("1′", [1.45, 4.0, -0.2], { steps: [0, 1] });
    kit.label("3′", [-1.15, 3.55, 1.0], { steps: [0, 3] });
    kit.label("5′", [-1.55, 4.75, -0.3], { steps: [0, 2] });
    kit.label(dna ? "Thymine" : "Uracil", [2.5, 5.45, 0], {
      steps: [1, 2],
      tone: BASES[dna ? "T" : "U"],
    });
    kit.label("Phosphate", [-1.9, 6.0, 0], { steps: [2], tone: ATOM.P });
    kit.label("Phosphodiester linkage", [-3.3, 2.75, 0.4], {
      steps: [3],
      tone: ATOM.gold,
    });
    if (dna)
      kit.label("Thymine", [4.0, 5.55, 0], { steps: [4], tone: BASES.T });
    else kit.label("Uracil", [4.0, 5.55, 0], { steps: [4], tone: BASES.U });
    kit.label("Phosphoric acid", [-3.2, 6.15, 0], { steps: [4], tone: ATOM.P });
    kit.label(dna ? "2-Deoxyribose" : "Ribose", [0, 2.75, 0.9], { steps: [4] });

    const ease = {
      base: follower(0, 3),
      phosphate: follower(0, 3),
      next: follower(0, 2.6),
      apart: follower(0, 2.6),
    };
    return ({ t, dt, step }) => {
      const base = ease.base(step >= 1 ? 1 : 0, dt);
      const phosphate = ease.phosphate(step >= 2 ? 1 : 0, dt);
      const next = ease.next(step === 3 ? 1 : 0, dt);
      const apart = ease.apart(step === 4 ? 1 : 0, dt);
      const bob = Math.sin(t * 1.2) * 0.04;

      const arrange = (
        part: typeof first,
        b: number,
        p: number,
        split: number,
      ) => {
        const c1 = part.ring.points[0];
        const c5 = part.ring.held.get("3:up")!.to;
        const baseHome = add(c1, [0.55, 1.0, 0.1]);
        const baseAt = mix(
          add(baseHome, [1.5, 0.35 + bob, 0]),
          baseHome,
          b * (1 - split),
        );
        const pHome = add(c5, [-0.78, 0.55, 0.2]);
        const pAt = mix(
          add(pHome, [-1.3, 0.3 - bob, 0]),
          pHome,
          p * (1 - split),
        );
        part.base.position.set(...baseAt);
        part.phosphate.position.set(...pAt);
        grow(part.base, smooth(b, 0.02, 0.3));
        grow(part.phosphate, smooth(p, 0.02, 0.3));
        part.toBase.set(c1, baseAt, b > 0.85 && split < 0.15);
        part.toPhosphate.set(c5, pAt, p > 0.85 && split < 0.15);
        return pAt;
      };
      arrange(first, base, phosphate, apart);
      second.ring.group.position.set(-0.25, 1.25 - (1 - next) * 0.6, 0.3);
      const pSecond = arrange(second, 1, 1, 0);
      grow(second.ring.group, next);

      // 3′ oxygen of the upper unit to the phosphate of the lower one.
      const c3 = add(first.ring.points[2], [0, 4.0, 0]);
      const p2 = add(pSecond, [-0.25, 1.25, 0.3]);
      const oxygen = add(mix(c3, p2, 0.48), [0.12, -0.05, 0.12]);
      const linked = next > 0.9;
      first.ring.held.get("2:down")!.ball.visible = !linked;
      first.ring.held
        .get("2:down")!
        .stick.set(
          first.ring.points[2],
          first.ring.held.get("2:down")!.to,
          !linked,
        );
      linkO.position.set(...oxygen);
      linkO.visible = linked;
      link[0].set(c3, oxygen, linked);
      link[1].set(oxygen, p2, linked);
      const two = first.ring.held.get("1:down")!.to;
      mark(add(two, [0, 4.0, 0]), step === 0, t);
    };
  },
};

export default function NucleotideBuilder() {
  return <Stage lab={lab} about={ABOUT["nucleotide-builder"]} />;
}
