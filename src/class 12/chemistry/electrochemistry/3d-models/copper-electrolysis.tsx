"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, noise, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const FARADAY = 96500;
const charge = (v: Record<string, number>) => v.i * v.t * 60;
const copperMass = (v: Record<string, number>) =>
  (63.5 * charge(v)) / (2 * FARADAY);
const MOST = (63.5 * 5 * 3600) / (2 * FARADAY);

export const lab: Lab = {
  title: "Electrolysis of Aqueous CuSO₄",
  badge: "8.2 · 8.4 – 8.6 · DISCHARGE AND FARADAY",
  view: { position: [0.8, 4.2, 11.2], target: [0, 2.5, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 0.5,
      max: 5,
      step: 0.1,
      initial: 2,
    },
    {
      id: "t",
      label: "Time",
      unit: "min",
      min: 0,
      max: 60,
      step: 1,
      initial: 10,
    },
  ],
  readouts: (v) => [
    ["Charge Q = I t", `${charge(v).toFixed(0)} C`],
    ["Electrons Q / F", `${(charge(v) / FARADAY).toFixed(4)} mol`],
    ["Copper w = 63.5 Q / 2F", `${copperMass(v).toFixed(3)} g`],
    ["Oxygen = Q / 4F", `${(charge(v) / (4 * FARADAY)).toFixed(4)} mol`],
  ],
  modes: [
    {
      id: "inert",
      label: "Inert electrodes",
      steps: [
        {
          title: "Four ions, two electrodes",
          text: "The salt gives Cu²⁺ and SO₄²⁻. Water adds a few H⁺ and OH⁻. Two kinds of ion compete at each electrode.",
          equation: "Cu²⁺, H⁺  |  SO₄²⁻, OH⁻",
          set: { i: 2, t: 0 },
        },
        {
          title: "Cathode: copper wins",
          text: "Cu²⁺ has the higher reduction potential, so it takes electrons before H⁺ does. Pink copper coats the rod.",
          equation: "Cu²⁺ + 2e⁻ → Cu",
          set: { i: 2, t: 20 },
          view: { position: [-1.2, 2.5, 5], target: [-0.95, 1.5, 0] },
        },
        {
          title: "Anode: oxygen wins",
          text: "OH⁻ is discharged more easily than SO₄²⁻. Four OH⁻ ions give two water molecules and one O₂ molecule.",
          equation: "4OH⁻ → 2H₂O + O₂ + 4e⁻",
          set: { i: 2, t: 20 },
          view: { position: [1.2, 2.5, 5], target: [0.95, 1.5, 0] },
        },
        {
          title: "Faraday’s first law",
          text: "Mass deposited follows the charge passed. Double the current or double the time and the copper doubles. Try the sliders.",
          equation: "w = z Q = z I t",
          set: { i: 4, t: 30 },
        },
        {
          title: "Long run",
          text: "The blue fades as Cu²⁺ is used up. H⁺ and SO₄²⁻ stay behind, so the solution turns acidic.",
          equation: "2Cu²⁺ + 2H₂O → 2Cu + O₂ + 4H⁺",
          set: { i: 5, t: 60 },
        },
      ],
      legend: [
        [COLORS.copperIon, "Cu²⁺"],
        [COLORS.sulphate, "SO₄²⁻"],
        [COLORS.hydroxide, "OH⁻"],
        [COLORS.hydrogen, "H⁺"],
        [COLORS.oxygen, "O₂"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "The easiest ion to discharge goes first. The calculation assumes every electron does useful work.",
    },
  ],
  build(kit) {
    const beaker = kit.beaker([0, 0, 0], 1.85, 2.6, "#1F78DB", 2.05);
    const graphite = () => kit.material(COLORS.graphite, { roughness: 0.65 });
    kit.cylinder(0.2, 3, graphite(), [-1.05, 1.95, 0]);
    kit.cylinder(0.2, 3, graphite(), [1.05, 1.95, 0]);
    kit.text("−", 0.8, "#60A5FA", [-1.05, 2.95, 0.27]);
    kit.text("+", 0.8, "#F87171", [1.05, 2.95, 0.27]);
    kit.supply([0, 4.3, 0]);
    const toCathode = kit.wire([
      [-0.6, 4.83, 0],
      [-0.6, 5.05, 0],
      [-1.95, 5.05, 0],
      [-1.95, 3.75, 0],
      [-1.05, 3.75, 0],
      [-1.05, 3.4, 0],
    ]);
    const fromAnode = kit.wire([
      [1.05, 3.4, 0],
      [1.05, 3.75, 0],
      [1.95, 3.75, 0],
      [1.95, 5.05, 0],
      [0.6, 5.05, 0],
      [0.6, 4.83, 0],
    ]);
    const flow = [kit.electrons(4), kit.electrons(4)];

    // Copper coat: a smooth sleeve plus fine grains.
    const copper = kit.material("#C56A3D", { roughness: 0.5, metalness: 0.45 });
    const sleeve = kit.cylinder(0.205, 1.55, copper, [-1.05, 1.25, 0]);
    const grainCount = 70;
    const grains = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(0.065, 1),
      copper,
      grainCount,
    );
    grains.frustumCulled = false;
    grains.userData.lift = 0.25;
    kit.root.add(grains);

    const copperIons = [0, 1].map(() =>
      kit.ion("Cu²⁺", COLORS.copperIon, 0.19),
    );
    const copperAtoms = [0, 1].map(() => kit.ion("Cu", COLORS.copper, 0.17));
    const hydroxides = Array.from({ length: 4 }, () =>
      kit.ion("OH⁻", COLORS.hydroxide, 0.16),
    );
    const oxygen = kit.group();
    const red = kit.material(COLORS.oxygen, { clearcoat: 0.6 });
    [-0.11, 0.11].forEach((x) =>
      kit.mesh(new THREE.SphereGeometry(0.16, 16, 12), red, [x, 0, 0], oxygen),
    );
    kit.text("O₂", 0.34, "#ffffff", [0, 0, 0], oxygen).plane.position.z = 0.18;
    const bubbles = kit.bubbles(8, "#FFFFFF", 0.075);
    const waiting = [
      {
        ion: kit.ion("SO₄²⁻", COLORS.sulphate, 0.25),
        at: [0.45, 0.45, 0.85] as V3,
      },
      {
        ion: kit.ion("SO₄²⁻", COLORS.sulphate, 0.25),
        at: [0.05, 1.75, -0.75] as V3,
      },
      {
        ion: kit.ion("H⁺", COLORS.hydrogen, 0.13),
        at: [-0.45, 0.4, 0.8] as V3,
      },
      {
        ion: kit.ion("Cu²⁺", COLORS.copperIon, 0.19),
        at: [0.05, 0.42, -0.6] as V3,
      },
    ];

    kit.label("Cathode (−)", [-2.8, 2.9, 0], { to: [-1.25, 2.7, 0] });
    kit.label("Anode (+)", [2.75, 2.9, 0], { to: [1.25, 2.7, 0] });
    kit.label("Copper deposit", [-2.75, 1.5, 0.4], {
      to: [-1.28, 1.35, 0.1],
      steps: [1, 3, 4],
      tone: COLORS.copper,
    });
    kit.label("Oxygen bubbles", [2.75, 1.7, 0.4], {
      to: [1.45, 1.6, 0.3],
      steps: [2, 3, 4],
      tone: COLORS.oxygen,
    });
    kit.label("CuSO₄(aq)", [2.7, 1.3, 0.5], {
      to: [1.78, 1.3, 0.3],
      steps: [0],
    });

    const matrix = new THREE.Matrix4();
    const turn = new THREE.Quaternion();
    const size = new THREE.Vector3();
    const spot = new THREE.Vector3();
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));
    const blue = new THREE.Color("#1F78DB");
    const faded = new THREE.Color("#B7D8F3");
    const tint = new THREE.Color();
    let travelled = 0;

    return ({ t, dt, v, step }) => {
      const share = copperMass(v) / MOST;
      const on = step > 0 || v.t > 0.5;
      beaker.liquid.setColor(
        tint.copy(blue).lerp(faded, share),
        0.46 - 0.22 * share,
      );
      sleeve.visible = share > 0.003;
      sleeve.userData.lift = 0.3;
      const thick = 1 + 0.75 * share;
      sleeve.scale.set(thick, 1, thick);
      for (let i = 0; i < grainCount; i++) {
        const angle = noise(i, 1) * Math.PI * 2;
        const radius = 0.2 * thick;
        const grown =
          smooth(share * 2.2 - (i / grainCount) * 0.8, 0, 1) *
          (0.6 + noise(i, 3) * 0.8);
        spot.set(
          -1.05 + Math.cos(angle) * radius,
          0.5 + noise(i, 2) * 1.5,
          Math.sin(angle) * radius,
        );
        matrix.compose(spot, turn, size.setScalar(Math.max(0.0001, grown)));
        grains.setMatrixAt(i, matrix);
      }
      grains.instanceMatrix.needsUpdate = true;

      travelled += dt * (0.05 + v.i * 0.035);
      kit.travel(flow[0], toCathode, travelled, on);
      kit.travel(flow[1], fromAnode, travelled, on);
      waiting.forEach(({ ion, at }, i) =>
        ion.position.set(
          at[0] + Math.sin(t * 0.7 + i * 2) * 0.07,
          at[1] + Math.cos(t * 0.9 + i) * 0.05,
          at[2],
        ),
      );

      const u = wrap(travelled * 1.7);
      const reach = 1.05 - 0.2 * thick - 0.16;
      copperIons.forEach((ion, i) => {
        const y = 0.95 + i * 0.5;
        ion.visible = !on || u < 0.55;
        if (on) slide(ion, [-0.05, y, 0.35], [-reach, y, 0.15], u / 0.5);
        else ion.position.set(-0.25 + i * 0.5, y, 0.35);
        ion.scale.setScalar(on ? Math.max(0.01, smooth(u, 0, 0.1)) : 1);
        copperAtoms[i].visible = on && u >= 0.55;
        copperAtoms[i].position.set(-reach - 0.05, y, 0.15);
        copperAtoms[i].scale.setScalar(1 - 0.6 * smooth(u, 0.85, 1));
      });
      hydroxides.forEach((ion, i) => {
        const y = 0.7 + i * 0.32;
        ion.visible = on ? u < 0.55 : i < 1;
        if (on)
          slide(
            ion,
            [0.32 + (i % 2) * 0.12, y, 0.55],
            [0.72, 0.95 + i * 0.2, 0.22],
            u / 0.5,
          );
        else ion.position.set(0.6, 1.35, 0.5);
        ion.scale.setScalar(on ? Math.max(0.01, smooth(u, 0, 0.1)) : 1);
      });
      oxygen.visible = on && u >= 0.55;
      slide(oxygen, [0.72, 1.25, 0.3], [0.8, 2.35, 0.45], (u - 0.57) / 0.4);
      oxygen.scale.setScalar(Math.max(0.01, 1 - smooth(u, 0.92, 1)));
      bubbles(travelled * 3, [1.05, 0.55, 0], 1.55, [0.75, 0.3, 0.75], on, 0.5);
    };
  },
};

export default function CopperElectrolysis() {
  return <Stage lab={lab} about={ABOUT["copper-electrolysis"]} />;
}
