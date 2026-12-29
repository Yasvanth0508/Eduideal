"use client";

import React from "react";
import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { crowd, INK } from "./parts";

const WIDE = 2.3;
const DEEP = 0.95;
/** Holes of the membrane: height and depth. */
const HOLES: [number, number][] = [
  [0.55, 0.3],
  [1.05, -0.3],
  [1.55, 0.3],
];
export const lab: Lab = {
  title: ABOUT["osmosis-reverse-osmosis"].title,
  badge: "10.5–10.9 · OSMOTIC PRESSURE",
  view: { position: [-3.7, 3.5, 8.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "time",
      label: "Time",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
      display: (value) =>
        value < 5 ? "start" : value < 95 ? "water moves" : "balance",
      modes: ["osmosis"],
    },
    {
      id: "push",
      label: "Pressure on the salt water",
      unit: "× π",
      min: 0,
      max: 2,
      step: 0.05,
      initial: 0,
      display: (value) => value.toFixed(2),
      modes: ["reverse"],
    },
  ],
  readouts: ({ push }, mode) =>
    mode === "osmosis"
      ? [
          ["Water moves", "Pure water → salt water"],
          ["Salt", "Cannot pass"],
          ["Height difference", "Shows the osmotic pressure π"],
        ]
      : [
          [
            "Applied pressure",
            push < 0.97
              ? "Smaller than π"
              : push <= 1.03
                ? "Equal to π"
                : "Larger than π",
          ],
          [
            "Water moves",
            push < 0.97
              ? "To the salt water"
              : push <= 1.03
                ? "It stops"
                : "To the pure water",
          ],
          [
            "Process",
            push < 0.97
              ? "Osmosis"
              : push <= 1.03
                ? "Balance"
                : "Reverse osmosis",
          ],
        ],
  modes: [
    {
      id: "osmosis",
      label: "Osmosis",
      steps: [
        {
          title: "Pure water and salt water",
          text: "The wall in the middle is a semipermeable membrane (SPM). Water molecules fit through its holes. The ions with their water shells do not.",
          set: { time: 0 },
        },
        {
          title: "Water goes to the salty side",
          text: "On the left more water molecules hit the membrane. So more of them go to the right than to the left.",
          equation: "Dilute → concentrated",
          set: { time: 55 },
        },
        {
          title: "The level rises",
          text: "The higher column on the right presses back. When its pressure is large enough, the flow stops. This pressure is the osmotic pressure.",
          equation: "π = CRT",
          set: { time: 100 },
        },
      ],
      legend: [
        [INK.O, "Water molecule"],
        [INK.Na, "Na⁺ ion"],
        [INK.Cl, "Cl⁻ ion"],
        ["#64748B", "Membrane (SPM)"],
      ],
      takeaway:
        "In osmosis only the solvent moves, always to the more concentrated solution.",
    },
    {
      id: "reverse",
      label: "Reverse osmosis",
      steps: [
        {
          title: "No pressure: osmosis",
          text: "Without a push, water goes to the salt water on the right as usual.",
          equation: "p < π",
          set: { push: 0 },
        },
        {
          title: "Pressure equal to π: stop",
          text: "The piston presses exactly with the osmotic pressure. The same number of water molecules goes to both sides.",
          equation: "p = π",
          set: { push: 1 },
        },
        {
          title: "More pressure: pure water",
          text: "Now water is pushed out of the salt water to the left. The salt stays on the right. Desalination plants get drinking water from the sea in this way.",
          equation: "p > π",
          set: { push: 1.8 },
        },
      ],
      legend: [
        [INK.O, "Water molecule"],
        [INK.Na, "Na⁺ ion"],
        [INK.Cl, "Cl⁻ ion"],
        ["#C0222E", "Piston"],
      ],
      takeaway:
        "Reverse osmosis needs a pressure above the osmotic pressure and a strong membrane, for example cellulose acetate.",
    },
  ],
  build(kit, mode) {
    const reverse = mode === "reverse";
    kit.shadow(0, 0, 6.6, 3.2);
    const glass = kit.material("#DCEBF7", { opacity: 0.2 });
    const base = kit.material("#94A3B8");
    kit.box([WIDE * 2 + 0.3, 0.12, DEEP * 2 + 0.2], base, [0, 0.06, 0]);
    const tank = kit.box(
      [WIDE * 2 + 0.1, 3.7, DEEP * 2 + 0.06],
      glass,
      [0, 1.95, 0],
    );
    tank.renderOrder = 5;
    const fluids = [-1, 1].map((side) => {
      const body = kit.box(
        [WIDE - 0.08, 1, DEEP * 2 - 0.06],
        kit.material(side < 0 ? "#9BD3F7" : "#4F9BE8", {
          opacity: side < 0 ? 0.28 : 0.38,
        }),
        [side * (WIDE / 2 + 0.03), 0, 0],
      );
      body.renderOrder = 2;
      return body;
    });
    // Membrane with holes, built from bars.
    const wall = kit.material("#64748B", { roughness: 0.6 });
    const heights = [0.12, ...HOLES.map(([y]) => y), 3.75];
    for (let i = 0; i < heights.length - 1; i++) {
      const from = heights[i] + (i ? 0.17 : 0);
      const to = heights[i + 1] - (i < HOLES.length ? 0.17 : 0);
      kit.box([0.09, to - from, DEEP * 2], wall, [0, (from + to) / 2, 0]);
    }
    for (const [y, z] of HOLES)
      for (const [size, at] of [
        [DEEP + z - 0.2, (z - 0.2 - DEEP) / 2],
        [DEEP - z - 0.2, (z + 0.2 + DEEP) / 2],
      ])
        kit.box([0.09, 0.34, size], wall, [0, y, at]);
    kit.label("Membrane (SPM)", [0, 4.05, 0], { tone: "#64748B" });
    kit.label("Pure water", [-1.6, -0.12, 1.1], { tone: "#0284C7" });
    kit.label("Salt water", [1.6, -0.12, 1.1], { tone: INK.Na });
    const calm = [crowd(kit, "water", 13), crowd(kit, "water", 7)];
    const ions = [...crowd(kit, "na", 6), ...crowd(kit, "cl", 6)];
    const travellers = crowd(kit, "water", 7);
    const flow = [
      kit.arrow([-0.95, 0, 1.15], [0.95, 0, 1.15], "#0284C7", 0.06),
      kit.arrow([0.95, 0, 1.15], [-0.95, 0, 1.15], "#C0222E", 0.06),
    ];
    const piston = kit.group([WIDE / 2 + 0.03, 0, 0]);
    piston.visible = reverse;
    const red = kit.material("#C0222E", { clearcoat: 1 });
    kit.box([WIDE - 0.14, 0.18, DEEP * 2 - 0.14], red, [0, 0, 0], piston);
    kit.cylinder(0.1, 1.2, kit.metal("#94A3B8"), [0, 0.66, 0], piston);
    const force = kit.arrow([0, 2, 0], [0, 1.2, 0], "#C0222E", 0.09);
    piston.add(force);
    const word = kit.label("", [0, 2.35, 1.15], { tone: "#C0222E" });
    // Difference of the levels = osmotic pressure.
    const gapBar = kit.box(
      [0.05, 1, 0.05],
      kit.material("#C0222E"),
      [2.65, 0, 0.9],
    );
    const gapSign = kit.group();
    const gapLabel = kit.label("", [0, 0, 0], {
      parent: gapSign,
      tone: "#C0222E",
    });
    const spot = (i: number, t: number, side: number, high: number): V3 => [
      side * (0.35 + noise(i, 1) * (WIDE - 0.6)) + 0.08 * Math.sin(t * 0.8 + i),
      0.32 + noise(i, 2) * (high - 0.55) + 0.08 * Math.sin(t + i * 2),
      (noise(i, 3) - 0.5) * (DEEP * 2 - 0.5),
    ];
    return ({ t, v }) => {
      const push = v.push ?? 0;
      const net = reverse ? 1 - push : 1 - smooth(v.time ?? 0, 55, 100);
      const moved = reverse
        ? 0.35 * Math.max(-1, Math.min(1, 1 - push))
        : 0.62 * smooth(v.time ?? 0, 0, 100);
      const levels = [2 - moved, 2 + moved];
      fluids.forEach((body, i) => {
        body.scale.y = levels[i];
        body.position.y = 0.12 + levels[i] / 2;
      });
      calm.forEach((items, k) =>
        items.forEach((item, i) => {
          item.position.set(...spot(i + k * 30, t, k ? 1 : -1, levels[k]));
          item.rotation.set(i, t * 0.4 + i, 0);
        }),
      );
      ions.forEach((ion, i) =>
        ion.position.set(...spot(i + 70, t, 1, levels[1])),
      );
      travellers.forEach((item, i) => {
        // Water always crosses in both ways. More of it follows the arrow.
        const [y, z] = HOLES[i % HOLES.length];
        const main = Math.abs(net) < 0.04 ? i % 2 === 0 : i !== 6;
        const way = (net >= 0 ? 1 : -1) * (main ? 1 : -1);
        const u = wrap(t * 0.2 + i / 7);
        item.position.set(
          way * (u - 0.5) * 2.4,
          y + 0.05 * Math.sin(t * 2 + i),
          z,
        );
        item.rotation.z = t + i;
        item.scale.setScalar(
          Math.max(0.01, Math.min(1, u * 6, (1 - u) * 6)) * 1.12,
        );
      });
      flow[0].visible = net > 0.05;
      flow[1].visible = net < -0.05;
      flow.forEach((arrow) => {
        arrow.position.y = 2.05;
      });
      word(
        net > 0.05
          ? "Water flows to the salt"
          : net < -0.05
            ? "Pure water comes out"
            : "No net flow",
      );
      piston.position.y = 0.12 + levels[1] + 0.1;
      force.scale.setScalar(0.35 + push * 0.55);
      const rise = levels[1] - levels[0];
      const show = !reverse && rise > 0.25;
      gapBar.visible = show;
      gapBar.scale.y = Math.max(0.01, rise);
      gapBar.position.y = 0.12 + (levels[0] + levels[1]) / 2;
      gapSign.position.set(2.65, 0.12 + levels[1] + 0.3, 0.9);
      gapLabel(
        show
          ? "Difference = π"
          : reverse
            ? push > 1.03
              ? "p > π"
              : push < 0.97
                ? "p < π"
                : "p = π"
            : "",
      );
    };
  },
};

export default function OsmosisReverseOsmosis() {
  return <Stage lab={lab} about={ABOUT["osmosis-reverse-osmosis"]} />;
}
