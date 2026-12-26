"use client";

import React from "react";
import * as THREE from "three";
import { clamp, noise, num, rod, Stage, type Lab } from "../../shared/lab";
import { tag } from "../../shared/optics";
import { hole, roam, SOLID } from "../../shared/solid";

const SIZE = 2.75;
type Place = [number, number, number];
/** Diamond structure: corners, face centres and four atoms inside the cube. */
const OUTER: Place[] = [
  [0, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 1, 0],
  [1, 0, 1],
  [0, 1, 1],
  [1, 1, 1],
  [0.5, 0.5, 0],
  [0.5, 0.5, 1],
  [0.5, 0, 0.5],
  [0.5, 1, 0.5],
  [0, 0.5, 0.5],
  [1, 0.5, 0.5],
];
const INNER: Place[] = [
  [0.25, 0.25, 0.25],
  [0.75, 0.75, 0.25],
  [0.75, 0.25, 0.75],
  [0.25, 0.75, 0.75],
];
const point = ([x, y, z]: Place) =>
  new THREE.Vector3((x - 0.5) * SIZE, (y - 0.5) * SIZE, (z - 0.5) * SIZE);

const lab: Lab = {
  title: "Inside a Silicon Crystal",
  badge: "4 bonds for each atom",
  view: { position: [0.4, 3.1, 8.6], target: [0, 2.1, 0] },
  controls: [
    {
      id: "h",
      label: "Temperature",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 0,
      modes: ["warm"],
      display: (value) =>
        value < 0.05
          ? "absolute zero"
          : value < 0.55
            ? "room temperature"
            : "hot",
    },
  ],
  readouts: (v, mode) =>
    mode === "cell"
      ? [
          ["Valence electrons of Si", "4"],
          ["Nearest neighbours", "4"],
          ["Side of this cube", "5.43 × 10⁻¹⁰ m"],
        ]
      : [
          ["Free electrons shown", num(Math.round(v.h * 6), 0)],
          ["Holes shown", num(Math.round(v.h * 6), 0)],
          ["Net charge", "zero"],
        ],
  modes: [
    {
      id: "cell",
      label: "The crystal",
      steps: [
        {
          title: "Atoms in perfect order",
          text: "This cube is the smallest building block of a silicon crystal. Diamond and germanium are built in the same way. A chip contains billions of billions of such cubes.",
        },
        {
          title: "Four neighbours",
          text: "Look at the bright atom. It is joined to four others at equal distances. They stand at the corners of a tetrahedron. Every atom in the crystal has this place.",
          equation: "1 atom → 4 bonds",
        },
        {
          title: "Shared pairs",
          text: "Each bond is a pair of electrons: one from each atom. In this way all four valence electrons are used, and none is free. This is a covalent bond.",
          equation: "Bond = 2 shared electrons",
        },
      ],
      legend: [
        [SOLID.silicon, "Silicon atoms"],
        ["#F59E0B", "Atom with its four neighbours"],
        [SOLID.electron, "Shared electrons"],
      ],
      takeaway:
        "In silicon each atom is held by four covalent bonds. All valence electrons are busy in these bonds.",
    },
    {
      id: "warm",
      label: "Warm it up",
      steps: [
        {
          title: "Absolute zero",
          text: "All bonds are complete. There is no free electron, so the pure crystal behaves like an insulator.",
          equation: "n_e = n_h = 0",
          set: { h: 0 },
        },
        {
          title: "Room temperature",
          text: "The atoms vibrate. A few bonds break, and their electrons wander freely through the crystal. Each one leaves a hole in its bond.",
          equation: "1 broken bond = 1 electron + 1 hole",
          set: { h: 0.4 },
        },
        {
          title: "Hot crystal",
          text: "More heat breaks more bonds. The numbers of free electrons and holes grow together. They are always equal in a pure crystal.",
          equation: "n_e = n_h = n_i",
          set: { h: 1 },
        },
      ],
      legend: [
        [SOLID.electron, "Electrons"],
        [SOLID.hole, "Holes"],
        [SOLID.silicon, "Silicon atoms"],
      ],
      takeaway:
        "Heat makes electrons and holes in pairs. In real silicon only about one bond in 10¹² is broken at room temperature.",
    },
  ],
  build(kit, mode) {
    const warm = mode === "warm";
    const crystal = kit.group([0, 2.15, 0]);
    kit.shadow(0, 0, 5.5, 4.2);
    const edge = kit.material("#CBD5E1");
    for (const [a, b] of [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [1, 5],
      [2, 4],
      [2, 6],
      [3, 5],
      [3, 6],
      [4, 7],
      [5, 7],
      [6, 7],
    ]) {
      const from = point(OUTER[a]);
      const to = point(OUTER[b]);
      const bar = kit.cylinder(0.014, SIZE, edge, [0, 0, 0], crystal);
      bar.position.copy(from).add(to).divideScalar(2);
      bar.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        to.clone().sub(from).normalize(),
      );
    }
    const atoms = [...OUTER, ...INNER].map((place) => {
      const paint = kit.material(SOLID.silicon, { clearcoat: 1 });
      const ball = kit.mesh(
        new THREE.SphereGeometry(0.21, 26, 18),
        paint,
        [0, 0, 0],
        crystal,
      );
      const home = point(place);
      ball.position.copy(home);
      return { ball, paint, home };
    });
    const bonds = INNER.flatMap((inner, k) =>
      OUTER.filter(
        (outer) =>
          Math.abs(
            Math.hypot(
              outer[0] - inner[0],
              outer[1] - inner[1],
              outer[2] - inner[2],
            ) -
              Math.sqrt(3) / 4,
          ) < 0.01,
      ).map((outer) => {
        const from = point(inner);
        const to = point(outer);
        rod(
          kit,
          "#B8C4D6",
          0.055,
          crystal,
        )(from.toArray() as Place, to.toArray() as Place);
        const middle = from.clone().add(to).divideScalar(2);
        const way = to.clone().sub(from).normalize();
        const side = new THREE.Vector3()
          .crossVectors(way, new THREE.Vector3(0, 1, 0))
          .normalize();
        const pair = [0, 1].map(() => {
          const ball = kit.electron(crystal);
          ball.scale.setScalar(0.85);
          return ball;
        });
        return { k, middle, way, side, pair, outer: OUTER.indexOf(outer) };
      }),
    );
    // Bonds that break when it becomes warm, spread over the cube.
    const broken = [1, 14, 7, 10, 4, 13].map((index) => ({
      bond: bonds[index],
      gap: hole(kit, 0.12, crystal),
      halo: kit.halo("#F87171", 0.6, [0, 0, 0], crystal),
    }));
    const name = tag(kit, "");
    const bright = new THREE.Color("#F59E0B");
    const plain = new THREE.Color(SOLID.silicon);
    let turn = 0.5;
    return ({ t, dt, v, step }) => {
      turn += dt * 0.22;
      crystal.rotation.y = turn;
      crystal.rotation.x = 0.12;
      const mark = !warm && step > 0;
      const linked = new Set(
        bonds.filter(({ k }) => k === 0).map(({ outer }) => outer),
      );
      const heat = warm ? v.h : 0.12;
      atoms.forEach(({ ball, paint, home }, i) => {
        const chosen = mark && (i === OUTER.length || linked.has(i));
        paint.color
          .copy(plain)
          .lerp(bright, chosen ? (i === OUTER.length ? 1 : 0.55) : 0);
        ball.scale.setScalar(mark && !chosen ? 0.72 : 1);
        const shake = 0.05 * heat;
        ball.position.set(
          home.x + shake * Math.sin(t * 9 + i * 2.3),
          home.y + shake * Math.sin(t * 8 + i * 1.1),
          home.z + shake * Math.sin(t * 10 + i * 3.7),
        );
      });
      bonds.forEach(({ k, middle, way, side, pair }, i) =>
        pair.forEach((ball, side2) => {
          ball.visible = warm || (step === 2 && k === 0);
          const go =
            (side2 ? 0.11 : -0.11) + 0.05 * Math.sin(t * 2.4 + i + side2 * 2);
          ball.position
            .copy(middle)
            .addScaledVector(way, go)
            .addScaledVector(side, side2 ? 0.1 : -0.1);
        }),
      );
      broken.forEach(({ bond, gap, halo }, i) => {
        const free = clamp(v.h * 6 - i);
        const seen = warm && free > 0.04;
        gap.visible = halo.visible = seen;
        if (!seen) return;
        const seat = bond.pair[1].position.clone();
        gap.position.copy(seat);
        halo.position.copy(seat);
        const [x, y, z] = roam(
          i + 20 * noise(i),
          t,
          [0, 0, 0],
          [SIZE * 1.15, SIZE, SIZE * 1.15],
          2.2,
        );
        const step2 = free * free * (3 - 2 * free);
        bond.pair[1].position.lerpVectors(
          seat,
          new THREE.Vector3(x, y, z),
          step2,
        );
        bond.pair[1].scale.setScalar(0.85 + 0.35 * step2);
      });
      name([0, 4.15, 0], mark, "One atom, four neighbours");
    };
  },
};

export default function SiliconCrystal() {
  return <Stage lab={lab} />;
}
