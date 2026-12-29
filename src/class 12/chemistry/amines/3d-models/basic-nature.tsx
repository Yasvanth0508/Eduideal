"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import * as THREE from "three";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import {
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { grow, mix } from "../../biomolecules/3d-models/mol";
import { ATOM, at, L, NEW, R } from "./bits";

const FREE = ATOM.N;
const SALT = "#8B3FD9";
const OTHER = "#F0A020";

export const lab = processLab({
  title: "Amines as Bases",
  badge: "5.1–5.3 · SALT AND SEPARATION",
  view: { position: [0, 3, 9.2], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "salt"
      ? [
          [
            "Form of the amine",
            go > 25 && go < 85 ? "Ammonium salt" : "Free amine",
          ],
        ]
      : [
          [
            "Amine is in",
            go < 20 ? "Ether" : go < 90 ? "Water, as salt" : "Free again",
          ],
          ["Impurity is in", "Ether"],
        ],
  modes: [
    reaction({
      id: "salt",
      label: "Salt formation",
      final: 3,
      atoms: {
        Me: {
          text: "R",
          r: 0.42,
          color: R,
          at: [at(-2.4, 0), at(-1.9, 0), at(-1.9, 0), at(-2.2, 0)],
        },
        N: {
          text: "N",
          r: 0.36,
          charge: " ++ ",
          at: [at(-1.2, 0), at(-0.7, 0), at(-0.7, 0), at(-1, 0)],
        },
        H1: {
          text: "H",
          at: [at(-0.95, 0.8), at(-0.45, 0.8), at(-0.45, 0.8), at(-0.75, 0.8)],
        },
        H2: {
          text: "H",
          at: [
            at(-0.95, -0.8),
            at(-0.45, -0.8),
            at(-0.45, -0.8),
            at(-0.75, -0.8),
          ],
        },
        H3: {
          text: "H",
          at: [at(1.25, 0), at(0.25, 0), at(0.25, 0), at(1.75, -0.25)],
        },
        Cl: {
          text: "Cl",
          r: 0.42,
          charge: " ---",
          at: [at(2.1, 0), at(1.45, 0.9), at(1.45, 0.9), at(1.8, 1.25)],
        },
        Na: {
          text: "Na",
          charge: "+",
          at: [0, 0, at(3.2, 1.1), at(2.75, 1.25)],
        },
        O: {
          text: "OH",
          charge: "  - ",
          at: [0, 0, at(2.5, -0.5), at(2.4, -0.55)],
        },
      },
      links: [
        ["Me", "N", "1"],
        ["N", "H1", "1"],
        ["N", "H2", "1"],
        ["H3", "Cl", "1000"],
        ["N", "H3", "0110", NEW],
        ["O", "H3", "0001", NEW],
      ],
      pairs: [["N", [1, 0], "1001"]],
      steps: [
        {
          f: 0,
          title: "A lone pair ready to share",
          text: "Nitrogen has a lone pair, shown in yellow. An amine is a Lewis base because it can give this pair to an acid.",
        },
        {
          f: 1,
          title: "Acid makes a salt",
          text: "The lone pair takes H⁺ from the acid. Nitrogen now has a positive charge and chloride stays near it.",
          equation: "R–NH₂ + HCl → R–NH₃⁺Cl⁻",
        },
        {
          f: 2,
          title: "Add a strong base",
          text: "Sodium hydroxide is added. OH⁻ holds H⁺ more strongly than the amine does.",
        },
        {
          f: 3,
          title: "The amine is free again",
          text: "OH⁻ takes the hydrogen and forms water. The lone pair is back on nitrogen.",
          equation: "R–NH₃⁺Cl⁻ + NaOH → R–NH₂ + H₂O + NaCl",
        },
      ],
      labels: [
        ["Lone pair", ["N", 0.75, 0.42], [0, 3], "#FACC15"],
        ["Ammonium ion", ["N", -0.4, 1.35], [1], ATOM.N],
        ["H₂O", ["O", 0, 0.62], [3], ATOM.water],
      ],
      legend: [L.R, L.N, L.H, L.Cl, L.pair, L.bond],
      takeaway:
        "Acid turns an amine into a water-soluble salt. A strong base gives the amine back.",
    }),
    reaction({
      id: "separate",
      label: "Separation",
      final: 3,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Both dissolve in ether",
          text: "An amine is mixed with a neutral impurity. Both are organic, so both stay in the upper ether layer.",
        },
        {
          f: 1,
          title: "Shake with dilute acid",
          text: "The amine becomes an ionic salt and moves down into the water. The impurity does not react and stays above.",
          equation: "R–NH₂ + HCl → R–NH₃⁺Cl⁻",
        },
        {
          f: 2,
          title: "Open the tap",
          text: "The lower water layer is run into a beaker. It carries only the salt of the amine.",
        },
        {
          f: 3,
          title: "Add base to get the amine back",
          text: "Sodium hydroxide frees the amine. It leaves the water and collects on top.",
          equation: "R–NH₃⁺ + OH⁻ → R–NH₂ + H₂O",
        },
      ],
      legend: [
        [FREE, "Free amine"],
        [SALT, "Ammonium salt"],
        [OTHER, "Neutral impurity"],
        ["#F2D58A", "Ether"],
        ["#8CC8F2", "Water"],
      ],
      takeaway:
        "Free amine prefers ether, its salt prefers water. This difference lets us purify amines.",
      view: { position: [0.3, 3.8, 11], target: [0, 2.3, 0] },
      extra(kit) {
        const X = -0.4;
        const BASE = 2.65;
        // Funnel: cone below, cylinder above, narrow stem with a tap.
        const glass = () =>
          kit.material("#CFE2F2", { opacity: 0.22, side: THREE.DoubleSide });
        kit.cylinder(0.14, 0.7, glass(), [X, BASE - 0.32, 0], undefined, 1.15);
        kit.cylinder(1.15, 1.8, glass(), [X, BASE + 0.93, 0]);
        kit.cylinder(0.1, 0.65, glass(), [X, BASE - 0.98, 0]);
        const tap = kit.box([0.62, 0.12, 0.12], kit.material("#C0222E"), [
          X,
          BASE - 0.86,
          0.12,
        ]);
        const rod = kit.metal("#94A3B8");
        kit.cylinder(0.05, 4.5, rod, [X - 1.75, 2.25, -0.3]);
        kit.box([0.62, 0.08, 0.08], rod, [X - 1.44, BASE + 0.2, -0.2]);
        kit.box([1.4, 0.1, 0.9], kit.material("#475569"), [
          X - 1.75,
          0.06,
          -0.3,
        ]);
        const blue = kit.material("#8CC8F2", { opacity: 0.45 });
        const cone = kit.cylinder(
          0.13,
          0.66,
          blue,
          [X, BASE - 0.31, 0],
          undefined,
          1.08,
        );
        const water = kit.cylinder(1.08, 1, blue, [X, BASE, 0]);
        const ether = kit.cylinder(
          1.08,
          0.95,
          kit.material("#F2D58A", { opacity: 0.45 }),
          [X, BASE + 1.2, 0],
        );
        const beaker = kit.beaker([X, 0, 0], 1.1, 1.6, "#8CC8F2", 0.02);
        const stream = kit.cylinder(0.05, 1, blue, [X, 0.6, 0]);
        kit.label("Ether layer", [X + 1.95, BASE + 1.25, 0], {
          tone: "#D9A514",
          steps: [0, 1, 2],
        });
        kit.label("Water layer", [X + 1.95, BASE + 0.35, 0], {
          tone: "#1D74D8",
          steps: [0, 1],
        });
        kit.label("Amine salt in water", [X + 2.15, 0.7, 0], {
          tone: SALT,
          steps: [2],
        });
        kit.label("Free amine", [X + 1.9, 1.35, 0], { tone: FREE, steps: [3] });
        const make = (color: string, text: string) => {
          const ball = kit.ion(text, color, 0.17);
          return ball;
        };
        const amine = Array.from({ length: 6 }, (_, i) => ({
          free: make(FREE, "N"),
          salt: make(SALT, "+"),
          i,
        }));
        const rest = Array.from({ length: 4 }, (_, i) => ({
          ball: make(OTHER, ""),
          i,
        }));
        const inside = (
          i: number,
          low: number,
          high: number,
          reach: number,
          x: number,
        ): V3 => {
          const angle = i * 2.4 + low;
          return [
            x + Math.cos(angle) * reach * (0.35 + 0.6 * noise(i, 2)),
            low + (high - low) * noise(i, 6),
            Math.sin(angle) * reach * (0.35 + 0.6 * noise(i, 4)),
          ];
        };
        return ({ t }, u) => {
          const drain = smooth(u, 1.15, 1.95);
          const level = 0.66 * (1 - smooth(drain, 0, 0.75));
          water.scale.y = Math.max(0.001, level);
          water.visible = level > 0.01;
          water.position.y = BASE + 0.02 + level / 2;
          cone.visible = drain < 0.92;
          ether.position.y = BASE + 0.52 + level;
          beaker.liquid.setLevel(0.03 + 1.05 * drain);
          stream.visible = drain > 0.03 && drain < 0.97;
          stream.scale.y = 1.4;
          stream.position.set(X, 0.85, 0);
          tap.rotation.y = drain > 0.03 && drain < 0.97 ? Math.PI / 2 : 0;
          amine.forEach(({ free, salt, i }) => {
            const top = inside(i, BASE + 0.85, BASE + 1.5, 0.95, X);
            const low = inside(i, BASE + 0.1, BASE + 0.5, 0.95, X);
            const out = inside(i, 0.25, 0.85, 0.85, X);
            const float = inside(i, 1.1, 1.26, 0.9, X);
            const down = smooth(u, 0.2 + i * 0.04, 0.8 + i * 0.03);
            const over = smooth(u, 1.25 + i * 0.05, 1.7 + i * 0.05);
            const up = smooth(u, 2.35, 2.95);
            // The liquid runs out through the stem, never through the glass.
            const via = mix(
              mix(low, [X, BASE - 1.1, 0], smooth(over, 0, 0.45)),
              out,
              smooth(over, 0.45, 1),
            );
            const spot = mix(mix(top, via, down), float, up);
            const bob = Math.sin(t * 1.3 + i) * 0.04;
            for (const ball of [free, salt])
              ball.position.set(spot[0], spot[1] + bob, spot[2]);
            const charged = u > 0.35 && u < 2.4;
            grow(free, charged ? 0 : 1);
            grow(salt, charged ? 1 : 0);
          });
          rest.forEach(({ ball, i }) => {
            const [x, y, z] = inside(i + 7, BASE + 0.85, BASE + 1.45, 0.9, X);
            ball.position.set(
              x,
              y - (0.66 - level) + Math.sin(t + i * 2) * 0.04,
              z,
            );
          });
        };
      },
    }),
  ],
});

export default function BasicNature() {
  return <Stage lab={lab} about={ABOUT["basic-nature"]} />;
}
