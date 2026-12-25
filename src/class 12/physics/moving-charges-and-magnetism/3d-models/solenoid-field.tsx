"use client";

import React from "react";
import * as THREE from "three";
import {
  column,
  fieldLine,
  Helix,
  INK,
  lineOfForce,
  num,
  Stage,
  vector,
  winding,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { coilField } from "../../shared/magnets";

const LENGTH = 4.6;
const R = 0.75;
const MU = 4e-7 * Math.PI;
/** Field on the axis compared with a very long solenoid. */
const share = (x: number) =>
  0.5 *
  ((x + LENGTH / 2) / Math.hypot(x + LENGTH / 2, R) -
    (x - LENGTH / 2) / Math.hypot(x - LENGTH / 2, R));
const SIDES = [
  "P → Q inside: B L",
  "Q → R: B is across, 0",
  "R → S outside: B = 0",
  "S → P: B is across, 0",
];

const lab: Lab = {
  title: "Inside a Solenoid",
  badge: "B = μ₀ n i",
  view: { position: [1.1, 3.2, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Turns in 1 cm",
      min: 4,
      max: 20,
      step: 1,
      initial: 8,
      modes: ["field"],
    },
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 0,
      max: 5,
      step: 0.5,
      initial: 2,
    },
    {
      id: "x",
      label: "Move the probe along the axis",
      min: -3.4,
      max: 3.4,
      step: 0.1,
      initial: 0,
      display: (value) =>
        Math.abs(value) < 1.6
          ? "inside"
          : Math.abs(value) < 2.8
            ? "near an end"
            : "outside",
      modes: ["field"],
    },
  ],
  readouts: (v, mode) => {
    const n = mode === "field" ? v.n : 8;
    const full = MU * n * 100 * v.i * 1000;
    return [
      ["Turns per metre n", `${num(n * 100, 0)}`],
      ["Long solenoid μ₀ni", `${num(full, 2)} mT`],
      ...(mode === "field"
        ? ([["Field at the probe", `${num(full * share(v.x), 2)} mT`]] as [
            string,
            string,
          ][])
        : []),
    ];
  },
  modes: [
    {
      id: "field",
      label: "Field of the coil",
      steps: [
        {
          title: "Many loops in a row",
          text: "A solenoid is a long wire wound as a helix. The fields of neighbouring turns join and form straight lines inside.",
          set: { n: 8, i: 2, x: 0 },
        },
        {
          title: "Strong and even inside",
          text: "The probe finds the same field almost everywhere inside. Outside, the lines spread out and the field is very weak.",
          equation: "B = μ₀ n i",
        },
        {
          title: "More turns in each centimetre",
          text: "The field depends on the turns per metre and on the current, not on the thickness of the coil.",
          set: { n: 16 },
        },
        {
          title: "At an end",
          text: "Here only one side of the coil helps, so the field is half of the value inside.",
          equation: "B = ½ μ₀ n i",
          set: { n: 8, x: 2.3 },
        },
      ],
      legend: [
        [INK.copper, "Winding"],
        [INK.magnetic, "Field line"],
        ["#16A34A", "Probe"],
      ],
      takeaway:
        "A long solenoid has a strong uniform field inside. It acts like a bar magnet.",
    },
    {
      id: "path",
      label: "Ampère's rectangle",
      steps: [
        {
          title: "Cut the coil open",
          text: "We see the wires from the end. In the upper row the current flows into the picture, in the lower row it comes out.",
          set: { i: 2 },
        },
        {
          title: "Choose a rectangle PQRS",
          text: "The side PQ lies inside, RS lies outside. A walker goes round and collects B · dl.",
        },
        {
          title: "Only one side counts",
          text: "On PQ the field runs along the path. On QR and SP it stands across the path. On RS there is no field.",
          equation: "∮ B · dl = B L",
        },
        {
          title: "Count the wires",
          text: "The rectangle encloses nL wires with the current i each.",
          equation: "B L = μ₀ n L i, so B = μ₀ n i",
        },
      ],
      legend: [
        ["#64748B", "Current into the picture"],
        [INK.current, "Current out of the picture"],
        [INK.gold, "Path PQRS"],
        [INK.magnetic, "Field"],
      ],
      takeaway:
        "A clever path makes Ampère's law easy: three of its four sides give nothing.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 2.8);
    const C: V3 = [0, 2.1, 0];
    if (mode === "path") {
      const xs = Array.from({ length: 15 }, (_, k) => -3.15 + k * 0.45);
      xs.forEach((x, k) => {
        const inside = k >= 4 && k <= 10;
        for (const up of [1, -1]) {
          const y = C[1] + up * 0.85;
          const tone = up > 0 ? "#64748B" : INK.current;
          const disc = kit.cylinder(0.18, 0.3, kit.material(tone), [x, y, 0]);
          disc.rotation.x = Math.PI / 2;
          kit.text(up > 0 ? "×" : "•", 0.6, "#ffffff", [x, y, 0.17]);
          if (inside && up > 0)
            kit.mesh(
              new THREE.TorusGeometry(0.21, 0.025, 6, 24),
              kit.material(INK.gold),
              [x, y, 0.16],
            );
        }
      });
      const fields = [0.4, 0, -0.4].map((dy) => ({
        dy,
        draw: vector(kit, INK.magnetic, 0.04),
      }));
      const [P, Q, S, T]: V3[] = [
        [-1.55, 2.1, 0.3],
        [1.55, 2.1, 0.3],
        [1.55, 3.75, 0.3],
        [-1.55, 3.75, 0.3],
      ];
      const corners = [P, Q, S, T];
      ["P", "Q", "R", "S"].forEach((name, k) =>
        kit.text(name, 0.5, INK.gold, [
          corners[k][0] + (k === 1 || k === 2 ? 0.25 : -0.25),
          corners[k][1] + (k < 2 ? -0.22 : 0.18),
          0.32,
        ]),
      );
      corners.forEach((from, k) => {
        const to = corners[(k + 1) % 4];
        const bar = kit.cylinder(
          0.03,
          Math.hypot(to[0] - from[0], to[1] - from[1]),
          kit.material(INK.gold),
          [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0.3],
        );
        if (k % 2 === 0) bar.rotation.z = Math.PI / 2;
      });
      const walker = kit.ion("", "#16A34A", 0.14);
      const words = kit.label("", [0, 0.45, 0.4], { tone: "#16A34A" });
      let u = 0;
      return ({ dt, v }) => {
        const size = 0.4 + v.i * 0.55;
        fields.forEach(({ dy, draw }) =>
          draw(
            [-size, C[1] + dy - 0.06, 0.05],
            [size, C[1] + dy - 0.06, 0.05],
            v.i > 0.1,
          ),
        );
        u = wrap(u + dt * 0.1);
        const side = Math.min(3, Math.floor(u * 4));
        const part = u * 4 - side;
        const a = corners[side];
        const b = corners[(side + 1) % 4];
        walker.position.set(
          a[0] + (b[0] - a[0]) * part,
          a[1] + (b[1] - a[1]) * part,
          0.42,
        );
        words(SIDES[side]);
      };
    }
    const stage = kit.group(C);
    const coil = kit.mesh(
      new THREE.BufferGeometry(),
      kit.metal(INK.copper),
      [0, 0, 0],
      stage,
    );
    const xs = Array.from(
      { length: 12 },
      (_, k) => (-0.5 + (k + 0.5) / 12) * LENGTH,
    );
    const field = coilField(xs, R, 16);
    const lines = kit.group([0, 0, 0], stage);
    for (const y of [0.18, 0.42, 0.62]) {
      for (const side of [1, -1]) {
        const line = fieldLine(
          field,
          [0, y * side],
          (x, py) =>
            x > 3.9 ||
            Math.abs(py) > 1.95 ||
            (x < 0.1 && Math.abs(py) > R + 0.1),
          0.06,
          500,
        );
        lineOfForce(kit, line, INK.magnetic, {
          radius: 0.02,
          heads: [0.3, 0.75],
          parent: lines,
        });
        lineOfForce(
          kit,
          line.map(([x, py]): V3 => [-x, py, 0]).reverse(),
          INK.magnetic,
          { radius: 0.02, heads: [0.4], parent: lines },
        );
      }
    }
    let path = new Helix(R, LENGTH, 8);
    const balls = Array.from({ length: 12 }, () =>
      kit.ion("", "#FCA5A5", 0.1, stage),
    );
    const probe = kit.ion("", "#16A34A", 0.15, stage);
    const arrow = vector(kit, INK.magnetic, 0.075, stage);
    const gauge = column(kit, [3.3, 0.3, 0.6], 1.5, INK.magnetic, 0.18);
    let shown = 0;
    let phase = 0;
    return ({ dt, v }) => {
      const turns = Math.round(v.n);
      if (turns !== shown) {
        shown = turns;
        coil.geometry.dispose();
        coil.geometry = winding(R, LENGTH, turns, 0.05);
        path = new Helix(R, LENGTH, turns);
      }
      phase = wrap(phase + (dt * v.i * 0.18) / turns);
      balls.forEach((ball, k) => {
        ball.visible = v.i > 0.05;
        path.getPoint(wrap(phase + k / balls.length), ball.position);
      });
      lines.visible = v.i > 0.05;
      const b = share(v.x) * (v.i / 2) * (v.n / 8);
      probe.position.set(v.x, 0, 0);
      arrow([v.x, 0, 0.1], [v.x + Math.min(1.8, b * 0.95), 0, 0.1], b > 0.03);
      gauge(b / 3.2);
    };
  },
};

export default function SolenoidField() {
  return <Stage lab={lab} />;
}
