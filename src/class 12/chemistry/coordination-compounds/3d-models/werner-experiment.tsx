"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import { dots, grow } from "../../biomolecules/3d-models/mol";
import {
  DIRS,
  LIG,
  M,
  model,
  complex,
} from "../../inorganic/3d-models/complex";
import {
  a,
  at,
  mixed,
  parts,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const FREE = "#8FD3A8";
const GOLD = "#E9A20B";
const COMPOUNDS = [
  { x: -2.75, name: "CoCl₃·6NH₃", tone: "#D9A514", inside: 0 },
  { x: 0, name: "CoCl₃·5NH₃", tone: "#8E44AD", inside: 1 },
  { x: 2.75, name: "CoCl₃·4NH₃", tone: "#2E9E5B", inside: 2 },
];

const FAR = 1.3;
const inner = complex(
  "c",
  M.Co,
  [LIG.NH3, LIG.NH3, LIG.Cl, LIG.NH3, LIG.NH3, LIG.NH3],
  DIRS.octa,
  [{ far: FAR }],
);
const outer: Record<string, ReturnType<typeof a>> = {
  X1: a("Cl⁻", [at(-2.7, 1), at(-2.7, 1), at(-2.7, 1), at(-3.35, 1.2)], {
    color: FREE,
    r: 0.38,
  }),
  X2: a("Cl⁻", [at(-2.7, -1), at(-2.7, -1), at(-2.7, -1), at(-3.35, -1.2)], {
    color: FREE,
    r: 0.38,
  }),
};

export const lab = processLab({
  title: "Werner's Experiment",
  badge: "4.1–4.3 · PRIMARY AND SECONDARY VALENCY",
  view: { position: [0.1, 3.7, 9.9], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "silver",
      label: "Counting AgCl",
      final: 2,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Three compounds of cobalt",
          text: "Each has three chlorines for one cobalt, but a different number of ammonia molecules. The colours are different too.",
        },
        {
          f: 1,
          title: "Dissolve them in water",
          text: "Chlorines bonded to cobalt stay. Only the pale green chloride ions outside the complex are free to leave.",
        },
        {
          f: 2,
          title: "Add AgNO₃ and count",
          text: "Free chloride falls as white AgCl. The first gives three, the second two and the third one. So chlorine is held in two different ways.",
          equation: "Ag⁺ + Cl⁻ → AgCl↓",
        },
      ],
      legend: [
        [M.Co[1], "Cobalt"],
        [LIG.NH3[1], "Ammonia"],
        [LIG.Cl[1], "Bonded chloride"],
        [FREE, "Free chloride"],
        ["#F8FAFC", "AgCl, white solid"],
      ],
      takeaway:
        "Only chloride outside the coordination sphere reacts with AgNO₃.",
      extra(kit) {
        const runs = COMPOUNDS.map(({ x, name, tone, inside }) => {
          const { group } = model(kit, {
            metal: M.Co,
            ligands: DIRS.octa.map((_, i) => (i < inside ? LIG.Cl : LIG.NH3)),
            dirs: DIRS.octa,
            place: [x, 3.35, 0],
          });
          group.scale.setScalar(0.62);
          const { liquid } = kit.beaker([x, 0, 0], 0.95, 1.85, tone, 1.25);
          liquid.setColor(new THREE.Color(tone), 0.24);
          kit.label(name, [x, 0.08, 1.3], { tone });
          kit.label(`${3 - inside} AgCl`, [x, 2.05, 0.6], {
            steps: [2],
            tone: "#64748B",
          });
          const free = Array.from({ length: 3 - inside }, (_, i) => {
            const count = 3 - inside;
            const from: V3 = [
              x + 1.05 * (i % 2 ? 1 : -1) * (i === 2 ? 0.2 : 1),
              i === 2 ? 2.45 : 3.2,
              0.5,
            ];
            const down: V3 = [x + (i - (count - 1) / 2) * 0.5, 0.32, 0.25];
            return {
              ion: kit.ion("Cl⁻", FREE, 0.25),
              solid: kit.ion("AgCl", "#F1F5F9", 0.29, undefined, "#334155"),
              from,
              down,
            };
          });
          const drops = [0, 1].map(() => kit.ion("Ag⁺", "#8493A8", 0.17));
          return { group, free, drops, x };
        });
        return ({ t }, u) =>
          runs.forEach(({ group, free, drops, x }) => {
            group.rotation.set(0.42, 0.5 + Math.sin(t * 0.4) * 0.3, 0);
            free.forEach(({ ion, solid, from, down }, i) => {
              const go = smooth(u, 0.1 + i * 0.1, 0.9 + i * 0.03);
              const settle = smooth(u, 1.2 + i * 0.1, 1.9);
              const swim: V3 = [x + (i - 0.8) * 0.5, 0.85, 0.3];
              const place = from.map(
                (value, k) =>
                  value + (swim[k] - value) * go + (down[k] - swim[k]) * settle,
              ) as V3;
              ion.position.set(
                place[0],
                place[1] + 0.04 * Math.sin(t * 2 + i),
                place[2],
              );
              solid.position.set(...place);
              grow(ion, u < 1.55 ? 1 : 0);
              grow(solid, u >= 1.55 ? 1 : 0);
            });
            drops.forEach((drop, i) => {
              const s = wrap(t * 0.6 + i / 2);
              drop.position.set(x + 0.55, 2.5 - s * 1.3, 0.3);
              grow(drop, u > 1.05 && u < 1.8 ? Math.min(1, s * 6) : 0);
            });
          });
      },
    }),
    mixed({
      id: "valency",
      label: "Two kinds of valency",
      final: 3,
      ...parts(inner, { atoms: outer, links: [] }),
      view: { position: [0.1, 3.1, 9.2], target: [0, 2.15, 0] },
      steps: [
        {
          f: 0,
          title: "Secondary valency: solid lines",
          text: "Six groups are joined to cobalt: five ammonia and one chloride. This is the coordination number.",
          equation: "Secondary valency = 6",
        },
        {
          f: 1,
          title: "Primary valency: dotted lines",
          text: "Cobalt is +3, so three chloride ions balance its charge. Golden dots join them to cobalt.",
          equation: "Primary valency = 3",
        },
        {
          f: 2,
          title: "One chloride does both jobs",
          text: "The dark green chloride satisfies a primary and a secondary valency, so it has both kinds of line.",
        },
        {
          f: 3,
          title: "Only the outer ones ionise",
          text: "In water the two outer chloride ions leave. The dark green one stays with cobalt.",
          equation: "[Co(NH₃)₅Cl]Cl₂ → [Co(NH₃)₅Cl]²⁺ + 2Cl⁻",
        },
      ],
      legend: [
        [M.Co[1], "Cobalt"],
        ["#94A0AF", "Secondary valency"],
        [GOLD, "Primary valency"],
        [LIG.Cl[1], "Chloride with both"],
        [FREE, "Free chloride"],
      ],
      takeaway:
        "Primary valency: ionisable, no fixed direction. Secondary valency: not ionisable, fixed directions, so it gives the shape.",
      extra(kit, scene, balls) {
        const lines = [balls.X1, balls.X2, balls.c2].map((ball) => ({
          ball,
          show: dots(kit, 8, GOLD, scene, 0.055),
        }));
        return (_, u) =>
          lines.forEach(({ ball, show }, i) => {
            const from = balls.cM.position.clone();
            const to = ball.position.clone();
            if (i === 2) {
              from.y += 0.2;
              to.y += 0.2;
              from.z += 0.3;
              to.z += 0.5;
            }
            show(from, to, u > 0.5 && (i === 2 || u < 2.4));
          });
      },
    }),
  ],
});

export default function WernerExperiment() {
  return <Stage lab={lab} about={ABOUT["werner-experiment"]} />;
}
