"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, scientific, smooth, type V3 } from "./kit";
import { Stage, type Lab, type Step } from "./stage";

const PAIRS = 6;
const concentration = (v: Record<string, number>) => 0.1 / 10 ** v.d;

/** Strong: Kohlrausch relation for a dilute salt. Weak: acetic acid, K = 1.8 × 10⁻⁵. */
function molar(c: number, mode: string) {
  if (mode === "strong") return 150 - 90 * Math.sqrt(c);
  const k = 1.8e-5;
  return (390 * 2) / (1 + Math.sqrt(1 + (4 * c) / k));
}

function steps(strong: boolean): Step[] {
  return [
    {
      title: "Concentrated solution",
      text: strong
        ? "The electrolyte sits between two large plates 1 cm apart. The red cube marks 1 cm³. Six ions crowd inside it."
        : "The acid sits between two large plates 1 cm apart. Most of it is whole molecules, and only one here has ionised. The red cube marks 1 cm³.",
      set: { d: 0 },
    },
    {
      title: "Add water",
      text: strong
        ? "The amount of salt is fixed, so the same ions spread through more liquid. Count the ions left inside the cube."
        : "The amount of acid is fixed. More water also lets more molecules ionise, as the green and pink ions show.",
      set: { d: 1 },
    },
    {
      title: "Conductivity falls",
      text: "Conductivity counts the ions in 1 cm³. Fewer ions per cm³ means a lower κ.",
      equation: "κ ↓  on dilution",
      set: { d: 2 },
      view: { position: [0.9, 2.2, 7.2], target: [0.3, 1.2, 0] },
    },
    {
      title: "Molar conductivity rises",
      text: strong
        ? "Molar conductivity counts all the ions from 1 mole. They are now far apart and hold each other back less, so Λₘ rises slightly."
        : "Molar conductivity counts all the ions from 1 mole. More molecules have ionised, so Λₘ rises steeply.",
      equation: "Λₘ = κ × 1000 / M  ↑",
      set: { d: 2 },
    },
  ];
}

