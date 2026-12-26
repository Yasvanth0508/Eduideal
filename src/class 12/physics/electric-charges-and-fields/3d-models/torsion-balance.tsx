"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, type Lab } from "../../shared/lab";
import { CH, charged } from "../../shared/charges";
import { string } from "../../shared/waves";

const ARM = 1.45;
const Y = 1.35;
/** Twist of the wire that belongs to a distance and a share of the charge. */
const twist = (share: number, gap: number) => (32 * share) / (gap * gap);

const lab: Lab = {
  title: "Coulomb's Torsion Balance",
  badge: "How the law was found, 1785",
  night: "storm",
  view: { position: [1.3, 4.5, 8.6], target: [0.1, 1.85, 0] },
  controls: [
    {
      id: "h",
      label: "Charge shared with an equal ball",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      display: (value) =>
        ["not shared: q", "once: q/2", "twice: q/4"][Math.round(value)],
    },
    {
      id: "g",
      label: "Distance of the balls",
      min: 1,
      max: 2,
      step: 0.1,
      initial: 1,
      display: (value) => `${num(value, 1)} × d`,
    },
  ],
  readouts: (v) => [
    ["Charge of the fixed ball", ["q", "q/2", "q/4"][Math.round(v.h)]],
    ["Twist of the wire", `${num(twist(0.5 ** v.h, v.g), 0)}°`],
    ["Force", `${num(0.5 ** v.h / v.g ** 2, 2)} × F₀`],
  ],
  modes: [
    {
      id: "measure",
      label: "Measure the force",
      steps: [
        {
          title: "A very light balance",
          text: "A stick hangs on a thin silver wire. The ball at its end is charged. A second ball with the same charge pushes it away and twists the wire.",
          set: { h: 0, g: 1 },
        },
        {
          title: "Read the twist",
          text: "The dial on top shows how far the wire must be twisted to hold the balls at the distance d. The twist is proportional to the force.",
          equation: "32° ↔ F₀",
          set: { h: 0, g: 1 },
        },
        {
          title: "Half the charge",
          text: "Coulomb touched the fixed ball with an equal neutral ball. The charge was shared, so q/2 was left. The twist fell to one half.",
          equation: "q/2: 16°",
          set: { h: 1, g: 1 },
        },
        {
          title: "Double the distance",
          text: "With the full charge at the distance 2d, the twist is only one fourth. This is the inverse square law.",
          equation: "2d: 8° = 32° / 4",
          set: { h: 0, g: 2 },
        },
      ],
      legend: [
        [CH.plus, "Charged balls"],
        [CH.force, "Twist of the wire"],
        ["#C9D6E6", "Silver wire"],
      ],
      takeaway: "Half the charge: half the force. Double distance: one fourth.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 5.4, 5);
    const glass = kit.material("#BFE4FF", { opacity: 0.13 });
    const jar = kit.mesh(
      new THREE.CylinderGeometry(2.05, 2.05, 2.5, 44, 1, true),
      glass,
      [0, 1.35, 0],
    );
    jar.userData.lift = 3;
    jar.userData.silhouette = true;
    const brass = kit.metal("#D9B45B");
    for (const y of [0.1, 2.6]) {
      const ring = kit.mesh(new THREE.TorusGeometry(2.05, 0.05, 8, 60), brass, [
        0,
        y,
        0,
      ]);
      ring.rotation.x = Math.PI / 2;
    }
    kit.cylinder(
      2.05,
      0.06,
      kit.material("#24384C"),
      [0, 0.05, 0],
    ).userData.lift = -3;
    const lid = kit.cylinder(2.04, 0.04, glass, [0, 2.6, 0]);
    lid.userData.lift = 2;
    const tube = kit.cylinder(0.17, 1.2, glass, [0, 3.2, 0]);
    tube.userData.lift = 2;
    // Marks on the wall of the jar.
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      kit.box([0.02, i % 3 ? 0.1 : 0.2, 0.02], kit.material("#EAF4FF"), [
        Math.sin(a) * 2.05,
        Y,
        Math.cos(a) * 2.05,
      ]);
    }
    const dial = kit.cylinder(0.62, 0.07, brass, [0, 3.85, 0]);
    dial.userData.lift = 0.2;
    const pointer = kit.group([0, 3.92, 0]);
    kit.box([0.06, 0.05, 0.62], kit.material(CH.force), [0, 0, 0.3], pointer);
    kit.cylinder(0.09, 0.16, brass, [0, 0.05, 0], pointer);
    const wire = string(kit, "#DCE7F2", 0.013);
    const marks = string(kit, CH.force, 0.035);
    const beam = kit.group([0, Y, 0]);
    const stick = kit.cylinder(
      0.03,
      ARM * 2,
      kit.material("#C98A4B"),
      [0, 0, 0],
      beam,
    );
    stick.rotation.z = Math.PI / 2;
    const mobile = charged(kit, 0.24, beam);
    mobile.group.position.set(ARM, 0, 0);
    kit.cylinder(
      0.16,
      0.05,
      kit.metal("#94A3B8"),
      [-ARM, 0, 0],
      beam,
    ).rotation.z = Math.PI / 2;
    const fixed = charged(kit, 0.24);
    fixed.group.position.set(ARM, Y, 0);
    kit.cylinder(0.025, 1.5, kit.material("#BFE4FF", { opacity: 0.7 }), [
      ARM,
      Y + 0.95,
      0,
    ]);
    const spare = charged(kit, 0.24);
    const word = kit.label("", [1.35, 4.05, 0], { tone: CH.force });
    kit.label("Silver wire", [-0.95, 3.35, 0], { to: [-0.03, 3.1, 0] });
    kit.label("Fixed ball", [2.75, 2.15, 0], { to: [ARM + 0.2, Y + 0.1, 0] });
    let place = 0.6;
    let speed = 0;
    let turned = 0;
    let shared = 0;
    let old = 0;
    let time = 9;
    return ({ dt, t, v }) => {
      const step = Math.min(0.04, dt || 0.016);
      const h = Math.round(v.h);
      if (h !== old) {
        old = h;
        time = 0;
      }
      time += step;
      if (time > 0.9) shared = h;
      const share = 0.5 ** shared;
      // Angle of the stick that gives the wanted distance.
      const goal = 2 * Math.asin(clamp((v.g * 0.72) / (2 * ARM)));
      speed += ((goal - place) * 14 - speed * 2.4) * step;
      place += speed * step;
      beam.rotation.y = -place + 0.012 * Math.sin(t * 2);
      mobile.set(3);
      fixed.set(3 * share + 0.2);
      const angle = twist(0.5 ** h, v.g);
      turned += ((angle * Math.PI) / 180 - turned) * Math.min(1, step * 3);
      pointer.rotation.y = -turned;
      wire.draw(
        Array.from({ length: 40 }, (_, i) => {
          const u = i / 39;
          const a = u * turned * 14;
          return [0.022 * Math.cos(a), Y + u * (3.85 - Y), 0.022 * Math.sin(a)];
        }),
      );
      marks.draw(
        Array.from({ length: 16 }, (_, i) => {
          const a = (i / 15) * turned;
          return [-Math.sin(a) * 0.78, 3.88, Math.cos(a) * 0.78];
        }),
      );
      word(`Twist ${num((turned * 180) / Math.PI, 0)}°`);
      // The neutral ball comes, touches and takes half of the charge away.
      const u = clamp(time / 1.8);
      spare.group.visible = time < 1.8 && h > 0;
      spare.group.position.set(ARM + 0.48 + 1.6 * Math.abs(1 - 2 * u), Y, 0.1);
      spare.set(u > 0.5 ? 3 * share : 0);
    };
  },
};

export default function TorsionBalance() {
  return <Stage lab={lab} />;
}
