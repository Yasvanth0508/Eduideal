"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const resistance = (v: Record<string, number>) => v.l / (v.k * v.a);

export const lab: Lab = {
  title: "Conductivity Cell",
  badge: "1.7 – 1.9 · RESISTANCE AND CELL CONSTANT",
  view: { position: [3.4, 4, 9.6], target: [0, 1.75, 0] },
  controls: [
    {
      id: "l",
      label: "Plate separation l",
      unit: "cm",
      min: 1,
      max: 4,
      step: 0.1,
      initial: 2,
    },
    {
      id: "a",
      label: "Plate area A",
      unit: "cm²",
      min: 1,
      max: 4,
      step: 0.1,
      initial: 2,
    },
    {
      id: "k",
      label: "Conductivity κ",
      unit: "S/cm",
      min: 0.002,
      max: 0.02,
      step: 0.001,
      initial: 0.01,
    },
  ],
  readouts: (v) => [
    ["Cell constant G* = l / A", `${(v.l / v.a).toFixed(2)} cm⁻¹`],
    ["Resistance R = G* / κ", `${resistance(v).toFixed(0)} Ω`],
    ["Conductance G = 1 / R", `${(1000 / resistance(v)).toFixed(1)} mS`],
    ["Conductivity κ = G × G*", `${v.k.toFixed(3)} S/cm`],
  ],
  modes: [
    {
      id: "cell",
      label: "Cell",
      steps: [
        {
          title: "The liquid block between the plates",
          text: "Two platinum plates face each other in the solution. Only the highlighted block of liquid between them is measured.",
          set: { l: 2, a: 2, k: 0.01 },
        },
        {
          title: "Longer path, more resistance",
          text: "Moving the plates apart makes ions travel further. Resistance rises, so conductance on the meter falls.",
          equation: "R = ρ l / A",
          set: { l: 4, a: 2, k: 0.01 },
        },
        {
          title: "Bigger plates, less resistance",
          text: "A larger area gives ions more side-by-side paths. Resistance falls and conductance rises.",
          equation: "G = κ A / l",
          set: { l: 2, a: 4, k: 0.01 },
        },
        {
          title: "Cell constant",
          text: "Separation divided by area depends only on the shape of the cell. Multiply it by the measured conductance to get the conductivity.",
          equation: "G* = l / A     κ = G × G*",
          set: { l: 2, a: 2, k: 0.01 },
        },
        {
          title: "Change the solution instead",
          text: "Now the plates stay still and the solution has more ions. Conductivity itself rises. The cell constant does not move.",
          set: { l: 2, a: 2, k: 0.02 },
        },
      ],
      legend: [
        ["#F2B84B", "Liquid being measured"],
        [COLORS.potassium, "K⁺ ion"],
        [COLORS.chloride, "Cl⁻ ion"],
        ["#B8C2CC", "Platinum plate"],
      ],
      takeaway:
        "Conductance depends on the cell. Conductivity belongs to the solution at that concentration and temperature.",
    },
  ],
  build(kit) {
    const glass = kit.material("#DCEBF7", {
      opacity: 0.16,
      roughness: 0.05,
      side: THREE.DoubleSide,
    });
    const tank = kit.box([5.6, 2.8, 2.7], glass, [0, 1.4, 0]);
    tank.renderOrder = 4;
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(tank.geometry),
      new THREE.LineBasicMaterial({ color: "#94A3B8" }),
    );
    edges.position.y = 1.4;
    kit.shadow(0, 0, 8.4, 4.6);
    kit.root.add(edges);
    const liquid = kit.box(
      [5.5, 2.4, 2.6],
      kit.material(COLORS.water, { opacity: 0.2, roughness: 0.1 }),
      [0, 1.22, 0],
    );
    liquid.renderOrder = 2;

    const block = kit.box(
      [1, 1, 1],
      kit.material("#F2B84B", { opacity: 0.5 }),
      [0, 1.25, 0],
    );
    block.renderOrder = 1;
    const platinum = kit.metal("#C9D2DA", 0.22);
    const plates = [-1, 1].map(() =>
      kit.box([0.07, 1, 1], platinum, [0, 1.25, 0]),
    );
    const stems = [-1, 1].map(() => kit.cylinder(0.04, 1, platinum, [0, 3, 0]));
    const clamps = [-1, 1].map(() =>
      kit.box([0.3, 0.2, 0.3], kit.material("#334155"), [0, 3.35, 0]),
    );
    kit.box([5.9, 0.1, 0.16], kit.metal("#94A3B8"), [0, 3.35, 0]);

    const meter = kit.meter([0, 4.35, 0]);
    const leads = [-1, 1].map(() => {
      const lead = kit.cylinder(0.035, 1, kit.material("#475569"), [0, 4, 0]);
      return lead;
    });

    const ruler = kit.group([0, 0.08, 1.05]);
    const span = kit.box(
      [1, 0.035, 0.035],
      kit.material(COLORS.brand),
      [0, 0.25, 0],
      ruler,
    );
    const ends = [-1, 1].map(() =>
      kit.box(
        [0.035, 0.28, 0.035],
        kit.material(COLORS.brand),
        [0, 0.25, 0],
        ruler,
      ),
    );
    kit.label("Distance l", [0, 0.02, 0.1], { parent: ruler, tone: COLORS.brand });
    kit.label("Area A", [0.6, 0.1, 0], { parent: plates[1], tone: "#B8C2CC" });
    kit.label("Measured block of solution", [0, 0.95, 0], {
      parent: kit.group([0, 1.3, 0]),
      steps: [0, 3],
      tone: "#F2B84B",
    });
    kit.label("Conductance G", [-1.75, 4.72, 0]);
    kit.label("Platinum plate", [-0.4, 0.75, 0.3], {
      parent: plates[0],
      steps: [0, 3],
    });

    const pairs = 5;
    const cations = Array.from({ length: pairs }, () =>
      kit.ion("K⁺", COLORS.potassium, 0.15),
    );
    const anions = Array.from({ length: pairs }, () =>
      kit.ion("Cl⁻", COLORS.chloride, 0.17),
    );

    return ({ t, v }) => {
      const half = (v.l * 1.05) / 2;
      const side = Math.sqrt(v.a) * 0.98;
      block.scale.set(half * 2, side, side);
      plates.forEach((plate, i) => {
        const x = (i ? 1 : -1) * half;
        plate.position.x = x;
        plate.scale.set(1, side, side);
        const top = 1.25 + side / 2;
        stems[i].position.set(x, (top + 3.35) / 2, 0);
        stems[i].scale.y = 3.35 - top;
        clamps[i].position.x = x;
        const from = new THREE.Vector3(x, 3.45, 0);
        const to = new THREE.Vector3((i ? 1 : -1) * 0.6, 4, 0);
        const run = to.clone().sub(from);
        leads[i].position.copy(from).addScaledVector(run, 0.5);
        leads[i].scale.y = run.length();
        leads[i].quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          run.normalize(),
        );
        ends[i].position.x = x;
      });
      span.scale.x = half * 2;
      meter.set(`${(1000 / resistance(v)).toFixed(1)} mS`);

      // Ions oscillate in the AC field. A richer solution shows more pairs.
      const shown = Math.round(2 + ((v.k - 0.002) / 0.018) * (pairs - 2));
      const sway = Math.sin(t * 1.3) * 0.12;
      // Opposite charges use separate rows, so they pass without touching.
      const lane = (i: number, row: number, shift: number): V3 => [
        ((i + 0.5) / pairs - 0.5) * (half * 2 - 0.45) + shift,
        1.25 + (i % 2 ? row : -row) * side * 0.27,
        row * 0.27,
      ];
      for (let i = 0; i < pairs; i++) {
        cations[i].visible = anions[i].visible = i < shown;
        cations[i].position.set(...lane(i, 1, sway));
        anions[i].position.set(...lane(i, -1, -sway));
      }
    };
  },
};

export default function ConductivityCell() {
  return <Stage lab={lab} about={ABOUT["conductivity-cell"]} />;
}