const lab: Lab = {
  title: "What Dilution Does",
  badge: "2.4 – 2.5 · κ AND Λₘ",
  view: { position: [2.6, 3.6, 10.6], target: [1.1, 1.95, 0] },
  controls: [
    {
      id: "d",
      label: "Dilution",
      min: 0,
      max: 2,
      step: 0.02,
      initial: 0,
      display: (d) => `${(10 ** d).toFixed(d < 1 ? 1 : 0)}×`,
    },
  ],
  readouts: (v, mode) => {
    const c = concentration(v);
    return [
      ["Concentration", `${c.toPrecision(3)} M`],
      ["κ (S/cm)", scientific((molar(c, mode) * c) / 1000)],
      ["Λₘ (S cm²/mol)", molar(c, mode).toFixed(1)],
    ];
  },
  modes: [
    {
      id: "strong",
      label: "Strong electrolyte",
      steps: steps(true),
      legend: [
        [COLORS.potassium, "K⁺ ion"],
        [COLORS.chloride, "Cl⁻ ion"],
        ["#2563EB", "κ column"],
        ["#D97706", "Λₘ column"],
      ],
      takeaway:
        "κ is per cm³ and falls. Λₘ is per mole and rises. Liquid height is not to scale.",
    },
    {
      id: "weak",
      label: "Weak electrolyte",
      steps: steps(false),
      legend: [
        ["#CBD5E1", "Un-ionised acetic acid"],
        [COLORS.hydrogen, "H⁺ ion"],
        [COLORS.chloride, "CH₃COO⁻ ion"],
        ["#2563EB", "κ column"],
        ["#D97706", "Λₘ column"],
      ],
      takeaway:
        "Λₘ of a weak electrolyte climbs steeply because dilution raises α. The ionised share is exaggerated here.",
    },
  ],
  build(kit, mode) {
    const strong = mode === "strong";
    const glass = kit.material("#DCEBF7", {
      opacity: 0.16,
      roughness: 0.05,
      side: THREE.DoubleSide,
      envMapIntensity: 1.5,
    });
    const tank = kit.box([3, 4, 1.7], glass, [0, 2, 0]);
    tank.renderOrder = 4;
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(tank.geometry),
      new THREE.LineBasicMaterial({ color: "#94A3B8" }),
    );
    outline.position.y = 2;
    kit.root.add(outline);
    const water = kit.box(
      [2.9, 1, 1.6],
      kit.material(COLORS.water, { opacity: 0.26, roughness: 0.1 }),
      [0, 0.5, 0],
    );
    water.renderOrder = 2;
    const skin = kit.box(
      [2.9, 0.02, 1.6],
      kit.material("#5DB2EE", { opacity: 0.5, roughness: 0.05 }),
      [0, 1, 0],
    );
    skin.renderOrder = 3;
    [-1, 1].forEach((side) =>
      kit.box([0.08, 3.9, 1.6], kit.metal("#C9D2DA", 0.22), [
        side * 1.42,
        1.98,
        0,
      ]),
    );
    const cube = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.98, 0.98, 0.98)),
      new THREE.LineBasicMaterial({ color: COLORS.brand }),
    );
    cube.position.set(0, 0.56, 0.2);
    kit.root.add(cube);
    const pane = kit.box(
      [0.96, 0.96, 0.96],
      kit.material(COLORS.brand, { opacity: 0.08 }),
      [0, 0.56, 0.2],
    );
    pane.renderOrder = 1;

    kit.label("1 cm³", [0, -0.12, 0.95], { tone: COLORS.brand });
    kit.label("Plate", [-2.2, 3.4, 0.4], { to: [-1.45, 3.1, 0.4] });
    kit.label("1 cm apart", [0, 4.35, 0], { steps: [0, 1, 3] });

    const bars = [
      { x: 2.9, color: "#2563EB", name: "κ" },
      { x: 3.9, color: "#D97706", name: "Λₘ" },
    ].map(({ x, color, name }) => {
      kit.cylinder(0.4, 0.08, kit.material("#CBD5E1"), [x, 0.04, 0]);
      const shell = kit.cylinder(
        0.3,
        3.2,
        kit.material("#E2E8F0", { opacity: 0.35, roughness: 0.05 }),
        [x, 1.68, 0],
      );
      shell.renderOrder = 4;
      const fill = kit.cylinder(
        0.25,
        1,
        kit.material(color, { roughness: 0.3, clearcoat: 0.5 }),
        [x, 0.6, 0],
      );
      kit.label(name, [x, 3.6, 0], { tone: color });
      return (value: number) => {
        fill.scale.y = Math.max(0.02, value * 3.1);
        fill.position.y = 0.09 + fill.scale.y / 2;
      };
    });

    // [x, height fraction, z]. Six sit inside the cube when concentrated, one after 100× dilution.
    const spots: V3[] = [
      [0, 0.08, 0.2],
      [-1.0, 0.14, 0.25],
      [-0.28, 0.3, 0.42],
      [0.95, 0.24, 0.3],
      [0.28, 0.36, 0],
      [-0.95, 0.5, -0.1],
      [-0.26, 0.56, 0],
      [0.95, 0.57, -0.1],
      [0.26, 0.64, 0.42],
      [-0.9, 0.86, 0.3],
      [0, 0.72, 0.2],
      [0.85, 0.93, 0.2],
    ];
    const cations = spots
      .slice(0, PAIRS)
      .map(() =>
        strong
          ? kit.ion("K⁺", COLORS.potassium, 0.15)
          : kit.ion("H⁺", COLORS.hydrogen, 0.13),
      );
    const anions = cations.map(() =>
      kit.ion(strong ? "Cl⁻" : "Ac⁻", COLORS.chloride, 0.17),
    );
    const molecules = cations.map(() => {
      const group = kit.group();
      if (strong) return group;
      const grey = kit.material("#CBD5E1", { clearcoat: 0.5 });
      kit.mesh(new THREE.SphereGeometry(0.17, 24, 18), grey, [0, 0, 0], group);
      kit.mesh(
        new THREE.SphereGeometry(0.11, 20, 16),
        grey,
        [0.21, 0.04, 0],
        group,
      );
      return group;
    });

    return ({ t, v }) => {
      const level = 1.5 + 1.07 * v.d;
      water.scale.y = level;
      water.position.y = level / 2 + 0.03;
      skin.position.y = level + 0.03;
      const c = concentration(v);
      bars[0]((molar(c, mode) * c) / (molar(0.1, mode) * 0.1));
      bars[1](molar(c, mode) / (strong ? 160 : 55));
      const at = (index: number): V3 => {
        const [x, y, z] = spots[index];
        return [
          x + Math.sin(t * 0.8 + index) * 0.05,
          0.2 + y * (level - 0.35) + Math.cos(t + index * 2) * 0.04,
          z,
        ];
      };
      for (let i = 0; i < PAIRS; i++) {
        const free = strong ? 1 : smooth(1 + v.d * 1.5 - i, 0, 1);
        const home = at(i * 2 + (i % 2));
        const away = at(i * 2 + 1 - (i % 2));
        const near: V3 = [home[0] + 0.21, home[1] + 0.04, home[2]];
        cations[i].visible = anions[i].visible = free > 0.03;
        molecules[i].visible = !strong && free <= 0.03;
        molecules[i].position.set(...home);
        anions[i].position.set(...home);
        cations[i].position.set(
          near[0] + (away[0] - near[0]) * free,
          near[1] + (away[1] - near[1]) * free,
          near[2] + (away[2] - near[2]) * free,
        );
      }
    };
  },
};

export default function Dilution({ preview }: { preview?: boolean }) {
  return <Stage lab={lab} preview={preview} />;
}
