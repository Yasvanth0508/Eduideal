"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { bond, dots, follower, grow, mix, smooth } from "./mol";

const COUNT = 22;
const PATTERN: [name: string, color: string][] = [
  ["Val", "#2E9E5B"],
  ["His", "#7C6BD6"],
  ["Leu", "#2E9E5B"],
  ["Thr", "#DB8A1E"],
  ["Gln", "#5B6B7D"],
  ["Glu", "#DB3A35"],
  ["Lys", "#2F6FE0"],
  ["Ser", "#DB8A1E"],
  ["Ala", "#2E9E5B"],
];
/** Cysteines sit where the fold brings the two ends together. */
const residue = (i: number): [name: string, color: string] =>
  i === 1 || i === 20 ? ["Cys", "#B08900"] : PATTERN[i % PATTERN.length];
const CHAINS = ["#DB3A35", "#2F6FE0", "#DB3A35", "#2F6FE0"];
const TURN = (Math.PI * 2) / 3.6;

const primary = (i: number): V3 => [
  (i - (COUNT - 1) / 2) * 0.44,
  2.4 + (i % 2 ? 0.1 : -0.1),
  0,
];
/** Right-handed helix along x, 3.6 residues per turn. */
const helix = (i: number): V3 => [
  (i - (COUNT - 1) / 2) * 0.32,
  2.4 + Math.cos(i * TURN) * 0.85,
  Math.sin(i * TURN) * 0.85,
];
/** Two short helices folded back on each other through a loop. */
const folded = (i: number): V3 => {
  if (i < 9)
    return [
      -0.85 + Math.sin(i * TURN) * 0.58,
      1.25 + i * 0.25,
      Math.cos(i * TURN) * 0.58,
    ];
  if (i < 13) {
    const u = (i - 8.5) / 4.5;
    return [
      -0.6 + u * 1.35,
      3.55 + Math.sin(u * Math.PI) * 0.35,
      0.35 - u * 0.5,
    ];
  }
  const k = i - 13;
  return [
    0.85 + Math.sin(-k * TURN) * 0.58,
    3.3 - k * 0.25,
    Math.cos(-k * TURN) * 0.58,
  ];
};
const SHAPES = [primary, helix, folded, folded];

