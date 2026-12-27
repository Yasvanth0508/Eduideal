"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, noise, smooth, wrap } from "./kit";
import { Stage, type Lab } from "./stage";

export const lab: Lab = {
  title: "Hydrogen–Oxygen Fuel Cell",
  badge: "9.6 · CONTINUOUS SUPPLY",
  view: { position: [1.8, 4, 10.8], target: [0, 2.25, 0] },
  controls: [
    {
      id: "gas",
      label: "Gas supply",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 100,
    },
  ],
  readouts: (v) => [
    ["Bulb", v.gas < 3 ? "Off" : v.gas < 50 ? "Dim" : "Bright"],
    ["Voltage", v.gas < 3 ? "No output" : "0.6 – 0.7 V"],
    ["Only product", "Water"],
  ],
  modes: [
    {
      id: "cell",
      label: "Cell",
      steps: [
        {
          title: "Three layers",
          text: "Two porous electrodes hold an alkaline electrolyte between them. Hydrogen passes on the left and oxygen on the right.",
          set: { gas: 100 },
        },
        {
          title: "Hydrogen at the anode",
          text: "Hydrogen soaks into the porous anode, meets OH⁻ and becomes water. Electrons are left in the electrode.",
          equation: "2H₂ + 4OH⁻ → 4H₂O + 4e⁻",
          set: { gas: 100 },
          view: { position: [-1.6, 2.6, 5.8], target: [-1.25, 1.65, 0] },
        },
        {
          title: "Electrons do useful work",
          text: "Electrons cannot cross the electrolyte. They go round through the bulb.",
          set: { gas: 100 },
          view: { position: [0.8, 4.8, 7.4], target: [0, 3.5, 0] },
        },
        {
          title: "Oxygen at the cathode",
          text: "Oxygen takes the arriving electrons and water to make new OH⁻ ions.",
          equation: "O₂ + 2H₂O + 4e⁻ → 4OH⁻",
          set: { gas: 100 },
          view: { position: [1.6, 2.6, 5.8], target: [1.25, 1.65, 0] },
        },
        {
          title: "OH⁻ closes the loop",
          text: "The new OH⁻ ions cross to the anode and are used again. Overall, hydrogen and oxygen become water.",
          equation: "2H₂ + O₂ → 2H₂O",
          set: { gas: 100 },
        },
        {
          title: "Shut the gas valves",
          text: "The bulb goes out. A fuel cell stores nothing inside. It runs for as long as fuel is fed in.",
          set: { gas: 0 },
        },
      ],
      legend: [
        ["#F3B6C6", "H₂"],
        [COLORS.oxygen, "O₂"],
        [COLORS.hydroxide, "OH⁻"],
        ["#3FA7E8", "H₂O"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "It does not go flat and it is not recharged. Fuel in, electricity and water out.",
    },
  ],
  build(kit) {
    // Clear housing split into gas channel, electrode, electrolyte, electrode, gas channel.
    const glass = kit.material("#DCEBF7", {
      opacity: 0.16,
      roughness: 0.05,
      side: THREE.DoubleSide,
    });
    const housing = kit.box([5, 2.9, 1.7], glass, [0, 1.5, 0]);
    housing.renderOrder = 4;
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(housing.geometry),
      new THREE.LineBasicMaterial({ color: "#94A3B8" }),
    );
    edges.position.y = 1.5;
    kit.shadow(0, 0, 7.4, 3.8);
    kit.root.add(edges);
    kit.box([5.2, 0.1, 1.9], kit.material("#334155"), [0, 0.05, 0]);
    const channels: [number, string][] = [
      [-1.93, "#F7C9D6"],
      [1.93, "#F8B9B4"],
    ];
    channels.forEach(([x, color]) => {
      kit.box([1.1, 2.8, 1.6], kit.material(color, { opacity: 0.2 }), [
        x,
        1.5,
        0,
      ]).renderOrder = 1;
    });
    kit.box(
      [1.75, 2.8, 1.6],
      kit.material("#7FD6DC", { opacity: 0.34, roughness: 0.1 }),
      [0, 1.5, 0],
    ).renderOrder = 2;

    // Porous slabs: a dark block with open pores on the visible faces.
    [-1.12, 1.12].forEach((x, side) => {
      kit.box([0.32, 2.8, 1.6], kit.material("#4B525C", { roughness: 0.92 }), [
        x,
        1.5,
        0,
      ]);
      kit.box([0.14, 0.4, 0.3], kit.metal("#94A3B8"), [x, 3.1, 0]);
      const pores = new THREE.InstancedMesh(
        new THREE.CircleGeometry(0.045, 14),
        kit.material("#15181C", { roughness: 1 }),
        32,
      );
      const matrix = new THREE.Matrix4();
      for (let i = 0; i < 32; i++) {
        const scale = 0.6 + noise(i, side + 3) * 0.9;
        matrix.makeScale(scale, scale, 1);
        matrix.setPosition(
          x + (noise(i, side + 1) - 0.5) * 0.36,
          0.2 + noise(i, side + 6) * 2.6,
          0.806,
        );
        pores.setMatrixAt(i, matrix);
      }
      pores.frustumCulled = false;
      kit.root.add(pores);
    });

    const leftWire = kit.wire([
      [-1.12, 3.25, 0],
      [-1.12, 4.05, 0],
      [-0.18, 4.05, 0],
    ]);
    const rightWire = kit.wire([
      [0.18, 4.05, 0],
      [1.12, 4.05, 0],
      [1.12, 3.25, 0],
    ]);
    const bulb = kit.bulb([0, 4.02, 0]);
    const flow = [kit.electrons(4), kit.electrons(4)];

    const pair = (color: string, text: string, ink: string) => {
      const group = kit.group();
      const material = kit.material(color, { clearcoat: 0.6 });
      [-0.09, 0.09].forEach((x) =>
        kit.mesh(
          new THREE.SphereGeometry(0.13, 16, 12),
          material,
          [x, 0, 0],
          group,
        ),
      );
      kit.text(text, 0.3, ink, [0, 0, 0], group).plane.position.z = 0.15;
      return group;
    };
    const hydrogen = [0, 1].map(() => pair("#F3B6C6", "H₂", "#7F1D3A"));
    const oxygen = [pair(COLORS.oxygen, "O₂", "#ffffff")];
    const hydroxide = Array.from({ length: 4 }, () =>
      kit.ion("OH⁻", COLORS.hydroxide, 0.15),
    );
    const water = [0, 1].map(() => kit.ion("H₂O", "#3FA7E8", 0.16));
    const reused = [kit.ion("H₂O", "#3FA7E8", 0.16)];
    const front = 0.98;
    const hydrogenIn = kit.path([
      [-3.6, 2.45, 0.3],
      [-2.4, 2.45, 0.5],
      [-1.85, 2.1, front],
      [-1.2, 1.9, front],
    ]);
    const oxygenIn = kit.path([
      [3.6, 2.45, 0.3],
      [2.4, 2.45, 0.5],
      [1.85, 2.1, front],
      [1.2, 1.9, front],
    ]);
    const waterOut = kit.path([
      [-1.2, 1.2, front],
      [-1.75, 0.95, front],
      [-2.4, 0.6, 0.6],
      [-3.6, 0.55, 0.3],
    ]);
    const waterAcross = kit.path([
      [-1.0, 0.75, front],
      [0, 0.6, front],
      [1.1, 0.95, front],
    ]);
    const across = [0, 1, 2, 3].map((i) => {
      const y = 1.15 + i * 0.4;
      return kit.path([
        [1.05, y, front],
        [0, y + 0.1, front],
        [-1.05, y, front],
      ]);
    });

    kit.arrow([-4.1, 2.75, 0.3], [-3, 2.75, 0.3], "#E58AA4", 0.05);
    kit.arrow([4.1, 2.75, 0.3], [3, 2.75, 0.3], COLORS.oxygen, 0.05);
    kit.arrow([-3, 0.35, 0.3], [-4.1, 0.35, 0.3], "#3FA7E8", 0.05);
    kit.label("H₂ in", [-3.6, 3.1, 0.3], { tone: "#E58AA4" });
    kit.label("O₂ in", [3.6, 3.1, 0.3], { tone: COLORS.oxygen });
    kit.label("Water out", [-3.75, 0.95, 0.3], { tone: "#3FA7E8" });
    kit.label("Porous anode (−)", [-2.45, 3.6, 0], {
      to: [-1.2, 2.95, 0.4],
      steps: [0, 1, 4],
    });
    kit.label("Porous cathode (+)", [2.5, 3.6, 0], {
      to: [1.2, 2.95, 0.4],
      steps: [0, 3, 4],
    });
    kit.label("Alkaline electrolyte", [0, -0.2, 1.1], { steps: [0, 4] });

    let clock = 0;
    let flowing = 1;
    return ({ dt, v, step }) => {
      const supply = v.gas / 100;
      flowing += (supply - flowing) * Math.min(1, dt * 3);
      clock += dt * supply;
      const on = supply > 0.02;
      const all = step === 0 || step >= 4;
      bulb.set(flowing > 0.03 ? 0.15 + 0.85 * flowing : 0);
      const pace = clock * 0.16;
      kit.travel(hydrogen, hydrogenIn, pace, on && (all || step === 1), 0.1);
      kit.travel(oxygen, oxygenIn, pace, on && (all || step === 3), 0.1);
      kit.travel(water, waterOut, pace, on && (all || step === 1), 0.1);
      kit.travel(reused, waterAcross, pace, on && step >= 3, 0.1);
      hydroxide.forEach((ion, i) =>
        kit.travel(
          [ion],
          across[i],
          wrap(pace + i * 0.23),
          on && step !== 2,
          0.1,
        ),
      );
      kit.travel(flow[0], leftWire, clock * 0.2, on);
      kit.travel(flow[1], rightWire, clock * 0.2, on);
      bulb.group.rotation.y = smooth(flowing) * 0.2;
    };
  },
};

export default function FuelCell() {
  return <Stage lab={lab} about={ABOUT["fuel-cell"]} />;
}
