"use client";

import React from "react";
import {
  flow,
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { compass, fieldRing } from "../../shared/magnets";

const EARTH = 4e-5; // T, sideways part of the field of the Earth
const field = (v: Record<string, number>) => (2e-7 * v.i) / (v.h / 100);
const tilt = (v: Record<string, number>) =>
  (Math.atan(field(v) / EARTH) * 180) / Math.PI;
const direction = (value: number) =>
  Math.abs(value) < 0.2
    ? "no current"
    : `${num(Math.abs(value), 1)} A ${value > 0 ? "to the north" : "to the south"}`;

const lab: Lab = {
  title: "The Needle That Changed Physics",
  badge: "Oersted 1820",
  view: { position: [1.4, 4.4, 8], target: [0, 1.85, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      min: -10,
      max: 10,
      step: 1,
      initial: 0,
      display: direction,
    },
    {
      id: "h",
      label: "Distance from wire to needle",
      unit: "cm",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 2,
      modes: ["oersted"],
    },
    {
      id: "under",
      label: "Place of the wire",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) =>
        value > 0.5 ? "Under the needle" : "Over the needle",
      modes: ["snow"],
    },
  ],
  readouts: (v, mode) => {
    const turned =
      tilt({ ...v, h: mode === "snow" ? 2 : v.h }) *
      (mode === "snow" && v.under > 0.5 ? -1 : 1);
    return [
      [
        "Field of the wire at the needle",
        `${num(Math.abs(field({ ...v, h: mode === "snow" ? 2 : v.h })) * 1e6, 0)} µT`,
      ],
      [
        "Needle turns by",
        Math.abs(turned) < 1
          ? "0°"
          : `${num(Math.abs(turned), 0)}° to the ${turned > 0 ? "west" : "east"}`,
      ],
    ];
  },
  modes: [
    {
      id: "oersted",
      label: "Oersted's experiment",
      steps: [
        {
          title: "No current",
          text: "The red end of the needle points north, along the wire above it.",
          set: { i: 0, h: 2 },
        },
        {
          title: "Switch on",
          text: "The needle swings aside at once, although no magnet is near. The current has made a magnetic field.",
          set: { i: 5 },
        },
        {
          title: "More current, or closer",
          text: "The field of the wire becomes stronger, so the needle turns further.",
          set: { i: 10, h: 1 },
        },
        {
          title: "Reverse the current",
          text: "The needle turns to the other side.",
          set: { i: -5, h: 2 },
        },
      ],
      legend: [
        [INK.positive, "North end of the needle"],
        [INK.electron, "Electrons in the wire"],
        [INK.magnetic, "Field of the wire"],
        [INK.current, "Direction of current"],
      ],
      takeaway: "An electric current produces a magnetic field around it.",
    },
    {
      id: "snow",
      label: "SNOW and the swimmer",
      steps: [
        {
          title: "S – N – O – W",
          text: "Current from South to North, wire Over the needle: the north end turns to the West.",
          set: { i: 6, under: 0 },
        },
        {
          title: "The swimmer",
          text: "He swims with the current and looks at the needle. The north end turns towards his left hand, shown in gold.",
        },
        {
          title: "Other direction",
          text: "Now the current runs to the south. The swimmer turns round and his left hand points east.",
          set: { i: -6 },
        },
        {
          title: "Wire under the needle",
          text: "He must turn on his back to see the needle. His left hand is on the other side now, and so is the needle.",
          set: { i: 6, under: 1 },
        },
      ],
      legend: [
        [INK.positive, "North end of the needle"],
        [INK.gold, "Left hand of the swimmer"],
        [INK.current, "Direction of current"],
      ],
      takeaway:
        "The north pole always turns towards the left hand of the swimmer.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 6);
    const needle = compass(kit, [0, 1.75, 0], 1.25);
    for (const x of [-0.85, 0.85])
      kit.cylinder(0.09, 1.65, kit.material("#94A3B8"), [x, 0.85, 0]);
    const letters: [string, V3][] = [
      ["N", [0, 1.95, -1.75]],
      ["S", [0, 1.95, 1.75]],
      ["W", [-1.75, 1.95, 0]],
      ["E", [1.75, 1.95, 0]],
    ];
    letters.forEach(([text, at]) =>
      kit.text(text, 0.75, text === "N" ? INK.positive : INK.dark, at),
    );
    const line = kit.group([0, 2.5, 0]);
    const wire = kit.cylinder(
      0.075,
      6.4,
      kit.metal(INK.copper),
      [0, 0, 0],
      line,
    );
    wire.rotation.x = Math.PI / 2;
    const run = flow(
      kit,
      kit.path([
        [0, 0, 2.4],
        [0, 0, 0],
        [0, 0, -2.4],
      ]),
      14,
      () => kit.electron(line),
    );
    const arrow = vector(kit, INK.current, 0.06, line);
    const rings = kit.group([0, 0, 0], line);
    const ring = fieldRing(kit, [0, 0, 0], 1.1, INK.magnetic, rings);
    rings.rotation.x = -Math.PI / 2;
    const swimmer = kit.group([0, 0, 0], line);
    if (mode === "snow") {
      rod(kit, "#E8B48E", 0.17, swimmer)([0, 0.3, 0.25], [0, 0.3, -0.35]);
      rod(kit, INK.dark, 0.18, swimmer)([0, 0.3, 0.42], [0, 0.3, 0.2]);
      kit.ion("", "#E8B48E", 0.17, swimmer).position.set(0, 0.32, -0.62);
      for (const side of [-1, 1]) {
        // He looks down at the needle with his head to the north, so his left is west.
        rod(
          kit,
          side < 0 ? INK.gold : "#E8B48E",
          0.07,
          swimmer,
        )([side * 0.15, 0.3, -0.28], [side * 0.85, 0.3, -0.42]);
        rod(
          kit,
          "#E8B48E",
          0.08,
          swimmer,
        )([side * 0.09, 0.3, 0.4], [side * 0.16, 0.3, 1.05]);
      }
    }
    let shown = 0;
    let speed = 0;
    return ({ dt, v }) => {
      const under = mode === "snow" && v.under > 0.5;
      const height = mode === "snow" ? 2 : v.h;
      const on = Math.abs(v.i) > 0.3;
      const way = v.i > 0 ? 1 : -1;
      line.position.y = under ? 0.95 : 2.05 + height * 0.42;
      // Damped swing of a real needle.
      const goal = tilt({ ...v, h: height }) * (under ? -1 : 1);
      speed += ((goal - shown) * 14 - speed * 3.2) * dt;
      shown += speed * dt;
      needle.set(90 + shown);
      run(dt, -v.i * 0.02);
      arrow([0.28, 0.28, way * 1.1 + 1.2], [0.28, 0.28, way * -0.1 + 1.2], on);
      ring.turn(on ? way : 0);
      ring.group.scale.setScalar(under ? 0.55 : 0.85);
      swimmer.rotation.set(0, way > 0 ? 0 : Math.PI, under ? Math.PI : 0);
      swimmer.position.z = -0.4;
    };
  },
};

export default function CompassAndWire() {
  return <Stage lab={lab} />;
}
