"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import {
  ATOM,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
  Y,
  type Tag,
} from "../../organic/3d-models/shapes";

const SLOTS: V3[] = [
  [0, 1.15, 0],
  [1.08, -0.38, 0],
  [-0.54, -0.38, 0.94],
  [-0.54, -0.38, -0.94],
];
/** Rotation in degrees for a mixture holding p % of the (+) form. */
const turn = (p: number) => (p / 50 - 1) * 40;

const mirror = (id: string, label: string, groups: Tag[], chiral: boolean) =>
  reaction({
    id,
    label,
    final: 2,
    atoms: {},
    links: [],
    view: { position: [0.6, 3.9, 9], target: [0, 1.95, 0] },
    steps: [
      {
        f: 0,
        title: chiral ? "Four different groups" : "Two groups are the same",
        text: chiral
          ? "C-2 of 2-chlorobutane holds H, Cl, CH₃ and C₂H₅. All four are different, so this carbon is a stereocentre."
          : "C-2 of 2-chloropropane holds H, Cl and two CH₃ groups. Only three kinds of group are present.",
        equation: chiral ? "CH₃–CHCl–C₂H₅" : "CH₃–CHCl–CH₃",
      },
      {
        f: 1,
        title: "Its mirror image",
        text: "The glass sheet acts as a mirror. The molecule on the right is the reflection of the one on the left.",
      },
      {
        f: 2,
        title: chiral ? "They never match" : "They match completely",
        text: chiral
          ? "Turn the mirror image round until H and Cl agree. CH₃ and C₂H₅ are now in each other’s places, shown in red. No turning can fix this."
          : "Turn the mirror image round and every group agrees, shown in green. The molecule and its image are the same thing.",
        equation: chiral
          ? "Not superimposable · chiral"
          : "Superimposable · achiral",
      },
    ],
    legend: [
      L.C,
      L.H,
      L.Cl,
      ...(chiral ? [L.R] : []),
      [NEW, "Match"],
      ...(chiral ? ([["#DC2626", "No match"]] as [string, string][]) : []),
    ],
    takeaway: chiral
      ? "A chiral molecule and its mirror image are enantiomers. They boil and melt alike but rotate light in opposite directions."
      : "A molecule that fits onto its mirror image is achiral and does not rotate plane-polarised light.",
    extra(kit) {
      const X = 2.05;
      const build = (flip: 1 | -1) => {
        const group = kit.group([-X * flip, Y - 0.1, 0]);
        kit.ion("C", ATOM.C, 0.33, group);
        SLOTS.forEach(([x, y, z], i) => {
          const [text, color, r] = groups[i];
          const place: V3 = [x * flip, y, z];
          const part =
            text === "H" || text === "Cl"
              ? kit.ion(
                  text,
                  color,
                  r,
                  group,
                  text === "H" ? "#334155" : "#ffffff",
                )
              : ligand(kit, text, color, r ?? 0.36, group);
          part.position.set(...place);
          bond(kit, group).set([0, 0, 0], place);
        });
        kit.shadow(-X * flip, 0, 3.4, 2.6);
        return group;
      };
      const original = build(1);
      const image = build(-1);
      const glass = kit.box(
        [0.05, 3.5, 2.7],
        kit.material("#A9D6F5", { opacity: 0.3 }),
        [0, 1.95, 0],
      );
      const halos = SLOTS.flatMap(([x, y, z], i) => {
        const same = !chiral || i < 2;
        return [original, image].map((group, side) => {
          const ball = kit.mesh(
            new THREE.SphereGeometry(groups[i][2]! + 0.16, 18, 12),
            kit.material(same ? "#22C55E" : "#EF4444", { opacity: 0.42 }),
            [x * (side ? -1 : 1), y, z],
            group,
          );
          ball.userData.lift = -1.4;
          return ball;
        });
      });
      kit.label("Mirror", [0, 3.85, 0], { steps: [1] });
      kit.label("Molecule", [-X, 0.35, 1.2], { steps: [0, 1, 2] });
      kit.label("Mirror image", [X, 0.35, 1.2], { steps: [1, 2] });
      return ({ t }, u) => {
        const seen = smooth(u, 0.25, 0.8);
        const round = smooth(u, 1.1, 1.85);
        image.visible = seen > 0.02;
        image.scale.setScalar(Math.max(0.01, seen));
        const sway = 0.62 + Math.sin(t * 0.6) * 0.1;
        original.rotation.y = sway;
        image.rotation.y = round * Math.PI + sway * (1 - 2 * (1 - round));
        glass.visible = u > 0.3 && u < 1.4;
        halos.forEach((ball) => {
          ball.visible = u > 1.85;
        });
      };
    },
  });

