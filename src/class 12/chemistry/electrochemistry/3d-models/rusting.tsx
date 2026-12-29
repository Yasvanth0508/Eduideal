"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, noise, smooth, wrap, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const TOP = 1.7;
const dropView = {
  position: [0.6, 2.9, 6.2] as V3,
  target: [0.25, 1.75, 0] as V3,
};

export const lab: Lab = {
  title: "Rusting and Zinc Protection",
  badge: "10.2 – 10.4 · CORROSION CELL",
  view: { position: [1.4, 3.7, 9.4], target: [0, 1.65, 0] },
  controls: [
    {
      id: "age",
      label: "Time exposed",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 10,
    },
  ],
  readouts: (v, mode) =>
    mode === "bare"
      ? [
          [
            "Iron",
            v.age > 60
              ? "Deep pit"
              : v.age > 25
                ? "Pit forming"
                : "Surface attack",
          ],
          [
            "Rust",
            v.age > 60
              ? "Thick, flaking"
              : v.age > 25
                ? "Spreading"
                : "First traces",
          ],
        ]
      : [
          ["Iron", "Protected"],
          ["Zinc", v.age > 60 ? "Clearly thinner" : "Slowly used up"],
        ],
  modes: [
    {
      id: "bare",
      label: "Bare iron",
      steps: [
        {
          title: "A drop of water on iron",
          text: "This is a slice through an iron plate with a drop on top. The drop, the metal and dissolved gases make a tiny galvanic cell.",
          set: { age: 5 },
        },
        {
          title: "Anode: under the middle of the drop",
          text: "Little oxygen reaches the centre. Iron atoms there lose electrons and dissolve, which starts a pit.",
          equation: "Fe → Fe²⁺ + 2e⁻",
          set: { age: 25 },
          view: dropView,
        },
        {
          title: "Electrons move through the metal",
          text: "No wire is needed. The iron itself carries the electrons towards the edge of the drop.",
          set: { age: 35 },
          view: dropView,
        },
        {
          title: "Cathode: at the edge of the drop",
          text: "Oxygen from the air dissolves most easily at the thin edge. It takes the electrons and H⁺ to form water.",
          equation: "O₂ + 4H⁺ + 4e⁻ → 2H₂O",
          set: { age: 45 },
          view: dropView,
        },
        {
          title: "Rust appears",
          text: "Fe²⁺ drifts outward, meets more oxygen and is oxidised to hydrated iron(III) oxide. Rust forms away from the pit where iron was lost.",
          equation: "Fe₂O₃ · xH₂O",
          set: { age: 90 },
        },
      ],
      legend: [
        ["#6B7685", "Iron"],
        ["#E0833A", "Fe²⁺"],
        [COLORS.oxygen, "O₂"],
        [COLORS.hydrogen, "H⁺"],
        ["#3FA7E8", "H₂O"],
        ["#A8441C", "Rust"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Rusting needs iron, oxygen and water. Dissolved salt speeds it up by carrying charge better.",
    },
    {
      id: "zinc",
      label: "Galvanised iron",
      steps: [
        {
          title: "Zinc coat with a scratch",
          text: "The iron is coated with zinc. A scratch exposes the iron, and a drop of water covers both metals.",
          set: { age: 5 },
        },
        {
          title: "Zinc goes first",
          text: "Zinc has the lower reduction potential (−0.76 V against −0.44 V), so zinc dissolves and the iron does not.",
          equation: "Zn → Zn²⁺ + 2e⁻",
          set: { age: 45 },
          view: dropView,
        },
        {
          title: "Iron becomes the cathode",
          text: "Electrons from the zinc flow into the iron. Oxygen takes them there, so the iron is held as metal even where it is scratched.",
          equation: "O₂ + 4H⁺ + 4e⁻ → 2H₂O",
          set: { age: 90 },
        },
      ],
      legend: [
        ["#6B7685", "Iron"],
        ["#B9C6D3", "Zinc coat"],
        [COLORS.zincIon, "Zn²⁺"],
        [COLORS.oxygen, "O₂"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Sacrificial protection works even when the coat is scratched. Paint protects only while it is unbroken.",
    },
  ],
  build(kit, mode) {
    const bare = mode === "bare";
    // The front face is the cut, so the pit and electrons can be seen.
    kit.shadow(0, -0.85, 8.6, 3.4);
    const iron = kit.metal("#7C8796", 0.5);
    const pitShape = (depth: number) => {
      const shape = new THREE.Shape();
      shape.moveTo(-3.1, 0);
      shape.lineTo(3.1, 0);
      shape.lineTo(3.1, TOP);
      for (let i = 0; i <= 24; i++) {
        const x = 0.75 - (i / 24) * 1.5;
        shape.lineTo(
          x,
          TOP - depth * Math.cos((x / 0.75) * (Math.PI / 2)) ** 1.5,
        );
      }
      shape.lineTo(-3.1, TOP);
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, {
        depth: 1.7,
        bevelEnabled: false,
      });
    };
    const plate = kit.mesh(pitShape(0.001), iron, [0, 0, -1.7]);
    let shownDepth = 0;

    // Half drop, sliced by the same plane.
    const water = kit.mesh(
      new THREE.SphereGeometry(1.75, 32, 14, Math.PI, Math.PI, 0, Math.PI / 2),
      kit.material("#6DBBF2", {
        opacity: 0.34,
        roughness: 0.04,
        side: THREE.DoubleSide,
      }),
      [0, TOP, 0],
    );
    water.scale.set(1.12, 0.72, 0.9);
    water.renderOrder = 3;
    const face = new THREE.Shape();
    face.absellipse(0, 0, 1.96, 1.26, 0, Math.PI, false, 0);
    const slice = kit.mesh(
      new THREE.ShapeGeometry(face, 28),
      kit.material("#8CCBF6", { opacity: 0.22 }),
      [0, TOP, -0.005],
    );
    slice.renderOrder = 2;

    // Water also fills the pit, cut to the same curve.
    const poolShape = (depth: number) => {
      const shape = new THREE.Shape();
      shape.moveTo(-0.75, TOP);
      for (let i = 0; i <= 18; i++) {
        const x = -0.75 + (i / 18) * 1.5;
        shape.lineTo(
          x,
          TOP - depth * Math.cos((x / 0.75) * (Math.PI / 2)) ** 1.5,
        );
      }
      shape.closePath();
      return new THREE.ShapeGeometry(shape, 1);
    };
    const pool = kit.mesh(
      poolShape(0.001),
      kit.material("#5FB2EE", { opacity: 0.55 }),
      [0, 0, -0.01],
    );
    pool.visible = bare;

    // Zinc coat on both sides of the scratch.
    const coats = bare
      ? []
      : [-1, 1].map((side) =>
          kit.box(
            [2.45, 0.2, 1.7],
            kit.material("#DCE6EF", { metalness: 0.45, roughness: 0.3 }),
            [side * 1.87, TOP + 0.1, -0.85],
          ),
        );

    // Rust grows outside the pit, towards the edge of the drop.
    const flakes = 110;
    const rust = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(0.12),
      kit.material("#ffffff", { roughness: 0.95 }),
      flakes,
    );
    const shades = ["#A5521F", "#C06A2B", "#8A4218", "#CF8440"].map(
      (c) => new THREE.Color(c),
    );
    for (let i = 0; i < flakes; i++)
      rust.setColorAt(i, shades[i % shades.length]);
    rust.frustumCulled = false;
    rust.visible = bare;
    rust.userData.lift = 1;
    kit.root.add(rust);

    const metalName = bare ? "Fe" : "Zn";
    const atoms = [-1, 1].map(() =>
      kit.ion(
        metalName,
        bare ? "#8B96A5" : "#C2CEDA",
        0.16,
        undefined,
        bare ? "#ffffff" : "#1f2937",
      ),
    );
    const ions = [-1, 1].map(() =>
      kit.ion(`${metalName}²⁺`, bare ? "#E0833A" : COLORS.zincIon, 0.17),
    );
    const electrons = kit.electrons(4);
    const oxygen = kit.group();
    const red = kit.material(COLORS.oxygen, { clearcoat: 0.6 });
    [-0.1, 0.1].forEach((x) =>
      kit.mesh(new THREE.SphereGeometry(0.14, 16, 12), red, [x, 0, 0], oxygen),
    );
    kit.text("O₂", 0.3, "#ffffff", [0, 0, 0], oxygen).plane.position.z = 0.16;
    const protons = Array.from({ length: 4 }, () =>
      kit.ion("H⁺", COLORS.hydrogen, 0.11),
    );
    const products = [0, 1].map(() => kit.ion("H₂O", "#3FA7E8", 0.15));

    kit.label("Water drop", [-2.3, 3.2, 0], {
      to: [-1.05, 2.72, -0.1],
      steps: [0, 4],
    });
    kit.label("Iron", [-2.55, 0.5, 0.05]);
    if (bare) {
      kit.label("Anode", [0, 1.05, 0.05], {
        steps: [1, 2, 3],
        tone: "#E0833A",
      });
      kit.label("Cathode", [2.35, 1.4, 0.05], {
        steps: [2, 3],
        tone: COLORS.brand,
      });
      kit.label("Rust", [2.75, 2.6, 0], {
        to: [1.75, 1.95, -0.1],
        steps: [4],
        tone: "#A8441C",
      });
      kit.label("Pit", [0, 0.8, 0.05], { steps: [4] });
    } else {
      kit.label("Zinc coat", [2.95, 2.55, 0], {
        to: [2.4, 1.92, 0],
        tone: "#B9C6D3",
      });
      kit.label("Zinc · anode", [-1.65, 1.35, 0.05], {
        steps: [1, 2],
        tone: "#B9C6D3",
      });
      kit.label("Iron · cathode", [0.1, 1.05, 0.05], {
        steps: [1, 2],
        tone: COLORS.brand,
      });
    }

    const matrix = new THREE.Matrix4();
    const turn = new THREE.Quaternion();
    const axis = new THREE.Vector3(0.5, 0.7, 0.5).normalize();
    const size = new THREE.Vector3();
    const spot = new THREE.Vector3();
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));

    return ({ t, v, step }) => {
      const age = v.age / 100;
      if (bare) {
        const depth = 0.04 + 0.5 * age;
        if (Math.abs(depth - shownDepth) > 0.012) {
          plate.geometry.dispose();
          plate.geometry = pitShape(depth);
          pool.geometry.dispose();
          pool.geometry = poolShape(depth);
          shownDepth = depth;
        }
        for (let i = 0; i < flakes; i++) {
          const side = i % 2 ? 1 : -1;
          const spread = 0.95 + noise(i, 1) * 1.05;
          const grown =
            smooth(age * 1.5 - 0.15 - (i / flakes) * 0.4, 0, 1) *
            (0.55 + noise(i, 3) * 0.8);
          spot.set(
            side * spread,
            TOP + 0.02 + noise(i, 5) * 0.09 * age,
            -0.05 - noise(i, 2) * 1.5,
          );
          turn.setFromAxisAngle(axis, i * 2.1);
          size.setScalar(Math.max(0.0001, grown)).y *= 0.6;
          matrix.compose(spot, turn, size);
          rust.setMatrixAt(i, matrix);
        }
        rust.instanceMatrix.needsUpdate = true;
      } else {
        coats.forEach((coat, i) => {
          const thin = i === 0 ? 1 - 0.6 * age : 1 - 0.12 * age;
          coat.userData.lift = 0.9;
          coat.scale.y = thin;
          coat.position.y = TOP + 0.1 * thin;
        });
      }

      const u = wrap(t / 5);
      const dissolving = step >= 1;
      const conducting = bare ? step >= 2 : step >= 1;
      const reducing = bare ? step >= 3 : step >= 2;
      const pit = TOP - (bare ? shownDepth : 0);
      const homes: V3[] = bare
        ? [
            [-0.2, pit + 0.12, 0.08],
            [0.2, pit + 0.12, 0.08],
          ]
        : [
            [-1.05, TOP + 0.16, 0.08],
            [-1.4, TOP + 0.16, 0.08],
          ];
      const exits: V3[] = bare
        ? [
            [-0.95, 2.25, 0.08],
            [0.6, 2.45, 0.08],
          ]
        : [
            [-0.6, 2.4, 0.08],
            [-1.15, 2.4, 0.08],
          ];
      atoms.forEach((atom, i) => {
        atom.visible = dissolving && u < 0.25;
        atom.position.set(...homes[i]);
        ions[i].visible = dissolving && u >= 0.25;
        slide(ions[i], homes[i], exits[i], (u - 0.25) / 0.5);
        ions[i].scale.setScalar(Math.max(0.01, 1 - smooth(u, 0.9, 1)));
      });

      // Two metal atoms supply the four electrons one O₂ needs.
      const start = bare ? 0.1 : -1.2;
      const finish = bare ? 1.6 : 0.15;
      electrons.forEach((electron, i) => {
        const delay = i * 0.05;
        electron.visible = conducting && u > 0.25 + delay && u < 0.72;
        slide(
          electron,
          [start, (bare ? pit : TOP) - 0.2, 0.08],
          [finish + (i - 1.5) * 0.14, TOP - 0.14, 0.08],
          (u - 0.25 - delay) / 0.38,
        );
      });
      const edge: V3 = [finish, TOP + (bare ? 0.22 : 0.3), 0.08];
      oxygen.visible = reducing && u < 0.72;
      slide(oxygen, [finish + 0.9, 3.6, 0.08], edge, u / 0.55);
      protons.forEach((proton, i) => {
        proton.visible = reducing && u < 0.72;
        slide(
          proton,
          [
            finish - 0.75 + (i % 2) * 0.28,
            2.05 + Math.floor(i / 2) * 0.27,
            0.12,
          ],
          [edge[0] - 0.22 + i * 0.14, edge[1] + 0.2, 0.14],
          (u - 0.3) / 0.38,
        );
        proton.scale.setScalar(Math.max(0.01, smooth(u, 0.02, 0.15)));
      });
      products.forEach((molecule, i) => {
        molecule.visible = reducing && u >= 0.72;
        slide(
          molecule,
          edge,
          [edge[0] - 0.3 - i * 0.4, 2.2 + i * 0.1, 0.12],
          (u - 0.73) / 0.2,
        );
        molecule.scale.setScalar(Math.max(0.01, 1 - smooth(u, 0.95, 1)));
      });
    };
  },
};

export default function Rusting() {
  return <Stage lab={lab} about={ABOUT["rusting"]} />;
}
