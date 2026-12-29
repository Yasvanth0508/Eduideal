"use client";

import React from "react";
import {
  cell,
  noise,
  smooth,
  spread,
  Stage,
  wrap,
  type Lab,
} from "../../shared/lab";
import { CH } from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const LONG = 4.6;
const Y = 2.75;
const MOST = 34;
/** Share of the electrons that are free. */
const free = (mode: string, T: number) =>
  mode === "metal" ? 1 : mode === "glass" ? 0 : smooth(T, -250, 260) ** 1.4;

const lab: Lab = {
  title: "Who Lets Charge Pass?",
  badge: "Conductor · insulator · semiconductor",
  night: "storm",
  view: { position: [0.3, 3.4, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "T",
      label: "Temperature",
      unit: "°C",
      min: -250,
      max: 300,
      step: 10,
      initial: -250,
      modes: ["chip"],
    },
  ],
  readouts: (v, mode) => {
    const share = free(mode, v.T);
    return [
      [
        "Free electrons",
        mode === "metal"
          ? "about 10²⁸ in 1 m³"
          : share < 0.02
            ? "almost none"
            : share > 0.6
              ? "many"
              : "a few",
      ],
      ["Current", share < 0.02 ? "none" : share > 0.6 ? "strong" : "weak"],
    ];
  },
  modes: [
    {
      id: "metal",
      label: "Conductor",
      steps: [
        {
          title: "Copper",
          text: "In a metal each atom gives one or two electrons away. These free electrons move between the ions.",
        },
        {
          title: "The battery pushes",
          text: "All free electrons drift towards the positive side and the bulb lights up. Metals, our body and the Earth are conductors.",
        },
      ],
      legend: [
        ["#E08A4B", "Copper ion"],
        [CH.electron, "Free electron"],
      ],
      takeaway: "A conductor has many free electrons.",
    },
    {
      id: "glass",
      label: "Insulator",
      steps: [
        {
          title: "Glass",
          text: "Here every electron belongs to its own atom. It can only tremble at its place.",
        },
        {
          title: "No current",
          text: "The battery pulls, but nothing moves along the bar. The bulb stays dark. A charge that is put on glass stays where it is.",
        },
      ],
      legend: [
        ["#8FC7E8", "Atom"],
        [CH.electron, "Bound electron"],
      ],
      takeaway: "An insulator has almost no free electrons.",
    },
    {
      id: "chip",
      label: "Semiconductor",
      steps: [
        {
          title: "Very cold silicon",
          text: "Near −250 °C silicon behaves like an insulator. All electrons are held in the bonds.",
          set: { T: -250 },
        },
        {
          title: "Room temperature",
          text: "Heat shakes a few electrons free. A weak current begins to flow.",
          set: { T: 30 },
        },
        {
          title: "Hot silicon",
          text: "More heat frees more electrons, so the bulb becomes brighter. A metal does the opposite: it conducts a little worse when hot.",
          set: { T: 260 },
        },
      ],
      legend: [
        ["#A78BFA", "Silicon atom"],
        [CH.electron, "Electron"],
      ],
      takeaway: "A semiconductor conducts better when it becomes warmer.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 3);
    const color =
      mode === "metal" ? "#E08A4B" : mode === "glass" ? "#8FC7E8" : "#A78BFA";
    const bar = kit.box(
      [LONG, 1.25, 1.25],
      kit.material(color, { opacity: 0.22 }),
      [0, Y, 0],
    );
    bar.userData.silhouette = true;
    bar.userData.lift = 1.2;
    const atoms = swarm(kit, 40, 0.15);
    const seats: [number, number, number][] = [];
    for (let x = 0; x < 10; x++)
      for (let y = 0; y < 2; y++)
        for (let z = 0; z < 2; z++)
          seats.push([
            (x - 4.5) * 0.46,
            Y + (y - 0.5) * 0.62,
            (z - 0.5) * 0.62,
          ]);
    seats.forEach((_, i) => atoms.paint(i, color));
    const electrons = swarm(kit, MOST, 0.075);
    for (let i = 0; i < MOST; i++) electrons.paint(i, CH.electron);
    // Circuit: battery and bulb.
    const low = 0.75;
    kit.wire([
      [-LONG / 2, Y, 0],
      [-3.1, Y, 0],
      [-3.1, low, 0],
      [-1.55, low, 0],
    ]);
    kit.wire([
      [-0.1, low, 0],
      [3.1, low, 0],
      [3.1, Y, 0],
      [LONG / 2, Y, 0],
    ]);
    cell(kit, [-0.82, low, 0], { size: 0.95 });
    const bulb = kit.bulb([1.7, low + 0.02, 0]);
    bulb.group.scale.setScalar(1.25);
    kit.label(
      mode === "metal" ? "Copper" : mode === "glass" ? "Glass" : "Silicon",
      [0, Y + 1.05, 0],
      { tone: color },
    );
    const heat = kit.halo("#FF7A3D", 5, [0, Y, -0.4]);
    heat.userData.lift = -3;
    let drift = 0;
    let light = 0;
    return ({ dt, t, v, step }) => {
      const share = free(mode, v.T);
      const pushed = mode === "chip" || step > 0;
      drift = wrap(drift + (dt || 0.016) * (pushed ? 0.09 : 0));
      const warm = mode === "chip" ? smooth(v.T, -100, 300) : 0;
      heat.material.opacity = warm * 0.4;
      seats.forEach(([x, y, z], i) => {
        const s = 0.012 + 0.03 * warm;
        atoms.put(
          i,
          x + Math.sin(t * 9 + i) * s,
          y + Math.sin(t * 10 + i * 2) * s,
          z + Math.sin(t * 11 + i * 3) * s,
        );
      });
      for (let i = 0; i < MOST; i++) {
        const loose = i / MOST < share;
        if (loose) {
          // Quick random dance plus a slow drift towards the positive side.
          const u = wrap(spread(i) + drift);
          electrons.put(
            i,
            (u - 0.5) * (LONG - 0.2) + 0.09 * Math.sin(t * 5 + i * 2.2),
            Y + (spread(i, 1) - 0.5) * 1 + 0.09 * Math.sin(t * 6 + i * 1.3),
            (spread(i, 2) - 0.5) * 1 + 0.09 * Math.sin(t * 7 + i * 1.9),
            Math.max(0.01, smooth(u, 0, 0.04) * smooth(1 - u, 0, 0.04)),
          );
        } else {
          const [x, y, z] = seats[(i * 7) % seats.length];
          const a = t * (3 + noise(i)) + i;
          electrons.put(
            i,
            x + 0.24 * Math.cos(a),
            y + 0.24 * Math.sin(a),
            z + 0.1 * Math.sin(a * 1.3),
          );
        }
      }
      light += ((pushed ? share : 0) - light) * Math.min(1, (dt || 0.016) * 4);
      bulb.set(light);
    };
  },
};

export default function WhoLetsChargePass() {
  return <Stage lab={lab} />;
}
