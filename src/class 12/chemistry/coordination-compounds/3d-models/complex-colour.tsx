"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { bond, grow } from "../../biomolecules/3d-models/mol";
import { DIRS, LIG, M } from "../../inorganic/3d-models/complex";
import {
  hotplate,
  mixColor,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

/** NCERT pairs: a colour and the one opposite to it are complementary. */
const WHEEL: [string, string][] = [
  ["Red", "#E5322D"],
  ["Orange", "#F08A24"],
  ["Yellow", "#F2D21B"],
  ["Green", "#35A84C"],
  ["Blue", "#2F6FE0"],
  ["Violet", "#8E3FC4"],
];
const pick = (value: number) => WHEEL[((Math.round(value) % 6) + 6) % 6];

export const lab = processLab({
  title: "Colour of Complexes",
  badge: "10.8 · ABSORBED AND SEEN",
  view: { position: [0.1, 3.2, 9.2], target: [0, 2.1, 0] },
  controls: [
    {
      id: "absorb",
      label: "Colour absorbed",
      min: 0,
      max: 5,
      step: 1,
      initial: 2,
      display: (value) => pick(value)[0],
      modes: ["wheel"],
    },
  ],
  readouts: ({ absorb }, mode) =>
    mode === "wheel"
      ? [
          ["Absorbed", pick(absorb)[0]],
          ["Colour we see", pick(absorb + 3)[0]],
        ]
      : [],
  modes: [
    reaction({
      id: "wheel",
      label: "Colour wheel",
      final: 2,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Opposite colours belong together",
          text: "White light holds all these colours. If a solution takes one away, we see the colour on the opposite side of the wheel.",
          set: { absorb: 2 },
        },
        {
          f: 1,
          title: "[Ti(H₂O)₆]³⁺ looks violet",
          text: "Its single d electron absorbs light near 498 nm, in the yellow-green region. So the solution looks violet.",
          equation: "Absorbs yellow-green → looks violet",
          set: { absorb: 2 },
        },
        {
          f: 2,
          title: "[Co(NH₃)₆]³⁺ looks yellow-orange",
          text: "It absorbs blue light, so we see the opposite side of the wheel. Move the slider to try every pair.",
          equation: "Absorbs blue → looks orange",
          set: { absorb: 4 },
        },
      ],
      legend: [
        ["#64748B", "Light absorbed"],
        ["#16A34A", "Colour seen in the beaker"],
      ],
      takeaway:
        "Violet and yellow, blue and orange, green and red are complementary pairs.",
      extra(kit) {
        const center: V3 = [-1.65, 2.25, 0];
        const wedges = WHEEL.map(([, color], i) => {
          const shape = new THREE.Shape();
          const from = Math.PI / 2 - ((i + 0.5) / 6) * Math.PI * 2 + 0.02;
          const to = Math.PI / 2 - ((i - 0.5) / 6) * Math.PI * 2 - 0.02;
          shape.absarc(0, 0, 1.75, from, to, false);
          shape.absarc(0, 0, 0.75, to, from, true);
          const mesh = kit.mesh(
            new THREE.ExtrudeGeometry(shape, {
              depth: 0.24,
              bevelEnabled: false,
              curveSegments: 10,
            }),
            kit.material(color, { roughness: 0.4 }),
            center,
          );
          return mesh;
        });
        const spot = (i: number, far: number): [number, number] => {
          const angle = Math.PI / 2 - (i / 6) * Math.PI * 2;
          return [
            center[0] + Math.cos(angle) * far,
            center[1] + Math.sin(angle) * far,
          ];
        };
        const needle = kit.group([center[0], center[1], 0.34]);
        kit.box([1.5, 0.09, 0.08], kit.material("#1F2937"), [0, 0, 0], needle);
        kit.mesh(
          new THREE.SphereGeometry(0.16, 16, 12),
          kit.material("#1F2937"),
          [0, 0, 0.02],
          needle,
        );
        const out = kit.ion("−", "#64748B", 0.2);
        const seen = kit.ion("✓", "#16A34A", 0.2);
        const { liquid } = kit.beaker(
          [2.15, 0.35, 0],
          1.05,
          2.35,
          "#8E3FC4",
          1.7,
        );
        kit.box([2.4, 0.2, 1.8], kit.material("#CBD5E1"), [2.15, 0.2, 0]);
        kit.label("Solution", [2.15, 0.2, 1.3]);
        const rays = Array.from({ length: 24 }, (_, i) => ({
          ball: kit.ion("", WHEEL[i % 6][1], 0.08),
          color: i % 6,
          delay: i / 24 + (i % 6) * 0.11,
        }));
        const now = new THREE.Color("#8E3FC4");
        return ({ t, dt, v }) => {
          const i = Math.round(v.absorb);
          const goal = Math.PI / 2 - (v.absorb / 6) * Math.PI * 2;
          needle.rotation.z = goal;
          const [ax, ay] = spot(v.absorb, 1.25);
          const [bx, by] = spot(v.absorb + 3, 1.25);
          out.position.set(ax, ay, 0.45);
          seen.position.set(bx, by, 0.45);
          wedges.forEach((wedge, k) => {
            wedge.position.z = k === (i + 3) % 6 ? 0.12 : 0;
          });
          now.lerp(
            new THREE.Color(pick(i + 3)[1]),
            1 - Math.exp(-Math.max(dt, 0.016) * 5),
          );
          liquid.setColor(now, 0.6);
          rays.forEach(({ ball, color, delay }) => {
            const s = wrap(t * 0.17 + delay);
            const x = 0.45 + s * 3.4;
            const lost = color === i && x > 2 ? 0 : 1;
            ball.position.set(
              x,
              1.25 + (color - 2.5) * 0.13,
              1.05 * (Math.abs(x - 2.15) < 1.1 ? 0.2 : 0.4),
            );
            grow(ball, lost * Math.min(1, s * 10, (1 - s) * 10));
          });
        };
      },
    }),
    reaction({
      id: "hydrate",
      label: "Blue vitriol loses its colour",
      final: 3,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.4, 9.4], target: [0, 2.05, 0] },
      steps: [
        {
          f: 0,
          title: "Blue crystals",
          text: "In CuSO₄·5H₂O, water molecules are bonded to Cu²⁺. They split its d orbitals, so it absorbs light and looks blue.",
          equation: "CuSO₄·5H₂O",
        },
        {
          f: 1,
          title: "Heat drives out the water",
          text: "The ligands leave as steam.",
          equation: "CuSO₄·5H₂O → CuSO₄ + 5H₂O",
        },
        {
          f: 2,
          title: "White powder is left",
          text: "Without ligands there is no splitting and no d–d jump. The solid is colourless, which looks white.",
        },
        {
          f: 3,
          title: "Add water: blue again",
          text: "Water molecules bond to Cu²⁺ and the colour comes back at once. This is a test for water.",
        },
      ],
      legend: [
        ["#2A7BE4", "Hydrated copper(II) sulphate"],
        ["#F1F5F9", "Anhydrous copper(II) sulphate"],
        [LIG.H2O[1], "Water"],
      ],
      takeaway: "No ligand, no crystal field splitting, no colour.",
      extra(kit) {
        const heat = hotplate(kit, -1.7, 1.55);
        const blue = "#2A7BE4";
        const white = "#F1F5F9";
        const grains = Array.from({ length: 26 }, (_, i) => {
          const angle = i * 2.4;
          const row = i < 14 ? 0 : i < 22 ? 1 : 2;
          const far = (Math.sqrt(noise(i, 2)) * 0.95 + 0.05) * (1 - row * 0.3);
          const paint = kit.material(blue, { roughness: 0.25 });
          const gem = kit.mesh(new THREE.OctahedronGeometry(0.25), paint, [
            -1.7 + Math.cos(angle) * far,
            0.44 + row * 0.27,
            Math.sin(angle) * far,
          ]);
          gem.rotation.set(noise(i, 3) * 3, i, 0);
          return { gem, paint };
        });
        const steam = kit.bubbles(20, "#BFE3FA", 0.16);
        const drops = Array.from({ length: 6 }, () =>
          kit.ion("", LIG.H2O[1], 0.11),
        );
        const ion = kit.group([1.9, 2.4, 0]);
        kit.ion("Cu", M.Cu[1], 0.5, ion);
        const water = DIRS.square.map(() =>
          ligand(kit, "H₂O", LIG.H2O[1], 0.36, ion),
        );
        const sticks = DIRS.square.map(() => bond(kit, ion));
        kit.label("Cu²⁺ with water", [1.9, 0.75, 0.4], {
          steps: [0, 3],
          tone: blue,
        });
        kit.label("Cu²⁺ without water", [1.9, 0.75, 0.4], {
          steps: [2],
          tone: "#94A3B8",
        });
        return ({ t }, u) => {
          heat(smooth(u, 0.1, 0.7) * (1 - smooth(u, 2.1, 2.6)));
          const dry = smooth(u, 0.7, 1.8) * (1 - smooth(u, 2.4, 2.95));
          grains.forEach(({ paint }) =>
            paint.color.copy(mixColor(blue, white, dry)),
          );
          steam(t, [-1.7, 0.9, 0], 2.6, [1.6, 0.3, 1], u > 0.5 && u < 1.8, 0.4);
          drops.forEach((drop, i) => {
            const s = wrap(t * 0.8 + i / 6);
            drop.position.set(-1.7 + (noise(i) - 0.5) * 1.2, 3.8 - s * 3, 0.3);
            grow(drop, u > 2.15 && u < 2.95 ? 1 : 0);
          });
          ion.rotation.set(0.55, 0.3 + t * 0.12, 0);
          const away = smooth(u, 0.6, 1.7) * (1 - smooth(u, 2.3, 2.9));
          water.forEach((ball, i) => {
            const [x, y, z] = DIRS.square[i];
            const far = 1.3 + away * 1.3;
            ball.position.set(x * far, y + away * 0.8, z * far);
            grow(ball, 1 - smooth(away, 0.55, 1));
            sticks[i].set([0, 0, 0], ball.position, away < 0.3);
          });
        };
      },
    }),
  ],
});

export default function ComplexColour() {
  return <Stage lab={lab} about={ABOUT["complex-colour"]} />;
}
