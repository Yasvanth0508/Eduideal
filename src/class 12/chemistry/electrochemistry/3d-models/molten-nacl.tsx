"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const lab: Lab = {
  title: "Electrolysis of Molten NaCl",
  badge: "8.1 · 8.3 · ELECTROLYTIC CELL",
  view: { position: [0.8, 4.4, 11.4], target: [0, 2.65, 0] },
  modes: [
    {
      id: "melt",
      label: "Molten NaCl",
      steps: [
        {
          title: "Melting frees the ions",
          text: "Solid salt does not conduct because its ions are locked in place. Above 801 °C the crystal melts and Na⁺ and Cl⁻ can move. There is no water here.",
          equation: "NaCl(l) → Na⁺ + Cl⁻",
        },
        {
          title: "Switch on the supply",
          text: "The supply pushes electrons onto the left rod and pulls them from the right rod. Na⁺ heads for the negative cathode and Cl⁻ for the positive anode.",
        },
        {
          title: "Cathode: sodium forms",
          text: "Each Na⁺ gains one electron and becomes a sodium atom. Liquid sodium is lighter than the melt, so it floats up and collects at the surface.",
          equation: "Na⁺ + e⁻ → Na",
          view: { position: [-1.1, 2.7, 5.2], target: [-1.05, 1.65, 0] },
        },
        {
          title: "Anode: chlorine forms",
          text: "Two Cl⁻ ions each give up one electron. The atoms pair up and leave as pale green chlorine gas.",
          equation: "2Cl⁻ → Cl₂ + 2e⁻",
          view: { position: [1.1, 2.7, 5.2], target: [1.05, 1.65, 0] },
        },
        {
          title: "Electricity drives the change",
          text: "This reaction does not happen on its own. The supply forces it, which is the opposite of a galvanic cell.",
          equation: "2NaCl(l) → 2Na(l) + Cl₂(g)",
        },
      ],
      legend: [
        [COLORS.sodium, "Na⁺"],
        [COLORS.chloride, "Cl⁻"],
        ["#D5DBE3", "Sodium metal"],
        ["#C7DE6A", "Cl₂ gas"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Reduction is still at the cathode, but here the cathode is the negative electrode.",
    },
  ],
  build(kit) {
    // Heater with a glowing coil under a clear crucible.
    kit.cylinder(
      1.95,
      0.34,
      kit.material("#374151", { roughness: 0.55 }),
      [0, 0.17, 0],
    );
    const coilPoints = Array.from({ length: 140 }, (_, i) => {
      const angle = (i / 139) * Math.PI * 7;
      const radius = 0.25 + (i / 139) * 1.35;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        0.38,
        Math.sin(angle) * radius,
      );
    });
    const heat = kit.material("#7F1D1D", {
      emissive: "#FF5A1F",
      emissiveIntensity: 2,
    });
    kit.mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(coilPoints),
        260,
        0.045,
        8,
        false,
      ),
      heat,
    );
    const pot = kit.beaker([0, 0.48, 0], 1.8, 2.1, "#FF8A2B", 1.55);
    pot.liquid.setColor(new THREE.Color("#FF8A2B"), 0.46);

    const cathode = kit.cylinder(
      0.17,
      2.7,
      kit.metal("#8A939E", 0.35),
      [-1, 2.15, 0],
    );
    const anode = kit.cylinder(
      0.2,
      2.7,
      kit.material(COLORS.graphite, { roughness: 0.65 }),
      [1, 2.15, 0],
    );
    kit.text("−", 0.8, "#2563EB", [-1, 3.15, 0.25]);
    kit.text("+", 0.8, COLORS.brand, [1, 3.15, 0.27]);
    kit.supply([0, 4.35, 0]);
    const toCathode = kit.wire([
      [-0.6, 4.88, 0],
      [-0.6, 5.1, 0],
      [-1.9, 5.1, 0],
      [-1.9, 3.75, 0],
      [-1, 3.75, 0],
      [-1, 3.45, 0],
    ]);
    const fromAnode = kit.wire([
      [1, 3.45, 0],
      [1, 3.75, 0],
      [1.9, 3.75, 0],
      [1.9, 5.1, 0],
      [0.6, 5.1, 0],
      [0.6, 4.88, 0],
    ]);
    const flow = [kit.electrons(4), kit.electrons(4)];

    // Molten sodium pool held around the cathode.
    const sodium = kit.mesh(
      new THREE.TorusGeometry(0.34, 0.12, 18, 48),
      kit.metal("#DCE2EA", 0.12),
      [-1, 2.06, 0],
    );
    sodium.rotation.x = Math.PI / 2;

    const positives = [0, 1].map(() => kit.ion("Na⁺", COLORS.sodium, 0.17));
    const negatives = [0, 1].map(() => kit.ion("Cl⁻", COLORS.chloride, 0.21));
    const atoms = [0, 1].map(() =>
      kit.ion("Na", "#D5DBE3", 0.18, undefined, "#1f2937"),
    );
    const chlorine = kit.group();
    const green = kit.material("#C7DE6A", { clearcoat: 0.6 });
    [-0.12, 0.12].forEach((x) =>
      kit.mesh(
        new THREE.SphereGeometry(0.18, 24, 18),
        green,
        [x, 0, 0],
        chlorine,
      ),
    );
    kit.text("Cl₂", 0.36, "#365314", [0, 0, 0], chlorine).plane.position.z =
      0.2;
    const bubbles = kit.bubbles(7, "#D3E87C", 0.085);
    const idle = [
      {
        ion: kit.ion("Na⁺", COLORS.sodium, 0.17),
        at: [0.3, 0.85, 0.7] as V3,
        pull: -0.35,
      },
      {
        ion: kit.ion("Cl⁻", COLORS.chloride, 0.21),
        at: [-0.35, 0.95, 0.75] as V3,
        pull: 0.35,
      },
      {
        ion: kit.ion("Na⁺", COLORS.sodium, 0.17),
        at: [-0.15, 1.55, -0.7] as V3,
        pull: -0.35,
      },
      {
        ion: kit.ion("Cl⁻", COLORS.chloride, 0.21),
        at: [0.35, 1.55, -0.65] as V3,
        pull: 0.35,
      },
    ];

    kit.label("Iron cathode (−)", [-2.75, 2.95, 0], { to: [-1.15, 2.75, 0] });
    kit.label("Graphite anode (+)", [2.75, 2.95, 0], { to: [1.2, 2.75, 0] });
    kit.label("Molten salt, above 801 °C", [2.95, 1.3, 0.5], {
      to: [1.72, 1.3, 0.3],
      steps: [0],
      tone: "#FFA94D",
    });
    kit.label("Liquid sodium", [-2.75, 2.25, 0.3], {
      to: [-1.4, 2.08, 0.2],
      steps: [2, 4],
      tone: "#C5CDD6",
    });
    kit.label("Chlorine gas", [2.5, 3.5, 0.3], {
      steps: [3, 4],
      tone: "#C7DE6A",
    });
    kit.label("DC supply", [0, 5.45, 0], { steps: [1, 4] });

    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));
    let collected = 0;

    return ({ t, dt, step }) => {
      const on = step >= 1;
      heat.emissiveIntensity = 1.9 + Math.sin(t * 2) * 0.35;
      const plating = step === 2 || step === 4;
      const gassing = step === 3 || step === 4;
      collected = Math.min(1, collected + (plating ? dt / 14 : 0));
      sodium.visible = collected > 0.02;
      sodium.scale.setScalar(0.35 + 0.65 * collected);
      cathode.castShadow = anode.castShadow = true;
      kit.travel(flow[0], toCathode, t * 0.13, on);
      kit.travel(flow[1], fromAnode, t * 0.13, on);

      idle.forEach(({ ion, at, pull }, i) => {
        const lean = on ? pull * (0.5 + 0.5 * Math.sin(t * 0.9 + i)) : 0;
        ion.position.set(
          at[0] + lean,
          at[1] + Math.cos(t + i * 2) * 0.05,
          at[2],
        );
      });

      const u = wrap(t / 4.5);
      positives.forEach((ion, i) => {
        const y = 1.0 + i * 0.5;
        ion.visible = on && u < 0.5;
        slide(ion, [-0.15 + i * 0.1, y, 0.25], [-0.68, y, 0.15], u / 0.42);
        ion.scale.setScalar(Math.max(0.01, smooth(u, 0, 0.08)));
        atoms[i].visible = on && u >= 0.5;
        slide(
          atoms[i],
          [-0.68, y, 0.15],
          [-0.68, 1.98, 0.22],
          (u - 0.55) / 0.35,
        );
        atoms[i].scale.setScalar(1 - 0.75 * smooth(u, 0.88, 1));
      });
      negatives.forEach((ion, i) => {
        const y = 1.05 + i * 0.46;
        ion.visible = on && u < 0.5;
        slide(ion, [0.15 - i * 0.1, y, 0.35], [0.64, y, 0.2], u / 0.42);
        ion.scale.setScalar(Math.max(0.01, smooth(u, 0, 0.08)));
      });
      chlorine.visible = on && u >= 0.5;
      slide(
        chlorine,
        [0.62, 1.28, 0.25],
        [0.72, 2.95, 0.45],
        (u - 0.52) / 0.44,
      );
      chlorine.scale.setScalar(Math.max(0.01, 1 - smooth(u, 0.92, 1)));
      bubbles(t, [1, 0.95, 0], 1.7, [0.75, 0.2, 0.75], gassing, 0.4);
    };
  },
};

export default function MoltenNaCl({ preview }: { preview?: boolean }) {
  return <Stage lab={lab} preview={preview} />;
}