export const lab: Lab = {
  title: "Four Levels of Protein Structure",
  badge: "7.1 – 7.4 · PROTEIN FOLDING",
  view: { position: [1, 3.8, 11], target: [0, 2.4, 0] },
  modes: [
    {
      id: "levels",
      label: "Chain to protein",
      steps: [
        {
          title: "Primary: the sequence",
          text: "Amino acids are linked in one fixed order by peptide bonds. Change a single one and the whole protein may fail.",
          equation: "Val – Cys – Leu – Thr – Gln – Glu …",
        },
        {
          title: "Secondary: the α-helix",
          text: "The chain winds into a right-handed helix. Each N–H bonds to the C=O four residues along, shown as gold dots. Keratin in hair is built this way.",
          equation: "3.6 residues per turn",
        },
        {
          title: "Tertiary: the overall fold",
          text: "The helix folds back on itself into a compact shape. Hydrogen bonds, disulphide links, van der Waals and electrostatic forces hold it.",
          view: { position: [1.6, 3.7, 7.6], target: [0, 2.45, 0] },
        },
        {
          title: "Quaternary: several chains",
          text: "Some proteins need more than one chain. Haemoglobin has four, two of each kind, and each holds one iron-containing haem.",
          view: { position: [1.4, 3.9, 9.6], target: [0, 2.4, 0] },
        },
      ],
      legend: [
        ["#2E9E5B", "Amino acid residues"],
        ["#E9B21E", "Hydrogen bonds"],
        ["#F0C419", "Disulphide link"],
        [CHAINS[0], "α chains"],
        [CHAINS[1], "β chains"],
      ],
      takeaway:
        "Sequence, then coil, then fold, then assembly. The sequence and fold are simplified. A real haemoglobin chain has over 140 residues.",
    },
    {
      id: "sheet",
      label: "β-Pleated sheet",
      view: { position: [4.2, 4.6, 8.6], target: [0, 2.3, 0] },
      steps: [
        {
          title: "Stretched chains",
          text: "In a β-sheet the chains are almost fully extended instead of coiled. Silk is made this way.",
        },
        {
          title: "Bonds between neighbours",
          text: "Hydrogen bonds run sideways between chains, shown as gold dots. In the α-helix they stay inside one chain.",
        },
        {
          title: "Why it is called pleated",
          text: "The chain bends up and down at each residue, so the sheet looks like folded paper. Turn the model to see it edge-on.",
          view: { position: [7.6, 3.1, 5.4], target: [0, 2.3, 0] },
        },
      ],
      legend: [
        ["#2F6FE0", "Chain 1"],
        ["#2E9E5B", "Chain 2"],
        ["#DB8A1E", "Chain 3"],
        ["#E9B21E", "Hydrogen bonds"],
      ],
      takeaway: "α-Helix: bonds within a chain. β-Sheet: bonds between chains.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    if (mode === "sheet") {
      const paints = ["#2F6FE0", "#2E9E5B", "#DB8A1E"];
      const rows = paints.map((color, row) =>
        Array.from({ length: 11 }, (_, i) => {
          const ball = kit.ion("", color, 0.17);
          const stick = bond(kit, undefined, color, 0.09);
          return {
            ball,
            stick,
            home: [
              (i - 5) * 0.62,
              2.3 + (i % 2 ? 0.24 : -0.24),
              (row - 1) * 1.25,
            ] as V3,
          };
        }),
      );
      const ties = [0, 1].flatMap((row) =>
        [1, 3, 5, 7, 9].map((i) => ({
          row,
          i,
          tie: dots(kit, 4, "#E9B21E", undefined, 0.045),
        })),
      );
      const together = follower(0, 3);
      kit.label("Hydrogen bonds between chains", [0, 3.7, 0], {
        steps: [1],
        tone: "#E9B21E",
      });
      return ({ t, dt, step }) => {
        const u = together(step >= 1 ? 1 : 0, dt);
        const at = (row: number, i: number): V3 => {
          const [x, y, z] = rows[row][i].home;
          return [
            x + (row - 1) * 0.9 * (1 - u),
            y + Math.sin(t * 0.9 + i * 0.5) * 0.02,
            z * (1 + 0.35 * (1 - u)),
          ];
        };
        rows.forEach((chain, row) =>
          chain.forEach(({ ball, stick }, i) => {
            ball.position.set(...at(row, i));
            if (i) stick.set(at(row, i - 1), at(row, i));
          }),
        );
        ties.forEach(({ row, i, tie }) =>
          tie(at(row, i), at(row + 1, i), u > 0.9),
        );
      };
    }

    const beads = Array.from({ length: COUNT }, (_, i) =>
      kit.ion(...residue(i), 0.23),
    );
    const sticks = beads.map(() => bond(kit, undefined, "#8290A1", 0.08));
    const ties = Array.from({ length: COUNT - 4 }, () =>
      dots(kit, 4, "#E9B21E", undefined, 0.04),
    );
    const bridge = bond(kit, undefined, "#F0C419", 0.1);
    const ionic = dots(kit, 5, COLORS.brand);

    // Whole chains drawn as ribbons for the assembled protein.
    const route = new THREE.CatmullRomCurve3(
      Array.from({ length: COUNT }, (_, i) => {
        const [x, y, z] = folded(i);
        return new THREE.Vector3(x, y - 2.45, z);
      }),
    );
    const ribbon = new THREE.TubeGeometry(route, 96, 0.17, 8, false);
    const units = CHAINS.map((color, k) => {
      const group = kit.group([
        k % 2 ? 1.35 : -1.35,
        k < 2 ? 3.35 : 1.4,
        k === 1 || k === 2 ? -0.55 : 0.45,
      ]);
      group.rotation.set(k < 2 ? 0 : Math.PI, k * 1.2, k % 2 ? 0.35 : -0.35);
      kit.mesh(
        ribbon,
        kit.material(color, { roughness: 0.35, clearcoat: 0.4 }),
        [0, 0, 0],
        group,
      );
      const haem = kit.cylinder(
        0.34,
        0.09,
        kit.material("#7F1D1D"),
        [0, 0.1, 0.72],
        group,
      );
      haem.rotation.x = Math.PI / 2.4;
      return group;
    });
    kit.label("N-terminal", [-4.7, 3.0, 0], { steps: [0] });
    kit.label("C-terminal", [4.7, 3.0, 0], { steps: [0] });
    kit.label("Hydrogen bond, residue n to n + 4", [0, 3.85, 0], {
      steps: [1],
      tone: "#E9B21E",
    });
    kit.label("Disulphide link, Cys to Cys", [2.1, 0.75, 0.6], {
      to: [0.4, 1.5, 0.3],
      steps: [2],
      tone: "#F0C419",
    });
    kit.label("Attraction, Glu⁻ to Lys⁺", [-2.9, 3.1, 0.6], {
      to: [-0.15, 2.65, 0.3],
      steps: [2],
      tone: COLORS.brand,
    });
    kit.label("α chain", [-2.75, 4.35, 0.4], { steps: [3], tone: CHAINS[0] });
    kit.label("β chain", [2.75, 4.35, 0], { steps: [3], tone: CHAINS[1] });
    kit.label("Haem", [-2.3, 0.35, 0.6], { steps: [3], tone: "#7F1D1D" });

    const level = follower(0, 2.6);
    return ({ t, dt, step }) => {
      const l = level(step, dt);
      const from = Math.min(3, Math.floor(l + 0.001));
      const u = smooth(l - from);
      const shrink = 1 - smooth(l, 2.35, 2.9);
      const points = beads.map((_, i) =>
        mix(SHAPES[from](i), SHAPES[Math.min(3, from + 1)](i), u),
      );
      beads.forEach((bead, i) => {
        points[i][1] += Math.sin(t * 1.1 + i * 0.6) * 0.025;
        bead.position.set(...points[i]);
        grow(bead, shrink);
        if (i) sticks[i].set(points[i - 1], points[i], shrink > 0.5);
      });
      ties.forEach((tie, i) => {
        // The loop between the two folded helices has no helical bonds.
        const inHelix = step < 2 || i + 4 < 9 || i >= 13;
        tie(
          points[i],
          points[i + 4],
          (step === 1 && l > 0.93) || (step === 2 && l > 1.95 && inHelix),
        );
      });
      const foldedNow = step === 2 && l > 1.93;
      bridge.set(points[1], points[20], foldedNow);
      ionic(points[5], points[15], foldedNow);
      units.forEach((unit, k) =>
        grow(unit, smooth(l, 2.4 + k * 0.08, 2.75 + k * 0.08) * 0.82),
      );
    };
  },
};

export default function ProteinLevels() {
  return <Stage lab={lab} about={ABOUT["protein-levels"]} />;
}
