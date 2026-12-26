"use client";

import React from "react";
import { num, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import {
  burst,
  comet,
  during,
  NUC,
  nucleus,
  straight,
  swarm,
} from "../../shared/nuclei";
import { crystal } from "../../shared/optics";
import * as THREE from "three";

const Y = 2.1;
/** Speeds after a head-on hit on a proton of mass 1 at rest. */
const after = (m: number) => ({
  own: (m - 1) / (m + 1),
  proton: (2 * m) / (m + 1),
});

const lab: Lab = {
  title: "Chadwick Finds the Neutron",
  badge: "1932",
  night: "ember",
  view: { position: [0.8, 3.8, 9.8], target: [0.1, 1.95, 0] },
  controls: [
    {
      id: "p",
      label: "Rays between the plates",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["beam"],
      display: (value) => (value > 0.5 ? "protons" : "the unknown rays"),
    },
    {
      id: "m",
      label: "Mass of the unknown particle",
      unit: "× proton",
      min: 0.1,
      max: 4,
      step: 0.1,
      initial: 1,
      modes: ["hit"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "beam")
      return [
        ["Charge of the rays", v.p > 0.5 ? "+e" : "none"],
        ["Path between the plates", v.p > 0.5 ? "bent" : "straight"],
      ];
    const { own, proton } = after(v.m);
    return [
      ["Energy given to the proton", `${num((100 * proton ** 2) / v.m, 0)} %`],
      ["Speed left", `${num(own * 100, 0)} %`],
      ["Speed of the proton", `${num(proton * 100, 0)} %`],
    ];
  },
  modes: [
    {
      id: "beam",
      label: "The experiment",
      steps: [
        {
          title: "Alpha particles hit beryllium",
          text: "Alpha particles fly from the source to a thin plate of beryllium. A new kind of radiation comes out at the other side.",
          equation: "⁴₂He + ⁹₄Be → ¹²₆C + ¹₀n",
          set: { p: 0 },
        },
        {
          title: "Is it charged?",
          text: "Compare with protons: the electric plates pull them towards the negative plate.",
          set: { p: 1 },
        },
        {
          title: "No charge at all",
          text: "The unknown rays fly straight on. So they are neutral.",
          set: { p: 0 },
        },
        {
          title: "Heavy enough to hit hard",
          text: "Behind the plates is paraffin wax, which contains much hydrogen. The rays knock fast protons out of it. Light could not do this.",
          set: { p: 0 },
          view: { position: [3.4, 3.1, 6.2], target: [2, 2, 0] },
        },
      ],
      legend: [
        ["#FFB45E", "Alpha particles"],
        [NUC.neutron, "Neutrons"],
        [NUC.proton, "Protons"],
        ["#E9E2C8", "Paraffin wax"],
      ],
      takeaway:
        "The neutron has no charge and nearly the same mass as the proton. James Chadwick, 1932.",
    },
    {
      id: "hit",
      label: "How heavy is it?",
      steps: [
        {
          title: "Equal masses",
          text: "The unknown particle hits a resting proton. If both have the same mass, it stops, and the proton takes over all of its speed. This is what Chadwick measured.",
          equation: "m_n ≈ m_p",
          set: { m: 1 },
        },
        {
          title: "Too light",
          text: "A light particle bounces back, and the proton gets only a part of the energy.",
          set: { m: 0.2 },
        },
        {
          title: "Too heavy",
          text: "A heavy particle flies on behind the proton. It keeps a part of the energy.",
          set: { m: 3 },
        },
      ],
      legend: [
        [NUC.neutron, "Unknown particle"],
        [NUC.proton, "Proton at rest"],
      ],
      takeaway:
        "The conservation of energy and momentum shows the mass: 1.00866 u, almost the same as the proton.",
    },
  ],
  build(kit, mode) {
    if (mode === "hit") {
      const rail = kit.metal("#6F82A3");
      kit.box([7.6, 0.08, 0.7], rail, [0, 1.32, 0]).userData.lift = -1;
      const unknown = kit.ion("?", NUC.neutron, 0.36, undefined, "#1E293B");
      const proton = kit.ion("+", NUC.proton, 0.36);
      const flash = burst(kit, NUC.energy, 1.1);
      const mine = kit.label("", [0, 0.72, 0], {
        parent: unknown,
        tone: NUC.neutron,
      });
      const its = kit.label("", [0, 0.72, 0], {
        parent: proton,
        tone: NUC.proton,
      });
      return ({ t, v }) => {
        const m = Math.max(0.1, v.m);
        const size = Math.cbrt(m);
        const s = wrap(t * 0.2) * 5 - 1.6;
        const { own, proton: fast } = after(m);
        const speed = 2.1;
        const hit = -0.36 * (1 + size);
        const clip = (x: number) => Math.max(-3.7, Math.min(3.7, x));
        unknown.scale.setScalar(size);
        unknown.position.set(
          clip(hit + (s < 0 ? s : s * own) * speed),
          1.36 + 0.36 * size,
          0,
        );
        proton.position.set(clip(Math.max(0, s * fast) * speed), 1.72, 0);
        flash([hit * 0.35 - 0.1, 1.75, 0.2], s > 0 ? s / 0.9 : 0);
        mine(
          s < 0
            ? "?"
            : Math.abs(own) < 0.04
              ? "stops"
              : own < 0
                ? "bounces back"
                : "flies on",
        );
        its(s < 0 ? "at rest" : `${num(fast * 100, 0)} % of the speed`);
      };
    }
    const steel = kit.metal("#6F82A3");
    const box = kit.cylinder(0.5, 0.95, steel, [-3.65, Y, 0]);
    box.rotation.z = Math.PI / 2;
    const mouth = kit.cylinder(0.17, 0.2, kit.metal("#FFB45E"), [-3.1, Y, 0]);
    mouth.rotation.z = Math.PI / 2;
    kit.label("Polonium source", [-3.6, Y + 0.85, 0], { tone: "#FFB45E" });
    const plate = kit.cylinder(0.62, 0.13, kit.metal("#9FC4B8"), [-1.6, Y, 0]);
    plate.rotation.z = Math.PI / 2;
    kit.label("Beryllium", [-1.6, Y - 0.95, 0], { tone: "#9FC4B8" });
    for (const [y, color, sign] of [
      [0.72, "#E5484D", "+"],
      [-0.72, "#3F7BE8", "−"],
    ] as const) {
      kit.box([1.7, 0.09, 1], kit.material(color), [0.15, Y + y, 0]);
      kit.text(sign, 0.5, "#ffffff", [0.15, Y + y * 1.32, 0.3]);
    }
    crystal(kit, new THREE.BoxGeometry(0.55, 1.5, 1.2), [1.95, Y, 0], {
      color: "#E9E2C8",
      edge: "#FFF6D8",
      opacity: 0.45,
      lift: 0.2,
    });
    kit.label("Paraffin wax", [1.95, Y + 1.05, 0], { tone: "#E9E2C8" });
    const atoms = swarm(kit, 18, 0.09);
    for (let i = 0; i < 18; i++) {
      atoms.paint(i, NUC.proton, 0.9);
      atoms.put(
        i,
        1.95 + ((i % 3) - 1) * 0.16,
        Y + (Math.floor(i / 3) - 2.5) * 0.23,
        ((i % 2) - 0.5) * 0.5,
      );
    }
    const counter = kit.cylinder(0.42, 0.7, steel, [3.75, Y, 0]);
    counter.rotation.z = Math.PI / 2;
    kit.label("Detector", [3.75, Y + 0.75, 0]);
    const target = nucleus(kit, 4, 5, { ball: 0.05, at: [-1.48, Y, 0.3] });
    target.group.userData.lift = 1;
    const count = 4;
    const alphas = Array.from({ length: count }, () =>
      comet(kit, "#FFB45E", { ball: 0.12, sign: "α" }),
    );
    const rays = Array.from({ length: count }, () =>
      comet(kit, NUC.neutron, { ball: 0.1 }),
    );
    const charged = Array.from({ length: count }, () =>
      comet(kit, NUC.proton, { ball: 0.1, sign: "+" }),
    );
    const out = Array.from({ length: count }, () =>
      comet(kit, NUC.proton, { ball: 0.09, sign: "+" }),
    );
    const flashes = Array.from({ length: count }, () =>
      burst(kit, NUC.energy, 0.5, 8),
    );
    const word = kit.label("", [0.15, Y + 1.35, 0]);
    return ({ t, v }) => {
      const test = v.p > 0.5;
      for (let i = 0; i < count; i++) {
        const u = wrap(t * 0.16 + i / count) * 3.4;
        const y = Y + ((i % 3) - 1) * 0.16;
        const z = ((i % 2) - 0.5) * 0.24;
        const start: V3 = [-3, y, z];
        alphas[i](straight(start, [-1.62, y, z]), u, !test);
        const fly = straight([-1.5, y, z], [1.9, y, z]);
        rays[i](fly, u - 1, !test);
        flashes[i](
          [1.95, y, z],
          !test ? during(u, 2, 2.01) * (u - 2) * 1.6 : 0,
        );
        out[i](
          straight([2.1, y, z], [3.4, y + (i - 1.5) * 0.12, z * 1.6]),
          (u - 2) * 1.05,
          !test,
        );
        // Protons bend towards the negative plate below.
        charged[i](
          (s) => {
            const x = -1.4 + s * 2.2;
            const inside = Math.max(0, x + 0.7);
            return [x, y - 0.36 * inside * inside, z];
          },
          u * 0.62,
          test,
        );
      }
      word(test ? "Protons are pulled down" : "Not deflected: no charge");
    };
  },
};

export default function FindingTheNeutron() {
  return <Stage lab={lab} />;
}
