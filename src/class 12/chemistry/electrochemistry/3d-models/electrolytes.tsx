"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, smooth, type V3 } from "./kit";
import { Stage, type Lab, type Step } from "./stage";

// Staggered rows keep neighbouring ions apart while they drift.
const SPOTS: [V3, V3][] = [
  [
    [-0.62, 0.42, 0.35],
    [0.02, 0.4, 0.75],
  ],
  [
    [0.36, 0.95, 0.3],
    [-0.34, 0.95, 0.75],
  ],
  [
    [0.02, 1.48, 0.75],
    [0.64, 1.45, 0.35],
  ],
  [
    [-0.34, 1.95, 0.35],
    [0.36, 1.95, 0.7],
  ],
  [
    [0.64, 0.45, -0.1],
    [-0.64, 1.5, -0.1],
  ],
];

const seeBeaker = {
  position: [0.4, 2.5, 6.4] as V3,
  target: [0, 1.25, 0] as V3,
};
const seeBulb = {
  position: [1.2, 4.6, 6.2] as V3,
  target: [0.4, 3.3, 0] as V3,
};

function steps(kind: "strong" | "weak" | "none"): Step[] {
  const dissolve = {
    strong: {
      title: "Salt splits into ions",
      text: "Every NaCl unit separates in water. All five pairs shown here are free ions, so the degree of ionisation is close to 1.",
      equation: "NaCl → Na⁺ + Cl⁻   (α ≈ 1)",
    },
    weak: {
      title: "Only a few molecules ionise",
      text: "Most acetic acid stays as whole molecules. Watch one molecule split and rejoin while another takes its turn: this is an equilibrium.",
      equation: "CH₃COOH ⇌ CH₃COO⁻ + H⁺   (α < 1)",
    },
    none: {
      title: "Glucose stays whole",
      text: "Glucose dissolves as neutral molecules. No ions form, so nothing in the liquid carries charge.",
      equation: "C₆H₁₂O₆(s) → C₆H₁₂O₆(aq)",
    },
  }[kind];
  const drift = {
    strong: {
      title: "Many ions carry the charge",
      text: "Positive ions move towards the negative rod and negative ions move the other way. The supply is AC, so the rods swap signs and the ions turn back.",
    },
    weak: {
      title: "Few ions carry the charge",
      text: "Only the ionised pair responds to the rods. Neutral molecules do not drift, so the current is small.",
    },
    none: {
      title: "Nothing drifts",
      text: "The rods change sign, but neutral molecules feel no pull towards either one.",
    },
  }[kind];
  const glow = {
    strong: {
      title: "Bright bulb",
      text: "Ions complete the circuit inside the liquid and electrons complete it in the wires. High conductance, bright bulb.",
    },
    weak: {
      title: "Dim bulb",
      text: "The circuit is complete, but few ions are available. Low conductance, dim bulb.",
    },
    none: {
      title: "The bulb stays off",
      text: "With no ions the circuit is broken at the liquid. Glucose solution is a non-electrolyte.",
    },
  }[kind];
  return [
    { ...dissolve, view: seeBeaker },
    { ...drift, view: seeBeaker },
    { ...glow, view: seeBulb },
    {
      title: "The whole circuit",
      text: "Switch between the three solutions above and compare the bulb. The apparatus is the same. Only the number of ions changes.",
    },
  ];
}

