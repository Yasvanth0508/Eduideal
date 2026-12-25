"use client";

import React from "react";
import { clamp, INK, num, scientific, Stage, type Lab } from "../../shared/lab";

const MATERIALS = [
  {
    name: "Copper",
    flow: "fast flow",
    rho: 1.7e-8,
    color: "#C8713A",
    speed: 1,
    count: 14,
  },
  {
    name: "Nichrome",
    flow: "slow flow",
    rho: 1.0e-6,
    color: "#9AA5B1",
    speed: 0.28,
    count: 14,
  },
  {
    name: "Silicon",
    flow: "tiny flow",
    rho: 2300,
    color: "#6B7A99",
    speed: 0.4,
    count: 2,
  },
  {
    name: "Glass",
    flow: "no flow",
    rho: 1e12,
    color: "#A7D3E8",
    speed: 0,
    count: 0,
  },
];
const pick = (value: number) => MATERIALS[clamp(Math.round(value), 0, 3)];
/** Length and area compared with the reference wire, for each experiment. */
const shape = (mode: string, v: Record<string, number>) =>
  mode === "length"
    ? { l: v.l, a: 1 }
    : mode === "area"
      ? { l: 2, a: v.a }
      : mode === "stretch"
        ? { l: v.n, a: 1 / v.n }
        : { l: 2.4, a: 1.6 };

