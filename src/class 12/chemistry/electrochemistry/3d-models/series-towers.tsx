"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, smooth, wrap } from "./kit";
import { Stage, type Lab } from "./stage";

/** Standard reduction potentials from the table in section 5.4. */
const SERIES: [name: string, ion: string, volts: number][] = [
  ["Li", "Li⁺/Li", -3.05],
  ["Na", "Na⁺/Na", -2.71],
  ["Mg", "Mg²⁺/Mg", -2.37],
  ["Al", "Al³⁺/Al", -1.66],
  ["Zn", "Zn²⁺/Zn", -0.76],
  ["Fe", "Fe²⁺/Fe", -0.44],
  ["H₂", "H⁺/H₂", 0],
  ["Cu", "Cu²⁺/Cu", 0.34],
  ["Ag", "Ag⁺/Ag", 0.8],
  ["Cl₂", "Cl₂/Cl⁻", 1.36],
  ["F₂", "F₂/F⁻", 2.87],
];
const ZERO = 2.6;
const VOLT = 0.67;
const place = (i: number) => (i - 5) * 0.8;
const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(2)} V`;
const pick = (v: Record<string, number>) => {
  const anode = Math.round(v.anode);
  const cathode = Math.round(v.cathode);
  return { anode, cathode, volts: SERIES[cathode][2] - SERIES[anode][2] };
};

export const lab: Lab = {
  title: "Electrochemical Series Towers",
  badge: "5.4 – 5.6 · STANDARD POTENTIALS",
  view: { position: [1, 4.2, 11.6], target: [0, 2.45, 0] },
  controls: [
    {
      id: "anode",
      label: "Anode (oxidised)",
      min: 0,
      max: 10,
      step: 1,
      initial: 4,
      display: (i) => SERIES[i][1],
    },
    {
      id: "cathode",
      label: "Cathode (reduced)",
      min: 0,
      max: 10,
      step: 1,
      initial: 7,
      display: (i) => SERIES[i][1],
    },
  ],
  readouts: (v) => {
    const { anode, cathode, volts } = pick(v);
    return [
      ["E° cathode", signed(SERIES[cathode][2])],
      ["E° anode", signed(SERIES[anode][2])],
      ["E°cell = cathode − anode", signed(volts)],
      [
        "As written",
        volts > 0
          ? "Spontaneous"
          : volts < 0
            ? "Not spontaneous"
            : "No net reaction",
      ],
    ];
  },
  modes: [
    {
      id: "series",
      label: "Series",
      steps: [
        {
          title: "Hydrogen is sea level",
          text: "The glass sheet marks zero volts, the hydrogen electrode. Towers rise above it for positive E° and hang below it for negative E°.",
          set: { anode: 6, cathode: 6 },
        },
        {
          title: "Left side: strong reducing agents",
          text: "Lithium hangs lowest at −3.05 V. These metals give electrons away most readily.",
          set: { anode: 0, cathode: 6 },
          view: { position: [-2.4, 3.2, 8.4], target: [-2.3, 1.7, 0] },
        },
        {
          title: "Right side: strong oxidising agents",
          text: "Fluorine stands tallest at +2.87 V. It takes electrons most readily.",
          set: { anode: 6, cathode: 10 },
          view: { position: [2.6, 4.4, 8.4], target: [2.3, 2.8, 0] },
        },
        {
          title: "Build a cell",
          text: "Electrons jump from the lower tower to the higher one. The height gap is the cell voltage. Zinc to copper gives 1.10 V.",
          equation: "0.34 − (−0.76) = 1.10 V",
          set: { anode: 4, cathode: 7 },
        },
        {
          title: "Try it the wrong way round",
          text: "Copper cannot push electrons down to zinc on its own. The voltage is negative, so copper does not displace zinc from its salt.",
          equation: "−0.76 − 0.34 = −1.10 V",
          set: { anode: 7, cathode: 4 },
        },
      ],
      legend: [
        ["#64748B", "Chosen anode"],
        [COLORS.brand, "Chosen cathode"],
        ["#059669", "Voltage gap"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Higher E° wins the electrons. These values hold for standard conditions.",
    },
  ],
  build(kit) {
    const sheet = kit.box(
      [9.6, 0.03, 2.4],
      kit.material("#7CC4F5", { opacity: 0.3, roughness: 0.05 }),
      [0, ZERO, 0],
    );
    sheet.renderOrder = 3;
    kit.label("0 V · hydrogen", [3.9, ZERO - 0.62, 1.2], { tone: "#7CC4F5" });

    const towers = SERIES.map(([name, , volts], i) => {
      const height = Math.max(0.07, Math.abs(volts) * VOLT);
      const material = kit.material("#D5DCE5", {
        roughness: 0.3,
        clearcoat: 0.5,
      });
      const centre = ZERO + (Math.sign(volts) * height) / 2;
      kit.box([0.52, height, 0.52], material, [place(i), centre, 0]);
      const tip = ZERO + volts * VOLT;
      const outward = volts < 0 ? -1 : 1;
      kit.text(name, 0.62, "#111827", [place(i), tip + outward * 0.24, 0.3]);
      kit.text(
        volts === 0 ? "0" : signed(volts).replace(" V", ""),
        0.66,
        "#475569",
        [place(i), ZERO - outward * 0.24, 0.62],
      );
      return { material, tip };
    });
    const paleTower = new THREE.Color("#D5DCE5");
    const anodeColor = new THREE.Color("#64748B");
    const cathodeColor = new THREE.Color(COLORS.brand);

    // The bracket between the two levels is E°cell.
    const green = kit.material("#059669", { roughness: 0.4 });
    const gap = kit.box([0.07, 1, 0.07], green, [0, 0, 0]);
    const shelf = kit.box([1, 0.03, 0.03], green, [0, 0, 0]);
    const ball = kit.electron();
    ball.scale.setScalar(1.7);

    return ({ t, v }) => {
      const { anode, cathode, volts } = pick(v);
      towers.forEach(({ material }, i) =>
        material.color.lerp(
          i === cathode && cathode !== anode
            ? cathodeColor
            : i === anode && cathode !== anode
              ? anodeColor
              : paleTower,
          0.15,
        ),
      );
      const low = towers[anode].tip;
      const high = towers[cathode].tip;
      const start = place(anode);
      const end = place(cathode);
      const active = anode !== cathode;
      gap.visible = shelf.visible = ball.visible = active;
      if (!active) return;
      gap.scale.y = Math.max(0.02, Math.abs(high - low));
      const side = Math.sign(end - start);
      gap.position.set(end + side * 0.42, (high + low) / 2, -0.34);
      shelf.scale.x = Math.abs(gap.position.x - start);
      shelf.position.set((gap.position.x + start) / 2, low, -0.34);
      const takeOff = start + side * 0.36;

      const u = wrap(t / 3);
      if (volts > 0) {
        const p = smooth(u, 0.12, 0.8);
        ball.position.set(
          takeOff + (end - takeOff) * p,
          low + (high - low) * p + Math.sin(p * Math.PI) * 0.9,
          0.55,
        );
      } else {
        // An unfavourable jump falls straight back.
        const p = Math.sin(Math.min(1, u / 0.7) * Math.PI) * 0.22;
        ball.position.set(takeOff + (end - takeOff) * p, low + p * 2.2, 0.55);
      }
    };
  },
};

export default function SeriesTowers() {
  return <Stage lab={lab} about={ABOUT["series-towers"]} />;
}
