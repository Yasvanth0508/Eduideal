"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { between, shade } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  NEW,
  processLab,
  reaction,
  TETRA,
} from "../../organic/3d-models/shapes";

const PURPLE = "#8E2390";
const PINK = "#F3A6BE";
const GREEN = "#1E8E4E";
const BROWN = "#6B4A34";
const start = TETRA.map(([x, y, z]) => at(x * 1.2, y * 1.2 - 0.1, z * 1.2));
/** Where the four water molecules end up. */
const WATER: V3[] = [
  at(-2.3, 1.45),
  at(2.3, 1.45),
  at(2.3, -0.95),
  at(-2.3, -0.95),
];
const order = [0, 1, 2, 3];
const SIDE = [-1, 1, 1, -1];

export const lab = processLab({
  title: "KMnO₄ as an Oxidising Agent",
  badge: "9.1 · ACIDIC, NEUTRAL, ALKALINE",
  view: { position: [0.1, 3.3, 9], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "inside",
      label: "In acid, atom by atom",
      final: 2,
      atoms: {
        Mn: a("Mn", [at(0, -0.1)], { color: PURPLE, r: 0.42 }),
        ...Object.fromEntries(
          order.map((i) => [
            `O${i}`,
            a("O", [start[i], start[i], WATER[i]], {
              r: 0.36,
              charge: i === 1 ? "-  " : undefined,
            }),
          ]),
        ),
        ...Object.fromEntries(
          order.flatMap((i) =>
            [0, 1].map((k) => {
              const [wx, wy] = WATER[i];
              const [ox, oy, oz] = start[i];
              const side = SIDE[i];
              return [
                `H${i}${k}`,
                a(
                  "H",
                  [
                    [side * (3.3 - k * 0.55), wy + (k ? 0.28 : -0.5), 0.2],
                    [
                      ox + (i % 2 === 0 ? (k ? 0.72 : -0.72) : side * 0.62),
                      oy + (i === 0 ? 0.15 : i === 2 ? -0.35 : k ? 0.4 : -0.42),
                      oz + 0.25,
                    ],
                    [wx + (k ? 0.42 : -0.42), wy - 0.38, 0.1],
                  ],
                  { r: 0.18, charge: "++ " },
                ),
              ];
            }),
          ),
        ),
      } as Record<string, ReturnType<typeof a>>,
      links: [
        ["Mn", "O0", "2.0"],
        ["Mn", "O1", "1.0"],
        ["Mn", "O2", "2.0"],
        ["Mn", "O3", "2.0"],
        ...order.flatMap((i) =>
          [0, 1].map((k): [string, string, string, string] => [
            `O${i}`,
            `H${i}${k}`,
            "001",
            NEW,
          ]),
        ),
      ],
      steps: [
        {
          f: 0,
          title: "Permanganate in acid",
          text: "Mn is +7 and holds four oxygen atoms. Eight H⁺ ions from the acid are around it.",
          equation: "MnO₄⁻ + 8H⁺ + 5e⁻",
        },
        {
          f: 1,
          title: "Five electrons rush in",
          text: "Manganese takes five electrons from the substance being oxidised. Each oxygen attracts two H⁺ ions.",
        },
        {
          f: 2,
          title: "Four water molecules leave",
          text: "The oxygen atoms go off as water. Mn²⁺ is left, which is almost colourless, so the purple colour disappears.",
          equation: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",
        },
      ],
      legend: [
        [PURPLE, "Manganese, +7"],
        [PINK, "Manganese, +2"],
        [ATOM.O, "Oxygen"],
        [ATOM.H, "H⁺"],
        ["#FACC15", "Electron"],
      ],
      takeaway:
        "In acid, Mn goes from +7 to +2 and gains five electrons. This is its strongest oxidising action.",
      labels: [["Mn²⁺", ["Mn", 0, -0.75], [2], "#D4688C"]],
      extra(kit, scene, balls) {
        const paint = (balls.Mn.children[0] as THREE.Mesh)
          .material as THREE.MeshMatcapMaterial;
        const electrons = Array.from({ length: 5 }, () =>
          kit.ion("−", "#FACC15", 0.15, scene, "#713f12"),
        );
        return ({ t }, u) => {
          paint.color.copy(shade([PURPLE, "#B7609A", PINK], u));
          electrons.forEach((ball, i) => {
            const go = smooth(u, 0.1 + i * 0.08, 1 + i * 0.06);
            const x = (i - 2) * 0.62;
            ball.position.set(
              x * (1 - go) + 0.18 * (i - 2) * go,
              0.55 + go * 1.35,
              0.75 - go * 0.2,
            );
            ball.position.y += 0.04 * Math.sin(t * 3 + i);
            grow(ball, 1 - smooth(u, 1.2, 1.5));
          });
        };
      },
    }),
    reaction({
      id: "titration",
      label: "Titration with iron",
      final: 3,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.6, 11], target: [0, 2.4, 0] },
      steps: [
        {
          f: 0,
          title: "Purple in the burette, iron in the flask",
          text: "The flask holds pale green Fe²⁺ in dilute sulphuric acid. No indicator is needed.",
        },
        {
          f: 1,
          title: "Each drop loses its colour",
          text: "Fe²⁺ gives electrons to MnO₄⁻. The purple turns to nearly colourless Mn²⁺ at once.",
          equation: "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O",
        },
        {
          f: 2,
          title: "Iron(III) builds up",
          text: "The solution slowly becomes pale yellow as Fe²⁺ changes to Fe³⁺.",
        },
        {
          f: 3,
          title: "End point: a light pink stays",
          text: "When all Fe²⁺ is used up, one extra drop cannot react. Its pink colour stays and tells you to stop.",
        },
      ],
      legend: [
        [PURPLE, "KMnO₄ solution"],
        ["#A9D8B4", "Fe²⁺ solution"],
        ["#F2DE8A", "Fe³⁺ solution"],
        [PINK, "End point"],
      ],
      takeaway:
        "KMnO₄ is its own indicator. It oxidises oxalate to CO₂, iodide to I₂ and sulphite to sulphate in the same way.",
      extra(kit) {
        const steel = kit.metal("#94A3B8");
        kit.box([2.6, 0.14, 1.4], kit.material("#64748B"), [0.55, 0.07, -0.2]);
        kit.cylinder(0.06, 4.9, steel, [1.65, 2.5, -0.4]);
        kit.box([1.75, 0.08, 0.08], steel, [0.85, 3.55, -0.3]);
        const glass = kit.material("#DCEBF7", { opacity: 0.3 });
        const fill = kit.cylinder(0.14, 1, kit.material(PURPLE), [0, 3.4, 0]);
        kit.cylinder(0.19, 2.3, glass, [0, 3.55, 0]).renderOrder = 4;
        kit.cylinder(0.05, 0.42, glass, [0, 2.2, 0]);
        kit.box([0.34, 0.1, 0.1], kit.material("#C0222E"), [0, 2.42, 0.05]);
        const { liquid } = kit.beaker(
          [0, 0.14, 0],
          0.95,
          1.55,
          "#A9D8B4",
          0.75,
        );
        const drops = [0, 1, 2].map(() => kit.ion("", PURPLE, 0.075));
        const swirl = Array.from({ length: 4 }, () =>
          kit.mesh(
            new THREE.SphereGeometry(0.2, 14, 10),
            kit.material(PURPLE, { opacity: 0.4 }),
          ),
        );
        kit.label("KMnO₄", [-0.75, 3.9, 0.2], { tone: PURPLE });
        ["Fe²⁺", "Fe²⁺ → Fe³⁺", "Mostly Fe³⁺", "End point"].forEach((word, i) =>
          kit.label(word, [0, 0.12, 1.35], {
            steps: [i],
            tone: ["#5FA873", "#5FA873", "#C9A61E", "#D4688C"][i],
          }),
        );
        return ({ t }, u) => {
          const level = 2.15 - u * 0.5;
          fill.scale.y = level;
          fill.position.y = 2.42 + level / 2;
          liquid.setLevel(0.75 + u * 0.12);
          liquid.setColor(
            shade(["#A9D8B4", "#C6DCA0", "#F2DE8A", "#F28FB4"], u),
            0.55,
          );
          const runs = u > 0.12 && u < 2.95;
          drops.forEach((drop, i) => {
            const s = wrap(t * 0.8 + i / 3);
            drop.position.set(0, 2 - s * s * 1.1, 0);
            grow(drop, runs ? Math.min(1, s * 8) : 0);
          });
          swirl.forEach((spot, i) => {
            const s = wrap(t * 0.8 + i / 4);
            spot.visible = runs;
            spot.position.set(
              0.25 * Math.cos(i * 2 + s * 3),
              0.85 - s * 0.35,
              0.25 * Math.sin(i * 2 + s * 3) + 0.3,
            );
            spot.scale.setScalar(0.35 + s * 1.2);
            (spot.material as THREE.MeshMatcapMaterial).opacity = Math.max(
              0.01,
              0.45 * (1 - s),
            );
          });
        };
      },
    }),
    reaction({
      id: "media",
      label: "Three media",
      final: 2,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.8, 9.6], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "The same KMnO₄ in three beakers",
          text: "The first is acidic, the second neutral and the third strongly alkaline. Mn is +7 in all of them.",
        },
        {
          f: 1,
          title: "Electrons are taken in",
          text: "In acid each Mn takes five electrons. In neutral solution it takes three. In strong alkali it takes only one.",
        },
        {
          f: 2,
          title: "Three different products",
          text: "Acid gives nearly colourless Mn²⁺. Neutral gives a brown solid, MnO₂. Alkaline gives green manganate.",
          equation: "Mn +7 → +2, +4 or +6",
        },
      ],
      legend: [
        [PURPLE, "MnO₄⁻, +7"],
        ["#F8DCE6", "Mn²⁺, +2"],
        [BROWN, "MnO₂, +4"],
        [GREEN, "MnO₄²⁻, +6"],
        ["#FACC15", "Electron"],
      ],
      takeaway:
        "The medium decides how many electrons manganese accepts: 5 in acid, 3 in neutral, 1 in strong alkali.",
      extra(kit) {
        const runs = [
          {
            x: -2.6,
            name: "Acidic",
            end: "#F8DCE6",
            gain: 5,
            word: "Mn²⁺",
            alpha: 0.4,
          },
          {
            x: 0,
            name: "Neutral",
            end: "#E9DDD0",
            gain: 3,
            word: "MnO₂ solid",
            alpha: 0.45,
          },
          {
            x: 2.6,
            name: "Alkaline",
            end: GREEN,
            gain: 1,
            word: "MnO₄²⁻",
            alpha: 0.6,
          },
        ].map(({ x, name, end, gain, word, alpha }, k) => {
          const { liquid } = kit.beaker([x, 0, 0], 1.02, 2, PURPLE, 1.35);
          kit.label(name, [x, 0.1, 1.45], { steps: [0, 1] });
          kit.label(word, [x, 0.1, 1.45], {
            steps: [2],
            tone: [PINK, BROWN, GREEN][k],
          });
          kit.label(`+${gain} e⁻`, [x + 0.95, 3.35, 0.2], {
            steps: [1],
            tone: "#FACC15",
          });
          const electrons = Array.from({ length: gain }, () =>
            kit.ion("−", "#FACC15", 0.17, undefined, "#713f12"),
          );
          return { x, liquid, end, electrons, alpha };
        });
        const mud = Array.from({ length: 22 }, (_, i) => {
          const angle = noise(i) * 6.28;
          const far = Math.sqrt(noise(i, 2)) * 0.8;
          return {
            ball: kit.ion("", BROWN, 0.12),
            at: [
              Math.cos(angle) * far,
              0.16 + 0.12 * noise(i, 4),
              Math.sin(angle) * far,
            ] as V3,
          };
        });
        return ({ t }, u) => {
          runs.forEach(({ x, liquid, end, electrons, alpha }) => {
            liquid.setColor(
              shade([PURPLE, PURPLE, end], u),
              between([0.7, 0.7, alpha], u),
            );
            electrons.forEach((ball, i) => {
              const go = smooth(u, 0.9, 1.6);
              ball.position.set(
                x + (i - (electrons.length - 1) / 2) * 0.36,
                2.95 - go * 2 + 0.05 * Math.sin(t * 3 + i),
                0.25,
              );
              grow(ball, smooth(u, 0.25, 0.7) * (1 - smooth(u, 1.45, 1.65)));
            });
          });
          mud.forEach(({ ball, at: [x, y, z] }, i) => {
            const fall = smooth(u, 1.35 + (i % 6) * 0.05, 2);
            ball.position.set(x, y + (1 - fall) * 0.9, z);
            grow(ball, smooth(u, 1.3, 1.6));
          });
        };
      },
    }),
  ],
});

export default function PermanganateOxidiser() {
  return <Stage lab={lab} about={ABOUT["permanganate-oxidiser"]} />;
}
