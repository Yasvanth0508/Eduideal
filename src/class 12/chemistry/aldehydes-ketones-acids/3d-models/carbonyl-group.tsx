"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import * as THREE from "three";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  ATOM,
  HUE,
  L,
  mixed,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const PI = "#8B3FD9";
const none = { atoms: {}, links: [] };
/** Same acyl part in every derivative. Only the group on the right changes. */
const KINDS = [
  { text: "Cl", color: HUE.Cl, name: "Acid chloride", formula: "R–CO–Cl" },
  { text: "NH₂", color: ATOM.N, name: "Amide", formula: "R–CO–NH₂" },
  { text: "OR′", color: "#B4532A", name: "Ester", formula: "R–COO–R′" },
  {
    text: "OCOR",
    color: "#C2557A",
    name: "Acid anhydride",
    formula: "R–CO–O–CO–R",
  },
];

export const lab = processLab({
  title: "The Carbonyl Group",
  badge: "1.1–1.4, 3.1, 3.2 · C=O",
  view: { position: [0.1, 3.2, 8.8], target: [0, 2.1, 0] },
  modes: [
    reaction({
      ...none,
      id: "shape",
      label: "Shape and bonds",
      final: 2,
      view: { position: [0.6, 5, 7.6], target: [0, 2.15, 0] },
      steps: [
        {
          f: 0,
          title: "A flat centre",
          text: "The carbonyl carbon is sp² hybridised. Its three σ bonds lie in one plane, about 120° apart.",
          equation: "Bond angle ≈ 120°",
        },
        {
          f: 1,
          title: "One p orbital is left on each atom",
          text: "Carbon and oxygen each keep one p orbital standing upright, above and below the plane.",
        },
        {
          f: 2,
          title: "They overlap sideways: a π bond",
          text: "The two p orbitals join into one cloud above and one below. So C=O is one σ bond and one π bond.",
          equation: "C=O = σ + π",
        },
      ],
      legend: [
        L.C,
        L.O,
        L.R,
        ["#94A0AF", "σ bond"],
        [PI, "p orbitals and π cloud"],
      ],
      takeaway:
        "The flat shape leaves the carbonyl carbon open to attack from above and from below.",
      extra(kit) {
        const group = kit.group([0, 2.15, 0]);
        const c: V3 = [-0.55, 0, 0];
        const o: V3 = [0.95, 0, 0];
        kit.ion("C", ATOM.C, 0.38, group).position.set(...c);
        kit.ion("O", ATOM.O, 0.36, group).position.set(...o);
        bond(kit, group, "#94A0AF", 0.09).set(c, o);
        const plane = kit.mesh(
          new THREE.CylinderGeometry(2.15, 2.15, 0.02, 40),
          kit.material("#7CC4F5", { opacity: 0.16 }),
          [0, -0.02, 0],
          group,
        );
        plane.userData.lift = -6;
        for (const z of [1, -1]) {
          const r: V3 = [c[0] - 0.75, 0, z * 1.25];
          kit.ion(z > 0 ? "R" : "R′", R, 0.36, group).position.set(...r);
          bond(kit, group, "#94A0AF", 0.08).set(c, r);
        }
        const lobes = [c, o].flatMap((spot) =>
          [1, -1].map((side) => {
            const mesh = kit.mesh(
              new THREE.SphereGeometry(1, 18, 14),
              kit.material(PI, { opacity: 0.55 }),
              [spot[0], side * 0.8, 0],
              group,
            );
            return { mesh, side, x: spot[0] };
          }),
        );
        const clouds = [1, -1].map((side) => {
          const mesh = kit.mesh(
            new THREE.SphereGeometry(1, 22, 16),
            kit.material(PI, { opacity: 0.45 }),
            [0.2, side * 0.85, 0],
            group,
          );
          return mesh;
        });
        kit.label("p orbital", [-0.6, 4, 0], { steps: [1], tone: PI });
        kit.label("π cloud", [0.2, 3.85, 0], { steps: [2], tone: PI });
        return ({ t }, u) => {
          group.rotation.y = 0.15 + Math.sin(t * 0.45) * 0.4;
          const seen = smooth(u, 0.2, 0.9);
          const join = smooth(u, 1.15, 1.9);
          lobes.forEach(({ mesh, side, x }) => {
            mesh.visible = seen > 0.02 && join < 0.98;
            const lean = join * (x < 0 ? 0.35 : -0.35);
            mesh.position.set(x + lean, side * 0.82 * seen, 0);
            mesh.scale.set(0.3 * seen + join * 0.25, 0.52 * seen, 0.3 * seen);
          });
          clouds.forEach((mesh) => {
            mesh.visible = join > 0.4;
            mesh.scale.set(1.25 * join, 0.3, 0.42);
          });
        };
      },
    }),
    reaction({
      id: "polarity",
      label: "Polarity",
      final: 2,
      atoms: {
        A: a("CH₃", [at(-1.75, -0.95)], { r: 0.42 }),
        B: a("H", [at(-1.75, 0.95)], { r: 0.24 }),
        C: a("C", [at(-0.6, 0)], { r: 0.44, charge: "  +" }),
        O: a("O", [at(1.1, 0)], { r: 0.42, charge: "  -" }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "221"],
      ],
      steps: [
        {
          f: 0,
          title: "Four shared electrons",
          text: "The double bond holds two pairs of electrons, shown in yellow.",
        },
        {
          f: 1,
          title: "Oxygen pulls harder",
          text: "Oxygen is more electronegative. The pairs lie closer to it, so oxygen is slightly negative and carbon slightly positive.",
          equation: "C^(δ+)=O^(δ−)",
        },
        {
          f: 2,
          title: "The other resonance form",
          text: "In the extreme picture one pair sits fully on oxygen. This is why nucleophiles go to carbon and H⁺ goes to oxygen.",
          equation: "R₂C=O ⟷ R₂C⁺–O⁻",
        },
      ],
      legend: [
        L.C,
        L.O,
        ["#FACC15", "Bonding electrons"],
        [NEW, "Nucleophile"],
        ["#C0222E", "Positive charge"],
      ],
      takeaway:
        "The carbon of C=O is an electrophile. The oxygen is a Lewis base.",
      labels: [
        ["δ+", ["C", -0.1, 0.72], [1], "#C0222E"],
        ["δ−", ["O", 0.1, 0.72], [1], "#1D4ED8"],
        ["Nucleophile attacks here", at(-0.6, -1.65), [2], NEW],
        ["H⁺ attaches here", at(1.9, 1.15), [2], "#C0222E"],
      ],
      extra(kit, scene, balls) {
        const dots = Array.from({ length: 4 }, () =>
          kit.ion("", "#FACC15", 0.1, scene),
        );
        const nu = kit.arrow([-0.6, 0.85, 0.2], [-0.6, 1.62, 0.1], NEW, 0.06);
        return ({ t }, u) => {
          const pull = smooth(u, 0.1, 1);
          const gone = smooth(u, 1.1, 2);
          dots.forEach((dot, i) => {
            const pi = i > 1;
            const side = i % 2 ? 0.09 : -0.09;
            const part = 0.5 + pull * 0.14 + 0.015 * Math.sin(t * 3 + i);
            dot.position.lerpVectors(balls.C.position, balls.O.position, part);
            dot.position.x += side;
            dot.position.y += pi ? 0.2 : gone > 0.5 ? 0 : -0.2;
            dot.position.z += 0.25;
            if (pi) {
              dot.position.x +=
                gone * (balls.O.position.x + 0.62 - dot.position.x);
              dot.position.y +=
                gone * (2.2 + (i === 2 ? 0.13 : -0.13) - dot.position.y);
            }
          });
          nu.visible = u > 1.6;
        };
      },
    }),
    mixed({
      id: "family",
      label: "Aldehyde, ketone, acid",
      final: 1,
      still: true,
      atoms: {
        a1: a("R", [at(-3.4, -0.55)], { color: R, r: 0.38 }),
        a2: a("C", [at(-2.6, 0.05)], { r: 0.34 }),
        a3: a("O", [at(-2.6, 1.15)], { r: 0.32 }),
        a4: a("H", [at(-1.85, -0.5)], { r: 0.24 }),
        b1: a("R", [at(-0.85, -0.55)], { color: R, r: 0.38 }),
        b2: a("C", [at(0, 0.05)], { r: 0.34 }),
        b3: a("O", [at(0, 1.15)], { r: 0.32 }),
        b4: a("R′", [at(0.85, -0.55)], { color: R, r: 0.38 }),
        c1: a("R", [at(1.8, -0.55)], { color: R, r: 0.38 }),
        c2: a("C", [at(2.6, 0.05)], { r: 0.34 }),
        c3: a("O", [at(2.6, 1.15)], { r: 0.32 }),
        c4: a("OH", [at(3.45, -0.55)], { r: 0.38 }),
      },
      links: ["a", "b", "c"].flatMap((id): [string, string, string][] => [
        [`${id}1`, `${id}2`, "1"],
        [`${id}2`, `${id}3`, "2"],
        [`${id}2`, `${id}4`, "1"],
      ]),
      glow: [
        ["a4", "01"],
        ["b4", "01"],
        ["c4", "01"],
      ],
      steps: [
        {
          f: 0,
          title: "All three contain C=O",
          text: "The carbonyl group is the same in each family.",
        },
        {
          f: 1,
          title: "The neighbour decides the family",
          text: "Aldehydes have H on the carbonyl carbon, ketones have a second carbon group and carboxylic acids have –OH.",
        },
      ],
      legend: [L.R, L.C, L.O, L.H, ["#E9A20B", "Group that decides"]],
      takeaway: "–CHO aldehyde, >C=O ketone, –COOH carboxylic acid.",
      labels: [
        ["Aldehyde", at(-2.6, -1.4), [0, 1], "#C0222E"],
        ["Ketone", at(0, -1.4), [0, 1], "#2F6FE0"],
        ["Carboxylic acid", at(2.6, -1.4), [0, 1], NEW],
      ],
    }),
    mixed({
      id: "derivatives",
      label: "Related groups",
      final: 3,
      atoms: {
        A: a("R", [at(-1.7, -0.75)], { color: R, r: 0.44 }),
        C: a("C", [at(-0.45, 0)], { r: 0.4 }),
        O: a("O", [at(-0.45, 1.35)], { r: 0.36 }),
        ...Object.fromEntries(
          KINDS.map(({ text, color }, i) => [
            `G${i}`,
            a(
              text,
              [0, 1, 2, 3].map((f) => (f === i ? at(0.95, -0.75) : 0)),
              { color, r: 0.46 },
            ),
          ]),
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "O", "2"],
        ...KINDS.map(
          (_, i) =>
            [
              "C",
              `G${i}`,
              [0, 1, 2, 3].map((f) => (f === i ? "1" : "0")).join(""),
              NEW,
            ] as [string, string, string, string],
        ),
      ],
      steps: KINDS.map(({ name, formula, text }, f) => ({
        f,
        title: name,
        text:
          f === 3
            ? "Two acyl groups share one oxygen atom. It forms when two acid molecules lose water."
            : `The –OH of the acid has been replaced by –${text}. The C=O part stays the same.`,
        equation: formula,
      })),
      legend: [L.R, L.C, L.O, [NEW, "Bond to the group that changes"]],
      takeaway:
        "Acid halides, amides, esters and anhydrides are all made from carboxylic acids.",
    }),
  ],
});

export default function CarbonylGroup() {
  return <Stage lab={lab} about={ABOUT["carbonyl-group"]} />;
}
