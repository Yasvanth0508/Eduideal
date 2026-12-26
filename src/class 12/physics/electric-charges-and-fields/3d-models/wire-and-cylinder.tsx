"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, plot, Stage, type Lab, type V3 } from "../../shared/lab";
import { arrowCloud, CH } from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const Y = 2.2;
/** Field in N/C at a distance in cm for λ in nC/m. */
const field = (lambda: number, r: number) => (1800 * lambda) / r;
const RINGS = 9;
const ROUND = 10;

const lab: Lab = {
  title: "A Charged Wire and a Cylinder",
  badge: "E = λ / 2πε₀r",
  night: "storm",
  view: { position: [1.7, 3.6, 8.6], target: [0.2, 2.05, 0] },
  controls: [
    {
      id: "r",
      label: "Radius of the cylinder",
      unit: "cm",
      min: 4,
      max: 14,
      step: 0.5,
      initial: 8,
    },
    {
      id: "k",
      label: "Charge density λ",
      unit: "nC/m",
      min: 1,
      max: 6,
      step: 0.5,
      initial: 4,
    },
  ],
  readouts: (v) => [
    ["Field on the curved surface", `${num(field(v.k, v.r), 0)} N/C`],
    ["Flux through the two ends", "0"],
  ],
  modes: [
    {
      id: "wire",
      label: "Gauss's theorem",
      steps: [
        {
          title: "The field of a long wire",
          text: "The wire is the same everywhere along its length. So the field can only point straight away from it, on all sides.",
          set: { r: 8, k: 4 },
        },
        {
          title: "Choose a cylinder",
          text: "This surface fits the field. On the curved part the field has the same strength everywhere and stands at right angles on it.",
          equation: "φ = E × 2πrl",
          set: { r: 8, k: 4 },
        },
        {
          title: "The two ends",
          text: "The field slides along the flat ends. No line passes through them, so their flux is zero.",
          equation: "cos 90° = 0",
          view: { position: [4.6, 3.1, 6], target: [0.4, 2.1, 0] },
          set: { r: 8, k: 4 },
        },
        {
          title: "Charge inside",
          text: "The cylinder encloses only the piece l of the wire. Set the flux equal to the charge divided by ε₀. The length l cancels.",
          equation: "E × 2πrl = λl / ε₀",
          set: { r: 8, k: 4 },
        },
      ],
      legend: [
        [CH.plus, "Charged wire"],
        [CH.surface, "Gaussian cylinder"],
        [CH.field, "Electric field"],
      ],
      takeaway: "The field of a long wire falls as 1/r.",
    },
    {
      id: "graph",
      label: "Graph",
      view: { position: [0.9, 3.3, 9], target: [0.1, 2.05, 0] },
      steps: [
        {
          title: "Near the wire",
          text: "On a thin cylinder the lines are close together. The field is strong.",
          set: { r: 4, k: 4 },
        },
        {
          title: "Twice as far",
          text: "At twice the distance the field is half as strong. This is slower than for a point charge.",
          equation: "E ∝ 1/r",
          set: { r: 8, k: 4 },
        },
        {
          title: "More charge on the wire",
          text: "The whole curve moves up. The field is proportional to λ.",
          set: { r: 8, k: 6 },
        },
      ],
      legend: [
        [CH.minus, "Field against distance"],
        [CH.surface, "Gaussian cylinder"],
      ],
      takeaway: "E is proportional to λ and to 1/r.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.6, 3);
    const graph = mode === "graph";
    const X = graph ? -1.75 : 0;
    const wide = graph ? 3.6 : 7.2;
    const length = graph ? 1.8 : 3;
    const rings = graph ? 5 : RINGS;
    const wire = kit.cylinder(0.055, wide, kit.metal("#D9A066"), [X, Y, 0]);
    wire.rotation.z = Math.PI / 2;
    const count = graph ? 26 : 50;
    const charges = swarm(kit, count, 0.07);
    charges.mesh.userData.lift = 0.5;
    for (let i = 0; i < count; i++) charges.paint(i, CH.plus);
    const glow = kit.halo(CH.plus, 1, [X, Y, 0]);
    glow.scale.set(wide * 1.3, 1.6, 1);
    glow.userData.lift = -2;
    const body = kit.mesh(
      new THREE.CylinderGeometry(1, 1, length, 44, 1, true),
      kit.material("#C79BFF", { opacity: 0.2, side: THREE.DoubleSide }),
      [X, Y, 0],
    );
    body.rotation.z = Math.PI / 2;
    body.userData.lift = 2.4;
    const ends = [-1, 1].map((side) => {
      const disc = kit.mesh(
        new THREE.CircleGeometry(1, 44),
        kit.material("#C79BFF", { opacity: 0.26, side: THREE.DoubleSide }),
        [X + (side * length) / 2, Y, 0],
      );
      disc.rotation.y = Math.PI / 2;
      disc.userData.lift = side * 1.2;
      const edge = kit.mesh(
        new THREE.TorusGeometry(1, 0.018, 6, 60),
        new THREE.MeshBasicMaterial({ color: "#E8D9FF" }),
        [X + (side * length) / 2, Y, 0],
      );
      edge.rotation.y = Math.PI / 2;
      return { disc, edge };
    });
    const cloud = arrowCloud(kit, rings * ROUND, undefined, 0.02);
    kit.label("Charged wire", [X - wide / 2 + 0.55, Y + 0.45, 0], {
      tone: CH.plus,
    });
    const tag = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: tag, tone: CH.surface });
    const chart = graph
      ? plot(
          kit,
          [1.1, 0.95, 0],
          2.7,
          2.4,
          ["Distance r (cm)", "Field (N/C)"],
          [0, 15],
          [0, 2800],
        )
      : undefined;
    const curve = chart?.curve(CH.minus, 0.04);
    const dot = chart?.dot(CH.force, 0.12);
    return ({ t, v, step }) => {
      const r = v.r * 0.115;
      const shown = graph || step > 0;
      body.visible = shown;
      body.scale.set(r, 1, r);
      ends.forEach(({ disc, edge }) => {
        disc.visible = edge.visible = shown;
        disc.scale.setScalar(r);
        edge.scale.set(r, r, 1);
      });
      (body.material as THREE.MeshMatcapMaterial).opacity =
        !graph && step === 2 ? 0.08 : 0.2;
      ends.forEach(({ disc }) => {
        (disc.material as THREE.MeshMatcapMaterial).opacity =
          !graph && step === 2 ? 0.5 : 0.2;
      });
      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) / count - 0.5) * wide;
        const inside = Math.abs(x) < length / 2;
        const lit = !graph && step === 3 && inside;
        charges.paint(i, lit ? CH.total : CH.plus);
        charges.put(
          i,
          X + x,
          Y + 0.05 * Math.sin(i * 2.1),
          0.05 * Math.cos(i * 2.1),
          Math.min(1.25, 0.55 + v.k * 0.12) * (lit ? 1.25 : 1),
        );
      }
      glow.material.opacity = 0.18 + v.k * 0.07;
      const strong = (v.k / v.r) * 2;
      for (let i = 0; i < rings * ROUND; i++) {
        const ring = Math.floor(i / ROUND);
        const a = ((i % ROUND) / ROUND) * Math.PI * 2 + (ring % 2) * 0.31;
        const span = shown ? length * 0.86 : wide * 0.9;
        const x = (ring / (rings - 1) - 0.5) * span;
        const way: V3 = [0, Math.cos(a), Math.sin(a)];
        const from = shown ? r : 0.3;
        const stretch =
          clamp(strong * 0.72, 0.2, 1.25) * (1 + 0.05 * Math.sin(t * 4 + i));
        cloud(
          i,
          [X + x, Y + way[1] * from, way[2] * from],
          way,
          stretch,
          clamp(strong * 0.8),
        );
      }
      tag.visible = shown;
      tag.position.set(X + length / 2 + 0.3, Y - r - 0.35, 0);
      word(`r = ${num(v.r, 1)} cm`);
      if (curve && dot) {
        curve(
          (x) => Math.min(2850, field(v.k, x)),
          v.k.toFixed(1),
          15,
          Math.max(1, (1800 * v.k) / 2790),
        );
        dot(v.r, Math.min(2800, field(v.k, v.r)));
      }
    };
  },
};

export default function WireAndCylinder() {
  return <Stage lab={lab} />;
}
