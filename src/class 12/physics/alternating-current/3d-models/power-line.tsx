"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  column,
  glow,
  INK,
  num,
  rod,
  Stage,
  winding,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";

const POWER = 100; // kW sent out
const OHM = 10; // both wires
const line = (kv: number) => {
  const current = POWER / kv;
  const loss = Math.min(POWER, (current * current * OHM) / 1000);
  return { current, loss };
};
const lab: Lab = {
  title: "Send Power Across the Country",
  badge: "Loss = I²R",
  view: { position: [0.4, 3.4, 9.6], target: [0, 1.9, 0] },
  controls: [
    {
      id: "u",
      label: "Voltage on the long line",
      unit: "kV",
      min: 1.5,
      max: 20,
      step: 0.5,
      initial: 2,
    },
  ],
  readouts: ({ u }) => {
    const { current, loss } = line(u);
    return [
      ["Power sent out", `${POWER} kW`],
      ["Current in the line P/V", `${num(current, 1)} A`],
      ["Heat in the wires I²R", `${num(loss, 2)} kW`],
      ["Power that arrives", `${num(POWER - loss, 2)} kW`],
    ];
  },
  modes: [
    {
      id: "line",
      label: "Low or high voltage",
      steps: [
        {
          title: "A low voltage",
          text: "100 kW go through a long line of 10 Ω. At 2 kV the current must be 50 A. The wires get hot and a quarter of the power is lost on the way.",
          equation: "I²R = 50² × 10 = 25 kW",
          set: { u: 2 },
        },
        {
          title: "Step the voltage up",
          text: "A transformer at the power station raises the voltage to 10 kV. The current falls to one fifth and the loss to one twenty-fifth.",
          equation: "I = P / V",
          set: { u: 10 },
        },
        {
          title: "Even higher",
          text: "At 20 kV only a quarter of a percent is lost. Real lines use up to several hundred kilovolts.",
          set: { u: 20 },
        },
        {
          title: "Step down near the homes",
          text: "High voltage is dangerous, so transformers near the houses bring it down to 220 V.",
          set: { u: 20 },
        },
      ],
      legend: [
        [INK.gold, "Energy on its way"],
        [INK.heat, "Energy lost as heat"],
        [INK.copper, "Transformers"],
      ],
      takeaway:
        "High voltage means small current, and small current means little heat in the wires.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 9, 3);
    const grey = kit.material("#CBD5E1");
    // Power station
    kit.box([0.95, 0.9, 1], kit.material("#64748B"), [-3.55, 0.5, 0]);
    for (const x of [-3.8, -3.35])
      kit.cylinder(0.14, 0.9, grey, [x, 1.35, -0.2], undefined);
    kit.label("Power station", [-3.45, 0.15, 0.8]);
    const puffs = Array.from({ length: 6 }, () => kit.ion("", "#E2E8F0", 0.13));
    const transformer = (x: number, up: boolean) => {
      const group = kit.group([x, 0.55, 0.1]);
      const iron = kit.material("#94A3B8");
      kit.box([0.95, 0.16, 0.3], iron, [0, 0.42, 0], group);
      kit.box([0.95, 0.16, 0.3], iron, [0, -0.42, 0], group);
      for (const side of [-1, 1]) {
        kit.box([0.16, 0.9, 0.3], iron, [side * 0.4, 0, 0], group);
        const many = side > 0 === up;
        const coil = kit.mesh(
          winding(0.22, 0.55, many ? 9 : 4, many ? 0.024 : 0.045),
          kit.metal(side < 0 ? INK.copper : "#0E9AA7"),
          [side * 0.4, 0, 0],
          group,
        );
        coil.rotation.z = Math.PI / 2;
      }
      kit.label(up ? "Step up" : "Step down", [x, 0.05, 0.9], {
        tone: up ? INK.copper : "#0E9AA7",
      });
    };
    transformer(-2.35, true);
    transformer(2.1, false);
    // Towers and hanging wires
    const towers = [-1.45, 0, 1.3];
    for (const x of towers) {
      for (const [dx, dz] of [
        [-0.24, -0.24],
        [0.24, -0.24],
        [-0.24, 0.24],
        [0.24, 0.24],
      ] as const)
        rod(
          kit,
          "#94A3B8",
          0.03,
        )([x + dx, 0.05, dz], [x + dx * 0.25, 3.35, dz * 0.25]);
      for (const y of [0.9, 1.75, 2.55]) {
        const s = 0.24 * (1 - (y / 3.35) * 0.75);
        rod(kit, "#94A3B8", 0.022)([x - s, y, s], [x + s, y + 0.4, s]);
        rod(kit, "#94A3B8", 0.022)([x + s, y, s], [x - s, y + 0.4, s]);
      }
      kit.box([0.08, 0.08, 1.7], kit.material("#94A3B8"), [x, 3.2, 0]);
    }
    const stops: V3[] = [
      [-2.05, 1.05, 0],
      [-1.45, 3.05, 0],
      [0, 3.05, 0],
      [1.3, 3.05, 0],
      [1.75, 1.05, 0],
    ];
    const wires = [-0.7, 0.7].map((z) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i < stops.length - 1; i++) {
        const [ax, ay] = stops[i];
        const [bx, by] = stops[i + 1];
        for (let k = 0; k < 8; k++) {
          const u = k / 8;
          const outer = i === 0 ? u : i === stops.length - 2 ? 1 - u : 1;
          points.push(
            new THREE.Vector3(
              ax + (bx - ax) * u,
              ay + (by - ay) * u - Math.sin(u * Math.PI) * 0.24,
              z * outer,
            ),
          );
        }
      }
      points.push(new THREE.Vector3(...stops[stops.length - 1]));
      const curve = new THREE.CatmullRomCurve3(points);
      const paint = kit.material("#475569");
      kit.mesh(new THREE.TubeGeometry(curve, 90, 0.035, 6), paint);
      return { curve, paint };
    });
    // Houses
    const windows = [2.95, 3.55, 3.2].map((x, i) => {
      const z = i === 2 ? 0.75 : -0.2;
      kit.box(
        [0.52, 0.55, 0.5],
        kit.material(["#E2C9A8", "#C9D8E8", "#E8CFCF"][i]),
        [x, 0.3, z],
      );
      const roof = kit.mesh(
        new THREE.ConeGeometry(0.48, 0.36, 4),
        kit.material("#B4533A"),
        [x, 0.75, z],
      );
      roof.rotation.y = Math.PI / 4;
      const pane = new THREE.MeshBasicMaterial({ color: "#475569" });
      kit.box([0.2, 0.2, 0.02], pane, [x, 0.32, z + 0.26]).userData.lift = 0.4;
      return pane;
    });
    const tokens = Array.from({ length: 26 }, (_, i) => ({
      ball: kit.ion("", INK.gold, 0.1),
      wire: i % 2,
      at: i / 26,
      lost: (i * 7) % 26,
    }));
    const arrive = column(kit, [3.75, 1.7, 0], 1.75, INK.good, 0.2);
    kit.label("Arrives", [3.65, 3.75, 0], { tone: INK.good });
    const tag = kit.label("", [0, 4, 0], { tone: INK.heat });
    const dark = new THREE.Color("#475569");
    const bright = new THREE.Color("#FFD34D");
    let phase = 0;
    return ({ dt, t, v }) => {
      const { loss, current } = line(v.u);
      const share = loss / POWER;
      phase = wrap(phase + dt * 0.075);
      wires.forEach(({ paint }) =>
        paint.color.copy(glow(clamp(share * 2.1) * 0.75, "#475569")),
      );
      tokens.forEach(({ ball, wire, at, lost }) => {
        const u = wrap(phase + at);
        wires[wire].curve.getPointAt(u, ball.position);
        // Lost tokens leave the wire on their way and rise as heat.
        const gone = lost < share * 26 - 0.2;
        const leave = 0.25 + ((lost * 5) % 26) / 26 / 2;
        const away = gone ? clamp((u - leave) * 5) : 0;
        ball.position.y += away * 0.75;
        ball.scale.setScalar(
          Math.max(0.01, Math.min(1, u * 14, (1 - u) * 14) * (1 - away)),
        );
      });
      puffs.forEach((puff, i) => {
        const u = (t * 0.22 + i / 6) % 1;
        puff.position.set(
          (i % 2 ? -3.8 : -3.35) + u * 0.35,
          1.9 + u * 1.3,
          -0.2,
        );
        puff.scale.setScalar(
          Math.max(0.01, (0.5 + u) * Math.min(1, (1 - u) * 2.5)),
        );
      });
      const reach = 1 - share;
      windows.forEach((pane) =>
        pane.color.copy(dark).lerp(bright, clamp((reach - 0.45) / 0.55)),
      );
      arrive(reach);
      tag(
        `I = ${num(current, 1)} A, loss ${num(share * 100, share < 0.05 ? 2 : 0)} %`,
      );
    };
  },
};

export default function PowerLine() {
  return <Stage lab={lab} />;
}
