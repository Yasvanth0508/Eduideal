"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { add, bond, follower, grow, mix, smooth } from "./mol";

const PAINT: Record<string, string> = {
  A: "#2E9E5B",
  U: "#B9649A",
  G: "#E0951A",
  C: "#2F6FE0",
};
const PARTNER: Record<string, string> = { A: "U", U: "A", G: "C", C: "G" };
const CODONS: [codon: string, amino: string, color: string][] = [
  ["AUG", "Met", "#0E9AA7"],
  ["GCU", "Ala", "#DB3A35"],
  ["UUU", "Phe", "#7C6BD6"],
  ["GGU", "Gly", "#D9820F"],
];
const MESSAGE = [...CODONS.map(([codon]) => codon), "UAA"];
const WIDTH = 1.4;
const STRAND = 1.35;
const TOP = 3.55;
const wide = { position: [2.7, 3.9, 11.6] as V3, target: [1.75, 2.4, 0] as V3 };

export const lab: Lab = {
  title: "From Message to Protein",
  badge: "9.6 · 9.8 · THREE KINDS OF RNA",
  view: { position: [1, 3.9, 10.8], target: [0.1, 2.6, 0] },
  readouts: () =>
    CODONS.map(
      ([codon, amino]) => [`Codon ${codon}`, amino] as [string, string],
    ),
  modes: [
    {
      id: "translate",
      label: "Protein synthesis",
      steps: [
        {
          title: "mRNA carries the message",
          view: wide,
          text: "Messenger RNA is a single-stranded copy of a gene. It is read three bases at a time, and each group of three is a codon.",
          equation: "AUG · GCU · UUU · GGU · UAA",
        },
        {
          title: "tRNA brings amino acids",
          view: wide,
          text: "Each transfer RNA has three bases that pair with one codon and carries the matching amino acid. AUG calls for methionine (Met).",
        },
        {
          title: "rRNA builds the ribosome",
          view: wide,
          text: "Ribosomal RNA and proteins form the ribosome. It holds the message and the tRNAs in the right place.",
        },
        {
          title: "The chain grows",
          text: "A new tRNA arrives, a peptide bond forms, and the ribosome moves on by one codon. Watch the chain pass from tRNA to tRNA.",
        },
        {
          title: "Stop",
          text: "UAA codes for no amino acid. The ribosome releases the finished chain, which then folds into a protein.",
          equation: "Met – Ala – Phe – Gly",
        },
      ],
      legend: [
        [PAINT.A, "A"],
        [PAINT.U, "U"],
        [PAINT.G, "G"],
        [PAINT.C, "C"],
        ["#94A3B8", "tRNA"],
        ["#B7C9E2", "Ribosome"],
      ],
      takeaway:
        "mRNA: the message. tRNA: the carrier. rRNA: the workbench. This is a very short example chain.",
    },
  ],
  build(kit) {
    const message = kit.group([0, STRAND, 0]);
    MESSAGE.forEach((codon, k) => {
      [...codon].forEach((letter, j) => {
        const ball = kit.ion(letter, PAINT[letter], 0.19, message);
        ball.position.set(k * WIDTH + (j - 1) * 0.42, 0, 0);
      });
    });
    bond(kit, message, "#475569", 0.07).set(
      [-0.9, -0.25, 0],
      [(MESSAGE.length - 1) * WIDTH + 0.9, -0.25, 0],
    );
    kit.shadow(0, 0, 8, 2.4);

    // Two ribosome subunits, clear enough to see the work inside.
    const ribosome = kit.group();
    const shell = kit.material("#9DB6D8", { opacity: 0.3 });
    const large = kit.mesh(
      new THREE.SphereGeometry(1, 28, 18),
      shell,
      [-0.65, 2.75, -0.35],
      ribosome,
    );
    large.scale.set(1.95, 1.45, 1.1);
    const small = kit.mesh(
      new THREE.SphereGeometry(1, 28, 14),
      kit.material("#7E9CC6", { opacity: 0.42 }),
      [-0.65, 0.82, -0.35],
      ribosome,
    );
    small.scale.set(1.75, 0.52, 1.0);

    const carriers = CODONS.map(([codon]) => {
      const group = kit.group();
      const grey = "#94A3B8";
      bond(kit, group, grey, 0.12).set([0, 0.32, 0], [0, 1.45, 0]);
      bond(kit, group, grey, 0.12).set([-0.32, 0.95, 0], [0.32, 0.95, 0]);
      bond(kit, group, grey, 0.085).set([0, 1.4, 0], [0, 1.85, 0]);
      bond(kit, group, grey, 0.075).set([-0.42, 0.2, 0], [0.42, 0.2, 0]);
      [...codon].forEach((letter, j) => {
        const partner = PARTNER[letter];
        kit
          .ion(partner, PAINT[partner], 0.17, group)
          .position.set((j - 1) * 0.42, 0, 0);
      });
      return group;
    });
    const residues = CODONS.map(([, amino, color]) =>
      kit.ion(amino, color, 0.31),
    );
    const joins = CODONS.map(() => bond(kit, undefined, "#E9B21E", 0.09));

    kit.label("mRNA", [-1.7, STRAND - 0.55, 0.5], { steps: [0, 1] });
    kit.label("tRNA", [1.35, 2.6, 0.3], {
      to: [0.15, 2.5, 0.1],
      steps: [1, 2],
    });
    kit.label("Amino acid", [1.5, 3.75, 0.3], {
      to: [0.32, 3.6, 0.1],
      steps: [1, 2],
      tone: CODONS[0][2],
    });
    kit.label("Ribosome", [-3.4, 3.4, 0], {
      to: [-2.3, 3.1, 0],
      steps: [2, 3, 4],
      tone: "#7E9CC6",
    });
    kit.label("Codon", [0, 0.62, 0.6], { steps: [0, 1, 2] });
    kit.label("Finished chain", [2.4, 5.0, 0], { steps: [4], tone: "#E9B21E" });

    const reveal = { carrier: follower(0, 3), ribosome: follower(0, 3) };
    let clock = 0;
    let lastStep = -1;
    return ({ t, dt, step }) => {
      if (step !== lastStep) {
        clock = step === 4 ? 3.95 : 0;
        lastStep = step;
      }
      if (step === 3) clock = (clock + dt / 2.9) % 4;
      else if (step === 4) clock = Math.min(5, clock + dt / 3.2);
      const now = step < 3 ? 0.36 : clock;
      const k = Math.floor(now);
      const u = now - k;
      const carrierIn = reveal.carrier(step >= 1 ? 1 : 0, dt);
      const machine = reveal.ribosome(step >= 2 ? 1 : 0, dt);
      grow(ribosome, machine);

      // The message steps along by one codon at the end of each cycle.
      const moved = k + (step >= 3 ? smooth(u, 0.7, 0.95) : 0);
      message.position.x = -moved * WIDTH;
      const slot = (j: number) => (j - moved) * WIDTH;
      const arrival = (j: number) =>
        j < k ? 1 : j === k ? smooth(u, 0, 0.3) : 0;
      const exit = (j: number) =>
        j < k - 1 ? 1 : j === k - 1 ? smooth(u, 0.52, 0.75) : 0;
      const seat = (j: number): V3 => {
        const come = arrival(j);
        const go = exit(j);
        return [
          slot(j) + (1 - come) * 2.6 - go * 1.6,
          STRAND + 0.42 + (1 - come) * 1.5 + go * 1.5,
          (1 - come) * 0.6 + go * 0.6,
        ];
      };
      carriers.forEach((carrier, j) => {
        carrier.position.set(...seat(j));
        const shown =
          j <= k
            ? smooth(arrival(j), 0, 0.25) * (1 - smooth(exit(j), 0.5, 1))
            : 0;
        const finished = step === 4 ? 1 - smooth(now, 4.25, 4.55) : 1;
        grow(carrier, shown * (step < 3 && j === 0 ? carrierIn : 1) * finished);
      });

      // The growing chain hangs from the newest tRNA once the bond has formed.
      const hang = (j: number, holder: number): V3 => {
        const [x, , z] = seat(holder);
        const back = holder - j;
        return [x + Math.sin(back * 1.1) * 0.22, TOP + back * 0.62, z * 0.5];
      };
      const passed = smooth(u, 0.34, 0.5);
      const release = step === 4 ? smooth(now, 4.3, 5) : 0;
      const points = residues.map((residue, j): V3 => {
        const holder = Math.min(k, CODONS.length - 1);
        let at: V3;
        if (j > k) at = [4, 5, 0];
        else if (j === holder || k > holder) {
          at = hang(j, holder);
          if (j === holder) at = add(seat(holder), [0, TOP - STRAND - 0.42, 0]);
        } else at = mix(hang(j, holder - 1), hang(j, holder), passed);
        at = mix(
          at,
          [0.6 + (j - 1.5) * 0.85, 4.45 + Math.sin(j * 1.7 + t) * 0.08, 0.7],
          release,
        );
        residue.position.set(...at);
        const shown = j <= k ? smooth(arrival(j), 0, 0.25) : 0;
        grow(residue, shown * (step < 3 ? carrierIn : 1));
        return at;
      });
      joins.forEach((join, j) => {
        const linked = j > 0 && (j < k || (j === k && passed > 0.9));
        join.set(points[Math.max(0, j - 1)], points[j], linked);
      });
    };
  },
};

export default function ProteinSynthesis() {
  return <Stage lab={lab} about={ABOUT["protein-synthesis"]} />;
}
