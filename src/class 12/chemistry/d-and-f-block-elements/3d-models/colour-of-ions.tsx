"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { boxes, spinArrow } from "../../inorganic/3d-models/orbitals";
import {
  ATOM,
  lamp,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const LOW = "#2F6FE0";
const HIGH = "#C0222E";
const RAINBOW = [
  "#E5322D",
  "#F08A24",
  "#EFD21E",
  "#3DB54A",
  "#2FA6D9",
  "#3B5BDB",
  "#8E3FC4",
];
/** Colours of the ions in water (NCERT). */
const TUBES: { x: string; d: number; color: string | null }[] = [
  { x: "Sc³⁺", d: 0, color: null },
  { x: "Ti³⁺", d: 1, color: "#9333C8" },
  { x: "V³⁺", d: 2, color: "#2E9E5B" },
  { x: "Cr³⁺", d: 3, color: "#7457C2" },
  { x: "Mn²⁺", d: 5, color: "#F3A6BE" },
  { x: "Fe²⁺", d: 6, color: "#8CCB9B" },
  { x: "Co²⁺", d: 7, color: "#E2557A" },
  { x: "Ni²⁺", d: 8, color: "#22A35A" },
  { x: "Cu²⁺", d: 9, color: "#2A7BE4" },
  { x: "Zn²⁺", d: 10, color: null },
];

export const lab = processLab({
  title: "Why Transition Metal Ions Are Coloured",
  badge: "7.1–7.3 · d–d TRANSITION",
  view: { position: [0.1, 3.3, 9.2], target: [0, 2.1, 0] },
  modes: [
    reaction({
      ...none,
      final: 1,
      id: "splitting",
      label: "Splitting of d orbitals",
      steps: [
        {
          f: 0,
          title: "A free ion",
          text: "Alone, the five d orbitals have the same energy. Red lobes point along the axes. Blue lobes point between them.",
        },
        {
          f: 1,
          title: "Six ligands come in along the axes",
          text: "They push hard against electrons in the red orbitals, which rise in energy. The blue orbitals lie between the ligands and drop lower.",
          equation: "Gap between t₂g and e_g = Δ",
        },
      ],
      legend: [
        [HIGH, "e_g: points at ligands"],
        [LOW, "t₂g: points between ligands"],
        [ATOM.water, "Ligand"],
      ],
      takeaway:
        "Ligands split the five equal d orbitals into two sets: three lower t₂g and two higher e_g.",
      extra(kit) {
        const ion = kit.group([-2.1, 2.2, 0]);
        ion.rotation.set(0.22, -0.4, 0);
        kit.ion("", "#7457C2", 0.24, ion);
        const lobe = (angle: number, color: string) => {
          const mesh = kit.mesh(
            new THREE.SphereGeometry(1, 18, 12),
            kit.material(color, { opacity: 0.72 }),
            [Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, 0],
            ion,
          );
          mesh.scale.set(0.42, 0.2, 0.2);
          mesh.rotation.z = angle;
          return mesh;
        };
        const reds = [0, 1, 2, 3].map((i) => lobe((i * Math.PI) / 2, HIGH));
        [0, 1, 2, 3].forEach((i) => lobe((i * Math.PI) / 2 + Math.PI / 4, LOW));
        const axes: V3[] = [
          [1, 0, 0],
          [-1, 0, 0],
          [0, 1, 0],
          [0, -1, 0],
          [0, 0, 1],
          [0, 0, -1],
        ];
        const ligands = axes.map(() => kit.ion("L", "#3A9BD9", 0.24, ion));
        const low = kit.group();
        const high = kit.group();
        boxes(kit, {
          at: [1.25, 0, 0],
          count: 3,
          size: 0.52,
          color: LOW,
          parent: low,
        });
        boxes(kit, {
          at: [2.68, 0, 0],
          count: 2,
          size: 0.52,
          color: HIGH,
          parent: high,
        });
        kit.label("t₂g", [1.2, -0.52, 0.2], { parent: low, tone: LOW });
        kit.label("eg", [2.63, 0.52, 0.2], { parent: high, tone: HIGH });
        const gap = kit.arrow(
          [3.55, 1.35, 0],
          [3.55, 3.2, 0],
          "#64748B",
          0.035,
        );
        kit.label("Δ", [3.55, 2.25, 0.3], { steps: [1] });
        return ({ t }, u) => {
          const near = smooth(u, 0, 0.8);
          ligands.forEach((ball, i) => {
            const far = 1.95 - near * 0.6 + 0.03 * Math.sin(t * 2 + i);
            ball.position.set(
              axes[i][0] * far,
              axes[i][1] * far * (i > 1 ? 0.78 : 1),
              axes[i][2] * far,
            );
          });
          const push = Math.max(0, near * 0.05 * Math.sin(t * 4));
          reds.forEach((mesh) =>
            mesh.scale.set(0.42 - push, 0.2 + push * 0.6, 0.2),
          );
          low.position.y = 2.3 - 1.05 * smooth(u, 0.3, 1);
          high.position.y = 2.3 + 1 * smooth(u, 0.3, 1);
          gap.visible = u > 0.9;
          ion.rotation.y = -0.4 + Math.sin(t * 0.5) * 0.22;
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "light",
      label: "Light and colour",
      steps: [
        {
          f: 0,
          title: "White light enters the solution",
          text: "White light is a mix of all colours. The beaker holds Ti³⁺ ions in water. Each has one d electron, in the lower level.",
          equation: "[Ti(H₂O)₆]³⁺, 3d¹",
        },
        {
          f: 1,
          title: "One part of the light is absorbed",
          text: "Yellow-green light has just the right energy to lift the electron from t₂g to e_g. That colour is used up.",
          equation: "t₂g¹ → e_g¹",
        },
        {
          f: 2,
          title: "The rest reaches your eye",
          text: "Red, blue and violet pass through. Together they look purple, the colour opposite to the one absorbed.",
        },
      ],
      legend: [
        ["#A3C92A", "Absorbed light"],
        ["#9333C8", "Colour we see"],
        [LOW, "Lower level, t₂g"],
        [HIGH, "Upper level, e_g"],
      ],
      takeaway: "The colour we see is complementary to the colour absorbed.",
      extra(kit) {
        const { liquid } = kit.beaker([-0.9, 0, 0], 0.95, 2.1, "#9333C8", 1.55);
        liquid.setColor(new THREE.Color("#9333C8"), 0.5);
        const shine = lamp(kit, [-3.55, 1.95, 0], 1.45);
        const rays = Array.from({ length: 28 }, (_, i) => ({
          ball: kit.ion("", RAINBOW[i % 7], 0.085),
          color: i % 7,
          lane: ((i % 7) - 3) * 0.15,
          delay: i / 28 + (i % 7) * 0.13,
        }));
        const eye = kit.group([3.2, 1.05, 0]);
        kit.mesh(
          new THREE.SphereGeometry(0.42, 22, 16),
          kit.material("#FFFFFF"),
          [0, 0, 0],
          eye,
        );
        kit.mesh(
          new THREE.SphereGeometry(0.21, 18, 12),
          kit.material("#7A4B2A"),
          [-0.27, 0, 0.14],
          eye,
        );
        kit.mesh(
          new THREE.SphereGeometry(0.11, 14, 10),
          kit.material("#111827"),
          [-0.42, 0, 0.2],
          eye,
        );
        kit.label("Your eye", [3.2, 0.42, 0.4]);
        const low = boxes(kit, {
          at: [1.55, 2.75, 0],
          count: 3,
          size: 0.5,
          color: LOW,
        });
        const high = boxes(kit, {
          at: [1.55, 3.95, 0],
          count: 2,
          size: 0.5,
          color: HIGH,
        });
        kit.label("t₂g", [0.35, 2.75, 0.2], { tone: LOW });
        kit.label("eg", [0.6, 3.95, 0.2], { tone: HIGH });
        const electron = spinArrow(kit, true, undefined, 0.85);
        return ({ t }, u) => {
          shine(t, true);
          const absorbs = u > 0.4;
          rays.forEach(({ ball, color, lane, delay }) => {
            const s = wrap(t * 0.16 + delay);
            const x = -3 + s * 5.8;
            const eaten = absorbs && (color === 2 || color === 3);
            ball.position.set(x, 1.05 + lane, 0.15);
            const shown = eaten && x > -0.9 ? 1 - smooth(x, -0.9, -0.4) : 1;
            grow(
              ball,
              Math.min(shown, smooth(s, 0, 0.06), 1 - smooth(s, 0.95, 1)),
            );
          });
          const cycle = absorbs
            ? smooth(wrap(t * 0.24), 0.15, 0.4) -
              smooth(wrap(t * 0.24), 0.75, 0.95)
            : 0;
          const a = low(0, true);
          const b = high(0, true);
          electron.position.set(
            a[0] + (b[0] - a[0]) * cycle,
            a[1] + (b[1] - a[1]) * cycle,
            0.2 + 0.3 * Math.sin(cycle * Math.PI),
          );
        };
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "ions",
      label: "Coloured and colourless",
      view: { position: [0.1, 3.7, 9.8], target: [0, 1.9, 0] },
      steps: [
        {
          f: 0,
          title: "Ten ions in water",
          text: "Pink balls count the unpaired d electrons of each ion. The solutions show their real colours.",
        },
        {
          f: 1,
          title: "Sc³⁺ and Zn²⁺ are colourless",
          text: "Sc³⁺ has no d electron to lift. Zn²⁺ has a full 3d¹⁰, so there is no empty place to jump to.",
          equation: "3d⁰ and 3d¹⁰: colourless",
        },
      ],
      legend: [
        ["#E11D8F", "Unpaired d electron"],
        ["#DDEBF7", "Colourless solution"],
      ],
      takeaway:
        "Ions with partly filled d orbitals are coloured. Ions with empty or full d orbitals are colourless.",
      extra(kit) {
        const tubes = TUBES.map(({ x, d, color }, i) => {
          const place = (i - 4.5) * 0.8;
          const { liquid } = kit.beaker(
            [place, 0.1, 0],
            0.3,
            2.1,
            color ?? "#DDEBF7",
            1.45,
          );
          if (color) liquid.setColor(new THREE.Color(color), 0.62);
          kit.text(x, 0.76, "#334155", [place, 0.02, 0.62]);
          const count = d > 5 ? 10 - d : d;
          return Array.from({ length: count }, (_, k) => {
            const ball = kit.ion("", "#E11D8F", 0.11);
            ball.position.set(place, 2.5 + k * 0.25, 0);
            return ball;
          });
        });
        [0, 9].forEach((i) =>
          kit.label("Colourless", [(i - 4.5) * 0.8, 2.6, 0.2], { steps: [1] }),
        );
        return ({ t }) =>
          tubes.forEach((stack, i) =>
            stack.forEach((ball, k) => {
              ball.position.y = 2.5 + k * 0.25 + 0.02 * Math.sin(t * 2 + i);
            }),
          );
      },
    }),
  ],
});

export default function ColourOfIons() {
  return <Stage lab={lab} about={ABOUT["colour-of-ions"]} />;
}
