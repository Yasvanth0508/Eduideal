"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  flames,
  INK,
  noise,
  num,
  plot,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const CURIE = 770; // °C for iron
const lab: Lab = {
  title: "Domains: Teams of Atomic Magnets",
  badge: "Ferromagnetism",
  view: { position: [0.3, 3, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "h",
      label: "Outside field",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
      modes: ["domains"],
    },
    {
      id: "t",
      label: "Temperature of the iron",
      unit: "°C",
      min: 20,
      max: 1000,
      step: 20,
      initial: 20,
      modes: ["heat"],
    },
    {
      id: "T",
      label: "Temperature of the paramagnet",
      unit: "K",
      min: 50,
      max: 600,
      step: 10,
      initial: 300,
      modes: ["curie"],
    },
  ],
  readouts: (v, mode) =>
    mode === "domains"
      ? [
          [
            "Domains along the field",
            v.h < 5 ? "about one quarter" : v.h > 90 ? "all" : "growing",
          ],
          ["Magnetisation", `${num(clamp(v.h / 90) ** 0.8 * 100, 0)} %`],
        ]
      : mode === "heat"
        ? [
            ["Curie temperature of iron", "770 °C"],
            ["State", v.t < CURIE ? "ferromagnetic" : "paramagnetic"],
            ["Pins held", v.t < CURIE ? "yes" : "none"],
          ]
        : [
            [
              "Susceptibility χ = C / T",
              `${num(300 / v.T, 2)} × the value at 300 K`,
            ],
          ],
  modes: [
    {
      id: "domains",
      label: "Line them up",
      steps: [
        {
          title: "Many small teams",
          text: "In iron the atomic magnets hold their neighbours in line. Such a region is a domain. The domains point in different directions, so the whole piece is not a magnet.",
          set: { h: 0 },
        },
        {
          title: "Switch on a field",
          text: "Domains that lie along the field grow and take over atoms from their neighbours.",
          set: { h: 45 },
        },
        {
          title: "One giant domain",
          text: "In a strong field all domains have turned. The iron is saturated and cannot become more magnetic.",
          set: { h: 100 },
        },
      ],
      legend: [
        [POLE.N, "Domain along the field"],
        ["#94A3B8", "Other domains"],
        [INK.magnetic, "Outside field"],
      ],
      takeaway:
        "Ferromagnetic substances are strong because whole domains turn together.",
    },
    {
      id: "heat",
      label: "Heat a magnet",
      steps: [
        {
          title: "A magnet at room temperature",
          text: "The iron rod is magnetised and holds a chain of pins.",
          set: { t: 20 },
        },
        {
          title: "Getting hot",
          text: "The atoms shake more and more, and the order becomes weaker.",
          set: { t: 600 },
        },
        {
          title: "Above the Curie temperature",
          text: "At 770 °C the domains of iron break up. The pins fall. Iron is only paramagnetic now.",
          set: { t: 860 },
        },
      ],
      legend: [
        [POLE.N, "Atomic magnet"],
        [INK.heat, "Heat"],
      ],
      takeaway:
        "Above its Curie temperature a ferromagnetic substance becomes paramagnetic.",
    },
    {
      id: "curie",
      label: "Curie's law",
      steps: [
        {
          title: "Field against heat",
          text: "In a paramagnet the field tries to line up the atoms and heat shakes them out of line.",
          set: { T: 300 },
        },
        {
          title: "Cool it down",
          text: "At a low temperature the field wins more easily. The susceptibility is larger.",
          equation: "χ = C / T",
          set: { T: 80 },
        },
        {
          title: "Warm it up",
          text: "Twice the temperature gives half the susceptibility.",
          set: { T: 600 },
        },
      ],
      legend: [
        [POLE.N, "Atomic magnet"],
        [INK.voltage, "Susceptibility against temperature"],
      ],
      takeaway:
        "The susceptibility of a paramagnet falls as 1/T. A diamagnet does not care about the temperature.",
    },
  ],
  build(kit, mode) {
    if (mode === "domains") {
      kit.shadow(0, 0, 7.4, 2.4);
      const COLS = 18;
      const ROWS = 8;
      const seeds = Array.from({ length: 9 }, (_, i) => ({
        x: ((i % 3) + 0.2 + noise(i, 1) * 0.6) * (COLS / 3),
        y: (Math.floor(i / 3) + 0.2 + noise(i, 2) * 0.6) * (ROWS / 3),
        way: [0, 1.9, -2.2, 2.7, 0.15, -1.6, -0.2, 3, 1.5][i],
      }));
      const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
        const cx = i % COLS;
        const cy = Math.floor(i / COLS);
        const paint = kit.material("#94A3B8");
        const x = (cx - (COLS - 1) / 2) * 0.33;
        const y = 2.1 + (cy - (ROWS - 1) / 2) * 0.33;
        const tile = kit.box([0.325, 0.325, 0.1], paint, [x, y, -0.05]);
        tile.userData.lift = -1;
        const needle = vector(kit, "#ffffff", 0.022);
        const rank = seeds
          .map((seed, k) => ({
            k,
            d: Math.hypot(cx + 0.5 - seed.x, cy + 0.5 - seed.y),
          }))
          .sort((a, b) => a.d - b.d);
        return { x, y, paint, needle, rank, angle: 0 };
      });
      const arrows = [-1, 1].map((side) => ({
        side,
        draw: vector(kit, INK.magnetic, 0.055),
      }));
      return ({ dt, v }) => {
        const share = v.h / 100;
        cells.forEach((cell) => {
          // Friendly domains win ground when the field grows.
          let best = cell.rank[0].k;
          let least = Infinity;
          for (const { k, d } of cell.rank) {
            const away = Math.abs(seeds[k].way) / Math.PI;
            const score = d + away * share * 11;
            if (score < least) {
              least = score;
              best = k;
            }
          }
          const goal = seeds[best].way * (1 - clamp((share - 0.55) / 0.4));
          let turn = goal - cell.angle;
          turn = Math.atan2(Math.sin(turn), Math.cos(turn));
          cell.angle += turn * Math.min(1, dt * 5);
          const along = (Math.cos(cell.angle) + 1) / 2;
          cell.paint.color
            .set("#8FA0B5")
            .lerp(new THREE.Color(POLE.N), along ** 3);
          const s = 0.12;
          cell.needle(
            [
              cell.x - Math.cos(cell.angle) * s,
              cell.y - Math.sin(cell.angle) * s,
              0.03,
            ],
            [
              cell.x + Math.cos(cell.angle) * s,
              cell.y + Math.sin(cell.angle) * s,
              0.03,
            ],
          );
        });
        arrows.forEach(({ side, draw }) =>
          draw(
            [-share * 2.8, 2.1 + side * 1.65, 0],
            [share * 2.8, 2.1 + side * 1.65, 0],
            share > 0.03,
          ),
        );
      };
    }
    if (mode === "heat") {
      kit.shadow(0, 0, 5.4, 2.4);
      const paint = kit.material("#94A3B8", { opacity: 0.8 });
      kit.box([4.4, 1.05, 0.9], paint, [0, 2.6, -0.1]).userData.lift = -3;
      const atoms = Array.from({ length: 33 }, (_, i) => ({
        x: -2 + (i % 11) * 0.4,
        y: 2.28 + Math.floor(i / 11) * 0.32,
        start: noise(i, 5) * Math.PI * 2 - Math.PI,
        draw: vector(kit, POLE.N, 0.026),
      }));
      const fire = flames(kit, [-0.6, 0.75, 0.2], 6, 0.5);
      for (const x of [-2, 0.95])
        kit.box([0.12, 1.3, 0.4], kit.material(INK.dark), [x, 1.35, -0.1]);
      const pins = Array.from({ length: 5 }, (_, i) => {
        const pin = kit.group();
        kit.cylinder(0.03, 0.32, kit.metal("#CBD5E1"), [0, 0, 0], pin);
        kit.ion("", INK.gold, 0.055, pin).position.y = 0.18;
        return { pin, y: 0, fall: 0, i };
      });
      const tag = kit.label("", [0, 3.55, 0.2], { tone: INK.heat });
      return ({ dt, t, v }) => {
        const heat = clamp(v.t / 1000);
        const order =
          v.t >= CURIE ? 0 : Math.sqrt(1 - v.t / CURIE) * 0.55 + 0.45;
        paint.color
          .set("#94A3B8")
          .lerp(new THREE.Color("#F2590D"), clamp((v.t - 300) / 600) * 0.85);
        atoms.forEach(({ x, y, start, draw }, i) => {
          const angle =
            start * (1 - order) +
            Math.sin(t * (4 + heat * 6) + i * 1.9) * (0.04 + heat * 0.5);
          draw(
            [x - Math.cos(angle) * 0.15, y - Math.sin(angle) * 0.15, 0.4],
            [x + Math.cos(angle) * 0.15, y + Math.sin(angle) * 0.15, 0.4],
          );
        });
        fire(heat < 0.05 ? 0 : 0.35 + heat * 0.8, t);
        const holds = v.t < CURIE;
        pins.forEach((item) => {
          item.fall = clamp(
            item.fall + (holds ? -dt * 2 : dt * (1.8 - item.i * 0.12)),
          );
          const top = 1.92 - item.i * 0.36;
          const bottom = 0.1;
          const u = item.fall * item.fall;
          item.pin.position.set(
            2.05 + item.fall * (item.i - 2) * 0.3,
            top + (bottom - top) * u,
            0.1,
          );
          item.pin.rotation.z = item.fall * (1.2 + item.i * 0.3);
        });
        tag(`${num(v.t, 0)} °C`);
      };
    }
    kit.shadow(-2, 0, 4.6, 2.4);
    kit.box(
      [3.5, 2.8, 0.9],
      kit.material("#E2E8F0", { opacity: 0.3 }),
      [-2, 2.1, -0.1],
    );
    const atoms = Array.from({ length: 30 }, (_, i) => ({
      x: -3.4 + (i % 6) * 0.56,
      y: 1 + Math.floor(i / 6) * 0.55,
      start: noise(i, 9) * Math.PI * 2 - Math.PI,
      draw: vector(kit, POLE.N, 0.035),
    }));
    vector(kit, INK.magnetic, 0.05)([-3.6, 3.85, 0], [-0.4, 3.85, 0]);
    kit.label("Field", [-2, 4.15, 0], { tone: INK.magnetic });
    const graph = plot(
      kit,
      [0.75, 0.75, 0],
      3,
      2.7,
      ["Temperature (K)", "Susceptibility"],
      [0, 600],
      [0, 6],
    );
    graph.curve(INK.voltage, 0.05)((T) => (T < 50 ? 99 : 300 / T));
    const dot = graph.dot(INK.gold, 0.15);
    return ({ t, v }) => {
      const order = clamp(130 / v.T, 0.1, 0.96);
      atoms.forEach(({ x, y, start, draw }, i) => {
        const angle =
          start * (1 - order) +
          Math.sin(t * (2 + v.T / 110) + i * 1.7) * (0.06 + (v.T / 600) * 0.75);
        draw(
          [x - Math.cos(angle) * 0.2, y - Math.sin(angle) * 0.2, 0.3],
          [x + Math.cos(angle) * 0.2, y + Math.sin(angle) * 0.2, 0.3],
        );
      });
      dot(v.T, 300 / v.T);
    };
  },
};

export default function DomainsAndHeat() {
  return <Stage lab={lab} />;
}
