"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import * as THREE from "three";
import type { Lab, Mode } from "../../electrochemistry/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { add, bond, dots } from "../../biomolecules/3d-models/mol";
import { ATOM, L, R } from "./bits";

/** pKb in water, NCERT Table 9.3. */
const PKB: Record<string, number[]> = {
  methyl: [4.75, 3.38, 3.27, 4.22],
  ethyl: [4.75, 3.29, 3.0, 3.25],
};
const GAS = [0.7, 1.35, 2.0, 2.65];
const height = (mode: string, i: number) =>
  mode === "gas" ? GAS[i] : 0.35 + (5 - PKB[mode][i]) * 1.15;
const formula: Record<string, string[]> = {
  gas: ["NH₃", "RNH₂", "R₂NH", "R₃N"],
  methyl: ["NH₃", "CH₃NH₂", "(CH₃)₂NH", "(CH₃)₃N"],
  ethyl: ["NH₃", "C₂H₅NH₂", "(C₂H₅)₂NH", "(C₂H₅)₃N"],
};
const podium: Mode["legend"] = [L.N, L.H, L.R, ["#E98A15", "Basic strength"]];
const close = (x: number) => ({
  position: [x, 2.9, 8] as V3,
  target: [x, 1.85, 0] as V3,
});

export const lab: Lab = {
  title: "Which Amine Is the Stronger Base?",
  badge: "5.4–6.5 · BASIC STRENGTH",
  view: { position: [0, 3.9, 10.2], target: [0, 1.95, 0] },
  readouts: (_, mode) =>
    PKB[mode]
      ? PKB[mode].map((value, i) => [
          formula[mode][i],
          `pK_b ${value.toFixed(2)}`,
        ])
      : mode === "gas"
        ? [["Order", "3° > 2° > 1° > NH₃"]]
        : [["Hydrogen bonds to water", "1°: 3 · 2°: 2 · 3°: 1"]],
  modes: [
    {
      id: "gas",
      label: "Gas phase",
      steps: [
        {
          title: "Alkyl groups push electrons",
          text: "Each alkyl group R releases electrons towards nitrogen (+I effect). The lone pair becomes easier to share.",
        },
        {
          title: "More groups, stronger base",
          text: "With no water around, only this push matters. The tertiary amine is the strongest base.",
          equation: "NH₃ < 1° < 2° < 3°",
        },
      ],
      legend: podium,
      takeaway:
        "In the gas phase basicity rises with the number of alkyl groups. Column heights show the order only.",
    },
    {
      id: "solvation",
      label: "Water helps",
      view: { position: [0, 3.6, 10.8], target: [0, 1.95, 0] },
      steps: [
        {
          title: "Water holds the ammonium ion",
          text: "After taking H⁺ the amine becomes a positive ion. Water steadies it through hydrogen bonds.",
          equation: "R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻",
        },
        {
          title: "1° ion · three hydrogen bonds",
          text: "Three N–H hydrogens can bond to three water molecules. This ion is the best supported.",
          view: close(-3.4),
        },
        {
          title: "2° ion · two hydrogen bonds",
          text: "One more alkyl group, one hydrogen bond less.",
          view: close(0),
        },
        {
          title: "3° ion · one hydrogen bond",
          text: "Three bulky groups crowd nitrogen. Little water gets close and H⁺ also finds it hard to approach. This is steric hindrance.",
          view: close(3.4),
        },
      ],
      legend: [L.N, L.H, L.R, L.O, [ATOM.water, "Hydrogen bond"]],
      takeaway:
        "Water favours 1° over 2° over 3°. This works against the push of the alkyl groups.",
    },
    {
      id: "methyl",
      label: "Methylamines",
      steps: [
        {
          title: "All effects together",
          text: "In water the push of the groups, the support of water and crowding all act at once.",
        },
        {
          title: "Dimethylamine wins",
          text: "The 2° amine has the best balance. The 3° amine falls behind because it is crowded and poorly supported by water.",
          equation: "2° > 1° > 3° > NH₃",
        },
      ],
      legend: podium,
      takeaway: "Methylamines in water: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.",
    },
    {
      id: "ethyl",
      label: "Ethylamines",
      steps: [
        {
          title: "Bigger groups push harder",
          text: "Ethyl groups release electrons more strongly than methyl groups.",
        },
        {
          title: "Here 3° beats 1°",
          text: "The stronger push lifts the tertiary amine above the primary one. The 2° amine is still first.",
          equation: "2° > 3° > 1° > NH₃",
        },
      ],
      legend: podium,
      takeaway:
        "Ethylamines in water: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃. A smaller pK_b means a stronger base.",
    },
  ],
  build(kit, mode) {
    const tips: V3[] = [
      [0, 0.62, 0],
      [-0.56, -0.28, 0.12],
      [0.56, -0.28, 0.12],
    ];
    if (mode === "solvation") {
      const scenes = [0, 1, 2].map((k) => {
        const x = (k - 1) * 3.4;
        // The steps about one ion hide the other two.
        const steps = [0, k + 1];
        const scene = kit.group();
        kit.shadow(x, 0, 3, 2.4, scene);
        const group = kit.group([x, 2.1, 0], scene);
        kit.ion("N", ATOM.N, 0.34, group);
        const plus = kit.ion("+", "#C0222E", 0.16, group);
        plus.position.set(0.3, 0.3, 0.2);
        kit.label(["1° ion", "2° ion", "3° ion"][k], [x, 0.3, 1], {
          steps,
          tone: ATOM.N,
        });
        const around: V3[] = [
          [0, 0.72, 0],
          [0.72, 0, 0],
          [0, -0.72, 0],
          [-0.72, 0, 0],
        ];
        const lines: {
          from: V3;
          to: V3;
          draw: ReturnType<typeof dots>;
          ball: THREE.Object3D;
        }[] = [];
        around.forEach((tip, i) => {
          const hydrogen = i < 3 - k;
          const ball = kit.ion(
            hydrogen ? "H" : "R",
            hydrogen ? ATOM.H : R,
            hydrogen ? 0.17 : 0.33,
            group,
            hydrogen ? "#334155" : "#ffffff",
          );
          ball.position.set(...tip);
          bond(kit, group).set([0, 0, 0], tip);
          if (!hydrogen) return;
          const away = tip.map((value) => value * 1.98) as V3;
          const water = kit.group(away, group);
          kit.ion("O", ATOM.O, 0.23, water);
          for (const side of [-1, 1]) {
            const spread = side * 0.62;
            const direction = Math.atan2(tip[1], tip[0]) + spread;
            const place: V3 = [
              Math.cos(direction) * 0.34,
              Math.sin(direction) * 0.34,
              0,
            ];
            kit.ion("", ATOM.H, 0.12, water).position.set(...place);
          }
          lines.push({
            from: tip,
            to: away,
            draw: dots(kit, 3, ATOM.water, group, 0.045),
            ball: water,
          });
        });
        return { scene, steps, group, lines, k };
      });
      return ({ t, step }) => {
        scenes.forEach(({ scene, steps, group, lines, k }) => {
          scene.visible = steps.includes(step);
          group.rotation.y = Math.sin(t * 0.6 + k) * 0.16;
          lines.forEach(({ from, to, draw, ball }, i) => {
            const breathe = 1 + 0.03 * Math.sin(t * 2 + i * 2);
            ball.position.set(to[0] * breathe, to[1] * breathe, to[2]);
            draw(from, ball.position);
          });
        });
      };
    }

    const best = mode === "gas" ? 3 : 2;
    const items = [0, 1, 2, 3].map((i) => {
      const x = (i - 1.5) * 1.95;
      const tall = height(mode, i);
      kit.shadow(x, 0, 2.2, 1.8);
      const column = kit.cylinder(
        0.62,
        1,
        kit.material(i === best ? "#E98A15" : "#F3C98B", { roughness: 0.5 }),
        [x, 0.5, 0],
      );
      kit.label(formula[mode][i], [x, 0.26, 0.95], {
        tone: i === best ? "#E98A15" : undefined,
      });
      const molecule = kit.group([x, 0, 0]);
      kit.ion("N", ATOM.N, 0.31, molecule);
      const arrows: THREE.Object3D[] = [];
      tips.forEach((tip, n) => {
        const alkyl = n < i;
        const place = alkyl ? (tip.map((value) => value * 1.15) as V3) : tip;
        const ball = kit.ion(
          alkyl
            ? mode === "ethyl"
              ? "Et"
              : mode === "methyl"
                ? "Me"
                : "R"
            : "H",
          alkyl ? R : ATOM.H,
          alkyl ? (mode === "ethyl" ? 0.31 : 0.26) : 0.16,
          molecule,
          alkyl ? "#ffffff" : "#334155",
        );
        ball.position.set(...place);
        bond(kit, molecule).set([0, 0, 0], place);
        if (alkyl) arrows.push(kit.ion("", "#FACC15", 0.07, molecule));
      });
      return { x, tall, column, molecule, arrows };
    });
    let grown = 0;
    return ({ t, dt }) => {
      grown = Math.min(1, grown + dt * 0.7);
      items.forEach(({ tall, column, molecule, arrows }, i) => {
        const size = tall * (1 - (1 - grown) ** 3);
        column.scale.y = Math.max(0.01, size);
        column.position.y = size / 2;
        molecule.position.y = size + 0.78 + Math.sin(t * 1.4 + i) * 0.04;
        molecule.rotation.y = Math.sin(t * 0.7 + i) * 0.25;
        // Electrons drift along each bond towards nitrogen.
        arrows.forEach((dot, n) => {
          const u = (t * 0.6 + n / 3) % 1;
          dot.position.set(
            ...add(
              [0, 0, 0.13],
              tips[n].map((value) => value * 1.1 * (1 - u * 0.85)) as V3,
            ),
          );
          dot.scale.setScalar(Math.max(0.01, Math.sin(u * Math.PI)));
        });
      });
    };
  },
};

export default function BasicStrength() {
  return <Stage lab={lab} about={ABOUT["basic-strength"]} />;
}
