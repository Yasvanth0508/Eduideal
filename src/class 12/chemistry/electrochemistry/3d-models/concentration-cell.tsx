"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const show = (power: number) => {
  const c = 10 ** power;
  return c >= 0.1 ? c.toFixed(2) : c.toPrecision(2);
};
const voltage = (v: Record<string, number>) => (0.0591 / 2) * (v.c2 - v.c1);
const volts = (e: number) =>
  `${e < -0.00005 ? "−" : ""}${Math.abs(e).toFixed(3)} V`;

export const lab: Lab = {
  title: "Zinc Concentration Cell",
  badge: "7.2 – 7.3 · VOLTAGE FROM CONCENTRATION",
  view: { position: [0.6, 4.2, 12.2], target: [0, 2.35, 0] },
  controls: [
    {
      id: "c1",
      label: "Left C₁",
      unit: "M",
      min: -3,
      max: 0,
      step: 0.1,
      initial: -2,
      display: show,
    },
    {
      id: "c2",
      label: "Right C₂",
      unit: "M",
      min: -3,
      max: 0,
      step: 0.1,
      initial: 0,
      display: show,
    },
  ],
  readouts: (v) => {
    const e = voltage(v);
    return [
      ["E°cell", "0 V (same metal)"],
      ["E = 0.0295 log(C₂/C₁)", volts(e)],
      [
        "Electron flow",
        Math.abs(e) < 0.0001 ? "None" : e > 0 ? "Left → right" : "Right → left",
      ],
    ];
  },
  modes: [
    {
      id: "cell",
      label: "Cell",
      steps: [
        {
          title: "Same metal, different concentrations",
          text: "Both electrodes are zinc, so E°cell is zero. Yet the meter shows a voltage, because the two solutions hold different amounts of Zn²⁺.",
          equation: "Zn | Zn²⁺(C₁) || Zn²⁺(C₂) | Zn",
          set: { c1: -2, c2: 0 },
        },
        {
          title: "The dilute side dissolves zinc",
          text: "Few Zn²⁺ ions are present on the left, so zinc keeps entering the solution. This side is the anode.",
          equation: "Zn → Zn²⁺(C₁) + 2e⁻",
          set: { c1: -2, c2: 0 },
          view: { position: [-1.6, 2.5, 6], target: [-1.95, 1.6, 0] },
        },
        {
          title: "The concentrated side deposits zinc",
          text: "Zn²⁺ is crowded on the right, so ions leave the solution and plate onto the metal. This side is the cathode.",
          equation: "Zn²⁺(C₂) + 2e⁻ → Zn",
          set: { c1: -2, c2: 0 },
          view: { position: [1.6, 2.5, 6], target: [1.95, 1.6, 0] },
        },
        {
          title: "Equal concentrations: flat battery",
          text: "The cell works by evening out the two sides. Once they match, there is nothing left to drive the electrons.",
          equation: "C₁ = C₂  →  E = 0",
          set: { c1: -1, c2: -1 },
        },
        {
          title: "Swap the concentrations",
          text: "Now the left side is stronger. The electrons turn round and the meter reads negative for the cell as written.",
          equation: "C₂ < C₁  →  E < 0",
          set: { c1: 0, c2: -2 },
        },
      ],
      legend: [
        [COLORS.zincIon, "Zn²⁺"],
        [COLORS.electron, "Electron"],
        ["#E5C76B", "Salt bridge"],
      ],
      takeaway:
        "Electrons always leave the dilute side. Sulphate ions are left out of the picture to keep it clear.",
    },
  ],
  build(kit) {
    const sides = [-1, 1].map((side) => {
      const x = side * 1.95;
      const beaker = kit.beaker([x, 0, 0], 1.35, 2.3, "#8FB4CC", 1.8);
      kit.box([0.18, 2.7, 0.95], kit.metal(COLORS.zinc, 0.42), [
        side * 2.5,
        1.85,
        0,
      ]);
      const spots: V3[] = [
        [x + side * 0.1, 0.42, 0.75],
        [x - side * 0.75, 0.42, 0.45],
        [x - side * 0.1, 1.55, 0.7],
        [x + side * 0.3, 0.98, -0.6],
        [x - side * 0.8, 0.95, 0.65],
        [x - side * 0.35, 0.5, -0.6],
        [x - side * 0.7, 1.5, 0.35],
      ];
      const ions = spots.map(() => kit.ion("Zn²⁺", COLORS.zincIon, 0.19));
      return { beaker, spots, ions };
    });
    const bridge = kit.path([
      [-1.05, 0.75, 0],
      [-1.05, 2.1, 0],
      [-0.88, 2.85, 0],
      [0, 3.1, 0],
      [0.88, 2.85, 0],
      [1.05, 2.1, 0],
      [1.05, 0.75, 0],
    ]);
    kit.mesh(
      new THREE.TubeGeometry(bridge, 36, 0.2, 12, false),
      kit.material("#F3E3B3", { opacity: 0.45, roughness: 0.08 }),
    ).renderOrder = 5;
    const meter = kit.meter([0, 4.35, 0]);
    const wires = [
      kit.wire([
        [-2.5, 3.15, 0],
        [-2.5, 4.35, 0],
        [-0.78, 4.35, 0],
      ]),
      kit.wire([
        [0.78, 4.35, 0],
        [2.5, 4.35, 0],
        [2.5, 3.15, 0],
      ]),
    ];
    const flow = wires.map(() => kit.electrons(4));

    const atomOut = kit.ion("Zn", "#A9B4C2", 0.19, undefined, "#1f2937");
    const ionOut = kit.ion("Zn²⁺", COLORS.zincIon, 0.19);
    const ionIn = kit.ion("Zn²⁺", COLORS.zincIon, 0.19);
    const atomIn = kit.ion("Zn", "#A9B4C2", 0.19, undefined, "#1f2937");

    // One pair of anode/cathode tags for each direction of flow.
    const tags = [1, -1].map((direction) => {
      const group = kit.group();
      kit.label("Anode", [-direction * 3.45, 3.05, 0], {
        to: [-direction * 2.6, 2.8, 0],
        parent: group,
        tone: COLORS.zinc,
      });
      kit.label("Cathode", [direction * 3.45, 3.05, 0], {
        to: [direction * 2.6, 2.8, 0],
        parent: group,
        tone: COLORS.brand,
      });
      return { group, direction };
    });
    kit.label("C₁", [-1.95, -0.2, 1.35]);
    kit.label("C₂", [1.95, -0.2, 1.35]);

    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));
    const tint = new THREE.Color("#8FB4CC");
    let travelled = 0;

    return ({ t, dt, v }) => {
      const e = voltage(v);
      meter.set(volts(Math.abs(e) < 0.0005 ? 0 : e));
      const direction = Math.abs(e) < 0.0005 ? 0 : Math.sign(e);
      sides.forEach(({ beaker, spots, ions }, i) => {
        const strength = ((i ? v.c2 : v.c1) + 3) / 3;
        beaker.liquid.setColor(tint, 0.12 + 0.34 * strength);
        const count = 1 + strength * 6;
        ions.forEach((ion, k) => {
          const size = smooth(count - k, 0, 1);
          ion.visible = size > 0.02;
          ion.scale.setScalar(Math.max(0.01, size));
          ion.position.set(
            spots[k][0] + Math.sin(t * 0.8 + k * 2) * 0.05,
            spots[k][1] + Math.cos(t * 0.9 + k) * 0.05,
            spots[k][2],
          );
        });
      });
      tags.forEach(
        ({ group, direction: d }) => (group.visible = d === direction),
      );

      travelled += dt * direction * (0.07 + Math.abs(e) * 1.6);
      wires.forEach((wire, i) =>
        kit.travel(flow[i], wire, travelled, direction !== 0),
      );

      const u = wrap(t / 4);
      const active = direction !== 0;
      const face = 2.32;
      atomOut.visible = active && u < 0.35;
      ionOut.visible = active && u >= 0.35;
      ionIn.visible = active && u < 0.6;
      atomIn.visible = active && u >= 0.6;
      atomOut.position.set(-direction * face, 1.3, 0.2);
      slide(
        ionOut,
        [-direction * face, 1.3, 0.2],
        [-direction * 1.65, 1.25, 0.4],
        (u - 0.35) / 0.5,
      );
      ionOut.scale.setScalar(Math.max(0.01, 1 - smooth(u, 0.9, 1)));
      slide(
        ionIn,
        [direction * 1.65, 1.25, 0.4],
        [direction * face, 1.3, 0.2],
        u / 0.55,
      );
      ionIn.scale.setScalar(Math.max(0.01, smooth(u, 0, 0.1)));
      atomIn.position.set(direction * face, 1.3, 0.2);
      atomIn.scale.setScalar(1 - 0.5 * smooth(u, 0.88, 1));
    };
  },
};

export default function ConcentrationCell() {
  return <Stage lab={lab} about={ABOUT["concentration-cell"]} />;
}
