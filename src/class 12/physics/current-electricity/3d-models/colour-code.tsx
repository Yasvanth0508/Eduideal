"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, type Lab } from "../../shared/lab";

const CODE: [name: string, color: string][] = [
  ["Black", "#1F2328"],
  ["Brown", "#7A4522"],
  ["Red", "#D62828"],
  ["Orange", "#F27F1B"],
  ["Yellow", "#F6D21F"],
  ["Green", "#2E9E4F"],
  ["Blue", "#2563EB"],
  ["Violet", "#7B3FC4"],
  ["Grey", "#8B939E"],
  ["White", "#FBFBFB"],
];
const TOLERANCE: [name: string, color: string, percent: number][] = [
  ["Gold", "#D4A017", 5],
  ["Silver", "#B8C0CA", 10],
  ["No band", "#E3C9A0", 20],
];
const digit = (value: number) => clamp(Math.round(value), 0, 9);
const extra = (value: number) => TOLERANCE[clamp(Math.round(value), 0, 2)];
const ohms = (value: number) =>
  value >= 1e9
    ? `${num(value / 1e9)} GΩ`
    : value >= 1e6
      ? `${num(value / 1e6)} MΩ`
      : value >= 1e3
        ? `${num(value / 1e3)} kΩ`
        : `${num(value)} Ω`;
const total = (v: Record<string, number>) =>
  (10 * digit(v.a) + digit(v.b)) * 10 ** digit(v.c);
const named = (value: number) => `${digit(value)} · ${CODE[digit(value)][0]}`;

const legend: [string, string][] = [
  ["#1F2328", "Black 0"],
  ["#7A4522", "Brown 1"],
  ["#D62828", "Red 2"],
  ["#F27F1B", "Orange 3"],
  ["#F6D21F", "Yellow 4"],
  ["#2E9E4F", "Green 5"],
  ["#2563EB", "Blue 6"],
  ["#7B3FC4", "Violet 7"],
  ["#8B939E", "Grey 8"],
  ["#FBFBFB", "White 9"],
];

