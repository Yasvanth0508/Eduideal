"use client";

import React from "react";
import * as THREE from "three";
import { smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import { CH, directions, drift, stand, wand } from "../../shared/charges";

const MOST = 9;
const R = 0.78;
const Y = 2.35;

const lab: Lab = {
  title: "Charge Without Touching",
  badge: "Induction and conduction",
  night: "storm",
  view: { position: [0.2, 3.5, 8.9], target: [-0.1, 2.05, 0] },
  modes: [
    {
      id: "induction",
      label: "Induction",
      view: { position: [-0.3, 3.5, 9.6], target: [-0.6, 2.05, 0] },
      steps: [
        {
          title: "Two neutral spheres",
          text: "Two metal spheres touch each other on insulating stands. Positive and negative charges are mixed evenly.",
        },
        {
          title: "A positive rod comes near",
          text: "It does not touch. The free electrons are pulled to the left sphere. The right sphere is left with too few electrons.",
        },
        {
          title: "Separate the spheres",
          text: "The rod stays where it is. Now the electrons cannot go back.",
        },
        {
          title: "Take the rod away",
          text: "The charge on each sphere spreads evenly. The left sphere is negative and the right one is positive. The rod has lost nothing.",
          equation: "q(left) + q(right) = 0",
        },
      ],
      legend: [
        [CH.plus, "Positive charge"],
        [CH.electron, "Electron"],
      ],
      takeaway:
        "Induction: no touching. The near sphere gets the opposite sign to the rod.",
    },
    {
      id: "conduction",
      label: "Conduction",
      steps: [
        {
          title: "A neutral sphere",
          text: "The sphere has as many electrons as positive charges. The rod is positive: it has too few electrons.",
        },
        {
          title: "Touch",
          text: "Now electrons can cross. They flow from the sphere to the rod.",
        },
        {
          title: "Take the rod away",
          text: "The sphere has lost electrons, so it is positive too. The charge spreads evenly over its surface.",
        },
      ],
      legend: [
        [CH.plus, "Positive charge"],
        [CH.electron, "Electron"],
      ],
      takeaway:
        "Conduction: touching. The sphere gets the same sign as the rod.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 2.6);
    const two = mode === "induction";
    const metal = kit.material("#C9D6E6", { opacity: 0.4 });
    const spheres = (two ? [0, 1] : [0]).map(() => {
      const group = kit.group([0, 0, 0]);
      const skin = kit.mesh(
        new THREE.SphereGeometry(R, 34, 24),
        metal,
        [0, Y, 0],
        group,
      );
      skin.userData.silhouette = true;
      skin.userData.lift = -0.3;
      const shine = kit.mesh(
        new THREE.TorusGeometry(R, 0.018, 6, 60),
        new THREE.MeshBasicMaterial({ color: "#EAF4FF" }),
        [0, Y, 0],
        group,
      );
      shine.userData.lift = -0.2;
      stand(kit, [0, 0, 0], Y - R, group);
      return group;
    });
    const rod = kit.group([-6, Y, 0]);
    wand(kit, 2, 0.24, kit.material("#A9DCFF", { opacity: 0.5 }), rod);
    const marks = drift(kit, 8, 0.1, CH.plus);
    const plusses = drift(kit, MOST * 2, 0.095, CH.plus, [0, Y, 0]);
    const golds = drift(kit, MOST * 2, 0.085, CH.electron, [0, Y, 0]);
    const names = spheres.map((group) =>
      kit.label("", [0, Y + R + 0.36, 0], { parent: group }),
    );
    kit.label("Positive rod", [-0.1, 0.62, 0], { parent: rod, tone: CH.plus });
    const spots = directions(MOST);
    /** A cap of places on one side of a sphere. */
    const cap = (i: number, side: number): V3 => {
      const a = ((i % 5) - 2) * 0.42;
      const b = (Math.floor(i / 5) - 0.5) * 0.62;
      return [
        side * R * 0.94 * Math.cos(a) * Math.cos(b),
        R * 0.94 * Math.sin(a),
        R * 0.94 * Math.sin(b) * Math.cos(a) + 0.12,
      ];
    };
    const even = (i: number): V3 => {
      const [x, y, z] = spots[i];
      return [x * R * 0.96, y * R * 0.96, z * R * 0.96];
    };
    const inside = (i: number, shift: number): V3 => {
      const [x, y, z] = spots[i];
      return [x * R * 0.62 + shift, y * R * 0.62 - shift, z * R * 0.62];
    };
    const gap = [0, 0];
    let place = -6;
    return ({ dt, t, step }) => {
      const s = Math.min(1, (dt || 0.016) * 3.2);
      if (two) {
        const apart = step > 1 ? 1.75 : R + 0.01;
        gap[0] += (-apart - gap[0]) * s;
        gap[1] += (apart - gap[1]) * s;
        if (!gap[0]) [gap[0], gap[1]] = [-R, R];
      } else gap[0] = 0.55;
      spheres.forEach((group, i) => (group.position.x = gap[i]));
      const left = gap[0] - R;
      const goal = two
        ? step === 1 || step === 2
          ? left - 1.62
          : -7.6
        : step === 1
          ? left - 1.24
          : step === 0
            ? left - 2
            : -7.6;
      place += (goal - place) * s;
      rod.position.x = place;
      const lost = !two && step >= 1;
      for (let i = 0; i < 8; i++)
        marks.move(
          i,
          [place + 0.9 - (i % 4) * 0.42, Y + (i < 4 ? 0.12 : -0.12), 0.24],
          1,
        );
      const near = step === 1 || step === 2;
      const flick = (i: number) => 0.015 * Math.sin(t * 8 + i * 1.7);
      for (let i = 0; i < MOST * 2; i++) {
        const home = two ? Math.floor(i / MOST) : 0;
        const k = i % MOST;
        const at = (sphere: number, [x, y, z]: V3): V3 => [
          gap[sphere] + x,
          Y + y + flick(i),
          z,
        ];
        if (!two && i >= MOST) {
          plusses.move(i, [0, -9, 0], 1, 0);
          golds.move(i, [0, -9, 0], 1, 0);
          continue;
        }
        if (two) {
          // Pairs in the neutral spheres; afterwards only the extra charge.
          const mixed = step === 0;
          plusses.move(
            i,
            mixed ? at(home, inside(k, 0)) : at(1, near ? cap(k, 1) : even(k)),
            s,
            mixed || home === 1 ? 1 : 0,
          );
          golds.move(
            i,
            mixed
              ? at(home, inside(k, 0.13))
              : at(0, near ? cap(k, -1) : even(k)),
            s,
            mixed || home === 0 ? 1 : 0,
          );
        } else {
          const out = lost && k < 6;
          plusses.move(
            i,
            at(0, lost ? even(k) : inside(k, 0)),
            s,
            !lost || k < 6 ? 1 : 0.001,
          );
          golds.move(
            i,
            out
              ? [
                  place + 0.77 - (k % 3) * 0.42,
                  Y + (k < 3 ? 0.02 : -0.24),
                  0.34,
                ]
              : at(0, inside(k, 0.13)),
            s * smooth(k < 6 ? 1 : 0.8, 0, 1) * 0.8,
            lost && k >= 6 ? 0.001 : 1,
          );
        }
      }
      if (two) {
        names[0](step === 0 ? "neutral" : "too many electrons: −");
        names[1](step === 0 ? "neutral" : "too few electrons: +");
      } else names[0](lost ? "positive" : "neutral");
    };
  },
};

export default function ChargeByInduction() {
  return <Stage lab={lab} />;
}
