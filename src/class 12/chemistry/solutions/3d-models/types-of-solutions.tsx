"use client";

import React from "react";
import type * as THREE from "three";
import { noise, type Kit, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { crowd, float, INK, type Kind } from "./parts";

const GAP = 3;
type Draw = (t: number) => void;
interface Case {
  /** State of the solute. */
  name: string;
  example: string;
  tone: string;
  build: (kit: Kit, parent: THREE.Object3D) => Draw;
}
const jar = (kit: Kit, parent: THREE.Object3D) => {
  const glass = kit.cylinder(
    1.05,
    2.5,
    kit.material("#DCEBF7", { opacity: 0.22 }),
    [0, 1.35, 0],
    parent,
  );
  glass.renderOrder = 4;
  kit.cylinder(1.12, 0.12, kit.material("#64748B"), [0, 0.06, 0], parent);
  kit.cylinder(1.12, 0.14, kit.material("#94A3B8"), [0, 2.66, 0], parent);
};
const inGas =
  (
    kind: Kind,
    count: number,
    source?: (kit: Kit, at: THREE.Object3D) => void,
  ) =>
  (kit: Kit, parent: THREE.Object3D): Draw => {
    jar(kit, parent);
    source?.(kit, parent);
    const solvent = crowd(kit, "n2", 13, parent);
    const solute = crowd(kit, kind, count, parent);
    const room = { r: 0.85, low: source ? 0.6 : 0.35, high: 2.4 };
    return (t) => {
      float(solvent, t, room, 0, 2.4);
      float(solute, t, room, 50, 2.4);
    };
  };
const inLiquid =
  (kind: Kind, count: number) =>
  (kit: Kit, parent: THREE.Object3D): Draw => {
    const cup = kit.beaker([0, 0, 0], 1.08, 2.6, INK.water, 2.1);
    parent.add(cup.group);
    const solvent = crowd(kit, "water", 15, parent);
    const solute = crowd(kit, kind, count, parent);
    const room = { r: 0.88, low: 0.25, high: 1.95 };
    return (t) => {
      float(solvent, t, room);
      float(solute, t, room, 40);
    };
  };
/** Block of metal atoms. `swap` names the places of the other metal. */
const inMetal =
  (
    base: string,
    symbol: string,
    options: {
      swap?: [color: string, symbol: string, places: number[], wet?: boolean];
      holes?: boolean;
    },
  ) =>
  (kit: Kit, parent: THREE.Object3D): Draw => {
    const size = 0.33;
    const block = kit.group([0, 0.42, 0], parent);
    block.rotation.y = -0.42;
    const wet: THREE.Object3D[] = [];
    const place = (x: number, y: number, z: number): V3 => [
      (x - 1) * size * 1.94,
      y * size * 1.94,
      (z - 0.5) * size * 1.94,
    ];
    let i = 0;
    for (let z = 0; z < 2; z++)
      for (let y = 0; y < 3; y++)
        for (let x = 0; x < 3; x++) {
          const other = options.swap?.[2].includes(i++) && options.swap;
          const ball = kit.ion(
            other ? other[1] : symbol,
            other ? other[0] : base,
            other && other[3] ? size * 0.96 : size,
            block,
            "#1E293B",
          );
          ball.position.set(...place(x, y, z));
          if (other && other[3]) wet.push(ball);
        }
    const small = options.holes
      ? [
          [0.5, 0.5],
          [1.5, 0.5],
          [0.5, 1.5],
          [1.5, 1.5],
        ].map(([x, y]) => {
          const ball = kit.ion("H", INK.H, 0.135, block, "#334155");
          ball.position.set(...place(x, y, 1));
          ball.position.z += size * 0.72;
          return ball;
        })
      : [];
    return (t) => {
      small.forEach((ball, k) =>
        ball.scale.setScalar(1 + 0.08 * Math.sin(t * 3 + k)),
      );
      wet.forEach((ball, k) =>
        ball.scale.set(
          1 + 0.05 * Math.sin(t * 2 + k),
          1 + 0.05 * Math.sin(t * 2 + k + 2),
          1,
        ),
      );
    };
  };

const CASES: Record<"gas" | "liquid" | "solid", [Case, Case, Case]> = {
  gas: [
    {
      name: "Gas in gas",
      example: "O₂ in N₂ (air)",
      tone: INK.O,
      build: inGas("o2", 5),
    },
    {
      name: "Liquid in gas",
      example: "CHCl₃ vapour in N₂",
      tone: INK.Cl,
      build: inGas("chloroform", 5, (kit, at) => {
        kit.cylinder(
          0.98,
          0.24,
          kit.material("#8FD6B0", { opacity: 0.65 }),
          [0, 0.24, 0],
          at,
        );
      }),
    },
    {
      name: "Solid in gas",
      example: "Camphor in N₂",
      tone: "#64748B",
      build: inGas("camphor", 5, (kit, at) => {
        const white = kit.material("#F8FAFC", { roughness: 0.4 });
        for (let i = 0; i < 6; i++) {
          const cube = kit.box(
            [0.32, 0.26, 0.3],
            white,
            [(noise(i) - 0.5) * 1.1, 0.26, (noise(i, 3) - 0.5) * 0.9],
            at,
          );
          cube.rotation.y = i;
        }
      }),
    },
  ],
  liquid: [
    {
      name: "Gas in liquid",
      example: "O₂ in water",
      tone: INK.O,
      build: inLiquid("o2", 6),
    },
    {
      name: "Liquid in liquid",
      example: "Ethanol in water",
      tone: INK.C,
      build: inLiquid("ethanol", 7),
    },
    {
      name: "Solid in liquid",
      example: "Glucose in water",
      tone: INK.sugar,
      build: inLiquid("glucose", 5),
    },
  ],
  solid: [
    {
      name: "Gas in solid",
      example: "H₂ in palladium",
      tone: INK.Pd,
      build: inMetal(INK.Pd, "Pd", { holes: true }),
    },
    {
      name: "Liquid in solid",
      example: "Mercury in sodium (amalgam)",
      tone: INK.Na,
      build: inMetal("#B7A5F0", "Na", {
        swap: [INK.Hg, "Hg", [1, 5, 9, 12, 14], true],
      }),
    },
    {
      name: "Solid in solid",
      example: "Copper in gold",
      tone: INK.Au,
      build: inMetal(INK.Au, "Au", {
        swap: [INK.Cu, "Cu", [2, 6, 10, 13, 17]],
      }),
    },
  ],
};
const close = (i: number): { position: V3; target: V3 } => ({
  position: [(i - 1) * GAP + 0.4, 2.7, 6.4],
  target: [(i - 1) * GAP, 1.5, 0],
});
const steps = (texts: [string, string, string], kind: keyof typeof CASES) => [
  {
    title: "Three solutions, one kind of solvent",
    text: {
      gas: "In all three jars the solvent is nitrogen gas. Only the solute is different.",
      liquid:
        "In all three glasses the solvent is water. Only the solute is different.",
      solid:
        "In all three blocks the solvent is a metal. Only the solute is different.",
    }[kind],
  },
  ...CASES[kind].map(({ name, example }, i) => ({
    title: `${name}: ${example}`,
    text: texts[i],
    view: close(i),
  })),
];

export const lab: Lab = {
  title: ABOUT["types-of-solutions"].title,
  badge: "2.1 & 2.2 · 9 TYPES",
  view: { position: [0.4, 3.3, 10.4], target: [0, 1.5, 0] },
  readouts: (_, mode) =>
    CASES[mode as keyof typeof CASES].map(({ name, example }) => [
      name,
      example,
    ]),
  modes: [
    {
      id: "gas",
      label: "Gaseous solutions",
      steps: steps(
        [
          "Oxygen and nitrogen molecules fill the same jar. All gases mix in every ratio.",
          "Some chloroform molecules leave the liquid at the bottom and mix with nitrogen as vapour.",
          "Camphor turns directly from a solid into vapour. Its molecules spread between the nitrogen molecules.",
        ],
        "gas",
      ),
      legend: [
        [INK.N, "Nitrogen N₂ (solvent)"],
        [INK.O, "Oxygen O₂"],
        [INK.Cl, "Chloroform CHCl₃"],
        ["#64748B", "Camphor"],
      ],
      takeaway: "The state of the solvent decides the state of the solution.",
    },
    {
      id: "liquid",
      label: "Liquid solutions",
      steps: steps(
        [
          "Oxygen molecules are hidden between the water molecules. Fish breathe this oxygen.",
          "Ethanol has an –OH group like water. So both mix in every ratio.",
          "Sugar molecules leave the crystal and spread through the water.",
        ],
        "liquid",
      ),
      legend: [
        [INK.water, "Water (solvent)"],
        [INK.O, "Oxygen"],
        [INK.C, "Carbon of ethanol"],
        [INK.sugar, "Glucose"],
      ],
      takeaway: "Water with something dissolved in it is a liquid solution.",
    },
    {
      id: "solid",
      label: "Solid solutions",
      steps: steps(
        [
          "Hydrogen atoms are so small that they fit into the holes between the palladium atoms.",
          "Mercury is a liquid metal. In an amalgam its atoms sit between the sodium atoms.",
          "Copper atoms take the places of some gold atoms. This alloy is harder than pure gold.",
        ],
        "solid",
      ),
      legend: [
        [INK.Pd, "Palladium"],
        [INK.H, "Hydrogen"],
        ["#B7A5F0", "Sodium"],
        [INK.Hg, "Mercury"],
        [INK.Au, "Gold"],
        [INK.Cu, "Copper"],
      ],
      takeaway: "Alloys and amalgams are solid solutions.",
    },
  ],
  build(kit, mode) {
    const list = CASES[mode as keyof typeof CASES] ?? CASES.gas;
    const draws = list.map(({ name, example, tone, build }, i) => {
      const x = (i - 1) * GAP;
      const group = kit.group([x, 0, 0]);
      if (mode !== "liquid") kit.shadow(0, 0, 3, 3, group);
      kit.label(name, [0, 3.15, 0], { tone, parent: group });
      kit.label(example, [0, -0.05, 1.25], { tone, parent: group });
      return { group, draw: build(kit, group) };
    });
    return ({ t, step }) =>
      draws.forEach(({ group, draw }, i) => {
        // A close view shows only its own jar.
        group.visible = step === 0 || step === i + 1;
        if (group.visible) draw(t);
      });
  },
};

export default function TypesOfSolutions() {
  return <Stage lab={lab} about={ABOUT["types-of-solutions"]} />;
}
