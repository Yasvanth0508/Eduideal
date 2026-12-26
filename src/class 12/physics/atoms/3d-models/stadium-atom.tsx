"use client";

import React from "react";
import * as THREE from "three";
import { ATOM, inBall, shine, spark, swarm, tail } from "../../shared/atom";
import { clamp, noise, num, Stage, type Lab, type V3 } from "../../shared/lab";

const LONG = 1.38;
const metres = (value: number) =>
  value >= 1000 ? `${num(value / 1000, 1)} km` : `${num(value, 0)} m`;
const lab: Lab = {
  title: "A Pea in a Stadium",
  badge: "Atom : nucleus = 10 000 : 1",
  night: "space",
  view: { position: [0.8, 6.2, 8.4], target: [0, 0.7, 0] },
  controls: [
    {
      id: "d",
      label: "Size of the model nucleus",
      unit: "mm",
      min: 1,
      max: 30,
      step: 1,
      initial: 10,
    },
  ],
  readouts: (v) => [
    ["Model nucleus", `${num(v.d, 0)} mm`],
    ["Model atom would be", metres(v.d * 10)],
    ["Real nucleus", "10^(−14) m"],
    ["Real atom", "10^(−10) m"],
    ["Mass in the nucleus", "more than 99.9 %"],
  ],
  modes: [
    {
      id: "stadium",
      label: "Stadium",
      steps: [
        {
          title: "Make the atom as large as a stadium",
          text: "Imagine an atom that is 100 m wide, like this stadium. The electrons fly around at the highest seats.",
          set: { d: 10 },
        },
        {
          title: "Where is the nucleus?",
          text: "It lies on the centre spot and is only as large as a pea: 1 cm.",
          view: { position: [0.6, 1.35, 3.1], target: [0, 0.25, 0] },
          set: { d: 10 },
        },
        {
          title: "Everything else is empty",
          text: "No walls, no air, nothing between the pea and the electrons. That is why most α-particles fly straight through.",
          view: { position: [2.8, 3.4, 6.4], target: [0, 0.8, 0] },
          set: { d: 10 },
        },
        {
          title: "Small but heavy",
          text: "Almost the whole mass of the stadium-atom is inside the pea. The electrons weigh almost nothing.",
          view: { position: [-0.7, 1.35, 3.1], target: [0, 0.25, 0] },
          set: { d: 10 },
        },
      ],
      legend: [
        [ATOM.proton, "Nucleus"],
        [ATOM.electron, "Electrons"],
        ["#2F9E57", "Empty space"],
      ],
      takeaway:
        "The nucleus is 10 000 to 100 000 times smaller than the atom, but it holds nearly all the mass.",
    },
  ],
  build(kit) {
    const base = kit.group();
    base.scale.set(LONG, 1, 1);
    const soil = kit.mesh(
      new THREE.CylinderGeometry(3.05, 3.05, 0.08, 48),
      kit.material("#25395E"),
      [0, -0.02, 0],
      base,
    );
    soil.userData.lift = -3;
    // Striped lawn.
    const lawn = kit.group([0, 0.04, 0]);
    for (let i = 0; i < 10; i++) {
      const strip = kit.mesh(
        new THREE.PlaneGeometry(0.36, 2.3),
        shine(i % 2 ? "#2F9E57" : "#278A4B"),
        [(i - 4.5) * 0.36, 0, 0],
        lawn,
      );
      strip.rotation.x = -Math.PI / 2;
      strip.userData.lift = -1.6;
    }
    const chalk = shine("#E6F6EA");
    const draw = (size: V3, at: V3) => {
      kit.box(size, chalk, at, lawn).userData.lift = -1.2;
    };
    for (const z of [-1.08, 1.08]) draw([3.4, 0.004, 0.025], [0, 0.01, z]);
    for (const x of [-1.7, 0, 1.7]) draw([0.025, 0.004, 2.16], [x, 0.01, 0]);
    for (const side of [-1, 1]) {
      draw([0.025, 0.004, 1.1], [side * 1.2, 0.01, 0]);
      for (const z of [-0.55, 0.55])
        draw([0.5, 0.004, 0.025], [side * 1.45, 0.01, z]);
      const goal = kit.material("#F8FAFC");
      for (const z of [-0.22, 0.22])
        kit.cylinder(0.014, 0.2, goal, [side * 1.7, 0.12, z], lawn);
      kit.box([0.025, 0.025, 0.46], goal, [side * 1.7, 0.22, 0], lawn);
    }
    const centre = kit.mesh(
      new THREE.TorusGeometry(0.42, 0.012, 5, 48),
      chalk,
      [0, 0.01, 0],
      lawn,
    );
    centre.rotation.x = Math.PI / 2;
    centre.userData.lift = -1.1;
    // Stands: rows of seats that rise towards the outside.
    const steps = 6;
    const profile: THREE.Vector2[] = [];
    for (let i = 0; i < steps; i++) {
      profile.push(new THREE.Vector2(1.92 + i * 0.19, 0.1 + i * 0.2));
      profile.push(new THREE.Vector2(2.11 + i * 0.19, 0.1 + i * 0.2));
    }
    profile.push(new THREE.Vector2(1.92 + steps * 0.19, 1.24));
    profile.push(new THREE.Vector2(1.98 + steps * 0.19, 1.24));
    profile.push(new THREE.Vector2(2 + steps * 0.19, 0));
    // Built in sectors, so a close camera hides only the part behind it.
    const concrete = kit.material("#6D86B5", {
      side: THREE.DoubleSide,
      roughness: 0.6,
    });
    for (let i = 0; i < 11; i++) {
      const sector = kit.mesh(
        new THREE.LatheGeometry(
          profile,
          4,
          (i / 11) * Math.PI * 2,
          (Math.PI * 2) / 11,
        ),
        concrete,
        [0, 0, 0],
        base,
      );
      sector.userData.lift = -0.4;
    }
    // A bright edge on every row keeps the steps readable in any light.
    for (let i = 0; i < steps; i++) {
      const edge = kit.mesh(
        new THREE.TorusGeometry(2.11 + i * 0.19, 0.014, 4, 72),
        shine("#B9CDF2", 0.9),
        [0, 0.11 + i * 0.2, 0],
        base,
      );
      edge.rotation.x = Math.PI / 2;
      edge.userData.lift = -0.35;
    }
    // The crowd.
    const people: V3[] = [];
    for (let row = 0; row < steps; row++)
      for (let i = 0; i < 46; i++) {
        if (noise(i, row) < 0.32) continue;
        const angle = ((i + 0.5 * (row % 2)) / 46) * Math.PI * 2;
        const far = 2.03 + row * 0.19;
        people.push([
          Math.cos(angle) * far * LONG,
          0.19 + row * 0.2,
          Math.sin(angle) * far,
        ]);
      }
    const shirts = ["#F87171", "#FBBF24", "#60A5FA", "#F1F5F9", "#34D399"];
    swarm(kit, people, 0.042, (i) => shirts[Math.floor(noise(i, 9) * 5)]);
    // Floodlights.
    for (const [x, z] of [
      [-3.6, -2.3],
      [3.6, -2.3],
      [-3.6, 2.3],
      [3.6, 2.3],
    ]) {
      kit.cylinder(0.035, 2.7, kit.metal("#94A3B8"), [x, 1.35, z]);
      kit.box([0.5, 0.26, 0.08], kit.material("#E2E8F0"), [x, 2.75, z]);
      const lamp = kit.halo("#EAF2FF", 1.25, [x * 0.99, 2.75, z * 0.97]);
      lamp.material.opacity = 0.65;
    }
    const pea = kit.mesh(
      new THREE.SphereGeometry(0.05, 24, 16),
      kit.material(ATOM.proton, { clearcoat: 1 }),
      [0, 0.12, 0],
    );
    pea.userData.lift = 0.6;
    const glow = kit.halo(ATOM.proton, 0.6, [0, 0.12, 0]);
    glow.material.opacity = 0.55;
    kit.label("Nucleus: a pea", [0, 0.72, 0], {
      to: [0, 0.18, 0],
      tone: ATOM.proton,
    });
    kit.label("Electron", [2.7, 3.05, 0], {
      tone: ATOM.electron,
      steps: [0],
    });
    kit.label("Electron", [-1.1, 2.35, 0], {
      tone: ATOM.electron,
      steps: [2],
    });
    const flyers = Array.from({ length: 6 }, (_, i) => ({
      item: spark(kit, 0.07),
      trail: tail(kit, ATOM.electron, 7, 0.24),
      tilt: inBall(i, 6)[1] * 0.42,
      pace: 0.55 + 0.25 * noise(i, 3),
      start: i * 1.05,
    }));
    const where = (tilt: number, angle: number): V3 => [
      Math.cos(angle) * 3.05 * LONG * 0.93,
      1.75 + Math.sin(angle * 1 + tilt * 5) * (0.35 + Math.abs(tilt)),
      Math.sin(angle) * 2.95,
    ];
    return ({ t, v }) => {
      pea.scale.setScalar(clamp(v.d / 10, 0.35, 2.6));
      pea.position.y = 0.05 + 0.05 * clamp(v.d / 10, 0.35, 2.6);
      glow.position.y = pea.position.y;
      glow.scale.setScalar(0.5 + 0.14 * Math.sin(t * 4) + v.d * 0.012);
      flyers.forEach(({ item, trail, tilt, pace, start }) => {
        const angle = start + t * pace;
        item.position.set(...where(tilt, angle));
        trail((back) => where(tilt, angle - back * 0.42));
      });
    };
  },
};

export default function StadiumAtom() {
  return <Stage lab={lab} />;
}
