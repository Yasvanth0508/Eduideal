"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import { dots } from "../../biomolecules/3d-models/mol";
import type * as THREE from "three";
import {
  a,
  at,
  ATOM,
  columns,
  GOLD,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

/** NCERT values, molecular mass 58 to 60. */
const POINTS = [
  { name: "Butane", point: 273, color: "#94A3B8" },
  { name: "Methoxyethane", point: 281, color: "#5B8AC4" },
  { name: "Propanal", point: 322, color: "#E98A15" },
  { name: "Acetone", point: 329, color: "#E0662A" },
  { name: "Propan-1-ol", point: 370, color: "#C0222E" },
  { name: "Ethanoic acid", point: 391, color: "#8E2390" },
];
const BRIDGE = "#22A7C9";

export const lab = processLab({
  title: "Boiling Points and Hydrogen Bonds",
  badge: "5.2, 5.3, 10.1 · FORCES BETWEEN MOLECULES",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  readouts: (_, mode) =>
    mode === "boiling"
      ? POINTS.map(({ name, point }) => [name, `${point} K`])
      : [],
  modes: [
    reaction({
      id: "boiling",
      label: "Compare boiling points",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.7, 10.2], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "Six molecules of nearly equal mass",
          text: "All have a molecular mass near 58 to 60, yet their boiling points are very different.",
        },
        {
          f: 1,
          title: "Stronger attraction, higher bar",
          text: "Butane has only weak forces. Aldehydes and ketones attract through polar C=O. Alcohols and acids form hydrogen bonds, which are stronger.",
          equation: "Hydrocarbon < ether < aldehyde, ketone < alcohol < acid",
        },
      ],
      legend: POINTS.map(({ name, color }) => [color, name]),
      takeaway:
        "Aldehydes and ketones lie in the middle because they have no O–H bond.",
      extra(kit) {
        const show = columns(
          kit,
          POINTS.map(({ point, color, name }) => ({
            name,
            color,
            value: `${point} K`,
            share: (point - 230) / 175,
          })),
          { gap: 1.42, height: 2.9, radius: 0.36 },
        );
        return ({ t }) => show(smooth(t, 0, 1.4));
      },
    }),
    reaction({
      id: "dipole",
      label: "C=O dipoles",
      final: 1,
      atoms: {
        A: a("R", [at(-3.1, 0.05), at(-2.6, -0.05)], { color: R, r: 0.4 }),
        B: a("R", [at(-3.1, 1.7), at(-2.6, 1.55)], { color: R, r: 0.4 }),
        C: a("C", [at(-2.2, 0.88), at(-1.75, 0.75)], { r: 0.4 }),
        O: a("O", [at(-0.9, 0.88), at(-0.45, 0.75)], { r: 0.4 }),
        D: a("R", [at(3.1, 0.1), at(1.4, 0.1)], { color: R, r: 0.4 }),
        E: a("R", [at(3.1, -1.6), at(1.4, -1.6)], { color: R, r: 0.4 }),
        F: a("C", [at(2.2, -0.75), at(0.5, -0.75)], { r: 0.4 }),
        P: a("O", [at(0.9, -0.75), at(-0.8, -0.75)], { r: 0.4 }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2"],
        ["F", "D", "1"],
        ["F", "E", "1"],
        ["F", "P", "2"],
      ],
      steps: [
        {
          f: 0,
          title: "Two polar molecules",
          text: "Oxygen is slightly negative and carbon slightly positive.",
        },
        {
          f: 1,
          title: "Opposite ends attract",
          text: "They line up so that oxygen of one faces carbon of the other. This is a dipole–dipole attraction. It is weaker than a hydrogen bond.",
        },
      ],
      legend: [L.R, L.C, L.O, [GOLD, "Dipole attraction"]],
      takeaway:
        "Aldehydes and ketones have no O–H or N–H bond, so they cannot hydrogen bond with one another.",
      labels: [
        ["δ−", ["O", 0.55, 0.2], [0, 1], "#1D4ED8"],
        ["δ+", ["C", 0, 0.6], [0, 1], "#C0222E"],
        ["δ+", ["F", 0.15, -0.6], [0, 1], "#C0222E"],
        ["δ−", ["P", -0.55, -0.2], [0, 1], "#1D4ED8"],
      ],
      extra(kit, scene, balls) {
        const pulls = [
          dots(kit, 5, GOLD, scene, 0.055),
          dots(kit, 5, GOLD, scene, 0.055),
        ];
        return (_, u) => {
          pulls[0](balls.O.position, balls.F.position, u > 0.75);
          pulls[1](balls.C.position, balls.P.position, u > 0.75);
        };
      },
    }),
    reaction({
      id: "dimer",
      label: "Acid dimer",
      final: 1,
      atoms: {
        A: a("R", [at(-3.4, 0), at(-2.85, 0)], { color: R, r: 0.42 }),
        C: a("C", [at(-2.2, 0), at(-1.6, 0)], { r: 0.38 }),
        O: a("O", [at(-1.5, 1.05), at(-0.95, 0.95)], { r: 0.36 }),
        Q: a("O", [at(-1.5, -1.05), at(-0.95, -0.95)], { r: 0.36 }),
        H: a("H", [at(-0.75, -1.35), at(-0.2, -0.95)], {
          r: 0.23,
          color: BRIDGE,
        }),
        B: a("R", [at(3.4, 0), at(2.85, 0)], { color: R, r: 0.42 }),
        D: a("C", [at(2.2, 0), at(1.6, 0)], { r: 0.38 }),
        P: a("O", [at(1.5, -1.05), at(0.95, -0.95)], { r: 0.36 }),
        S: a("O", [at(1.5, 1.05), at(0.95, 0.95)], { r: 0.36 }),
        K: a("H", [at(0.75, 1.35), at(0.2, 0.95)], { r: 0.23, color: BRIDGE }),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "2"],
        ["C", "Q", "1"],
        ["Q", "H", "1"],
        ["B", "D", "1"],
        ["D", "P", "2"],
        ["D", "S", "1"],
        ["S", "K", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "Two carboxylic acid molecules",
          text: "Each has an O–H that can give a hydrogen bond and a C=O that can accept one.",
        },
        {
          f: 1,
          title: "Two hydrogen bonds at once",
          text: "The molecules join in a ring called a cyclic dimer. Both bonds must break before the acid can boil.",
          equation: "2R–COOH ⇌ (R–COOH)₂",
        },
      ],
      legend: [L.R, L.C, L.O, [BRIDGE, "Hydrogen and hydrogen bond"]],
      takeaway:
        "Acids boil higher than alcohols of similar mass. The dimer exists in the vapour and in non-polar solvents.",
      labels: [["Dimer", at(0, 0), [1], BRIDGE]],
      extra(kit, scene, balls) {
        const bridges = [
          dots(kit, 4, BRIDGE, scene, 0.055),
          dots(kit, 4, BRIDGE, scene, 0.055),
        ];
        return (_, u) => {
          bridges[0](balls.H.position, balls.P.position, u > 0.75);
          bridges[1](balls.K.position, balls.O.position, u > 0.75);
        };
      },
    }),
    reaction({
      id: "water",
      label: "Mixing with water",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Ethanal: short chain",
          text: "Water molecules form hydrogen bonds with the C=O oxygen, so small aldehydes, ketones and acids mix with water.",
        },
        {
          f: 1,
          title: "Hexanal: long chain",
          text: "The long hydrocarbon tail cannot bond with water and pushes water molecules apart. Solubility falls quickly.",
        },
      ],
      legend: [L.C, L.O, [ATOM.water, "Water"], [BRIDGE, "Hydrogen bond"]],
      takeaway:
        "Up to about four carbon atoms the compound mixes with water in all proportions.",
      extra(kit) {
        const build = (x: number, count: number) => {
          const group = kit.group([x, 2.2, 0]);
          const chain = Array.from(
            { length: count },
            (_, i): [number, number] => [-i * 0.55, i % 2 ? 0.3 : 0],
          );
          const shift = (count - 1) * 0.55 * 0.5;
          const material = kit.material("#94A0AF");
          const place = ([px, py]: [number, number]): [
            number,
            number,
            number,
          ] => [px + shift, py, 0];
          chain.forEach((spot, i) => {
            kit
              .ion("", ATOM.C, i ? 0.24 : 0.27, group)
              .position.set(...place(spot));
            if (!i) return;
            const [ax, ay] = place(chain[i - 1]);
            const [bx, by] = place(spot);
            const stick = kit.cylinder(
              0.06,
              Math.hypot(ax - bx, ay - by),
              material,
              [(ax + bx) / 2, (ay + by) / 2, 0],
              group,
            );
            stick.rotation.z = Math.atan2(by - ay, bx - ax) + Math.PI / 2;
            stick.userData.lift = -0.4;
          });
          const [cx, cy] = place(chain[0]);
          const oxygen = kit.ion("O", ATOM.O, 0.3, group);
          oxygen.position.set(cx + 0.55, cy + 0.5, 0);
          for (const lift of [-0.05, 0.05]) {
            const stick = kit.cylinder(
              0.04,
              0.75,
              material,
              [cx + 0.27 - lift, cy + 0.25 + lift, 0],
              group,
            );
            stick.rotation.z = -0.83;
            stick.userData.lift = -0.4;
          }
          return { group, end: [cx + 0.55, cy + 0.5] as [number, number] };
        };
        const small = build(-2.35, 2);
        const large = build(1.25, 6);
        const waters: {
          ball: THREE.Object3D;
          home: [number, number];
          link: ReturnType<typeof dots>;
          oxygen: [number, number];
        }[] = [];
        const add = (
          center: number,
          end: [number, number],
          places: [number, number][],
        ) =>
          places.forEach(([wx, wy], i) => {
            const ball = kit.ion("H₂O", ATOM.water, 0.32);
            waters.push({
              ball,
              home: [center + end[0] + wx, 2.2 + end[1] + wy],
              link: dots(kit, 4, BRIDGE, undefined, 0.045),
              oxygen: i < 2 ? [center + end[0], 2.2 + end[1]] : [NaN, NaN],
            });
          });
        add(-2.35, small.end, [
          [0.35, 1.05],
          [1.05, 0.1],
          [-1.75, 0.55],
          [-1.35, -1.45],
          [0.35, -1.25],
        ]);
        add(1.25, large.end, [
          [0.05, 1.1],
          [0.55, -1.0],
        ]);
        const pushed = [-2.6, -1.3, 0].map((dx, i) => ({
          ball: kit.ion("H₂O", ATOM.water, 0.32),
          x: 1.1 + dx * 0.75,
          y: i % 2 ? 0.75 : 3.85,
        }));
        kit.label("Mixes with water", [-2.1, 0.35, 0.5], { tone: NEW });
        kit.label("Hardly mixes", [1.25, 0.2, 0.5], { tone: HUE.bad });
        return ({ t }, u) => {
          small.group.scale.setScalar(u < 0.5 ? 1.05 : 0.95);
          large.group.scale.setScalar(u < 0.5 ? 0.95 : 1.05);
          waters.forEach(({ ball, home, link, oxygen }, i) => {
            ball.position.set(
              home[0] + 0.05 * Math.sin(t * 1.6 + i),
              home[1] + 0.05 * Math.cos(t * 1.3 + i),
              0.1,
            );
            const bonded = !Number.isNaN(oxygen[0]);
            link(
              bonded ? [oxygen[0], oxygen[1], 0.05] : [0, 0, 0],
              ball.position,
              bonded,
            );
          });
          pushed.forEach(({ ball, x, y }, i) =>
            ball.position.set(
              x + 0.08 * Math.sin(t + i),
              y + (y > 2 ? 0.12 : -0.12) * (0.5 + 0.5 * Math.sin(t * 1.4 + i)),
              0,
            ),
          );
        };
      },
    }),
  ],
});

export default function CarbonylBoiling() {
  return <Stage lab={lab} about={ABOUT["carbonyl-boiling"]} />;
}
