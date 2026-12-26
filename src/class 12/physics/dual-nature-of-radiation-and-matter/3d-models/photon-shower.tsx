"use client";

import React from "react";
import { INK, num, spread, Stage, wrap, type Lab } from "../../shared/lab";
import {
  lamp,
  lightLabel,
  lightName,
  photonEnergy,
  photons,
} from "../../shared/photons";

/** Photons per second in units of 10¹⁵: power in mW over energy of one photon. */
const rate = (power: number, nu: number) =>
  (power / (photonEnergy(nu) * 1.6)) * 10;
const lab: Lab = {
  title: "A Shower of Photons",
  badge: "E = hν",
  night: "neon",
  view: { position: [1.2, 3.5, 9.4], target: [0, 2.05, 0] },
  controls: [
    {
      id: "p",
      label: "Power of the lower lamp",
      unit: "mW",
      min: 0.5,
      max: 3,
      step: 0.1,
      initial: 1,
    },
    {
      id: "n",
      label: "Frequency of the lower lamp",
      min: 4.3,
      max: 10,
      step: 0.1,
      initial: 4.5,
      display: lightLabel,
    },
  ],
  readouts: (v) => [
    [
      "Energy of one red photon (upper lamp)",
      `${num(photonEnergy(4.5), 2)} eV`,
    ],
    ["Energy of one photon (lower lamp)", `${num(photonEnergy(v.n), 2)} eV`],
    ["Photons per second, upper lamp", `${num(rate(1, 4.5), 1)} × 10¹⁵`],
    ["Photons per second, lower lamp", `${num(rate(v.p, v.n), 1)} × 10¹⁵`],
  ],
  modes: [
    {
      id: "number",
      label: "More intensity",
      steps: [
        {
          title: "Two equal lamps",
          text: "Light travels in packets of energy, the photons. Both lamps send out red light with the same power.",
          equation: "E = hν",
          set: { p: 1, n: 4.5 },
        },
        {
          title: "Three times the power",
          text: "The lower lamp is brighter now. It sends out three times as many photons. But look closely: each packet is the same as before.",
          equation: "more intensity = more photons",
          set: { p: 3, n: 4.5 },
        },
      ],
      legend: [["#FF6B4D", "Red photon"]],
      takeaway:
        "The intensity changes the number of photons, not the energy of a photon.",
    },
    {
      id: "size",
      label: "More frequency",
      steps: [
        {
          title: "Red and violet",
          text: "Both lamps have the same power. The lower lamp gives violet light. Its photons carry much more energy, so fewer of them are needed.",
          equation: "P = N hν",
          set: { p: 1, n: 7.5 },
        },
        {
          title: "Ultraviolet",
          text: "The higher the frequency, the bigger the packet and the shorter its waves. That is why ultraviolet light can free electrons and red light often cannot.",
          equation: "E = hν = hc/λ",
          set: { p: 1, n: 10 },
        },
        {
          title: "A laser from the textbook",
          text: "2 mW of light with 6 × 10¹⁴ Hz: about 5 × 10¹⁵ photons in every second. In the picture each packet stands for a huge number.",
          equation: "N = P/(hν) = 5 × 10¹⁵",
          set: { p: 2, n: 6 },
        },
      ],
      legend: [
        ["#FF6B4D", "Red photon, small energy"],
        ["#9A6BFF", "Violet photon, large energy"],
      ],
      takeaway: "The frequency decides the energy of each photon.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 3);
    const rows = [3.15, 1.25].map((y, k) => {
      const shine = lamp(kit, [-3.1, y, 0], [3.05, y, 0], {
        size: 0.36,
        spot: 0.62,
      });
      kit.box([0.1, 1.45, 1.45], kit.material("#5B4A8A"), [3.15, y, 0]);
      const COUNT = 26;
      const waves = photons(kit, COUNT, { size: 0.6 });
      const word = kit.group([3.05, y + 0.92, 0]);
      const write = kit.label("", [0, 0, 0], { parent: word });
      return { y, k, shine, waves, COUNT, write };
    });
    kit.label("Upper lamp: red, 1 mW", [-2.6, 3.95, 0]);
    const lower = kit.label("", [-2.6, 2.05, 0], { tone: INK.gold });
    return ({ t, v }) => {
      lower(`Lower lamp: ${lightName(v.n)}, ${num(v.p, 1)} mW`);
      rows.forEach(({ y, k, shine, waves, COUNT, write }) => {
        const nu = k ? v.n : 4.5;
        const power = k ? v.p : 1;
        const shown = rate(power, nu) * 1.8;
        shine(nu, power / 3 + 0.1);
        waves.look(nu);
        for (let i = 0; i < COUNT; i++) {
          const u = wrap(t * 0.17 + i * 0.381966);
          const angle = spread(i, 2) * Math.PI * 2;
          const wide = Math.sqrt(spread(i, 1)) * 0.5;
          waves.fly(
            i,
            [
              -3.05,
              y + Math.sin(angle) * wide * 0.5,
              Math.cos(angle) * wide * 0.5,
            ],
            [3.1, y + Math.sin(angle) * wide, Math.cos(angle) * wide],
            u,
            i < shown,
          );
        }
        write(`${num(rate(power, nu), 1)} × 10¹⁵ per second`);
      });
    };
  },
};

export default function PhotonShower() {
  return <Stage lab={lab} />;
}
