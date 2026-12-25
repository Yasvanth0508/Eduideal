"use client";

import React from "react";
import {
  clamp,
  flow,
  INK,
  num,
  Stage,
  zigzag,
  cell,
  type Lab,
} from "../../shared/lab";

const G = 60;
const FULL = 0.001; // A for the full scale
const RANGES = [0.1, 1, 10];
const VOLTS = [1, 10, 100];
const pick = (list: number[], value: number) =>
  list[clamp(Math.round(value), 0, 2)];
const shunt = (range: number) => (FULL * G) / (range - FULL);
const lab: Lab = {
  title: "One Galvanometer, Two New Meters",
  badge: "Shunt or series resistance",
  view: { position: [0.3, 3, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "r",
      label: "Range of the ammeter",
      min: 0,
      max: 2,
      step: 1,
      initial: 1,
      display: (value) => `0 to ${pick(RANGES, value)} A`,
      modes: ["ammeter"],
    },
    {
      id: "v",
      label: "Range of the voltmeter",
      min: 0,
      max: 2,
      step: 1,
      initial: 1,
      display: (value) => `0 to ${pick(VOLTS, value)} V`,
      modes: ["voltmeter"],
    },
    {
      id: "p",
      label: "Measured value",
      unit: "% of the range",
      min: 0,
      max: 100,
      step: 5,
      initial: 60,
    },
  ],
  readouts: (v, mode) => {
    if (mode === "ammeter") {
      const range = pick(RANGES, v.r);
      const s = shunt(range);
      return [
        ["Shunt S = i_g G / (i − i_g)", `${num(s, 4)} Ω`],
        ["Through the coil", `${num((v.p / 100) * FULL * 1000, 2)} mA`],
        ["Through the shunt", `${num((v.p / 100) * (range - FULL), 3)} A`],
        ["Resistance of the meter", `${num((G * s) / (G + s), 4)} Ω`],
      ];
    }
    const range = pick(VOLTS, v.v);
    return [
      ["Series resistance R = V / i_g − G", `${num(range / FULL - G, 0)} Ω`],
      ["Through the coil", `${num((v.p / 100) * FULL * 1000, 2)} mA`],
      ["Resistance of the meter", `${num(range / FULL, 0)} Ω`],
    ];
  },
  modes: [
    {
      id: "ammeter",
      label: "Make an ammeter",
      steps: [
        {
          title: "A delicate coil",
          text: "This galvanometer has 60 Ω and shows full scale at only 1 mA. A larger current would burn the coil.",
          set: { r: 1, p: 60 },
        },
        {
          title: "Give the current a side road",
          text: "A very small resistance in parallel is a shunt. Almost the whole current takes this road.",
          equation: "i_g G = (i − i_g) S",
        },
        {
          title: "Larger range, smaller shunt",
          text: "For 10 A the shunt must carry nearly everything.",
          equation: "S = i_g G / (i − i_g)",
          set: { r: 2 },
        },
        {
          title: "Low resistance",
          text: "The finished ammeter has a tiny resistance. Joined in series, it hardly changes the current that it measures.",
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.gold, "Shunt"],
        [INK.current, "Pointer"],
      ],
      takeaway:
        "Ammeter: small shunt in parallel with the coil. Join the ammeter in series.",
    },
    {
      id: "voltmeter",
      label: "Make a voltmeter",
      steps: [
        {
          title: "Too little resistance",
          text: "With 60 Ω and 1 mA the coil alone can measure only 0.06 V.",
          set: { v: 0, p: 60 },
        },
        {
          title: "Add a large resistance in series",
          text: "Now a higher voltage is needed to drive the same 1 mA through the coil.",
          equation: "V = i_g (G + R)",
          set: { v: 1 },
        },
        {
          title: "Larger range, larger R",
          text: "For 100 V the series resistance is almost 100 kΩ.",
          equation: "R = V / i_g − G",
          set: { v: 2 },
        },
        {
          title: "High resistance",
          text: "The voltmeter is joined in parallel with the bulb. It takes almost no current away from it.",
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.gold, "Series resistance"],
        [INK.current, "Pointer"],
      ],
      takeaway:
        "Voltmeter: large resistance in series with the coil. Join the voltmeter in parallel.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 2.6);
    const ammeter = mode === "ammeter";
    const Y = ammeter ? 2.75 : 2.9;
    const X = ammeter ? 0 : 0.95;
    const dial = kit.group([X, Y, 0]);
    const face = kit.cylinder(
      0.92,
      0.2,
      kit.material(INK.dark),
      [0, 0, 0],
      dial,
    );
    face.rotation.x = Math.PI / 2;
    const plate = kit.cylinder(
      0.82,
      0.22,
      kit.material("#F8FAFC"),
      [0, 0, 0.02],
      dial,
    );
    plate.rotation.x = Math.PI / 2;
    for (let k = 0; k <= 5; k++) {
      const angle = ((k - 2.5) / 5) * 2;
      const mark = kit.box(
        [0.035, 0.12, 0.02],
        kit.material(INK.dark),
        [Math.sin(angle) * 0.68, Math.cos(angle) * 0.68 - 0.08, 0.15],
        dial,
      );
      mark.rotation.z = -angle;
      mark.userData.lift = 0.4;
    }
    const pointer = kit.group([0, -0.12, 0.2], dial);
    kit.box(
      [0.04, 0.72, 0.03],
      kit.material(INK.current),
      [0, 0.34, 0],
      pointer,
    ).userData.lift = 0.8;
    kit.text("G", 0.55, INK.dark, [0, -0.45, 0.2], dial);
    const reading = kit.label("", [X, Y + 1.12, 0.2], { tone: INK.current });
    if (ammeter) {
      kit.box(
        [4.9, 3.2, 0.06],
        kit.material("#DBEAFE", { opacity: 0.35 }),
        [0, 2.1, -0.5],
      );
      kit.label("Ammeter", [-1.8, 3.95, -0.4]);
      kit.wire(
        [
          [-4, 2, 0],
          [-2, 2, 0],
        ],
        "#475569",
        0.06,
      );
      kit.wire(
        [
          [2, 2, 0],
          [4, 2, 0],
        ],
        "#475569",
        0.06,
      );
      kit.wire([
        [-2, 2, 0],
        [-2, Y, 0],
        [-0.9, Y, 0],
      ]);
      kit.wire([
        [2, 2, 0],
        [2, Y, 0],
        [0.9, Y, 0],
      ]);
      kit.wire(
        [
          [-2, 2, 0],
          [-2, 1.05, 0],
          [-0.75, 1.05, 0],
        ],
        "#475569",
        0.07,
      );
      kit.wire(
        [
          [2, 2, 0],
          [2, 1.05, 0],
          [0.75, 1.05, 0],
        ],
        "#475569",
        0.07,
      );
      zigzag(kit, [0, 1.05, 0], 1.5, INK.gold, undefined, 0.1);
      const name = kit.label("", [0, 0.5, 0.2], { tone: INK.gold });
      const top = flow(
        kit,
        kit.path([
          [2, 2, 0.1],
          [2, Y - 0.1, 0.1],
          [1.7, Y, 0.1],
          [0, Y, 0.3],
          [-1.7, Y, 0.1],
          [-2, Y - 0.1, 0.1],
          [-2, 2, 0.1],
        ]),
        3,
      );
      const low = flow(
        kit,
        kit.path([
          [2, 2, 0.1],
          [2, 1.2, 0.1],
          [1.7, 1.05, 0.1],
          [0, 1.05, 0.15],
          [-1.7, 1.05, 0.1],
          [-2, 1.2, 0.1],
          [-2, 2, 0.1],
        ]),
        14,
      );
      const left = flow(
        kit,
        kit.path([
          [-2, 2, 0.1],
          [-3, 2, 0.1],
          [-4, 2, 0.1],
        ]),
        6,
      );
      const right = flow(
        kit,
        kit.path([
          [4, 2, 0.1],
          [3, 2, 0.1],
          [2, 2, 0.1],
        ]),
        6,
      );
      return ({ dt, v }) => {
        const range = pick(RANGES, v.r);
        const part = v.p / 100;
        pointer.rotation.z = 1 - part * 2;
        reading(`${num(range * part, 2)} A`);
        name(`Shunt S = ${num(shunt(range), 4)} Ω`);
        top(dt, part * 0.09, part > 0.02);
        for (const run of [low]) run(dt, part * 0.3, part > 0.02);
        for (const run of [left, right]) run(dt, part * 0.55, part > 0.02);
      };
    }
    kit.box([4.6, 2.05, 0.06], kit.material("#DBEAFE", { opacity: 0.35 }), [
      0.25,
      Y + 0.02,
      -0.5,
    ]);
    kit.label("Voltmeter", [-1.4, 3.95, -0.4]);
    zigzag(kit, [-1.05, Y, 0], 1.5, INK.gold, undefined, 0.09);
    const name = kit.label("", [-1.05, Y - 0.6, 0.2], { tone: INK.gold });
    kit.wire([
      [-0.3, Y, 0],
      [0.05, Y, 0],
    ]);
    kit.wire([
      [-1.8, Y, 0],
      [-3, Y, 0],
      [-3, 1.5, 0],
    ]);
    kit.wire([
      [1.85, Y, 0],
      [3, Y, 0],
      [3, 1.5, 0],
    ]);
    const bulb = kit.bulb([0, 1.45, 0]);
    const main = kit.wire([
      [0.75, 0.55, 0],
      [3, 0.55, 0],
      [3, 1.5, 0],
      [-3, 1.5, 0],
      [-3, 0.55, 0],
      [-0.75, 0.55, 0],
    ]);
    cell(kit, [0, 0.55, 0], { size: 0.85, flip: true });
    const run = flow(kit, main, 26);
    const small = flow(
      kit,
      kit.path([
        [3, 1.5, 0.1],
        [3, Y - 0.1, 0.1],
        [2.7, Y, 0.1],
        [0, Y, 0.3],
        [-2.7, Y, 0.1],
        [-3, Y - 0.1, 0.1],
        [-3, 1.5, 0.1],
      ]),
      3,
    );
    return ({ dt, v }) => {
      const range = pick(VOLTS, v.v);
      const part = v.p / 100;
      pointer.rotation.z = 1 - part * 2;
      reading(`${num(range * part, 2)} V`);
      name(`R = ${num(range / FULL - G, 0)} Ω`);
      run(dt, part * 0.14, part > 0.02);
      small(dt, part * 0.06, part > 0.02);
      bulb.set(part * 0.9);
    };
  },
};

export default function MeterMaker() {
  return <Stage lab={lab} />;
}
