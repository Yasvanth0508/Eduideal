"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { ATOM, atom, bond, grow, halo, mix, smooth } from "./mol";

/** Alanine: pKa 2.34 for COOH and 9.69 for NH₃⁺. */
const acidic = (pH: number) => 1 / (1 + 10 ** (pH - 2.34));
const ammonium = (pH: number) => 1 / (1 + 10 ** (pH - 9.69));
const charge = (pH: number) => ammonium(pH) - (1 - acidic(pH));

export const lab: Lab = {
  title: "The Zwitter Ion and pH",
  badge: "5.6 – 5.7 · AMPHOTERIC",
  view: { position: [0.8, 3.7, 10.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "ph",
      label: "pH",
      min: 1,
      max: 13,
      step: 0.1,
      initial: 6,
      display: (v) => v.toFixed(1),
    },
  ],
  readouts: (v) => {
    const q = charge(v.ph);
    return [
      ["Amino end", ammonium(v.ph) > 0.5 ? "–NH₃⁺" : "–NH₂"],
      ["Carboxyl end", acidic(v.ph) > 0.5 ? "–COOH" : "–COO⁻"],
      [
        "Average net charge",
        Math.abs(q) < 0.005
          ? "0"
          : `${q > 0 ? "+" : "−"}${Math.abs(q).toFixed(2)}`,
      ],
    ];
  },
  modes: [
    {
      id: "alanine",
      label: "Alanine",
      steps: [
        {
          title: "Both charges, no net charge",
          text: "Near pH 6 the COOH group has given a proton away and the NH₂ group has picked one up. One end is negative, the other positive: a zwitter ion.",
          equation: "⁺H₃N–CH(CH₃)–COO⁻",
          set: { ph: 6 },
        },
        {
          title: "Add acid",
          text: "Plenty of H⁺ is around, so COO⁻ takes one back. Only the positive end is left. The ion drifts to the negative plate.",
          equation: "⁺H₃N–CH(CH₃)–COOH",
          set: { ph: 1 },
        },
        {
          title: "Add base",
          text: "OH⁻ pulls a proton off the NH₃⁺ end. Only the negative end is left. The ion drifts to the positive plate.",
          equation: "H₂N–CH(CH₃)–COO⁻",
          set: { ph: 13 },
        },
        {
          title: "Amphoteric",
          text: "One molecule reacts with acid and with base. At pH 6.0 the charges balance and alanine stays in the middle. This is its isoelectric point.",
          set: { ph: 6 },
        },
      ],
      legend: [
        [ATOM.N, "Nitrogen"],
        [ATOM.O, "Oxygen"],
        [ATOM.C, "Carbon"],
        [ATOM.R, "CH₃ side chain"],
        [COLORS.hydrogen, "H⁺ that moves"],
      ],
      takeaway:
        "Being charged at both ends explains why amino acids act like salts: high melting points and good solubility in water.",
    },
  ],
  build(kit) {
    const tank = kit.box(
      [8.8, 3.3, 2.3],
      kit.material("#DCEBF7", { opacity: 0.14, side: THREE.DoubleSide }),
      [0, 1.75, 0],
    );
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(tank.geometry),
      new THREE.LineBasicMaterial({ color: "#94A3B8" }),
    );
    edges.position.copy(tank.position);
    kit.root.add(edges);
    const water = kit.material("#8CD39A", { opacity: 0.24 });
    kit.box([8.7, 2.95, 2.2], water, [0, 1.6, 0]).renderOrder = 2;
    kit.shadow(0, 0, 11, 4);
    [-1, 1].forEach((side) => {
      kit.box([0.12, 3.4, 1.7], kit.metal("#9AA6B4"), [side * 4.05, 1.95, 0]);
      kit.text(side < 0 ? "−" : "+", 1, side < 0 ? "#2563EB" : COLORS.brand, [
        side * 4.05,
        4.0,
        0,
      ]);
    });
    kit.label("Negative plate", [-4.05, 4.5, 0]);
    kit.label("Positive plate", [4.05, 4.5, 0]);

    const body = kit.group([0, 1.75, 0]);
    const N: V3 = [-1.0, 0.3, 0];
    const CARBOXYL: V3 = [1.0, 0.3, 0];
    const O1: V3 = [1.42, 1.02, 0];
    const O2: V3 = [1.82, -0.12, 0];
    const fixed: [string, V3, V3, boolean?, string?, number?][] = [
      ["C", [0, 0, 0], [0, 0, 0]],
      ["N", N, [0, 0, 0], false, undefined, 0.27],
      ["C", CARBOXYL, [0, 0, 0]],
      ["O", O1, CARBOXYL, true, undefined, 0.25],
      ["O", O2, CARBOXYL, false, undefined, 0.25],
      ["CH₃", [0, -0.85, 0.25], [0, 0, 0], false, ATOM.R, 0.3],
      ["H", [0, 0.6, 0.45], [0, 0, 0]],
      ["H", [-1.45, 0.88, 0.1], N],
      ["H", [-1.05, 0.55, -0.62], N],
    ];
    fixed.forEach(([text, at, from, double, color, radius]) => {
      atom(kit, text, body, radius, color).position.set(...at);
      bond(kit, body, "#94A0AF", 0.07).set(from, at, true, double);
    });
    // The two protons that come and go.
    const protonN = atom(kit, "H", body, 0.17, COLORS.hydrogen);
    const protonO = atom(kit, "H", body, 0.17, COLORS.hydrogen);
    const stickN = bond(kit, body);
    const stickO = bond(kit, body);
    const homeN: V3 = [-1.68, 0.0, 0.25];
    const homeO: V3 = [2.38, 0.18, 0];
    const plus = halo(kit, 0.5, body, "#60A5FA");
    const minus = halo(kit, 0.52, body, "#F87171");
    const plusSign = kit.text("+", 0.8, "#1D4ED8", [-1.0, 1.35, 0], body);
    const minusSign = kit.text("−", 0.8, COLORS.brand, [2.2, 0.75, 0], body);

    const spots: V3[] = [
      [-2.9, 0.6, 0.7],
      [2.9, 2.6, 0.6],
      [-2.7, 2.6, -0.5],
      [3.1, 0.7, -0.4],
      [0.1, 0.45, 0.9],
    ];
    const acid = spots.map(() =>
      atom(kit, "H⁺", undefined, 0.19, COLORS.hydrogen),
    );
    const base = spots.map(() =>
      atom(kit, "OH⁻", undefined, 0.23, COLORS.hydroxide),
    );
    const red = new THREE.Color("#F08A7E");
    const green = new THREE.Color("#8CD39A");
    const purple = new THREE.Color("#A79BE8");

    return ({ t, v }) => {
      const pH = v.ph;
      const onN = ammonium(pH);
      const onO = acidic(pH);
      if (pH < 6.5) water.color.copy(red).lerp(green, smooth(pH, 1, 6));
      else water.color.copy(green).lerp(purple, smooth(pH, 7, 13));
      body.position.x = -1.45 * charge(pH) - 0.3;
      body.position.y = 1.75 + Math.sin(t * 0.9) * 0.05;

      const carry = (
        ball: THREE.Object3D,
        stick: ReturnType<typeof bond>,
        from: V3,
        home: V3,
        away: V3,
        share: number,
      ) => {
        const held = smooth(share, 0.15, 0.85);
        const at = mix(away, home, held);
        ball.position.set(...at);
        grow(ball, held);
        stick.set(from, at, held > 0.5);
      };
      carry(protonN, stickN, N, homeN, [-2.4, -0.7, 0.7], onN);
      carry(protonO, stickO, O2, homeO, [3.0, 1.1, 0.6], onO);
      plus(N, onN > 0.5, t);
      minus(O2, onO < 0.5, t);
      plusSign.holder.visible = onN > 0.5;
      minusSign.holder.visible = onO < 0.5;

      spots.forEach((spot, i) => {
        const at: V3 = [
          spot[0] + Math.sin(t * 0.8 + i * 2) * 0.12,
          spot[1] + Math.cos(t + i) * 0.1,
          spot[2],
        ];
        acid[i].position.set(...at);
        base[i].position.set(...at);
        grow(acid[i], smooth(4.5 - pH - i * 0.55, 0, 0.8));
        grow(base[i], smooth(pH - 9 - i * 0.55, 0, 0.8));
      });
    };
  },
};

export default function Zwitterion() {
  return <Stage lab={lab} about={ABOUT["zwitterion"]} />;
}
