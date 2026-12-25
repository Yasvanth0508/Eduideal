"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const lab: Lab = {
  title: "The Daniell Cell at Work",
  badge: "4.2 – 4.3 · GALVANIC CELL",
  view: { position: [0.6, 4.2, 12.2], target: [0, 2.35, 0] },
  readouts: () => [
    ["Anode E°(Zn²⁺/Zn)", "−0.76 V"],
    ["Cathode E°(Cu²⁺/Cu)", "+0.34 V"],
    ["E°cell", "+1.10 V"],
  ],
  modes: [
    {
      id: "cell",
      label: "Cell",
      steps: [
        {
          title: "Two half-cells",
          text: "Zinc stands in zinc sulphate. Copper stands in copper sulphate. A wire joins the metals and a salt bridge joins the liquids.",
          equation: "Zn | Zn²⁺ || Cu²⁺ | Cu",
        },
        {
          title: "Oxidation at the zinc anode",
          text: "A zinc atom leaves the plate as Zn²⁺ and leaves two electrons behind in the metal. The plate slowly gets thinner.",
          equation: "Zn → Zn²⁺ + 2e⁻",
          view: { position: [-1.6, 2.4, 5.6], target: [-1.95, 1.6, 0] },
        },
        {
          title: "Electrons take the wire",
          text: "Electrons travel from zinc to copper through the outer circuit. They never swim through the solution.",
          view: { position: [0.3, 5.2, 7.6], target: [0, 3.7, 0] },
        },
        {
          title: "Reduction at the copper cathode",
          text: "A Cu²⁺ ion reaches the plate, takes two electrons and becomes a copper atom. The plate grows and the blue slowly fades.",
          equation: "Cu²⁺ + 2e⁻ → Cu",
          view: { position: [1.6, 2.4, 5.6], target: [1.95, 1.6, 0] },
        },
        {
          title: "The salt bridge keeps balance",
          text: "New Zn²⁺ would make the left side positive, so Cl⁻ moves in. Lost Cu²⁺ would make the right side negative, so K⁺ moves in. Without this the current stops.",
          view: { position: [0.2, 3.9, 6.6], target: [0, 2.3, 0] },
        },
        {
          title: "The complete circuit",
          text: "Follow one loop: electrons go left to right in the wire, and ions move in the solutions and salt bridge to close the circuit.",
          equation: "Zn + Cu²⁺ → Zn²⁺ + Cu",
        },
      ],
      legend: [
        [COLORS.zincIon, "Zn²⁺"],
        [COLORS.copperIon, "Cu²⁺"],
        [COLORS.sulphate, "SO₄²⁻"],
        [COLORS.potassium, "K⁺"],
        [COLORS.chloride, "Cl⁻"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Anode: oxidation. Cathode: reduction. In a galvanic cell the anode is the negative terminal.",
    },
  ],
  build(kit) {
    kit.beaker([-1.95, 0, 0], 1.3, 2.3, "#C9DDEA", 1.75);
    const right = kit.beaker([1.95, 0, 0], 1.3, 2.3, "#2F86E0", 1.75);

    const zinc = kit.box(
      [0.2, 2.7, 0.95],
      kit.metal(COLORS.zinc, 0.42),
      [-2.45, 1.85, 0],
    );
    const copper = kit.box(
      [0.14, 2.7, 0.95],
      kit.metal(COLORS.copper, 0.3),
      [2.45, 1.85, 0],
    );

    // Inverted U-tube with porous plugs.
    const arch: V3[] = [
      [-1.15, 0.75, 0],
      [-1.15, 2.1, 0],
      [-0.95, 2.85, 0],
      [0, 3.1, 0],
      [0.95, 2.85, 0],
      [1.15, 2.1, 0],
      [1.15, 0.75, 0],
    ];
    const bridge = kit.path(arch);
    const tube = kit.mesh(
      new THREE.TubeGeometry(bridge, 90, 0.23, 24, false),
      kit.material("#F3E3B3", {
        opacity: 0.42,
        roughness: 0.08,
        envMapIntensity: 1.4,
      }),
    );
    tube.renderOrder = 5;
    [-1.15, 1.15].forEach((x) =>
      kit.cylinder(0.24, 0.16, kit.material("#F8FAFC", { roughness: 0.95 }), [
        x,
        0.76,
        0,
      ]),
    );

    const meter = kit.meter([0, 4.35, 0]);
    meter.set("1.10 V");
    const leftWire = kit.wire([
      [-2.45, 3.15, 0],
      [-2.45, 4.35, 0],
      [-0.78, 4.35, 0],
    ]);
    const rightWire = kit.wire([
      [0.78, 4.35, 0],
      [2.45, 4.35, 0],
      [2.45, 3.15, 0],
    ]);
    const flow = [kit.electrons(4), kit.electrons(4)];

    const drifting = [
      {
        ion: kit.ion("Zn²⁺", COLORS.zincIon, 0.2),
        at: [-1.5, 0.45, 0.55] as V3,
      },
      {
        ion: kit.ion("SO₄²⁻", COLORS.sulphate, 0.26),
        at: [-1.95, 0.5, -0.45] as V3,
      },
      {
        ion: kit.ion("Cu²⁺", COLORS.copperIon, 0.2),
        at: [1.55, 0.45, 0.55] as V3,
      },
      {
        ion: kit.ion("SO₄²⁻", COLORS.sulphate, 0.26),
        at: [2.0, 0.5, -0.45] as V3,
      },
    ];

    // One zinc atom and one copper ion react per cycle.
    const zincAtom = kit.ion("Zn", "#A9B4C2", 0.19, undefined, "#1f2937");
    const zincIon = kit.ion("Zn²⁺", COLORS.zincIon, 0.2);
    const copperIon = kit.ion("Cu²⁺", COLORS.copperIon, 0.2);
    const copperAtom = kit.ion("Cu", COLORS.copper, 0.19);
    const zincElectrons = kit.electrons(2);
    const copperElectrons = kit.electrons(2);
    const potassium = [0, 1].map(() => kit.ion("K⁺", COLORS.potassium, 0.16));
    const chloride = [0, 1].map(() => kit.ion("Cl⁻", COLORS.chloride, 0.18));
    const toRight = kit.path([
      [0.15, 3.09, 0],
      ...arch.slice(4),
      [1.3, 0.35, 0.3],
    ]);
    const toLeft = kit.path([
      [-0.15, 3.09, 0],
      ...arch.slice(0, 3).reverse(),
      [-1.3, 0.35, 0.3],
    ]);

    kit.label("Zinc anode (−)", [-3.75, 3.1, 0], {
      to: [-2.55, 2.8, 0],
      tone: COLORS.zinc,
    });
    kit.label("Copper cathode (+)", [3.8, 3.1, 0], {
      to: [2.55, 2.8, 0],
      tone: COLORS.copper,
    });
    kit.label("Salt bridge · KCl", [0, 2.35, 0], {
      steps: [0, 4, 5],
      tone: "#E5C76B",
    });
    kit.label("1 M ZnSO₄", [-1.95, -0.2, 1.3], { steps: [0, 1, 5] });
    kit.label("1 M CuSO₄", [1.95, -0.2, 1.3], { steps: [0, 3, 5] });
    kit.label("Electrons →", [-1.6, 4.75, 0], {
      steps: [2, 5],
      tone: COLORS.electron,
    });

    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));
    const blue = new THREE.Color("#2F86E0");
    const pale = new THREE.Color("#A9D2F6");
    let worked = 0;

    return ({ t, dt, step }) => {
      const all = step === 5;
      const oxidising = step >= 1;
      const reducing = step >= 3;
      if (reducing) worked = Math.min(1, worked + dt / 45);
      zinc.scale.x = 1 - 0.55 * worked;
      copper.scale.x = 1 + 0.9 * worked;
      right.liquid.setColor(
        blue.clone().lerp(pale, worked * 0.7),
        0.42 - 0.14 * worked,
      );

      drifting.forEach(({ ion, at }, i) =>
        ion.position.set(
          at[0] + Math.sin(t * 0.7 + i * 2) * 0.07,
          at[1] + Math.cos(t * 0.9 + i) * 0.05,
          at[2],
        ),
      );

      const cycle = wrap(t / 4);
      const zincFace = -2.45 + 0.1 * zinc.scale.x + 0.08;
      zincAtom.visible = oxidising && cycle < 0.3;
      zincAtom.position.set(zincFace, 1.25, 0.2);
      zincIon.visible = oxidising && cycle >= 0.3;
      slide(
        zincIon,
        [zincFace, 1.25, 0.2],
        [-1.55, 1.3, 0.5],
        (cycle - 0.3) / 0.55,
      );
      zincIon.scale.setScalar(1 - smooth(cycle, 0.9, 1));
      zincElectrons.forEach((electron, i) => {
        electron.visible = oxidising && cycle >= 0.3 && cycle < 0.95;
        slide(
          electron,
          [-2.45, 1.15 + i * 0.22, 0.55],
          [-2.45, 2.95 + i * 0.22, 0.55],
          (cycle - 0.3) / 0.6,
        );
      });

      const copperFace = 2.45 - 0.07 * copper.scale.x - 0.08;
      copperIon.visible = reducing && cycle < 0.6;
      slide(copperIon, [1.55, 1.3, 0.5], [copperFace, 1.25, 0.2], cycle / 0.55);
      copperIon.scale.setScalar(smooth(cycle, 0, 0.1));
      copperElectrons.forEach((electron, i) => {
        electron.visible = reducing && cycle < 0.6;
        slide(
          electron,
          [2.45, 2.95 + i * 0.22, 0.55],
          [2.4, 1.15 + i * 0.22, 0.55],
          cycle / 0.55,
        );
      });
      copperAtom.visible = reducing && cycle >= 0.6;
      copperAtom.position.set(
        copperFace + 0.08 * smooth(cycle, 0.6, 1),
        1.25,
        0.2,
      );
      copperAtom.scale.setScalar(1 - 0.5 * smooth(cycle, 0.85, 1));

      kit.travel(flow[0], leftWire, t * 0.16, step >= 2);
      kit.travel(flow[1], rightWire, t * 0.16, step >= 2);
      kit.travel(potassium, toRight, t * 0.11, step === 4 || all);
      kit.travel(chloride, toLeft, t * 0.11, step === 4 || all);
    };
  },
};

export default function DaniellCell({ preview }: { preview?: boolean }) {
  return <Stage lab={lab} preview={preview} />;
}
