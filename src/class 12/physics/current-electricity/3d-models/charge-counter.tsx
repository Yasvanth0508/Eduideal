"use client";

import React from "react";
import * as THREE from "three";
import {
  flow,
  INK,
  num,
  scientific,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const BALL = 1e18; // electrons carried by one ball
const E = 1.6e-19;
const COUNT = 15;

const lab: Lab = {
  title: "The Electron Counting Gate",
  badge: "I = Q / t",
  view: { position: [1.6, 3.4, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 0.1,
      max: 1,
      step: 0.05,
      initial: 0.4,
    },
    {
      id: "t",
      label: "Counting time",
      unit: "s",
      min: 2,
      max: 12,
      step: 1,
      initial: 5,
    },
  ],
  readouts: ({ i, t }) => [
    ["Charge Q = I t", `${num(i * t)} C`],
    ["Electrons n = Q / e", scientific((i * t) / E)],
    ["Balls that pass the gate", num((i * t) / (BALL * E), 1)],
  ],
  modes: [
    {
      id: "count",
      label: "Count the charge",
      steps: [
        {
          title: "Charges on the move",
          text: "Look inside a metal wire. Free electrons drift to the right. One yellow ball stands for 10¹⁸ electrons, because one electron alone is far too small to notice.",
          set: { i: 0.4, t: 5 },
        },
        {
          title: "Put a gate across the wire",
          text: "The gold ring is our counting gate. Current is the charge that crosses it each second.",
          equation: "I = Q / t",
        },
        {
          title: "A stronger current",
          text: "Now 1 ampere flows. Many more balls cross the gate each second. One ampere is one coulomb per second.",
          set: { i: 1 },
        },
        {
          title: "Current points the other way",
          text: "Electrons are negative. By rule, the arrow of the current is drawn the way positive charge would move, so it is opposite to the electrons.",
          set: { i: 0.6 },
        },
        {
          title: "From charge to number",
          text: "Charge comes in packets of e = 1.6 × 10⁻¹⁹ C. Divide the total charge by e to get the number of electrons.",
          equation: "n = Q / e = I t / e",
          set: { i: 0.8, t: 10 },
        },
      ],
      legend: [
        [INK.electron, "10¹⁸ electrons"],
        [INK.ion, "Fixed metal ion"],
        [INK.gold, "Counting gate"],
        [INK.current, "Direction of current"],
      ],
      takeaway:
        "Current is the rate of flow of charge. It has a direction in the wire, but it adds like a number, so it is a scalar.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 9, 2.6);
    const tube = kit.cylinder(
      0.72,
      7.4,
      kit.material("#E7B48F", { opacity: 0.3 }),
      [0, 2.3, 0],
    );
    tube.rotation.z = Math.PI / 2;
    for (const x of [-3.7, 3.7]) {
      const cut = kit.cylinder(0.74, 0.08, kit.metal(INK.copper), [x, 2.3, 0]);
      cut.rotation.z = Math.PI / 2;
    }
    for (let i = 0; i < 14; i++) {
      const row = i % 2;
      const ion = kit.ion("+", INK.ion, 0.15);
      ion.position.set(-3.25 + i * 0.5, row ? 2.72 : 1.88, row ? -0.2 : 0.25);
    }
    const gate = kit.mesh(
      new THREE.TorusGeometry(0.92, 0.07, 10, 40),
      kit.metal(INK.gold),
      [0, 2.3, 0],
    );
    gate.rotation.y = Math.PI / 2;
    const flash = kit.material("#FDE68A", {
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const film = kit.mesh(
      new THREE.CircleGeometry(0.86, 32),
      flash,
      [0, 2.3, 0],
    );
    film.rotation.y = Math.PI / 2;
    const run = flow(
      kit,
      kit.path([
        [-3.6, 2.3, 0.1],
        [-1.8, 2.42, 0.3],
        [0, 2.3, 0.1],
        [1.8, 2.2, 0.3],
        [3.6, 2.32, 0.1],
      ]),
      COUNT,
      () => kit.ion("−", INK.electron, 0.17, undefined, "#713f12"),
    );
    const arrow = vector(kit, INK.current, 0.06);
    arrow([1.5, 3.45, 0], [-1.5, 3.45, 0]);
    kit.label("Direction of current", [0, 3.85, 0], { tone: INK.current });
    kit.label("Electrons drift this way →", [2.95, 3.35, 0], {
      tone: INK.electron,
    });
    kit.label("Counting gate", [-2.6, 1.3, 0.6], {
      to: [-0.1, 1.45, 0.3],
      tone: INK.gold,
      steps: [1, 2, 4],
    });
    const charge = kit.meter([-1.1, 0.98, 0.9]);
    const clock = kit.meter([1.1, 0.98, 0.9]);
    kit.label("Charge crossed", [-1.1, 0.32, 1.1]);
    kit.label("Time", [1.1, 0.32, 1.1]);
    let elapsed = 0;
    let hold = 0;
    return ({ dt, v }) => {
      const perSecond = v.i / (BALL * E);
      run(dt, perSecond / COUNT);
      if (elapsed >= v.t) {
        hold += dt;
        if (hold > 2) elapsed = hold = 0;
      } else elapsed = Math.min(v.t, elapsed + dt);
      charge.set(`${(v.i * elapsed).toFixed(2)} C`);
      clock.set(`${elapsed.toFixed(1)} s`);
      flash.opacity = hold ? 0.55 : 0.28;
    };
  },
};

export default function ChargeCounter() {
  return <Stage lab={lab} />;
}
