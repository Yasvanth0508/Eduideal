"use client";

import React from "react";
import { INK, Stage, vector, type Lab } from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const LENGTH = 4.8;
const parts = (value: number) => 2 ** Math.round(value);
const lab: Lab = {
  title: "Can You Cut Off a Pole?",
  badge: "Poles come in pairs",
  view: { position: [0.6, 3.4, 8.8], target: [0, 2, 0] },
  controls: [
    {
      id: "k",
      label: "Cuts across the length",
      min: 0,
      max: 3,
      step: 1,
      initial: 0,
      display: (value) =>
        `${parts(value)} ${parts(value) === 1 ? "piece" : "pieces"}`,
      modes: ["across"],
    },
    {
      id: "j",
      label: "Cuts along the length",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      display: (value) =>
        `${parts(value)} ${parts(value) === 1 ? "bar" : "bars"}`,
      modes: ["along"],
    },
  ],
  readouts: (v, mode) => {
    const n = parts(mode === "across" ? v.k : v.j);
    return [
      [
        "Pole strength of one piece",
        mode === "across" ? "m (unchanged)" : n === 1 ? "m" : `m / ${n}`,
      ],
      [
        "Magnetic length of one piece",
        mode === "across" && n > 1 ? `2l / ${n}` : "2l",
      ],
      ["Dipole moment of one piece", n === 1 ? "M" : `M / ${n}`],
      ["Free single poles", "none"],
    ];
  },
  modes: [
    {
      id: "across",
      label: "Cut across",
      steps: [
        {
          title: "One magnet, many tiny ones",
          text: "Inside, all atomic magnets point the same way. In the middle every north end touches a south end, so they cancel. Only the two faces are left as poles.",
          set: { k: 0 },
        },
        {
          title: "Cut it in half",
          text: "New poles appear at the cut at once. Each half has a north and a south pole.",
          equation: "M' = m × l = M / 2",
          set: { k: 1 },
        },
        {
          title: "Go on cutting",
          text: "Four, then eight pieces. The poles are as strong as before, but every piece is shorter.",
          set: { k: 3 },
        },
        {
          title: "Never a single pole",
          text: "Even one atom is a complete magnet with two poles. A monopole has never been found.",
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.voltage, "Dipole moment"],
      ],
      takeaway:
        "Cut across the length: the pole strength stays, the dipole moment is shared.",
    },
    {
      id: "along",
      label: "Cut along",
      steps: [
        {
          title: "Split it lengthwise",
          text: "This time the cut runs from one pole to the other.",
          set: { j: 0 },
        },
        {
          title: "Two thin bars",
          text: "Each bar keeps the full length but has only half of the tiny magnets. Its poles are half as strong.",
          equation: "M' = (m / 2) × 2l = M / 2",
          set: { j: 1 },
        },
        {
          title: "Four thin bars",
          text: "The bars lie side by side like equal poles, so they push each other apart.",
          set: { j: 2 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.voltage, "Dipole moment"],
      ],
      takeaway:
        "Cut along the length: the length stays, the pole strength is shared.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 3);
    const across = mode === "across";
    const pieces = Array.from({ length: 8 }, () => {
      const group = kit.group();
      const north = kit.box([1, 1, 1], kit.material(POLE.N), [0, 0, 0], group);
      const south = kit.box([1, 1, 1], kit.material(POLE.S), [0, 0, 0], group);
      const n = kit.text("N", 0.8, "#ffffff", [0, 0, 0], group);
      const s = kit.text("S", 0.8, "#ffffff", [0, 0, 0], group);
      const arrow = vector(kit, INK.voltage, 0.05, group);
      return { group, north, south, n, s, arrow };
    });
    // Cut-away window with the atomic magnets.
    const atoms = Array.from({ length: 24 }, () =>
      vector(kit, "#FDE68A", 0.03),
    );
    kit.label("Atomic magnets", [0, 0.62, 1], { tone: INK.gold });
    let spread = 0;
    let shown = 1;
    return ({ dt, t, v }) => {
      const n = parts(across ? v.k : v.j);
      if (n !== shown) {
        shown = n;
        spread = 0;
      }
      spread += (1 - spread) * Math.min(1, dt * 2.5);
      const gap = (n > 1 ? 0.34 : 0) * spread;
      pieces.forEach((piece, i) => {
        piece.group.visible = i < n;
        if (i >= n) return;
        const place = i - (n - 1) / 2;
        const long = across ? (LENGTH / n) * 0.92 : LENGTH * 0.92;
        const tall = across ? 0.95 : 1.05 / n;
        piece.group.position.set(
          across ? place * (LENGTH / n + gap) : 0,
          2.35 + (across ? 0 : place * (tall + gap * 0.8)),
          0,
        );
        for (const [half, side] of [
          [piece.north, 1],
          [piece.south, -1],
        ] as const) {
          half.scale.set(long / 2, tall, 0.8);
          half.position.x = (side * long) / 4;
        }
        const size = Math.min(1, across ? long / 1.7 : tall / 0.6);
        piece.n.holder.position.set(long / 4, 0, 0.43);
        piece.s.holder.position.set(-long / 4, 0, 0.43);
        for (const text of [piece.n, piece.s]) text.plane.scale.setScalar(size);
        const y = across ? 0.78 : 0;
        const reach = across ? long * 0.42 : 1.4 / n;
        const x = across ? 0 : LENGTH / 2 + 0.25;
        piece.arrow(
          [across ? x - reach : x, y, across ? 0 : 0.2],
          [x + reach, y, across ? 0 : 0.2],
        );
      });
      atoms.forEach((draw, i) => {
        const col = i % 12;
        const x = -LENGTH * 0.44 + (col * LENGTH * 0.88) / 11;
        const y = 1.05 + Math.floor(i / 12) * 0.28;
        const wobble = Math.sin(t * 3 + i * 1.7) * 0.03;
        draw([x - 0.16, y - wobble, 0.75], [x + 0.17, y + wobble, 0.75]);
      });
    };
  },
};

export default function CutTheMagnet() {
  return <Stage lab={lab} />;
}
