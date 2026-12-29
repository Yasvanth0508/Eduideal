"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, noise, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

export const lab: Lab = {
  title: "Lead Storage Battery",
  badge: "9.4 · DISCHARGE AND CHARGE",
  view: { position: [2.4, 4.4, 11], target: [0.1, 2.3, 0] },
  controls: [
    {
      id: "soc",
      label: "Charge left",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 100,
    },
  ],
  readouts: (v) => [
    ["Cell voltage", `about ${(1.8 + 0.003 * v.soc).toFixed(1)} V`],
    [
      "Sulphuric acid",
      v.soc > 66
        ? "Strong, about 38%"
        : v.soc > 33
          ? "Getting weaker"
          : "Weak, mostly water",
    ],
    [
      "White PbSO₄ on plates",
      v.soc > 66 ? "Little" : v.soc > 33 ? "Some" : "Heavy",
    ],
  ],
  modes: [
    {
      id: "discharge",
      label: "Discharging",
      steps: [
        {
          title: "Two different plates in acid",
          text: "The anode is spongy grey lead. The cathode is dark brown lead dioxide. Both stand in about 38% sulphuric acid.",
          set: { soc: 100 },
        },
        {
          title: "Lead gives electrons",
          text: "Lead at the anode loses two electrons and joins sulphate to form white lead sulphate, which sticks to the plate.",
          equation: "Pb + SO₄²⁻ → PbSO₄ + 2e⁻",
          set: { soc: 70 },
          view: { position: [-0.9, 2.7, 5.8], target: [-1.05, 1.6, 0] },
        },
        {
          title: "Lead dioxide takes them",
          text: "At the cathode PbO₂ uses the electrons, sulphate and H⁺. It also turns to lead sulphate and releases water.",
          equation: "PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O",
          set: { soc: 45 },
          view: { position: [1.9, 2.7, 5.8], target: [1.05, 1.6, 0] },
        },
        {
          title: "The battery runs down",
          text: "Both plates are now coated white and the acid has turned mostly to water. The float in the acid sinks, which is how a hydrometer tests a battery.",
          equation: "Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O",
          set: { soc: 5 },
        },
      ],
      legend: [
        ["#7B8794", "Pb plate, anode"],
        ["#4A2C20", "PbO₂ plate, cathode"],
        ["#FFFFFF", "PbSO₄ coat"],
        [COLORS.sulphate, "SO₄²⁻"],
        [COLORS.hydrogen, "H⁺"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Sulphuric acid is used up on discharge, so its density shows how much charge is left.",
    },
    {
      id: "charge",
      label: "Charging",
      steps: [
        {
          title: "Connect a charger",
          text: "The charger pushes electrons backwards, into the lead plate and out of the lead dioxide plate.",
          set: { soc: 10 },
        },
        {
          title: "The white coat breaks up",
          text: "Lead sulphate turns back into lead on one plate and lead dioxide on the other. Sulphate returns to the liquid.",
          equation: "2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄",
          set: { soc: 55 },
          view: { position: [1.4, 3, 7.4], target: [0, 1.7, 0] },
        },
        {
          title: "Ready again",
          text: "The acid is strong, the plates are clean and the float rides high. This is why it is called a secondary cell.",
          set: { soc: 100 },
        },
      ],
      legend: [
        ["#7B8794", "Pb plate"],
        ["#4A2C20", "PbO₂ plate"],
        ["#FFFFFF", "PbSO₄ coat"],
        [COLORS.sulphate, "SO₄²⁻"],
        [COLORS.electron, "Electron"],
      ],
      takeaway: "Charging is discharging run backwards by an outside supply.",
    },
  ],
  build(kit, mode) {
    const charging = mode === "charge";
    const glass = kit.material("#DCEBF7", {
      opacity: 0.17,
      roughness: 0.05,
      side: THREE.DoubleSide,
    });
    const tank = kit.box([4.8, 2.7, 2.1], glass, [0, 1.36, 0]);
    tank.renderOrder = 4;
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(tank.geometry),
      new THREE.LineBasicMaterial({ color: "#94A3B8" }),
    );
    edges.position.y = 1.36;
    kit.shadow(0, 0, 7, 4);
    kit.root.add(edges);
    const acidMaterial = kit.material("#E3B23C", {
      opacity: 0.34,
      roughness: 0.1,
    });
    const acid = kit.box([4.7, 2.15, 2], acidMaterial, [0, 1.1, 0]);
    acid.renderOrder = 2;
    const skin = kit.box([4.7, 0.02, 2], acidMaterial, [0, 2.18, 0]);
    skin.renderOrder = 3;

    // Grid plates: frame plus pockets of active material.
    const plate = (x: number, color: string, metalness: number) => {
      const group = kit.group([x, 0, 0]);
      const frame = kit.metal("#6B7480", 0.5);
      kit.box([0.1, 2.5, 1.5], frame, [0, 1.5, 0], group);
      kit.box([0.12, 0.7, 0.24], frame, [0, 3.05, 0], group);
      const active = kit.material(color, { roughness: 0.85, metalness });
      for (let row = 0; row < 4; row++) {
        for (let column = 0; column < 3; column++) {
          kit.box(
            [0.2, 0.42, 0.4],
            active,
            [0, 0.62 + row * 0.5, (column - 1) * 0.47],
            group,
          );
        }
      }
    };
    plate(-1.45, "#7B8794", 0.35);
    plate(1.45, "#4A2C20", 0.05);

    // White sulphate crystals on the inner faces.
    const total = 60;
    const crystals = [-1, 1].map((side) => {
      const mesh = new THREE.InstancedMesh(
        new THREE.OctahedronGeometry(0.085),
        kit.material("#FFFFFF", { roughness: 0.6 }),
        total,
      );
      mesh.frustumCulled = false;
      kit.root.add(mesh);
      return { side, mesh };
    });

    // Hydrometer float.
    const float = kit.group([0, 0, -0.62]);
    kit.cylinder(
      0.055,
      1.25,
      kit.material("#F8FAFC", { roughness: 0.3 }),
      [0, 0.8, 0],
      float,
    );
    kit.cylinder(
      0.15,
      0.55,
      kit.material(COLORS.brand, { roughness: 0.4 }),
      [0, 0, 0],
      float,
    );

    const flow = [kit.electrons(5), kit.electrons(5)];
    const leftWire = kit.wire([
      [-1.45, 3.4, 0],
      [-1.45, 4.15, 0],
      [charging ? -0.6 : -0.18, 4.15, 0],
    ]);
    const rightWire = kit.wire([
      [charging ? 0.6 : 0.18, 4.15, 0],
      [1.45, 4.15, 0],
      [1.45, 3.4, 0],
    ]);
    const bulb = charging ? undefined : kit.bulb([0, 4.12, 0]);
    if (charging) {
      kit.supply([0, 4.3, 0]);
      kit.label("Charger", [0, 5.15, 0]);
    }

    kit.label("Pb plate (−)", [-3.1, 3.1, 0], {
      to: [-1.55, 3.0, 0],
      tone: "#7B8794",
    });
    kit.label("PbO₂ plate (+)", [3.2, 3.1, 0], {
      to: [1.55, 3.0, 0],
      tone: "#4A2C20",
    });
    kit.label("Hydrometer float", [0, 3.2, -0.62], {
      steps: charging ? [2] : [0, 3],
      tone: COLORS.brand,
    });
    kit.label("White PbSO₄", [0, 0.45, 1.1], {
      to: [-1.3, 0.8, 0.5],
      steps: charging ? [0] : [3],
    });

    const sulphates = [0, 1].map(() => kit.ion("SO₄²⁻", COLORS.sulphate, 0.21));
    const protons = Array.from({ length: 4 }, () =>
      kit.ion("H⁺", COLORS.hydrogen, 0.12),
    );
    const waters = [0, 1].map(() => kit.ion("H₂O", "#3FA7E8", 0.17));

    const matrix = new THREE.Matrix4();
    const turn = new THREE.Quaternion();
    const axis = new THREE.Vector3(0.6, 0.64, 0.48).normalize();
    const size = new THREE.Vector3();
    const spot = new THREE.Vector3();
    const strong = new THREE.Color("#E3B23C");
    const weak = new THREE.Color("#BFE0F5");
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));

    return ({ t, v, step }) => {
      const charge = v.soc / 100;
      acidMaterial.color.copy(weak).lerp(strong, charge);
      acidMaterial.opacity = 0.24 + 0.14 * charge;
      crystals.forEach(({ side, mesh }) => {
        for (let i = 0; i < total; i++) {
          const grown =
            smooth((1 - charge) * 1.5 - (i / total) * 0.5, 0, 1) *
            (0.7 + noise(i, 4) * 0.7);
          spot.set(
            side * 1.34,
            0.42 + noise(i, side + 5) * 1.75,
            (noise(i, side + 8) - 0.5) * 1.35,
          );
          turn.setFromAxisAngle(axis, i * 1.7);
          matrix.compose(spot, turn, size.setScalar(Math.max(0.0001, grown)));
          mesh.setMatrixAt(i, matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      });
      float.position.y = 1.35 + 0.42 * charge + Math.sin(t * 1.6) * 0.015;

      const running = charging ? charge < 0.995 : charge > 0.02;
      const direction = charging ? -1 : 1;
      bulb?.set(running ? 0.35 + 0.65 * charge : 0);
      kit.travel(flow[0], leftWire, t * 0.18 * direction, running);
      kit.travel(flow[1], rightWire, t * 0.18 * direction, running);

      // Discharge: SO₄²⁻ to both plates, H⁺ to PbO₂, water out. Charging runs it backwards.
      const u = wrap(t / 4.5);
      const p = charging ? 1 - u : u;
      const leftActive = running && (charging || step !== 2);
      const rightActive = running && (charging || step !== 1);
      sulphates.forEach((ion, i) => {
        const side = i ? 1 : -1;
        ion.visible = (i ? rightActive : leftActive) && p < 0.6;
        slide(
          ion,
          [side * 0.35, 1.05, 0.5],
          [side * 1.18, 1.25, 0.35],
          p / 0.5,
        );
        ion.scale.setScalar(
          Math.max(0.01, smooth(p, 0, 0.1) * (1 - smooth(p, 0.5, 0.6))),
        );
      });
      protons.forEach((ion, i) => {
        const y = 1.55 + (i % 2) * 0.3;
        const z = i < 2 ? 0.65 : 0.25;
        ion.visible = rightActive && p < 0.55;
        slide(
          ion,
          [0.4 + (i % 2) * 0.15, y, z],
          [1.2, y - 0.05, z * 0.8],
          p / 0.5,
        );
        ion.scale.setScalar(Math.max(0.01, smooth(p, 0, 0.1)));
      });
      waters.forEach((molecule, i) => {
        molecule.visible = rightActive && p >= 0.55;
        slide(
          molecule,
          [1.18, 1.65, 0.3 + i * 0.3],
          [0.45, 1.75 - i * 0.45, 0.35 + i * 0.35],
          (p - 0.57) / 0.38,
        );
        molecule.scale.setScalar(Math.max(0.01, 1 - smooth(p, 0.93, 1)));
      });
    };
  },
};

export default function LeadStorage() {
  return <Stage lab={lab} about={ABOUT["lead-storage"]} />;
}
