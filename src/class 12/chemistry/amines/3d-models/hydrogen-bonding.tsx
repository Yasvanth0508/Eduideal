"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import type { Lab } from "../../electrochemistry/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { add, bond, dots, grow } from "../../biomolecules/3d-models/mol";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import { ATOM, L, R } from "./bits";

/** NCERT Table 9.2: isomeric amines of molar mass 73. */
const KINDS = [
  { name: "1° · butan-1-amine", short: "1°", point: 350.8, free: 2 },
  { name: "2° · diethylamine", short: "2°", point: 329.3, free: 1 },
  { name: "3° · ethyldimethylamine", short: "3°", point: 310.5, free: 0 },
];
const near = (x: number) => ({
  position: [x + 0.3, 2.9, 7.4] as V3,
  target: [x + 0.3, 1.75, 0] as V3,
});

export const lab: Lab = {
  title: "Hydrogen Bonding in Amines",
  badge: "4.2–4.4 · BOILING AND DISSOLVING",
  view: { position: [0.2, 3.4, 10.4], target: [0.2, 1.8, 0] },
  controls: [
    {
      id: "carbon",
      label: "Carbon atoms in R",
      min: 1,
      max: 6,
      step: 1,
      initial: 1,
      display: (v) => v.toFixed(0),
      modes: ["water"],
    },
  ],
  readouts: (v, mode) =>
    mode === "boiling"
      ? KINDS.map(({ name, point }) => [name, `${point} K`])
      : [
          ["Part that likes water", "–NH₂"],
          [
            "Solubility in water",
            v.carbon < 3 ? "High" : v.carbon < 5 ? "Falling" : "Low",
          ],
        ],
  modes: [
    {
      id: "boiling",
      label: "Boiling point",
      steps: [
        {
          title: "Three amines of equal mass",
          text: "All three are C₄H₁₁N, so any difference comes from hydrogen bonding. Dotted lines are hydrogen bonds.",
        },
        {
          title: "1° amine · strongest network",
          text: "Each nitrogen has two N–H hydrogens to share, so molecules hold on to each other well.",
          equation: "N–H···N",
          view: near(-3.1),
        },
        {
          title: "2° amine · weaker network",
          text: "Only one N–H hydrogen per molecule, so there are fewer hydrogen bonds.",
          view: near(0),
        },
        {
          title: "3° amine · no network",
          text: "There is no N–H bond at all. The molecules cannot hydrogen bond to one another and separate easily.",
          view: near(3.1),
        },
        {
          title: "The order of boiling points",
          text: "The more hydrogen bonds to break, the more heat is needed. Compare the orange columns.",
          equation: "1° > 2° > 3°",
        },
      ],
      legend: [
        L.N,
        L.H,
        L.R,
        [ATOM.water, "Hydrogen bond"],
        ["#E98A15", "Boiling point"],
      ],
      takeaway:
        "For isomeric amines the boiling point falls from 1° to 3° because N–H hydrogens are lost.",
    },
    {
      id: "water",
      label: "In water",
      steps: [
        {
          title: "Small amines dissolve",
          text: "Water bonds to the amine in both directions: N–H···O and O–H···N.",
          set: { carbon: 1 },
        },
        {
          title: "A longer carbon chain",
          text: "The alkyl part cannot hydrogen bond. As it grows, it keeps water away and solubility falls.",
          set: { carbon: 6 },
        },
        {
          title: "Why alcohols dissolve better",
          text: "Oxygen is more electronegative than nitrogen. O–H···O bonds in alcohols are stronger than the bonds an amine can make.",
          equation: "O–H···O stronger than N–H···O",
          set: { carbon: 3 },
        },
      ],
      legend: [L.N, L.O, L.H, L.R, [ATOM.water, "Hydrogen bond"]],
      takeaway:
        "Lower amines are soluble in water. Solubility falls as the alkyl part becomes larger.",
      view: { position: [0.2, 3.1, 8.8], target: [0.2, 2.05, 0] },
    },
  ],
  build(kit, mode) {
    if (mode === "boiling") {
      const parts = KINDS.map(({ short, point, free }, k) => {
        const x = (k - 1) * 3.1;
        // The steps about one amine hide the other two.
        const steps = [0, k + 1, 4];
        const scene = kit.group();
        kit.shadow(x, 0, 3, 2.4, scene);
        kit.cylinder(1.12, 0.14, kit.material("#E2E8F0"), [x, 0.08, 0], scene);
        kit.label(short, [x, 0.36, 1.1], { tone: ATOM.N, steps });
        const column: V3 = [x + 1.4, 0, 0.2];
        kit.label(`${point} K`, [x + 1.4, 3.0, 0.2], {
          tone: "#E98A15",
          steps,
        });
        gauge(kit, column, 2.7, "#E98A15", 0.15, scene)((point - 270) / 90);
        // Three molecules in a column. Free N–H bonds point up and to the right.
        const groups = [0.75, 1.9, 3.05].map((y, i) => {
          const place: V3 = [x - 0.25 + (i % 2) * 0.16, y, 0];
          const group = kit.group(place, scene);
          kit.ion("N", ATOM.N, 0.24, group);
          const tips: V3[] = [
            [0, 0.44, 0.05],
            [0.45, -0.12, 0.05],
            [-0.5, -0.12, 0],
          ];
          tips.forEach((tip, n) => {
            const ball =
              n < free
                ? kit.ion("H", ATOM.H, 0.14, group, "#334155")
                : kit.ion("R", R, 0.22, group);
            ball.position.set(...tip);
            bond(kit, group).set([0, 0, 0], tip);
          });
          // The second N–H of a 1° amine reaches out to further molecules.
          const side = dots(kit, 3, ATOM.water, group, 0.045);
          side([0.52, -0.12, 0.05], [1.12, -0.2, 0.05], free === 2);
          return { group, place, tips };
        });
        const links = [0, 1].map(() => dots(kit, 3, ATOM.water, scene, 0.05));
        return { scene, steps, groups, links, free, x };
      });
      return ({ t, step }) => {
        parts.forEach(({ scene, steps, groups, links, free, x }) => {
          scene.visible = steps.includes(step);
          groups.forEach(({ group, place }, i) => {
            const loose = [0.17, 0.05, 0.03][free];
            group.position.set(
              place[0] + Math.sin(t * 1.3 + i * 2 + x) * loose,
              place[1] + Math.cos(t * 1.1 + i * 2.6 + x) * loose * 0.7,
              place[2],
            );
          });
          links.forEach((show, i) => {
            const from = groups[i];
            const to = groups[i + 1].group.position;
            const tip = add(from.group.position.toArray(), from.tips[0]);
            show(tip, to, free > 0);
          });
        });
      };
    }

    kit.shadow(0, 0, 7.4, 2.6);
    const nitrogen: V3 = [0.75, 2.05, 0];
    const amine = kit.group();
    kit.ion("N", ATOM.N, 0.36, amine).position.set(...nitrogen);
    const tips: V3[] = [
      [1.35, 2.75, 0.1],
      [1.35, 1.35, 0.1],
    ];
    tips.forEach((tip) => {
      kit.ion("H", ATOM.H, 0.19, amine, "#334155").position.set(...tip);
      bond(kit, amine).set(nitrogen, tip);
    });
    const chain = Array.from({ length: 6 }, (_, i) => {
      const spot: V3 = [0.05 - i * 0.72, 2.05 + (i % 2 ? 0.28 : -0.12), 0];
      const ball = kit.ion("C", R, 0.29, amine);
      ball.position.set(...spot);
      const stick = bond(kit, amine);
      return { ball, stick, spot };
    });
    const water = (place: V3, hydrogens: [V3, V3]) => {
      const group = kit.group(place);
      kit.ion("O", ATOM.O, 0.29, group);
      hydrogens.forEach((tip) => {
        kit.ion("H", ATOM.H, 0.16, group, "#334155").position.set(...tip);
        bond(kit, group).set([0, 0, 0], tip);
      });
      return { group, place };
    };
    const waters = [
      water(
        [2.55, 3.35, 0.1],
        [
          [0.45, 0.35, 0],
          [0.45, -0.3, 0],
        ],
      ),
      water(
        [2.55, 0.8, 0.1],
        [
          [0.45, 0.35, 0],
          [0.45, -0.3, 0],
        ],
      ),
      water(
        [0.55, 3.75, 0],
        [
          [0.02, -0.52, 0],
          [-0.5, 0.2, 0],
        ],
      ),
    ];
    const far = [
      water(
        [-1.4, 3.6, 0],
        [
          [0.4, 0.25, 0],
          [-0.4, 0.25, 0],
        ],
      ),
      water(
        [-2.4, 0.75, 0],
        [
          [0.4, -0.25, 0],
          [-0.4, -0.25, 0],
        ],
      ),
    ];
    const lines = [0, 1, 2].map(() =>
      dots(kit, 4, ATOM.water, undefined, 0.05),
    );
    kit.label("N–H···O", [2.75, 2.5, 0], { steps: [0] });
    kit.label("O–H···N", [-0.35, 3.05, 0], { steps: [0] });
    kit.label("Alkyl part repels water", [-1.9, 1.3, 0.3], {
      steps: [1],
      tone: R,
    });
    return ({ t, v }) => {
      const length = v.carbon;
      chain.forEach(({ ball, stick, spot }, i) => {
        const size = Math.min(1, Math.max(0, length - i));
        grow(ball, size);
        stick.set(i ? chain[i - 1].spot : nitrogen, spot, size > 0.5);
      });
      [...waters, ...far].forEach(({ group, place }, i) => {
        const push = i > 2 ? Math.max(0, length - 2) * 0.12 : 0;
        group.position.set(
          place[0] + Math.sin(t + i * 2) * 0.05,
          place[1] +
            Math.cos(t * 1.2 + i) * 0.05 +
            (i === 3 ? push : i === 4 ? -push * 0.4 : 0),
          place[2],
        );
      });
      lines[0](tips[0], waters[0].group.position);
      lines[1](tips[1], waters[1].group.position);
      lines[2](
        add(waters[2].group.position.toArray(), [0.02, -0.52, 0]),
        nitrogen,
      );
    };
  },
};

export default function HydrogenBonding() {
  return <Stage lab={lab} about={ABOUT["hydrogen-bonding"]} />;
}