export const lab = processLab({
  title: "Mirror-Image Molecules",
  badge: "6.6–6.8 · CHIRALITY",
  view: { position: [0.6, 3.9, 9], target: [0, 1.95, 0] },
  controls: [
    {
      id: "plus",
      label: "Share of the (+) form",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 100,
      display: (v) => v.toFixed(0),
      modes: ["light"],
    },
  ],
  readouts: ({ plus }, mode) =>
    mode === "light"
      ? [
          [
            "Rotation",
            plus === 50
              ? "None"
              : `${Math.abs(turn(plus)).toFixed(0)}° ${plus > 50 ? "clockwise" : "anticlockwise"}`,
          ],
          [
            "Sample",
            plus === 50
              ? "Racemic mixture"
              : plus > 50
                ? "Dextrorotatory (+)"
                : "Laevorotatory (−)",
          ],
        ]
      : [
          ["Different groups on C-2", mode === "chiral" ? "4" : "3"],
          ["Optically active", mode === "chiral" ? "Yes" : "No"],
        ],
  modes: [
    mirror(
      "chiral",
      "2-Chlorobutane",
      [
        ["H", ATOM.H, 0.22],
        ["Cl", HUE.Cl, 0.4],
        ["CH₃", ATOM.C, 0.38],
        ["C₂H₅", R, 0.44],
      ],
      true,
    ),
    mirror(
      "achiral",
      "2-Chloropropane",
      [
        ["H", ATOM.H, 0.22],
        ["Cl", HUE.Cl, 0.4],
        ["CH₃", ATOM.C, 0.38],
        ["CH₃", ATOM.C, 0.38],
      ],
      false,
    ),
    reaction({
      id: "light",
      label: "Polarimeter",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [7.6, 3.5, 6.6], target: [0.3, 1.7, 0] },
      steps: [
        {
          f: 0,
          title: "Light in one plane",
          text: "A lamp shines through a Nicol prism, which lets through light that vibrates in one plane only. The sample holds just the (+) form and turns this plane clockwise.",
          set: { plus: 100 },
        },
        {
          f: 0,
          title: "The other mirror form",
          text: "The (−) form turns the plane by the same angle but anticlockwise.",
          set: { plus: 0 },
        },
        {
          f: 1,
          title: "Equal amounts cancel",
          text: "With 50 % of each form the two turns cancel. This racemic mixture is optically inactive. Use the slider to try other mixtures.",
          set: { plus: 50 },
        },
      ],
      legend: [
        ["#F59E0B", "Plane of the light"],
        ["#3FA7E8", "Sample tube"],
        ["#475569", "Prism and analyser"],
      ],
      takeaway:
        "Clockwise is dextrorotatory (+), anticlockwise is laevorotatory (−). SN1 gives a racemic mixture, SN2 gives one inverted form. A rotation of 40° is used here as an example.",
      extra(kit) {
        const Yc = 1.9;
        kit.box([8.4, 0.16, 1.2], kit.material("#CBD5E1"), [0, 0.12, 0]);
        const ring = (x: number, name: string) => {
          kit.cylinder(0.07, 0.95, kit.metal("#64748B"), [x, 0.6, 0]);
          const disc = kit.mesh(
            new THREE.TorusGeometry(0.82, 0.09, 8, 36),
            kit.material("#475569"),
            [x, Yc, 0],
          );
          disc.rotation.y = Math.PI / 2;
          kit.label(name, [x, 0.55, 0.9]);
        };
        ring(-2.5, "Nicol prism");
        ring(3.1, "Analyser");
        kit.ion("", "#FDE68A", 0.42).position.set(-3.8, Yc, 0);
        kit.label("Lamp", [-3.8, 1.15, 0.4], { tone: "#F59E0B" });
        const tube = kit.cylinder(
          0.72,
          3,
          kit.material("#7CC4F5", { opacity: 0.34 }),
          [0.2, Yc, 0],
        );
        tube.rotation.z = Math.PI / 2;
        kit.label("Sample tube", [0.2, 0.92, 0.75], { tone: "#3FA7E8" });
        // Flat bars show the plane of vibration along the beam.
        const bars = Array.from({ length: 13 }, (_, i) => {
          const x = -2.2 + i * 0.49;
          const bar = kit.box([0.09, 1.25, 0.09], kit.material("#F59E0B"), [
            x,
            Yc,
            0,
          ]);
          bar.userData.lift = 0.6;
          return { bar, x };
        });
        [0, 45, 90, 135].forEach((angle) => {
          const bar = kit.box([0.05, 0.95, 0.05], kit.material("#FBBF24"), [
            -3.15,
            Yc,
            0,
          ]);
          bar.rotation.x = (angle * Math.PI) / 180;
        });
        const pointer = kit.group([3.1, Yc, 0]);
        kit.box(
          [0.1, 1.6, 0.1],
          kit.material("#C0222E"),
          [0, 0, 0],
          pointer,
        ).userData.lift = 0.8;
        return ({ t, v }) => {
          const angle = (turn(v.plus) * Math.PI) / 180;
          bars.forEach(({ bar, x }, i) => {
            const inside = Math.min(1, Math.max(0, (x + 1.3) / 3));
            bar.rotation.x = angle * inside;
            bar.scale.y = 0.72 + 0.28 * Math.sin(t * 4 - i * 0.9);
          });
          pointer.rotation.x = angle;
        };
      },
    }),
  ],
});

export default function Chirality() {
  return <Stage lab={lab} about={ABOUT["chirality"]} />;
}
