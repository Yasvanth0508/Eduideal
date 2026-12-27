"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { noise, smooth, wrap } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { shade } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  hotplate,
  NEW,
  processLab,
  reaction,
  TETRA,
} from "../../organic/3d-models/shapes";
import type { V3 } from "../../electrochemistry/3d-models/kit";

const GREEN = "#1E8E4E";
const PURPLE = "#8E2390";
const DARK = "#2B2A2E";
const oxygens = (size: number): V3[] =>
  TETRA.map(([x, y, z]) => at(x * size, y * size - 0.1, z * size));

export const lab = processLab({
  title: "Making Potassium Permanganate",
  badge: "9.1 · BLACK → GREEN → PURPLE",
  view: { position: [0.1, 3.5, 9], target: [0, 1.95, 0] },
  modes: [
    reaction({
      id: "fusion",
      label: "1. Heat with KOH and air",
      view: { position: [0.1, 3.8, 10.2], target: [0, 1.9, 0] },
      final: 2,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Start with pyrolusite, MnO₂",
          text: "Black MnO₂ powder is mixed with white pellets of KOH in a crucible. Manganese is in the +4 state.",
        },
        {
          f: 1,
          title: "Heat strongly in air",
          text: "The mixture melts. Oxygen from the air enters and takes electrons from manganese.",
        },
        {
          f: 2,
          title: "A dark green mass",
          text: "The product is potassium manganate, with manganese in the +6 state. Steam escapes.",
          equation: "2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O",
        },
      ],
      legend: [
        [DARK, "MnO₂, black"],
        ["#F1F5F9", "KOH"],
        [ATOM.O, "Oxygen from air"],
        [GREEN, "K₂MnO₄, green"],
      ],
      takeaway:
        "First stage: Mn +4 is oxidised to +6 by oxygen in a strongly alkaline melt.",
      extra(kit) {
        const heat = hotplate(kit, 0, 2);
        const { liquid } = kit.beaker([0, 0.26, 0], 1.45, 1.75, DARK, 0.7);
        const grains = Array.from({ length: 34 }, (_, i) => {
          const pellet = i % 3 === 0;
          const angle = noise(i) * 6.28;
          const far = Math.sqrt(noise(i, 2)) * 1.15;
          const ball = kit.ion(
            "",
            pellet ? "#F1F5F9" : DARK,
            pellet ? 0.19 : 0.17,
          );
          return {
            ball,
            at: [
              Math.cos(angle) * far,
              0.5 + noise(i, 3) * 0.75,
              Math.sin(angle) * far,
            ] as V3,
          };
        });
        const oxygen = Array.from({ length: 5 }, () => {
          const pair = kit.group();
          kit.ion("O", ATOM.O, 0.2, pair).position.x = -0.18;
          kit.ion("O", ATOM.O, 0.2, pair).position.x = 0.18;
          return pair;
        });
        const steam = kit.bubbles(16, "#CFE8FA", 0.15);
        kit.label("O₂ from air", [-2.6, 3.7, 0.3], {
          steps: [1],
          tone: ATOM.O,
        });
        kit.label("Steam", [1.75, 3.7, 0.3], { steps: [2], tone: ATOM.water });
        return ({ t }, u) => {
          heat(smooth(u, 0.1, 0.9));
          const melt = smooth(u, 0.45, 1.25);
          liquid.setLevel(0.25 + 0.75 * melt);
          liquid.setColor(shade([DARK, DARK, GREEN], u), 0.35 + 0.45 * melt);
          grains.forEach(({ ball, at: [x, y, z] }, i) => {
            ball.position.set(x, y + melt * 0.05 * Math.sin(t * 3 + i), z);
            grow(ball, 1 - melt);
          });
          oxygen.forEach((pair, i) => {
            const s = wrap(t * 0.26 + i / 5);
            pair.position.set(
              (noise(i, 5) - 0.5) * 3.4 * (1 - s),
              4.1 - s * 2.8,
              0.4,
            );
            pair.rotation.z = t + i;
            grow(
              pair,
              u > 0.5 && u < 1.75 ? Math.min(1, s * 6, (1 - s) * 5) : 0,
            );
          });
          steam(t, [0.2, 1.7, 0], 2.2, [1.8, 0.3, 1], u > 1.4, 0.35);
        };
      },
    }),
    reaction({
      id: "anode",
      label: "2. Electrolytic oxidation",
      view: { position: [0.1, 3.8, 11.4], target: [0, 2.15, 0] },
      final: 1,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Pass current through the green solution",
          text: "The green mass is dissolved in water. Two electrodes are dipped in it.",
        },
        {
          f: 1,
          title: "Green turns purple at the anode",
          text: "Each manganate ion gives one electron to the anode and becomes purple permanganate. Hydrogen gas forms at the cathode.",
          equation: "MnO₄²⁻ → MnO₄⁻ + e⁻",
        },
      ],
      legend: [
        [GREEN, "Manganate, MnO₄²⁻"],
        [PURPLE, "Permanganate, MnO₄⁻"],
        ["#C0222E", "Anode (+)"],
        ["#2563EB", "Cathode (−)"],
        ["#FACC15", "Electron"],
      ],
      takeaway:
        "Chlorine or ozone can do the same job as the anode: 2K₂MnO₄ + Cl₂ → 2KMnO₄ + 2KCl.",
      extra(kit) {
        const { liquid } = kit.beaker([0, 0, 0], 2.15, 2.45, GREEN, 1.85);
        const graphite = kit.material("#3B4048");
        kit.box([0.36, 2.7, 0.3], graphite, [-1.15, 1.75, 0]);
        kit.box([0.36, 2.7, 0.3], graphite, [1.15, 1.75, 0]);
        kit.supply([0, 4.05, 0], false);
        const left = kit.wire(
          [
            [-1.15, 3.1, 0],
            [-1.15, 4.05, 0],
            [-0.95, 4.05, 0],
          ],
          "#C0222E",
        );
        const right = kit.wire(
          [
            [0.95, 4.05, 0],
            [1.15, 4.05, 0],
            [1.15, 3.1, 0],
          ],
          "#2563EB",
        );
        const flow = [kit.electrons(3), kit.electrons(3)];
        const ions = Array.from({ length: 9 }, (_, i) => ({
          old: kit.ion("", GREEN, 0.2),
          fresh: kit.ion("", PURPLE, 0.2),
          turn: i / 9,
          y: 0.45 + noise(i, 3) * 1.15,
        }));
        const fizz = kit.bubbles(22, "#ffffff", 0.1);
        kit.label("Anode +", [-2.35, 3.05, 0.3], { tone: "#C0222E" });
        kit.label("Cathode −", [2.35, 3.05, 0.3], { tone: "#2563EB" });
        kit.label("H₂", [1.75, 2.55, 0.3], { steps: [1] });
        return ({ t }, u) => {
          const on = u > 0.4;
          const done = on ? smooth(t, 2.5, 9) : 0;
          liquid.setColor(
            new THREE.Color(GREEN).lerp(new THREE.Color(PURPLE), done),
            0.42,
          );
          kit.travel(flow[0], left, t * 0.6, on);
          kit.travel(flow[1], right, t * 0.6, on);
          ions.forEach(({ old, fresh, turn, y }, i) => {
            const s = wrap(turn + t * 0.075);
            const near = s < 0.5 ? smooth(s * 2) : smooth(2 - s * 2);
            const x = 1.5 - near * 2.35 + 0.15 * Math.sin(i * 3);
            for (const ball of [old, fresh])
              ball.position.set(
                on ? x : 1.6 - (i / 8) * 3.2,
                y,
                0.75 + 0.3 * Math.sin(i * 2.3),
              );
            const purple = on && (s > 0.47 || done > 0.98);
            old.visible = !purple;
            fresh.visible = purple;
          });
          fizz(t, [1.4, 0.4, 0.2], 1.5, [0.35, 1.1, 0.4], on, 0.5);
        };
      },
    }),
    reaction({
      id: "ions",
      label: "Inside the ion",
      final: 1,
      atoms: {
        G: a("Mn", [at(0, -0.1), 0], { color: GREEN, r: 0.42 }),
        P: a("Mn", [0, at(0, -0.1)], { color: PURPLE, r: 0.42 }),
        ...Object.fromEntries(
          TETRA.map((_, i) => [
            `O${i}`,
            a("O", [oxygens(1.32)[i], oxygens(1.22)[i]], {
              r: 0.42,
              charge: i === 1 ? "--" : i === 0 ? "- " : undefined,
            }),
          ]),
        ),
      } as Record<"G" | "P" | "O0" | "O1" | "O2" | "O3", ReturnType<typeof a>>,
      links: [
        ["G", "O0", "10"],
        ["G", "O1", "10"],
        ["G", "O2", "20"],
        ["G", "O3", "20"],
        ["P", "O0", "02", NEW],
        ["P", "O1", "01"],
        ["P", "O2", "02"],
        ["P", "O3", "02"],
      ],
      steps: [
        {
          f: 0,
          title: "Manganate ion, MnO₄²⁻",
          text: "Four oxygen atoms sit around manganese in a tetrahedron. One d electron, in pink, is left unpaired, so the ion is paramagnetic.",
          equation: "Mn +6, 3d¹, green",
        },
        {
          f: 1,
          title: "Permanganate ion, MnO₄⁻",
          text: "The last d electron has been removed. The shape is the same, the charge is −1, and the ion is diamagnetic.",
          equation: "Mn +7, 3d⁰, purple",
        },
      ],
      legend: [
        [GREEN, "Manganese, +6"],
        [PURPLE, "Manganese, +7"],
        [ATOM.O, "Oxygen"],
        ["#E11D8F", "Unpaired electron"],
      ],
      takeaway:
        "Both ions are tetrahedral. Losing one electron changes green to purple.",
      extra(kit, scene) {
        const electron = kit.ion("−", "#E11D8F", 0.19, scene);
        return ({ t }, u) => {
          const go = smooth(u, 0.1, 0.9);
          electron.position.set(
            -0.55 - go * 2.3,
            2.62 + go * 1 + 0.05 * Math.sin(t * 3),
            0.5,
          );
        };
      },
    }),
  ],
});

export default function PermanganateMaking() {
  return <Stage lab={lab} about={ABOUT["permanganate-making"]} />;
}
