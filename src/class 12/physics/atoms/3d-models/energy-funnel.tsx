"use client";

import React from "react";
import * as THREE from "three";
import { ATOM, nucleus, ring, shine, spark, tail } from "../../shared/atom";
import { clamp, num, signed, Stage, type Lab, type V3 } from "../../shared/lab";
import { dashes } from "../../shared/optics";

/** Scene units for one ångström and for one electronvolt. */
const SIZE = 0.86;
const EV = 0.098;
const ZERO = 3.05;
const depth = (r: number) => ZERO - (14.4 / r) * EV;
const INNER = 0.46;
const OUTER = 3.4;
const X = -1.35;

const lab: Lab = {
  title: "The Energy Funnel",
  badge: "E = K + U",
  night: "space",
  view: { position: [1, 5, 9.9], target: [0.2, 2.2, 0] },
  controls: [
    {
      id: "r",
      label: "Radius of the orbit",
      unit: "Å",
      min: 0.53,
      max: 3,
      step: 0.01,
      initial: 0.53,
      modes: ["funnel"],
    },
    {
      id: "g",
      label: "Energy given to the electron",
      unit: "eV",
      min: 0,
      max: 16,
      step: 0.1,
      initial: 0,
      modes: ["free"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "free")
      return [
        ["Total energy", `${num(-13.6 + v.g, 1)} eV`],
        ["The electron is", v.g < 13.6 ? "bound" : "free"],
        ["Ionisation energy", "13.6 eV"],
      ];
    const E = 7.2 / v.r;
    return [
      ["Kinetic energy K", `+${num(E, 1)} eV`],
      ["Potential energy U", `−${num(2 * E, 1)} eV`],
      ["Total energy E", `−${num(E, 1)} eV`],
      ["U ÷ E", "always 2"],
    ];
  },
  modes: [
    {
      id: "funnel",
      label: "Three energies",
      steps: [
        {
          title: "A funnel around the nucleus",
          text: "The electron runs like a coin in a funnel. Its height in the funnel is its potential energy U. The rim far away is zero, so inside U is negative.",
          set: { r: 1.2 },
        },
        {
          title: "The smallest orbit",
          text: "At 0.53 Å the electron is deep in the funnel and very fast: K = +13.6 eV, U = −27.2 eV. Together E = −13.6 eV.",
          equation: "E = −e² / 8πε₀r",
          set: { r: 0.53 },
        },
        {
          title: "A wide orbit",
          text: "Further out the electron is slower and higher. The total energy rises towards zero.",
          set: { r: 2.12 },
        },
        {
          title: "A fixed rule",
          text: "Compare the bars at any radius. U is always twice as large as E. K is as large as E, but positive.",
          equation: "E = U / 2 = −K",
          set: { r: 0.8 },
        },
      ],
      legend: [
        [ATOM.kinetic, "Kinetic energy K"],
        [ATOM.potential, "Potential energy U"],
        [ATOM.total, "Total energy E"],
        [ATOM.electron, "Electron"],
      ],
      takeaway:
        "The total energy of the electron is negative. So it is bound to the nucleus.",
    },
    {
      id: "free",
      label: "Set it free",
      steps: [
        {
          title: "Trapped",
          text: "In the smallest orbit the electron has E = −13.6 eV. It cannot leave the funnel.",
          set: { g: 0 },
        },
        {
          title: "Give it 10 eV",
          text: "The electron climbs to a wider orbit. But E is still negative, so it stays bound.",
          set: { g: 10 },
        },
        {
          title: "Give it more than 13.6 eV",
          text: "Now E is positive. The electron climbs over the rim and leaves the atom: the atom is ionised.",
          set: { g: 15 },
        },
      ],
      legend: [
        [ATOM.total, "Total energy E"],
        [ATOM.electron, "Electron"],
        ["#FFD75E", "Zero: the rim of the funnel"],
      ],
      takeaway:
        "13.6 eV is needed to take the electron out of a hydrogen atom.",
    },
  ],
  build(kit, mode) {
    const world = kit.group([X, 0, 0]);
    const profile: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const r = INNER * (OUTER / INNER) ** (i / 24);
      profile.push(new THREE.Vector2(r * SIZE, depth(r)));
    }
    const wall = kit.mesh(
      new THREE.LatheGeometry([...profile].reverse(), 40),
      kit.material("#5B7BFF", { opacity: 0.2, side: THREE.DoubleSide }),
      [0, 0, 0],
      world,
    );
    wall.userData.silhouette = true;
    wall.userData.lift = -1;
    wall.renderOrder = 3;
    for (const r of [0.5, 0.62, 0.8, 1.05, 1.45, 2.1, 3.4]) {
      const line = ring(kit, r * SIZE, r > 3 ? "#FFD75E" : "#8FA6FF", {
        parent: world,
        thick: r > 3 ? 0.022 : 0.01,
      });
      line.position.y = depth(r);
    }
    const ribCurve = new THREE.CatmullRomCurve3(
      profile.map((p) => new THREE.Vector3(p.x, p.y, 0)),
    );
    const ribShape = new THREE.TubeGeometry(ribCurve, 36, 0.007, 4);
    for (let i = 0; i < 14; i++)
      kit.mesh(ribShape, shine("#6F86F0", 0.55), [0, 0, 0], world).rotation.y =
        (i / 14) * Math.PI * 2;
    nucleus(kit, 1, 0, 0.14, world, 6).position.y = 0.24;
    kit.label("Nucleus", [0.75, -0.1, 0.6], {
      parent: world,
      to: [0, 0.2, 0],
      tone: ATOM.proton,
    });
    kit.label("Far away: U = 0", [-2.3, ZERO + 0.4, 0], {
      parent: world,
      tone: "#FFD75E",
    });
    const electron = spark(kit, 0.11, world);
    const wake = tail(kit, ATOM.electron, 10, 0.32, world);

    const zero = dashes(kit, "#FFD75E", { count: 30 });
    zero([1.55, ZERO, 0], [4.3, ZERO, 0]);
    const bars = [
      { name: "K", color: ATOM.kinetic, x: 2 },
      { name: "U", color: ATOM.potential, x: 2.85 },
      { name: "E", color: ATOM.total, x: 3.7 },
    ].map(({ name, color, x }) => {
      const set = signed(kit, [x, ZERO, 0], 27.2 * EV, {
        radius: 0.17,
        up: color,
        down: color,
      });
      const holder = kit.group();
      const write = kit.label(name, [0, 0, 0], { parent: holder, tone: color });
      return (energy: number) => {
        set(energy / 27.2);
        const end = ZERO + energy * EV;
        holder.position.set(x, end + (energy < 0 ? -0.26 : 0.26), 0.2);
        write(`${name} = ${energy > 0 ? "+" : "−"}${num(Math.abs(energy), 1)}`);
      };
    });
    kit.label("Energies in eV", [2.85, 4.75, 0]);

    let angle = 0;
    let out = 0;
    let radius = 0.53;
    return ({ dt, v }) => {
      if (mode === "free") {
        const total = -13.6 + v.g;
        const goal = total < -2.2 ? -7.2 / total : 3.35;
        if (v.g >= 13.6) {
          out += dt;
          if (out > 4) {
            out = 0;
            radius = 0.53;
          }
          radius = Math.min(9, radius + dt * (0.35 + radius * 0.9));
        } else {
          out = 0;
          if (radius > 3.4) radius = 0.53;
          radius += (Math.max(0.53, goal) - radius) * Math.min(1, dt * 2.5);
        }
      } else radius = v.r;
      const spin = 2.9 / radius ** 1.5;
      // The real electron is much faster. The ratio of the speeds is true.
      angle += Math.min(9, spin) * dt;
      const place = (back: number): V3 => {
        const r = radius;
        const a = angle - (back * 0.9) / Math.max(0.6, r);
        const y = r < OUTER ? depth(r) : depth(OUTER) + (r - OUTER) * 0.12;
        return [Math.cos(a) * r * SIZE, y + 0.1, -Math.sin(a) * r * SIZE];
      };
      electron.visible = radius < 7;
      electron.position.set(...place(0));
      wake(place, electron.visible);
      const potential = -14.4 / Math.min(radius, 99);
      const total = mode === "free" ? -13.6 + v.g : potential / 2;
      const shownU =
        mode === "free" && v.g < 13.6 && total < -2.2 ? 2 * total : potential;
      bars[0](clamp(total - shownU, 0.05, 27));
      bars[1](clamp(shownU, -27.2, -0.05));
      bars[2](total);
    };
  },
};

export default function EnergyFunnel() {
  return <Stage lab={lab} />;
}