const lab: Lab = {
  title: "Paint Your Own Resistor",
  badge: "Colour code",
  view: { position: [0.3, 3.1, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "First digit",
      min: 0,
      max: 9,
      step: 1,
      initial: 4,
      display: named,
    },
    {
      id: "b",
      label: "Second digit",
      min: 0,
      max: 9,
      step: 1,
      initial: 7,
      display: named,
    },
    {
      id: "c",
      label: "Power of ten",
      min: 0,
      max: 9,
      step: 1,
      initial: 2,
      display: named,
    },
    {
      id: "d",
      label: "Tolerance",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      display: (value) => `${extra(value)[0]} ± ${extra(value)[2]} %`,
    },
  ],
  readouts: (v) => {
    const value = total(v);
    const part = extra(v.d)[2] / 100;
    return [
      ["Marked value", ohms(value)],
      ["Lowest allowed", ohms(value * (1 - part))],
      ["Highest allowed", ohms(value * (1 + part))],
    ];
  },
  modes: [
    {
      id: "bands",
      label: "Four bands",
      steps: [
        {
          title: "Read from the crowded end",
          text: "Start at the end where the bands are close together. Here: yellow, violet, red, gold.",
          set: { a: 4, b: 7, c: 2, d: 0 },
        },
        {
          title: "Bands 1 and 2 are digits",
          text: "Yellow is 4 and violet is 7, so the two digits make 47.",
        },
        {
          title: "Band 3 is the power of ten",
          text: "Red is 2. Multiply by 10², so the value is 47 × 100 = 4700 Ω.",
          equation: "R = 47 × 10² Ω = 4.7 kΩ",
        },
        {
          title: "Band 4 is the tolerance",
          text: "Gold means ± 5 %. The real value may lie between 4465 Ω and 4935 Ω.",
        },
        {
          title: "No fourth band",
          text: "Then the tolerance is ± 20 %. This one reads brown, black, orange: 10 × 10³ Ω.",
          equation: "R = 10 kΩ ± 20 %",
          set: { a: 1, b: 0, c: 3, d: 2 },
        },
      ],
      legend,
      takeaway: "B B R O Y G B V G W stands for 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.",
    },
    {
      id: "body",
      label: "Body, end and dot",
      steps: [
        {
          title: "The older system",
          text: "The whole body is painted with the colour of the first digit. Yellow is 4.",
          set: { a: 4, b: 7, c: 2, d: 1 },
        },
        {
          title: "The end is the second digit",
          text: "The tip is violet, so the second digit is 7.",
        },
        {
          title: "The dot counts the zeros",
          text: "A red dot means two zeros after 47. The value is 4700 Ω.",
        },
        {
          title: "The ring is the tolerance",
          text: "A silver ring means ± 10 %.",
          equation: "R = 4.7 kΩ ± 10 %",
        },
      ],
      legend,
      takeaway:
        "Body, end, dot, ring: first digit, second digit, number of zeros, tolerance.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.4);
    const clay = "#E3C9A0";
    const turn = (part: THREE.Mesh) => {
      part.rotation.z = Math.PI / 2;
      return part;
    };
    for (const side of [-1, 1])
      turn(kit.cylinder(0.07, 1.4, kit.metal("#CBD5E1"), [side * 2.9, 2.3, 0]));
    const paint = kit.material(clay, { roughness: 0.3 });
    const tip = kit.material(clay, { roughness: 0.3 });
    const bandsMode = mode === "bands";
    turn(kit.cylinder(0.66, 3.2, paint, [0, 2.3, 0]));
    turn(kit.cylinder(0.8, 0.8, paint, [-1.85, 2.3, 0]));
    turn(kit.cylinder(0.8, 0.8, bandsMode ? paint : tip, [1.85, 2.3, 0]));
    const places = [-1.85, -0.8, 0.05, 1.3];
    const radii = [0.83, 0.69, 0.69, 0.69];
    const bands: THREE.Mesh[] = [];
    const coats = places.map((x, i) => {
      const coat = kit.material(clay, { roughness: 0.3 });
      if (bandsMode || i === 3)
        // Drawn after the body, so no band hides inside it.
        bands[i] = turn(
          kit.cylinder(radii[i], i === 3 ? 0.24 : 0.36, coat, [
            bandsMode ? x : 0.95,
            2.3,
            0,
          ]),
        );
      if (bands[i]) bands[i].userData.lift = 1.2;
      return coat;
    });
    const dot = kit.material("#ffffff", { roughness: 0.3 });
    if (!bandsMode) {
      const spot = kit.cylinder(0.26, 0.1, dot, [-0.45, 2.3, 0.66]);
      spot.rotation.x = Math.PI / 2;
    }
    const tagPlaces = bandsMode ? places : [-1.85, 1.85, -0.45, 0.95];
    const tags = tagPlaces.map((x, i) =>
      kit.label("", [x, i % 2 ? 3.8 : 3.45, 0.2], {
        to: [x, 2.3 + (i === 2 && !bandsMode ? 0.2 : 0.75), 0.4],
      }),
    );
    const meter = kit.meter([0, 1.05, 0.6]);
    const chips = CODE.map(([, color], i) => {
      const chip = kit.group([(i - 4.5) * 0.62, 0.4, 1.3]);
      kit.cylinder(
        0.25,
        0.14,
        kit.material(color, { roughness: 0.3 }),
        [0, 0, 0],
        chip,
      );
      kit.text(
        String(i),
        0.52,
        i === 9 || i === 4 ? "#334155" : "#ffffff",
        [0, 0.16, 0.12],
        chip,
      );
      return chip;
    });
    // The part that the step talks about swells gently.
    const topic: number[][] = bandsMode
      ? [[], [0, 1], [2], [3], [3]]
      : [[], [], [], [3]];
    return ({ v, t, step }) => {
      bands.forEach((band, i) => {
        const size = topic[step].includes(i)
          ? 1.07 + 0.05 * Math.sin(t * 4)
          : 1;
        band.scale.set(size, 1, size);
      });
      const digits = [digit(v.a), digit(v.b), digit(v.c)];
      const [, color, percent] = extra(v.d);
      const tone = (i: number) => new THREE.Color(CODE[digits[i]][1]);
      if (bandsMode) digits.forEach((_, i) => coats[i].color.copy(tone(i)));
      else {
        paint.color.copy(tone(0));
        tip.color.copy(tone(1));
        dot.color.copy(tone(2));
      }
      coats[3].color.set(
        !bandsMode && percent === 20 ? CODE[digits[0]][1] : color,
      );
      const words = bandsMode
        ? [
            `${digits[0]}`,
            `${digits[1]}`,
            `× 10^${digits[2]}`,
            `± ${percent} %`,
          ]
        : [
            `Body: ${digits[0]}`,
            `End: ${digits[1]}`,
            `Dot: ${digits[2]} zeros`,
            `Ring: ± ${percent} %`,
          ];
      tags.forEach((tag, i) =>
        tag(words[i].replace(/\^(\d)/, (_, d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)])),
      );
      meter.set(ohms(total(v)));
      chips.forEach(
        (chip, i) =>
          (chip.position.y = digits.includes(i)
            ? 0.6 + Math.sin(t * 3 + i) * 0.05
            : 0.4),
      );
    };
  },
};

export default function ColourCode() {
  return <Stage lab={lab} />;
}