const lab: Lab = {
  title: "Strong, Weak and Non-Electrolytes",
  badge: "1.3 · ELECTROLYTIC CONDUCTION",
  view: { position: [1.8, 4.2, 11.6], target: [0.85, 2.45, 0] },
  modes: [
    {
      id: "strong",
      label: "Strong · NaCl",
      steps: steps("strong"),
      legend: [
        [COLORS.sodium, "Na⁺ ion"],
        [COLORS.chloride, "Cl⁻ ion"],
        [COLORS.electron, "Electron, only in the wires"],
      ],
      takeaway:
        "Electrons carry current in the wire. Ions carry it in the solution.",
    },
    {
      id: "weak",
      label: "Weak · CH₃COOH",
      steps: steps("weak"),
      legend: [
        [COLORS.hydrogen, "H⁺ ion"],
        [COLORS.hydroxide, "CH₃COO⁻ ion"],
        ["#CBD5E1", "Un-ionised acetic acid"],
      ],
      takeaway:
        "Weak means partly ionised. The share is exaggerated here: in 0.1 M acetic acid only about 1.3% ionises.",
    },
    {
      id: "none",
      label: "Non-electrolyte · Glucose",
      steps: steps("none"),
      legend: [["#E7C98B", "Glucose molecule"]],
      takeaway: "Dissolving is not the same as ionising.",
    },
  ],
  build(kit, mode) {
    kit.beaker([0, 0, 0], 1.75, 2.55, COLORS.water, 2.1);
    const rods = [-1, 1].map((x) => {
      kit.cylinder(
        0.14,
        2.9,
        kit.material(COLORS.graphite, { roughness: 0.6 }),
        [x, 1.9, 0],
      );
      kit.cylinder(0.18, 0.18, kit.metal("#B8860B"), [x, 3.3, 0]);
      const plus = kit.text("+", 0.75, COLORS.brand, [x, 2.85, 0.24]);
      const minus = kit.text("−", 0.75, "#2563EB", [x, 2.85, 0.24]);
      return { plus: plus.holder, minus: minus.holder };
    });
    const wires = [
      kit.wire([
        [-1, 3.35, 0],
        [-1, 4.1, 0],
        [0.15, 4.1, 0],
      ]),
      kit.wire([
        [0.45, 4.1, 0],
        [3.7, 4.1, 0],
        [3.7, 0.8, 0],
      ]),
      kit.wire([
        [2.7, 0.8, 0],
        [2.7, 3.6, 0],
        [1, 3.6, 0],
        [1, 3.35, 0],
      ]),
    ];
    const bulb = kit.bulb([0.3, 4.12, 0]);
    kit.box(
      [1.9, 0.8, 0.8],
      kit.material("#273142", { roughness: 0.42 }),
      [3.2, 0.4, 0],
    );
    kit.text("AC ~", 0.95, "#ffffff", [3.2, 0.4, 0.43]);
    const electrons = [3, 6, 6].map((n) => kit.electrons(n));

    kit.label("Graphite rod", [-2.35, 3.1, 0], { to: [-1.1, 2.7, 0] });
    kit.label("Bulb", [0.3, 5.25, 0], { steps: [2, 3] });
    kit.label("AC supply", [3.2, -0.25, 0.6], { steps: [3] });
    kit.label("Solution", [2.35, 1.7, 0], { to: [1.6, 1.5, 0], steps: [0, 3] });

    const cations: THREE.Object3D[] = [];
    const anions: THREE.Object3D[] = [];
    const whole: THREE.Object3D[] = [];
    if (mode === "strong") {
      SPOTS.forEach(() => {
        cations.push(kit.ion("Na⁺", COLORS.sodium, 0.19));
        anions.push(kit.ion("Cl⁻", COLORS.chloride, 0.23));
      });
    } else if (mode === "weak") {
      SPOTS.forEach(() => {
        cations.push(kit.ion("H⁺", COLORS.hydrogen, 0.15));
        anions.push(kit.ion("Ac⁻", COLORS.hydroxide, 0.25));
        const molecule = kit.group();
        const grey = kit.material("#CBD5E1", { clearcoat: 0.5 });
        kit.mesh(
          new THREE.SphereGeometry(0.25, 28, 20),
          grey,
          [0, 0, 0],
          molecule,
        );
        kit.mesh(
          new THREE.SphereGeometry(0.15, 24, 18),
          grey,
          [0.3, 0.05, 0],
          molecule,
        );
        whole.push(molecule);
      });
      kit.label("Ac⁻ = CH₃COO⁻", [-2.35, 0.7, 0.5], {
        steps: [0, 1],
        tone: COLORS.hydroxide,
      });
    } else {
      SPOTS.forEach((_, i) => {
        const ring = kit.mesh(
          new THREE.TorusGeometry(0.2, 0.085, 14, 6),
          kit.material("#E7C98B", { clearcoat: 0.4 }),
        );
        ring.rotation.set(i, i * 1.7, 0);
        whole.push(ring);
      });
    }

    const brightness = { strong: 1, weak: 0.2, none: 0 }[mode]!;
    const place = (
      object: THREE.Object3D,
      spot: V3,
      shift: number,
      t: number,
      i: number,
    ) =>
      object.position.set(
        spot[0] + shift + Math.sin(t * 0.9 + i * 2) * 0.05,
        spot[1] + Math.cos(t * 1.1 + i * 1.7) * 0.05,
        spot[2],
      );

    return ({ t, step }) => {
      const powered = step >= 1;
      const swing = powered ? Math.sin(t * 1.1) : 0;
      const rightNegative = Math.cos(t * 1.1) > 0;
      rods.forEach(({ plus, minus }, i) => {
        const negative = (i === 1) === rightNegative;
        plus.visible = powered && !negative;
        minus.visible = powered && negative;
      });
      const flicker = 0.82 + 0.18 * Math.abs(Math.cos(t * 1.1));
      bulb.set(powered ? brightness * flicker : 0);

      SPOTS.forEach(([a, b], i) => {
        if (mode === "strong") {
          place(cations[i], a, swing * 0.2, t, i);
          place(anions[i], b, -swing * 0.2, t, i + 3);
        } else if (mode === "weak") {
          // One molecule at a time ionises, then recombines.
          const local = (t / 4.5 - i + SPOTS.length * 50) % SPOTS.length;
          const split =
            local < 1 ? smooth(local, 0, 0.2) * smooth(1 - local, 0, 0.2) : 0;
          const ionised = split > 0.02;
          whole[i].visible = !ionised;
          cations[i].visible = anions[i].visible = ionised;
          place(whole[i], a, 0, t, i);
          place(anions[i], a, -split * swing * 0.3, t, i);
          place(
            cations[i],
            [a[0] + 0.3 + split * 0.4, a[1] + 0.05 + split * 0.2, a[2]],
            split * swing * 0.3,
            t,
            i,
          );
        } else {
          place(whole[i], a, 0, t, i);
          whole[i].rotation.z += 0.002;
        }
      });
      // Electrons sway with the AC, in the opposite sense to conventional current.
      wires.forEach((wire, i) =>
        kit.travel(
          electrons[i],
          wire,
          0.5 + swing * 0.1 * brightness * (i === 0 ? 2 : 1),
          powered && brightness > 0,
        ),
      );
    };
  },
};

export default function Electrolytes({ preview }: { preview?: boolean }) {
  return <Stage lab={lab} preview={preview} />;
}