const lab: Lab = {
  title: "The Wire Stretcher",
  badge: "R = ρ l / A",
  view: { position: [0.6, 3, 9.4], target: [0, 1.95, 0] },
  controls: [
    {
      id: "l",
      label: "Length",
      unit: "× l",
      min: 1,
      max: 4,
      step: 0.1,
      initial: 1,
      modes: ["length"],
    },
    {
      id: "a",
      label: "Area of cross-section",
      unit: "× A",
      min: 0.5,
      max: 4,
      step: 0.1,
      initial: 1,
      modes: ["area"],
    },
    {
      id: "n",
      label: "Stretch to",
      unit: "times the length",
      min: 1,
      max: 3,
      step: 0.1,
      initial: 1,
      modes: ["stretch"],
    },
    {
      id: "m",
      label: "Material",
      min: 0,
      max: 3,
      step: 1,
      initial: 0,
      display: (value) => pick(value).name,
      modes: ["material"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "material")
      return [
        ["Material", pick(v.m).name],
        ["Resistivity ρ", `about ${scientific(pick(v.m).rho)} Ω m`],
        ["Conductivity σ = 1 / ρ", `${scientific(1 / pick(v.m).rho)} S/m`],
      ];
    const { l, a } = shape(mode, v);
    return [
      ["Length", `${num(l)} × l`],
      ["Area", `${num(a)} × A`],
      ["Resistance", `${num((2 * l) / a)} Ω`],
      ["Volume", `${num(l * a)} × original`],
    ];
  },
  modes: [
    {
      id: "length",
      label: "Length",
      steps: [
        {
          title: "Start with a short wire",
          text: "This piece of wire has a resistance of 2 Ω. The battery at its ends always pushes with the same voltage.",
          set: { l: 1 },
        },
        {
          title: "Make it twice as long",
          text: "Electrons now pass twice as many obstacles. The resistance doubles to 4 Ω and the flow slows down.",
          equation: "R ∝ l",
          set: { l: 2 },
        },
        {
          title: "Four times as long",
          text: "The resistance is four times as large.",
          set: { l: 4 },
        },
      ],
      legend: [
        [INK.copper, "Copper wire"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "Resistance grows in proportion to length, if the thickness and the material stay the same.",
    },
    {
      id: "area",
      label: "Thickness",
      steps: [
        {
          title: "A road for electrons",
          text: "Think of the wire as a road. Its cross-section is the number of lanes.",
          set: { a: 1 },
        },
        {
          title: "Four times the area",
          text: "Many more electrons travel side by side. The resistance becomes one fourth.",
          equation: "R ∝ 1 / A",
          set: { a: 4 },
        },
        {
          title: "A thin wire",
          text: "Half the area leaves less room, so the resistance doubles.",
          set: { a: 0.5 },
        },
      ],
      legend: [
        [INK.copper, "Copper wire"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "Thick wires resist less. That is why cables that carry large currents are thick.",
    },
    {
      id: "stretch",
      label: "Stretch it",
      steps: [
        {
          title: "Same metal, new shape",
          text: "Pull the wire. No metal is added or removed, so its volume stays the same.",
          set: { n: 1 },
        },
        {
          title: "Pull to twice the length",
          text: "The wire is 2 times longer and its area is only half. Both changes raise the resistance: 2 × 2 = 4 times.",
          equation: "R' = n² R",
          set: { n: 2 },
        },
        {
          title: "Pull to three times the length",
          text: "Now the resistance is 3² = 9 times the first value. Resistivity has not changed at all.",
          set: { n: 3 },
        },
      ],
      legend: [
        [INK.copper, "Copper wire"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "When a wire is stretched to n times its length at constant volume, its resistance becomes n² times.",
    },
    {
      id: "material",
      label: "Change the material",
      steps: [
        {
          title: "Copper",
          text: "All four rods have the same size. Copper has a huge number of free electrons, so its resistivity is tiny.",
          set: { m: 0 },
        },
        {
          title: "Nichrome",
          text: "In this alloy the electrons collide much more often. Its resistivity is about 60 times that of copper.",
          set: { m: 1 },
        },
        {
          title: "Silicon",
          text: "A semiconductor has very few free carriers, so its resistivity lies between metals and insulators.",
          set: { m: 2 },
        },
        {
          title: "Glass",
          text: "An insulator has almost no free electrons. Practically nothing flows. Its resistivity is more than 10¹⁸ times that of a metal.",
          equation: "σ = 1 / ρ",
          set: { m: 3 },
        },
      ],
      legend: [
        [INK.electron, "Free electron"],
        ["#94A3B8", "Column: resistivity in powers of ten"],
      ],
      takeaway:
        "Resistance belongs to an object. Resistivity belongs to the material and changes with temperature, not with size.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 2.2);
    const skin = kit.material(INK.copper, { opacity: 0.45 });
    const wire = kit.cylinder(0.42, 1, skin, [0, 2.3, 0]);
    wire.rotation.z = Math.PI / 2;
    const clamps = [-1, 1].map((side) => {
      const jaw = kit.group([0, 2.3, 0]);
      kit.box(
        [0.3, 1.5, 1.2],
        kit.material("#475569"),
        [side * 0.15, 0, 0],
        jaw,
      );
      kit.box(
        [0.34, 1.9, 0.3],
        kit.material(INK.dark),
        [side * 0.2, -1.2, 0],
        jaw,
      );
      kit.text(
        side < 0 ? "−" : "+",
        0.9,
        "#ffffff",
        [side * 0.15, 0, 0.62],
        jaw,
      );
      return jaw;
    });
    const lanes = [
      [0, 0],
      [0.5, 0.2],
      [-0.45, 0.35],
      [0.1, -0.55],
      [-0.5, -0.35],
      [0.5, -0.3],
      [0, 0.6],
    ];
    const electrons = Array.from({ length: 21 }, () => kit.electron());
    const meter = kit.meter([0, 0.75, 1.3]);
    const size = kit.label("", [0, 3.55, 0], { tone: INK.copper });
    if (mode === "material")
      MATERIALS.forEach(({ name, rho, color }, i) => {
        // Height counts powers of ten, from 10⁻⁸ to 10¹².
        const height = 0.12 + (Math.log10(rho) + 8) * 0.11;
        kit.cylinder(0.2, height, kit.material(color), [
          -3.6 + i * 0.42,
          height / 2,
          1.3 - i * 0.02,
        ]);
        kit.label(name, [-3.6 + i * 0.42, height + 0.22 + (i % 2) * 0.3, 1.3], {
          tone: color,
        });
      });
    let phase = 0;
    return ({ dt, v }) => {
      const { l, a } = shape(mode, v);
      const chosen = pick(v.m);
      const material = mode === "material";
      const length = l * 1.5;
      const thick = Math.sqrt(a);
      wire.scale.set(thick, length, thick);
      skin.color.set(material ? chosen.color : INK.copper);
      clamps.forEach(
        (jaw, i) => (jaw.position.x = ((i ? 1 : -1) * length) / 2),
      );
      const resistance = (2 * l) / a;
      const speed = material ? chosen.speed * 1.1 : 1.1 / l;
      phase += dt * speed;
      const lanesOpen = material
        ? 5
        : clamp(Math.round(a * 1.8), 1, lanes.length);
      const shown = material ? chosen.count : lanesOpen * 3;
      electrons.forEach((ball, i) => {
        ball.visible = i < shown;
        const [y, z] = lanes[i % lanesOpen];
        const along = (((phase * 0.5 + i / Math.max(1, shown)) % 1) + 1) % 1;
        ball.position.set(
          (along - 0.5) * length * 0.94,
          2.3 + y * 0.6 * thick,
          z * 0.6 * thick + 0.05,
        );
      });
      meter.set(material ? chosen.flow : `${resistance.toFixed(1)} Ω`);
      size(
        material
          ? `${chosen.name}: ρ ≈ ${scientific(chosen.rho)} Ω m`
          : `Length × ${num(l, 1)} · Area × ${num(a, 2)}`,
      );
    };
  },
};

export default function WireStretcher() {
  return <Stage lab={lab} />;
}
