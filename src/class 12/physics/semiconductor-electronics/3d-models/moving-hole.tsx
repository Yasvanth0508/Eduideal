"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  smooth,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { tag } from "../../shared/optics";
import { hole, roam, sheet, SOLID } from "../../shared/solid";

const SEAT_TONES = [
  "#3B82F6",
  "#16A34A",
  "#F59E0B",
  "#7C3AED",
  "#EF4444",
  "#0E9AA7",
  "#EC4899",
];

const lab: Lab = {
  title: "The Hole That Moves",
  badge: "I = I_e + I_h",
  view: { position: [0.2, 2.9, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "u",
      label: "Voltage across the crystal",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 1,
      modes: ["field"],
      display: (value) => (value ? `${num(value * 9, 1)} V` : "off"),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "seats")
      return [
        ["People move", "to the left"],
        ["The empty seat moves", "to the right"],
      ];
    if (mode === "hop")
      return [
        ["Charge of a hole", "+e = 1.6 × 10⁻¹⁹ C"],
        ["What really moves", "bound electrons"],
      ];
    return [
      ["Free electrons go to", v.u ? "the positive side" : "no side"],
      ["Holes go to", v.u ? "the negative side" : "no side"],
      ["Total current", "I = I_e + I_h"],
    ];
  },
  modes: [
    {
      id: "hop",
      label: "A bond breaks",
      steps: [
        {
          title: "All bonds are complete",
          text: "This is a flat picture of a silicon crystal. Each atom shares its four valence electrons with its four neighbours. Nothing is free.",
        },
        {
          title: "One electron leaves",
          text: "Heat breaks one bond. The electron wanders away and is now a free electron. In the bond an empty place is left: a hole.",
          equation: "Broken bond → electron + hole",
        },
        {
          title: "A neighbour fills the hole",
          text: "An electron of the next bond jumps into the hole. Its own place is now empty. So the hole has moved one place in the opposite direction.",
        },
        {
          title: "The hole travels",
          text: "This happens again and again. It looks as if a positive particle moves through the crystal, although only bound electrons jump from bond to bond.",
          equation: "Hole = positive charge +e",
        },
      ],
      legend: [
        [SOLID.electron, "Electrons"],
        [SOLID.hole, "Hole"],
        [SOLID.silicon, "Silicon atoms"],
      ],
      takeaway:
        "A hole is a missing electron. When electrons jump one way, the hole moves the other way.",
    },
    {
      id: "field",
      label: "Switch on a voltage",
      steps: [
        {
          title: "No voltage",
          text: "Free electrons and holes wander in all directions. On average nothing moves to one side, so there is no current.",
          equation: "I = 0",
          set: { u: 0 },
        },
        {
          title: "Two kinds of carriers",
          text: "Now the crystal is connected to a battery. Free electrons drift to the positive side and holes to the negative side.",
          set: { u: 1 },
        },
        {
          title: "Two currents, one direction",
          text: "Negative charge that goes left and positive charge that goes right give a current in the same direction. So both parts are added.",
          equation: "I = I_e + I_h",
          set: { u: 1 },
        },
      ],
      legend: [
        [SOLID.electron, "Free electrons"],
        [SOLID.hole, "Holes"],
        [INK.current, "Direction of the current"],
      ],
      takeaway:
        "A metal conducts only with electrons. A semiconductor conducts with electrons and holes.",
    },
    {
      id: "seats",
      label: "Empty seat",
      steps: [
        {
          title: "One free seat",
          text: "Think of a full row in a cinema with one empty seat. The person next to it moves over, then the next one, and so on.",
        },
        {
          title: "The seat seems to walk",
          text: "Each person makes only one small step to the left. But the empty seat travels all the way to the right. A hole in a crystal moves in just this way.",
          equation: "People ← , empty seat →",
        },
      ],
      legend: [
        ["#3B82F6", "People = bound electrons"],
        [SOLID.hole, "Empty seat = hole"],
      ],
      takeaway:
        "It is easier to follow the one empty seat than all the people who move.",
    },
  ],
  build(kit, mode) {
    if (mode === "seats") {
      kit.shadow(0, 0, 9, 3);
      const count = 8;
      const place = (i: number) => -3.15 + i * 0.9;
      const cloth = kit.material("#B4343F");
      const frame = kit.material("#334155");
      for (let i = 0; i < count; i++) {
        const seat = kit.group([place(i), 0, 0]);
        kit.box([0.72, 0.14, 0.7], cloth, [0, 0.8, 0.1], seat);
        kit.box([0.72, 1, 0.14], cloth, [0, 1.35, -0.3], seat);
        for (const x of [-0.4, 0.4])
          kit.box([0.08, 0.62, 0.7], frame, [x, 0.75, 0.05], seat);
        for (const x of [-0.3, 0.3])
          kit.box([0.07, 0.75, 0.07], frame, [x, 0.37, 0.3], seat);
      }
      const people = Array.from({ length: count - 1 }, (_, i) => {
        const group = kit.group();
        const paint = kit.material(SEAT_TONES[i]);
        const body = kit.cylinder(0.24, 0.7, paint, [0, 0.4, 0], group, 0.17);
        body.userData.lift = 0.3;
        kit.mesh(
          new THREE.SphereGeometry(0.2, 22, 16),
          kit.material("#F5C9A0"),
          [0, 0.92, 0],
          group,
        ).userData.lift = 0.35;
        return group;
      });
      const empty = kit.group();
      hole(kit, 0.2, empty);
      kit.halo("#F87171", 0.9, [0, 0, -0.1], empty);
      const name = tag(kit, "Empty seat", SOLID.hole);
      const left = vector(kit, "#3B82F6", 0.05);
      const right = vector(kit, SOLID.hole, 0.05);
      let clock = 0;
      return ({ dt, step }) => {
        clock += dt * (step ? 0.75 : 0.45);
        // Seat number k is empty at the beat k. After the last seat it starts again.
        const beat = clock % (count + 0.6);
        const free = Math.min(count - 1, Math.floor(beat));
        const move = free < count - 1 ? smooth(beat - free, 0.35, 0.9) : 0;
        people.forEach((person, i) => {
          // Person i starts at seat i + 1 and ends at seat i.
          const done = i < free ? 1 : i === free ? move : 0;
          person.position.set(
            place(i + 1 - done),
            0.88 + 0.35 * Math.sin(Math.PI * done),
            0.12 + 0.35 * Math.sin(Math.PI * done),
          );
        });
        const x = place(free + move);
        empty.position.set(x, 1.25, 0.25);
        name([x, 2.25, 0]);
        left([0.7, 3.35, 0], [-0.9, 3.35, 0]);
        right([-0.9, 2.9, 0], [0.7, 2.9, 0], step > 0);
      };
    }

    const wide = mode === "field";
    const gapX = wide ? 1.1 : 1.25;
    const midY = wide ? 2.5 : 2.15;
    const crystal = sheet(kit, 5, 3, gapX, [0, midY]);
    kit.box(
      [6.4, 3.7, 0.06],
      kit.material("#EEF3FA"),
      [0, 2.15, -0.42],
    ).userData.lift = -6;
    const { bonds, shake } = crystal;

    if (wide) {
      const plates = [-3.1, 3.1].map((x, i) =>
        kit.box([0.12, 3, 0.9], kit.metal(i ? "#7FA3E8" : "#E88A90"), [
          x,
          2.15,
          0,
        ]),
      );
      for (const plate of plates) plate.userData.lift = -1;
      const signs = [
        tag(kit, "+ side", INK.positive),
        tag(kit, "− side", INK.negative),
      ];
      const free = kit.electrons(6);
      for (const ball of free) {
        ball.scale.setScalar(1.25);
        kit.halo("#FBBF24", 0.42, [0, 0, -0.05], ball);
      }
      const holes = Array.from({ length: 5 }, () => hole(kit, 0.125));
      const arrows = [
        vector(kit, "#CA8A04", 0.045),
        vector(kit, SOLID.hole, 0.045),
        vector(kit, INK.current, 0.06),
      ];
      const names = [
        tag(kit, "electrons", "#CA8A04"),
        tag(kit, "holes", SOLID.hole),
        tag(kit, "current I", INK.current),
      ];
      // Holes live in the bonds of the three rows.
      const rows = [0, 1, 2].map((r) =>
        bonds.filter(({ upright, from }) => !upright && from[1] === r),
      );
      let drift = 0;
      return ({ t, dt, v, step }) => {
        shake(t);
        drift += dt * v.u;
        free.forEach((ball, i) => {
          const [x, y] = roam(i + 3, t, [0, midY, 0], [5.7, 2.6, 0], 1.6);
          const moved =
            ((((x + 2.85 - drift * 0.75) % 5.7) + 5.7) % 5.7) - 2.85;
          ball.position.set(moved, y, 0.32);
        });
        holes.forEach((item, i) => {
          const row = rows[i % 3];
          const path = wrap(drift * 0.11 + i * 0.29) * (row.length + 1) - 0.5;
          const rest = v.u > 0.05 ? path : (i * 1.7) % row.length;
          const cell2 = Math.floor(rest);
          const part = smooth(rest - cell2, 0.55, 1);
          const x = row[0].middle[0] + (cell2 + part) * gapX;
          item.visible = x > -2.95 && x < 2.95;
          item.position.set(
            x,
            row[0].middle[1] + 0.11 * Math.sin(Math.PI * part),
            0.2,
          );
        });
        signs[0]([-3.1, 4.25], v.u > 0.05);
        signs[1]([3.1, 4.25], v.u > 0.05);
        const on = v.u > 0.05 && step > 0;
        arrows[0]([0.5, 0.62, 0.6], [-1.1, 0.62, 0.6], on);
        names[0]([1.2, 0.62, 0.6], on);
        arrows[1]([-1.1, 0.28, 0.6], [0.5, 0.28, 0.6], on);
        names[1]([1.05, 0.28, 0.6], on);
        arrows[2]([-0.9, 4.35, 0], [0.9, 4.35, 0], on && step > 1);
        names[2]([1.65, 4.35, 0], on && step > 1);
      };
    }

    // One bond breaks and its hole travels along the middle row, then up.
    const find = (c: number, r: number, upright: boolean) =>
      bonds.findIndex(
        (b) => b.from[0] === c && b.from[1] === r && b.upright === upright,
      );
    const route = [
      find(1, 1, false),
      find(2, 1, false),
      find(3, 1, false),
      find(3, 1, true),
      find(2, 2, false),
      find(1, 2, false),
      find(1, 1, true),
    ];
    const free = kit.electron();
    free.scale.setScalar(1.25);
    kit.halo("#FBBF24", 0.5, [0, 0, -0.05], free);
    const gap = hole(kit, 0.14);
    const glow = kit.halo("#F87171", 0.7);
    glow.userData.lift = -0.1;
    const freeName = tag(kit, "Free electron", "#CA8A04");
    const gapName = tag(kit, "Hole", SOLID.hole);
    const jump = vector(kit, "#CA8A04", 0.035);
    let clock = 0;
    let before = -1;
    return ({ t, dt, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      shake(t);
      const start = bonds[route[0]];
      const seat = start.pair[1].position.clone();
      const out = step === 0 ? 0 : step === 1 ? smooth(clock, 0.4, 1.8) : 1;
      free.visible = gap.visible = glow.visible = out > 0;
      const [rx, ry] = roam(7, t, [0, 2.2, 0], [5.4, 3, 0], 1.5);
      free.position.set(
        seat.x + (rx - seat.x) * out,
        seat.y + (ry - seat.y) * out,
        0.05 + 0.4 * out,
      );
      freeName([free.position.x, free.position.y + 0.32, 0.4], out > 0.5);
      // Which bond is empty now, and how far has the next electron come?
      let index = 0;
      let part = 0;
      if (step === 2) part = smooth(clock % 4, 1, 2.4);
      if (step === 3) {
        const beat = (clock * 0.8) % (route.length - 1 + 0.8);
        index = Math.min(route.length - 1, Math.floor(beat));
        part = index < route.length - 1 ? smooth(beat - index, 0.3, 0.95) : 0;
      }
      start.pair[1].visible = out === 0;
      route.forEach((id, k) => {
        if (k) bonds[id].pair[1].visible = true;
      });
      const here = bonds[route[index]];
      const next = bonds[route[Math.min(route.length - 1, index + 1)]];
      if (out > 0) here.pair[1].visible = false;
      const from = next.pair[1].position.clone();
      const to = here.pair[1].position.clone();
      let place = to;
      if (part > 0) {
        // The neighbour's electron flies over, the hole appears at its old seat.
        next.pair[1].position.lerpVectors(from, to, part);
        next.pair[1].position.z += 0.3 * Math.sin(Math.PI * part);
        place = part > 0.5 ? from : to;
        if (index > 0) here.pair[1].visible = false;
      }
      gap.position.set(place.x, place.y, 0.14);
      glow.position.set(place.x, place.y, 0.1);
      gapName([place.x, place.y - 0.32, 0.3], out > 0.5);
      jump(
        [from.x, from.y + 0.3, 0.35],
        [to.x, to.y + 0.3, 0.35],
        step === 2 && part < 0.98,
      );
    };
  },
};

export default function MovingHole() {
  return <Stage lab={lab} />;
}
