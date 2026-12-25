"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const foilView = {
  position: [2.1, 1.9, 4.6] as V3,
  target: [1.75, 1.25, 0] as V3,
};
const metalView = {
  position: [-1.5, 2.3, 5.4] as V3,
  target: [-1.95, 1.4, 0] as V3,
};

const lab: Lab = {
  title: "Standard Hydrogen Electrode",
  badge: "4.6 · 5.2 – 5.3 · MEASURING E°",
  view: { position: [0.6, 4.1, 12.2], target: [0, 2.35, 0] },
  readouts: (_, mode) =>
    ({
      she: [["E°(H⁺/H₂)", "0.00 V by convention"]],
      zinc: [
        ["Cathode − anode", "0 − E°(Zn²⁺/Zn)"],
        ["Meter", "0.76 V"],
        ["E°(Zn²⁺/Zn)", "−0.76 V"],
      ],
      copper: [
        ["Cathode − anode", "E°(Cu²⁺/Cu) − 0"],
        ["Meter", "0.34 V"],
        ["E°(Cu²⁺/Cu)", "+0.34 V"],
      ],
    })[mode] as [string, string][],
  modes: [
    {
      id: "she",
      label: "The electrode",
      view: { position: [3.3, 3, 7.4], target: [1.85, 1.75, 0] },
      steps: [
        {
          title: "Why a reference is needed",
          text: "A single electrode potential cannot be measured alone. Every other electrode is compared with this one, which is given the value zero.",
          equation: "E°(H⁺/H₂) = 0 V",
        },
        {
          title: "Pure hydrogen flows in",
          text: "Hydrogen at 1 bar enters the side arm, fills the glass jacket and bubbles out around the foil.",
          view: { position: [3.4, 3.2, 6], target: [1.95, 1.9, 0] },
        },
        {
          title: "The platinised foil",
          text: "Platinum does not react. Its rough black coating gives H₂ and H⁺ a surface to meet on, in 1 M acid.",
          equation: "2H⁺ + 2e⁻ ⇌ H₂",
          view: foilView,
        },
      ],
      legend: [
        [COLORS.hydrogen, "H⁺"],
        ["#F3B6C6", "H₂ molecule"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "The three standard conditions are H₂ at 1 bar, H⁺ at 1 M and a platinised platinum surface.",
    },
    {
      id: "zinc",
      label: "Measure zinc",
      steps: [
        {
          title: "Connect zinc",
          text: "Join a zinc half-cell to the hydrogen electrode. The meter reads 0.76 V.",
          equation: "Zn | Zn²⁺ (1 M) || H⁺ (1 M) | H₂, Pt",
        },
        {
          title: "Zinc gives up electrons",
          text: "Zinc oxidises more easily than hydrogen, so zinc is the anode.",
          equation: "Zn → Zn²⁺ + 2e⁻",
          view: metalView,
        },
        {
          title: "H⁺ takes the electrons",
          text: "At the platinum foil two H⁺ ions gain two electrons and leave as H₂ gas.",
          equation: "2H⁺ + 2e⁻ → H₂",
          view: foilView,
        },
        {
          title: "Work out E° for zinc",
          text: "Hydrogen is the cathode at zero volts. So 0.76 = 0 − E°(Zn²⁺/Zn), and the zinc value is negative.",
          equation: "E°(Zn²⁺/Zn) = −0.76 V",
        },
      ],
      legend: [
        [COLORS.zincIon, "Zn²⁺"],
        [COLORS.hydrogen, "H⁺"],
        ["#F3B6C6", "H₂"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "A negative E° means the metal loses electrons more readily than hydrogen does.",
    },
    {
      id: "copper",
      label: "Measure copper",
      steps: [
        {
          title: "Swap in copper",
          text: "Replace zinc with a copper half-cell. The meter reads 0.34 V and the electrons now flow the other way.",
          equation: "Pt, H₂ | H⁺ (1 M) || Cu²⁺ (1 M) | Cu",
        },
        {
          title: "Hydrogen gives up electrons",
          text: "This time hydrogen is oxidised at the platinum foil. The hydrogen electrode is the anode.",
          equation: "H₂ → 2H⁺ + 2e⁻",
          view: foilView,
        },
        {
          title: "Copper ions take them",
          text: "Cu²⁺ ions gain electrons and plate onto the copper rod, the cathode.",
          equation: "Cu²⁺ + 2e⁻ → Cu",
          view: metalView,
        },
        {
          title: "Work out E° for copper",
          text: "Hydrogen is the anode at zero volts. So 0.34 = E°(Cu²⁺/Cu) − 0, and the copper value is positive.",
          equation: "E°(Cu²⁺/Cu) = +0.34 V",
        },
      ],
      legend: [
        [COLORS.copperIon, "Cu²⁺"],
        [COLORS.hydrogen, "H⁺"],
        ["#F3B6C6", "H₂"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "The sign of E° tells you which way electrons move against hydrogen.",
    },
  ],
  build(kit, mode) {
    const alone = mode === "she";
    const zinc = mode === "zinc";
    const x = 1.85;

    kit.beaker([x, 0, 0], 1.35, 2.2, "#F6D5DD", 1.75);
    const glass = kit.material("#CFE3F2", {
      opacity: 0.3,
      roughness: 0.04,
      side: THREE.DoubleSide,
      envMapIntensity: 1.7,
    });
    const jacket = kit.mesh(
      new THREE.CylinderGeometry(0.46, 0.52, 2.35, 48, 1, true),
      glass,
      [x, 1.95, 0],
    );
    jacket.renderOrder = 5;
    const dome = kit.mesh(
      new THREE.SphereGeometry(0.46, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      glass,
      [x, 3.12, 0],
    );
    dome.scale.y = 0.55;
    dome.renderOrder = 5;
    const arm = kit.mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 1, 28, 1, true),
      glass,
      [x + 0.92, 2.75, 0],
    );
    arm.rotation.z = Math.PI / 2;
    arm.renderOrder = 5;
    kit.arrow([x + 2.35, 2.75, 0], [x + 1.55, 2.75, 0], COLORS.hydrogen, 0.045);

    const platinum = kit.metal("#AEB7C0", 0.25);
    kit.cylinder(0.035, 2.3, platinum, [x, 2.4, 0]);
    kit.box([0.62, 0.7, 0.05], kit.material("#2B2F36", { roughness: 0.95 }), [
      x,
      1.1,
      0,
    ]);
    kit.box([0.66, 0.05, 0.07], platinum, [x, 1.47, 0]);

    const gas = kit.bubbles(7, "#FFFFFF", 0.07);
    const makeGas = () => {
      const pair = kit.group();
      const pink = kit.material("#F3B6C6", { clearcoat: 0.6 });
      kit.mesh(
        new THREE.SphereGeometry(0.13, 24, 18),
        pink,
        [-0.09, 0, 0],
        pair,
      );
      kit.mesh(
        new THREE.SphereGeometry(0.13, 24, 18),
        pink,
        [0.09, 0, 0],
        pair,
      );
      const tag = kit.text("H₂", 0.3, "#7F1D3A", [0, 0, 0], pair);
      tag.plane.position.z = 0.15;
      return pair;
    };
    const inlet = [makeGas(), makeGas()];
    const inletPath = kit.path([
      [x + 1.35, 2.75, 0],
      [x + 0.3, 2.75, 0],
      [x + 0.28, 2.0, 0.1],
      [x + 0.28, 1.95, 0.1],
    ]);
    const protons = [
      {
        ion: kit.ion("H⁺", COLORS.hydrogen, 0.15),
        at: [x - 0.95, 0.5, 0.4] as V3,
      },
      {
        ion: kit.ion("H⁺", COLORS.hydrogen, 0.15),
        at: [x + 0.95, 0.65, 0.35] as V3,
      },
      {
        ion: kit.ion("H⁺", COLORS.hydrogen, 0.15),
        at: [x + 0.8, 1.35, -0.4] as V3,
      },
    ];
    const pair = [0, 1].map(() => kit.ion("H⁺", COLORS.hydrogen, 0.15));
    const molecule = makeGas();
    const foilElectrons = kit.electrons(2);

    kit.label("H₂ gas, 1 bar", [x + 1.7, 3.15, 0], { tone: COLORS.hydrogen });
    kit.label("Platinised Pt foil", [x + 1.75, 0.35, 0.9], {
      to: [x + 0.32, 1, 0.05],
      steps: [0, 1, 2],
    });
    kit.label("1 M H⁺", [x, -0.2, 1.35]);

    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));

    let partner: ((t: number, active: boolean) => void) | undefined;
    let flows: ((t: number, active: boolean) => void) | undefined;
    if (!alone) {
      const rodColor = zinc ? COLORS.zinc : COLORS.copper;
      const ionColor = zinc ? COLORS.zincIon : COLORS.copperIon;
      const name = zinc ? "Zn" : "Cu";
      kit.beaker([-1.95, 0, 0], 1.3, 2.2, zinc ? "#C9DDEA" : "#2F86E0", 1.7);
      kit.box(
        [0.2, 2.6, 0.9],
        kit.metal(rodColor, zinc ? 0.42 : 0.3),
        [-2.4, 1.8, 0],
      );
      const bridge = kit.path([
        [-1.1, 0.75, 0],
        [-1.1, 2.0, 0],
        [-0.8, 2.7, 0],
        [0, 2.92, 0],
        [0.55, 2.6, 0],
        [0.75, 2.0, 0],
        [0.75, 0.75, 0],
      ]);
      kit.mesh(
        new THREE.TubeGeometry(bridge, 90, 0.17, 24, false),
        kit.material("#F3E3B3", { opacity: 0.5, roughness: 0.08 }),
      ).renderOrder = 5;
      const meter = kit.meter([0, 4.4, 0]);
      meter.set(zinc ? "0.76 V" : "0.34 V");
      const leftWire = kit.wire([
        [-2.4, 3.05, 0],
        [-2.4, 4.4, 0],
        [-0.78, 4.4, 0],
      ]);
      const rightWire = kit.wire([
        [0.78, 4.4, 0],
        [x, 4.4, 0],
        [x, 3.4, 0],
      ]);
      const electrons = [kit.electrons(4), kit.electrons(3)];
      flows = (t, active) => {
        const direction = zinc ? 1 : -1;
        kit.travel(electrons[0], leftWire, t * 0.16 * direction, active);
        kit.travel(electrons[1], rightWire, t * 0.16 * direction, active);
      };
      const atom = kit.ion(
        name,
        rodColor,
        0.19,
        undefined,
        zinc ? "#1f2937" : "#ffffff",
      );
      const ion = kit.ion(`${name}²⁺`, ionColor, 0.2);
      const idle = kit.ion(`${name}²⁺`, ionColor, 0.2);
      const surface: V3 = [-2.2, 1.2, 0.2];
      const away: V3 = [-1.55, 1.25, 0.5];
      partner = (t, active) => {
        idle.position.set(-1.7 + Math.sin(t * 0.7) * 0.06, 0.5, 0.45);
        const u = wrap(t / 4);
        const free = zinc ? u >= 0.35 : u < 0.6;
        atom.visible = active && !free;
        ion.visible = active && free;
        atom.position.set(...surface);
        if (zinc) slide(ion, surface, away, (u - 0.35) / 0.5);
        else slide(ion, away, surface, u / 0.55);
        ion.scale.setScalar(
          zinc ? 1 - smooth(u, 0.9, 1) : Math.max(0.01, smooth(u, 0, 0.1)),
        );
      };
      kit.label(zinc ? "Zinc · anode" : "Copper · cathode", [-3.65, 3.05, 0], {
        to: [-2.5, 2.7, 0],
        tone: rodColor,
      });
      kit.label(zinc ? "SHE · cathode" : "SHE · anode", [x + 1.55, 3.85, 0], {
        to: [x + 0.2, 3.35, 0],
        steps: [0, 3],
      });
      kit.label(zinc ? "Electrons →" : "← Electrons", [-1.6, 4.8, 0], {
        steps: [0, 3],
        tone: COLORS.electron,
      });
      kit.label("Salt bridge", [0, 2.35, 0.2], { steps: [0] });
    }

    return ({ t, step }) => {
      gas(
        t,
        [x, 0.72, 0],
        1.05,
        [1.15, 0.1, 0.9],
        step >= (alone ? 1 : 0),
        0.35,
      );
      kit.travel(inlet, inletPath, t * 0.16, true, 0.12);
      protons.forEach(({ ion, at }, i) =>
        ion.position.set(
          at[0] + Math.sin(t * 0.8 + i * 2) * 0.06,
          at[1] + Math.cos(t + i) * 0.05,
          at[2],
        ),
      );
      const last = step === 3;
      const foilActive = alone ? step === 2 : step === (zinc ? 2 : 1) || last;
      flows?.(t, true);
      partner?.(t, step === (zinc ? 1 : 2) || last || step === 0);

      // Reduction makes H₂ at the foil. Oxidation runs the same event backwards.
      const u = wrap(t / 4);
      const forward = alone ? wrap(t / 8) < 0.5 : zinc;
      const p = forward ? u : 1 - u;
      pair.forEach((proton, i) => {
        const side = i ? 1 : -1;
        proton.visible = foilActive && p < 0.5;
        slide(
          proton,
          [x + side * 0.85, 0.75, 0.55],
          [x + side * 0.13, 1.1, 0.2],
          p / 0.42,
        );
      });
      foilElectrons.forEach((electron, i) => {
        electron.visible = foilActive && p < 0.5;
        slide(
          electron,
          [x + (i ? 0.12 : -0.12), 1.95, 0.1],
          [x + (i ? 0.08 : -0.08), 1.25, 0.16],
          p / 0.42,
        );
      });
      molecule.visible = foilActive && p >= 0.5;
      slide(molecule, [x, 1.1, 0.22], [x + 0.15, 1.85, 0.62], (p - 0.55) / 0.4);
      molecule.scale.setScalar(1 - 0.6 * smooth(p, 0.9, 1));
    };
  },
};

export default function HydrogenElectrode({ preview }: { preview?: boolean }) {
  return <Stage lab={lab} preview={preview} />;
}
