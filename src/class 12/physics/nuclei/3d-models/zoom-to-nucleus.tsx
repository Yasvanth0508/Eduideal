"use client";

import React from "react";
import * as THREE from "three";
import { clamp, scientific, smooth, Stage, type Lab } from "../../shared/lab";
import { depthLight, mix, NUC, pack, swarm } from "../../shared/nuclei";
import { crystal } from "../../shared/optics";

/** Real radii in metres of the electron shells of gold, from outside to inside. */
const SHELLS: [radius: number, electrons: number][] = [
  [1.4e-10, 1],
  [6.2e-11, 18],
  [2.4e-11, 32],
  [9e-12, 18],
  [2.8e-12, 8],
  [6.7e-13, 2],
];
const NUCLEUS = 7e-15;
/** Picture units per metre. The zoom covers more than four powers of ten. */
const scaleOf = (z: number) => 1.36e10 * 10 ** (4.2 * z);
const WIDTH = 6;

const lab: Lab = {
  title: "Dive into a Gold Atom",
  badge: "Atom → nucleus: 10 000 times smaller",
  night: "ember",
  view: { position: [0.6, 3.2, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "z",
      label: "Zoom",
      min: 0,
      max: 1,
      step: 0.01,
      initial: 0,
      modes: ["dive"],
      display: (z) => `× ${Math.round(10 ** (4.2 * z)).toLocaleString("en")}`,
    },
  ],
  readouts: (v, mode) =>
    mode === "dive"
      ? [
          ["Width of the picture", `${scientific(WIDTH / scaleOf(v.z))} m`],
          ["Radius of the atom", "1.4 × 10⁻¹⁰ m"],
          ["Radius of the nucleus", "7.0 × 10⁻¹⁵ m"],
        ]
      : [
          ["Classroom", "about 10 m wide"],
          ["Pinhead", "about 1 mm wide"],
          ["Ratio", "10 000 : 1"],
        ],
  modes: [
    {
      id: "dive",
      label: "Zoom in",
      steps: [
        {
          title: "The whole atom",
          text: "This is a gold atom with 79 electrons. In its middle there is a nucleus, but it is far too small to be seen here.",
          set: { z: 0 },
        },
        {
          title: "Past the electrons",
          text: "Dive through one electron shell after the other. Between them there is nothing: the atom is almost empty.",
          set: { z: 0.45 },
        },
        {
          title: "Still only a dot",
          text: "You have passed even the innermost shell. The nucleus is still a tiny dot of light.",
          set: { z: 0.72 },
        },
        {
          title: "The nucleus",
          text: "At last! 79 protons and 118 neutrons are packed tightly together. More than 99.9 % of the mass of the atom is here.",
          equation: "r_atom : r_nucleus ≈ 10⁴ : 1",
          set: { z: 1 },
        },
      ],
      legend: [
        [NUC.electron, "Electrons"],
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway:
        "The nucleus is about 10 000 times smaller than the atom, but it holds nearly all of the mass.",
    },
    {
      id: "class",
      label: "Classroom and pinhead",
      view: { position: [4.6, 5, 8.6], target: [0, 1.3, 0] },
      steps: [
        {
          title: "Blow the atom up",
          text: "Imagine an atom as large as this classroom. The electrons would be near the walls.",
        },
        {
          title: "Find the nucleus",
          text: "Now the nucleus is only as large as the head of the pin on the middle table. All the rest of the room is empty.",
          view: { position: [1.3, 2.3, 3.4], target: [0, 1.15, 0] },
        },
      ],
      legend: [
        [NUC.electron, "Electrons near the walls"],
        [NUC.proton, "Pinhead = nucleus"],
      ],
      takeaway: "Classroom : pinhead = atom : nucleus.",
    },
  ],
  build(kit, mode) {
    if (mode === "class") {
      const room = crystal(
        kit,
        new THREE.BoxGeometry(6.4, 3.2, 4.8),
        [0, 1.62, 0],
        { opacity: 0.06, lift: -6 },
      );
      room.group.userData.lift = -6;
      const wood = kit.material("#B98554");
      const leg = kit.material("#5B6B85");
      const table = (x: number, z: number, size = 1) => {
        kit.box([0.85 * size, 0.05, 0.5 * size], wood, [x, 0.62, z]);
        for (const dx of [-0.36, 0.36])
          kit.box([0.04, 0.6, 0.36], leg, [x + dx * size, 0.3, z]);
      };
      for (const x of [-2.2, 0, 2.2])
        for (const z of [-1.1, 0.1, 1.3])
          if (x || Math.abs(z - 0.1) > 0.2) table(x, z);
      table(0, 0.1);
      const chalk = kit.box(
        [3, 1.1, 0.06],
        kit.material("#1F5D46"),
        [0, 2, -2.35],
      );
      chalk.userData.lift = -3;
      const { plane } = kit.text("ATOM", 1.2, "#EAF2FF", [0, 2, -2.2]);
      plane.material.depthTest = false;
      kit.cylinder(0.008, 0.42, kit.metal("#DCE6F5"), [0, 0.86, 0.1]);
      kit.ion("", NUC.proton, 0.035).position.set(0, 1.08, 0.1);
      const glow = kit.halo(NUC.proton, 0.4, [0, 1.08, 0.1]);
      kit.label("Pinhead = nucleus", [0, 1.42, 0.1], { tone: NUC.proton });
      kit.label("10 m", [0, 3.4, 2.4]);
      const dots = Array.from({ length: 10 }, (_, i) => ({
        dot: kit.halo(NUC.electron, 0.42),
        turn: (i / 10) * Math.PI * 2,
        tilt: (i % 5) * 0.6,
      }));
      return ({ t }) => {
        glow.scale.setScalar(0.4 + 0.12 * Math.sin(t * 4));
        dots.forEach(({ dot, turn, tilt }, i) => {
          const a = turn + t * (i % 2 ? 0.5 : -0.4);
          dot.position.set(
            Math.cos(a) * 2.95,
            1.62 + Math.sin(a + tilt) * 1.4 * Math.sin(tilt + 0.5),
            Math.sin(a) * 2.2,
          );
        });
      };
    }

    const middle = kit.group([0, 2.05, 0]);
    const shells = SHELLS.map(([radius, electrons], i) => {
      const group = kit.group([0, 0, 0], middle);
      const fog = kit.material("#5FA8FF", { opacity: 0.1 });
      const ball = kit.mesh(
        new THREE.SphereGeometry(1, 28, 20),
        fog,
        [0, 0, 0],
        group,
      );
      ball.userData.lift = -2;
      const rings = [0, 1, 2].map((k) => {
        const paint = new THREE.MeshBasicMaterial({
          color: "#7DB5F5",
          transparent: true,
          opacity: 0.5,
        });
        const ring = kit.mesh(
          new THREE.TorusGeometry(1, 0.006, 5, 72),
          paint,
          [0, 0, 0],
          group,
        );
        ring.rotation.set(1.25 + k * 0.55 + i * 0.3, k * 1.05 + i * 0.7, 0);
        return ring;
      });
      const balls = swarm(kit, electrons, 0.055, middle);
      for (let k = 0; k < electrons; k++) balls.paint(k, NUC.electron);
      return { group, fog, rings, balls, radius, electrons };
    });
    const spots = pack(197);
    const edge = Math.hypot(...spots[196]);
    const gold = kit.group([0, 0, 0], middle);
    const nucleons = swarm(kit, 197, 1 / edge, gold);
    mix(79, 197).forEach((proton, i) =>
      nucleons.paint(
        i,
        proton ? NUC.proton : NUC.neutron,
        depthLight(spots[i], edge),
      ),
    );
    const spark = kit.halo(NUC.proton, 0.3, [0, 0, 0], middle);
    const name = kit.label("", [0, 2.35, 0], { parent: middle });
    const inside = kit.label("", [0, -1.75, 0], {
      parent: middle,
      tone: NUC.proton,
    });
    const place = new THREE.Vector3();
    return ({ t, v }) => {
      const scale = scaleOf(v.z);
      let nearest = "";
      shells.forEach((shell, i) => {
        const r = shell.radius * scale;
        const seen = smooth(r, 0.1, 0.35) * (1 - smooth(r, 2.7, 4.6));
        shell.group.visible = seen > 0.02;
        shell.balls.mesh.visible = seen > 0.02;
        if (seen <= 0.02) return;
        if (r < 2.9 && !nearest)
          nearest = `Electron shell ${"PONMLK"[i]}: ${shell.electrons} electron${shell.electrons > 1 ? "s" : ""}`;
        shell.group.scale.setScalar(r);
        shell.fog.opacity = 0.12 * seen;
        for (const ring of shell.rings) ring.material.opacity = 0.55 * seen;
        for (let k = 0; k < shell.electrons; k++) {
          const ring = shell.rings[k % 3];
          const a =
            (k / shell.electrons) * Math.PI * 2 * 1.31 + t * (0.5 + i * 0.12);
          place
            .set(Math.cos(a), Math.sin(a), 0)
            .applyEuler(ring.rotation)
            .multiplyScalar(r);
          shell.balls.put(k, place.x, place.y, place.z, seen);
        }
      });
      const size = NUCLEUS * scale;
      gold.visible = size > 0.02;
      gold.scale.setScalar(Math.max(1e-4, size));
      gold.rotation.y = t * 0.2;
      if (gold.visible)
        spots.forEach(([x, y, z], i) => {
          const shiver = 0.006 * Math.sin(t * 9 + i * 1.7);
          nucleons.put(i, x / edge + shiver, y / edge - shiver, z / edge);
        });
      spark.scale.setScalar(0.22 + 0.05 * Math.sin(t * 5) + size * 4.4);
      spark.material.opacity = clamp(1 - size * 0.42, 0.4, 1);
      spark.userData.lift = size > 0.1 ? -size * 2 : 0.5;
      name(nearest);
      inside(
        size < 0.05
          ? "Nucleus: too small to see"
          : size < 0.6
            ? "Nucleus: a tiny dot"
            : "¹⁹⁷₇₉Au: 79 protons, 118 neutrons",
      );
    };
  },
};

export default function ZoomToNucleus() {
  return <Stage lab={lab} />;
}
