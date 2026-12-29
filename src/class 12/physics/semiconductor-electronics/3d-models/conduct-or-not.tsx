"use client";

import React from "react";
import * as THREE from "three";
import {
  cell,
  clamp,
  flames,
  flow,
  mixColor,
  num,
  Stage,
  type Lab,
} from "../../shared/lab";
import { tag } from "../../shared/optics";
import { roam, SOLID } from "../../shared/solid";

const SAMPLES = [
  { name: "Copper", color: "#C8713A", kind: "Metal", rho: "1.7 × 10⁻⁸ Ω m" },
  {
    name: "Silicon",
    color: "#64748B",
    kind: "Semiconductor",
    rho: "about 10³ Ω m",
  },
  {
    name: "Rubber",
    color: "#3F2A2A",
    kind: "Insulator",
    rho: "about 10¹³ Ω m",
  },
];
const sample = (value: number) => SAMPLES[Math.min(2, Math.round(value))];
/** Share of the largest current, for the bulb and the electrons. */
const current = (kind: number, heat: number) =>
  kind < 0.5 ? 1 - 0.25 * heat : kind < 1.5 ? 0.02 + 0.68 * heat ** 1.5 : 0;

const raised = (power: number) =>
  `10${String(Math.round(power)).replace(/[-\d]/g, (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)])}`;
const kindOf = (power: number) =>
  power <= -5
    ? "Metal"
    : power <= -2
      ? "Metal or semiconductor"
      : power <= 6
        ? "Semiconductor"
        : power < 11
          ? "Between the groups"
          : "Insulator";

const lab: Lab = {
  title: "Does It Conduct?",
  badge: "ρ = 1/σ",
  view: { position: [0.3, 3.4, 9.2], target: [0, 1.9, 0] },
  controls: [
    {
      id: "m",
      label: "Sample in the clamps",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      modes: ["test"],
      display: (value) => sample(value).name,
    },
    {
      id: "h",
      label: "Flame",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      modes: ["test"],
      display: (value) => (value ? `${num(value * 100, 0)}%` : "off"),
    },
    {
      id: "r",
      label: "Resistivity",
      min: -8,
      max: 19,
      step: 1,
      initial: -8,
      modes: ["scale"],
      display: (value) => `${raised(value)} Ω m`,
    },
  ],
  readouts: (v, mode) =>
    mode === "scale"
      ? [
          ["Resistivity ρ", `${raised(v.r)} Ω m`],
          ["Conductivity σ = 1/ρ", `${raised(-v.r)} S/m`],
          ["Kind of solid", kindOf(v.r)],
        ]
      : [
          ["Kind of solid", sample(v.m).kind],
          ["Resistivity when cold", sample(v.m).rho],
          [
            "Bulb",
            current(v.m, v.h) > 0.5
              ? "bright"
              : current(v.m, v.h) > 0.1
                ? "weak"
                : "dark",
          ],
        ],
  modes: [
    {
      id: "test",
      label: "Test three solids",
      steps: [
        {
          title: "Copper: a metal",
          text: "Copper has a very large number of free electrons (yellow). They carry a large current, and the bulb shines brightly.",
          equation: "Metal: ρ ~ 10⁻² to 10⁻⁸ Ω m",
          set: { m: 0, h: 0 },
        },
        {
          title: "Rubber: an insulator",
          text: "In rubber all electrons are bound tightly. There are no free electrons, so no current flows and the bulb stays dark.",
          equation: "Insulator: ρ ~ 10¹¹ to 10¹⁹ Ω m",
          set: { m: 2, h: 0 },
        },
        {
          title: "Cold silicon",
          text: "Pure silicon has only very few free electrons at room temperature. The current is far too small to light the bulb.",
          equation: "Semiconductor: ρ ~ 10⁻⁵ to 10⁶ Ω m",
          set: { m: 1, h: 0 },
        },
        {
          title: "Heat the silicon",
          text: "The flame sets more electrons free. Now the silicon conducts and the bulb glows. A metal does the opposite: it conducts a little less when it is hot.",
          equation: "Hotter semiconductor → smaller resistance",
          set: { m: 1, h: 1 },
        },
      ],
      legend: [
        [SOLID.electron, "Free electrons"],
        ["#C8713A", "Copper"],
        ["#64748B", "Silicon"],
        ["#3F2A2A", "Rubber"],
      ],
      takeaway:
        "A solid conducts well when it has many free electrons. In a semiconductor heat can make them.",
    },
    {
      id: "scale",
      label: "Resistivity scale",
      steps: [
        {
          title: "Metals",
          text: "Move the pointer along the scale. Each mark stands for ten times more resistivity. Silver and copper stand at the left end.",
          equation: "ρ = 10⁻⁸ Ω m,  σ = 10⁸ S/m",
          set: { r: -8 },
        },
        {
          title: "Semiconductors",
          text: "The semiconductors fill the middle. Their resistivity can be changed over a wide range by adding a few foreign atoms.",
          set: { r: 1 },
        },
        {
          title: "Insulators",
          text: "At the right end the resistivity is 10²⁵ times larger than for metals. No other property of solids changes so much.",
          equation: "ρ = 10¹⁷ Ω m",
          set: { r: 17 },
        },
      ],
      legend: [
        ["#C8713A", "Metals"],
        ["#0E9AA7", "Semiconductors"],
        ["#7C3AED", "Insulators"],
      ],
      takeaway:
        "Semiconductors lie between metals and insulators. The ranges are only a rough guide.",
    },
  ],
  build(kit, mode) {
    if (mode === "scale") {
      const width = 7.8;
      const place = (power: number) => -width / 2 + ((power + 8) / 27) * width;
      kit.box([width + 0.4, 0.12, 0.9], kit.material("#E2E8F0"), [0, 0.95, 0]);
      kit.shadow(0, 0.2, 9, 2.4);
      const zones: [string, number, number, string, number][] = [
        ["Metals", -8, -2, "#C8713A", 0],
        ["Semiconductors", -5, 6, "#0E9AA7", 1],
        ["Insulators", 11, 19, "#7C3AED", 0],
      ];
      zones.forEach(([name, from, to, color, row]) => {
        const x = (place(from) + place(to)) / 2;
        kit.box(
          [place(to) - place(from), 0.24, 0.62],
          kit.material(color, { roughness: 0.4 }),
          [x, 1.15 + row * 0.26, 0],
        );
        kit.label(name, [x, 0.5, 0.6], { tone: color });
      });
      for (let p = -8; p <= 19; p++) {
        const tall = p % 5 === 0 || p === -8 || p === 19 ? 0.34 : 0.17;
        kit.box([0.02, 0.02, tall], kit.material("#475569"), [
          place(p),
          1.02,
          0.45 + tall / 2,
        ]);
      }
      const things: [string, number, () => void][] = [
        [
          "Copper wire",
          -8,
          () => {
            const coil = kit.mesh(
              new THREE.TorusGeometry(0.3, 0.07, 10, 40),
              kit.metal("#C8713A"),
              [place(-7.4), 2.35, 0],
            );
            coil.rotation.y = 0.5;
          },
        ],
        [
          "Silicon chip",
          3,
          () => {
            kit.box([0.72, 0.1, 0.56], kit.material("#334155"), [
              place(2),
              2.2,
              0,
            ]);
            for (const z of [-0.33, 0.33])
              for (const x of [-0.26, -0.09, 0.09, 0.26])
                kit.box([0.06, 0.04, 0.16], kit.metal("#CBD5E1"), [
                  place(2) + x,
                  2.17,
                  z,
                ]);
          },
        ],
        [
          "Rubber glove",
          14,
          () => {
            const paint = kit.material("#F0803C");
            kit.box([0.46, 0.5, 0.16], paint, [place(14.5), 2.15, 0]);
            for (let i = 0; i < 4; i++)
              kit.mesh(new THREE.CapsuleGeometry(0.052, 0.3, 6, 12), paint, [
                place(14.5) - 0.17 + i * 0.115,
                2.52 + (i === 1 || i === 2 ? 0.07 : 0),
                0,
              ]);
          },
        ],
      ];
      for (const [name, power, make] of things) {
        make();
        const x = place(power === -8 ? -7.4 : power === 3 ? 2 : 14.5);
        kit.label(name, [x, 2.98, 0]);
      }
      const pointer = kit.group();
      const tip = kit.mesh(
        new THREE.ConeGeometry(0.17, 0.42, 20),
        kit.material("#C0222E", { clearcoat: 1 }),
        [0, 0, 0],
        pointer,
      );
      tip.rotation.x = Math.PI;
      const value = kit.label("", [0, 0.42, 0], {
        parent: pointer,
        tone: "#C0222E",
      });
      return ({ v, t }) => {
        pointer.position.set(place(v.r), 1.82 + 0.03 * Math.sin(t * 3), 0.42);
        value(`${raised(v.r)} Ω m`);
      };
    }

    const top = 2.55;
    cell(kit, [-0.1, 0.45, 0.4], { size: 0.95 });
    kit.shadow(0, 0.4, 7, 3);
    const curve = kit.wire(
      [
        [-1.35, top, 0],
        [-3, top, 0],
        [-3, 0.45, 0.4],
        [-0.72, 0.45, 0.4],
      ],
      "#475569",
      0.05,
    );
    const second = kit.wire(
      [
        [0.65, 0.45, 0.4],
        [3, 0.45, 0.4],
        [3, 1.15, 0.2],
        [3, 1.2, 0.2],
      ],
      "#475569",
      0.05,
    );
    const third = kit.wire(
      [
        [3, 1.5, 0],
        [3, top, 0],
        [1.35, top, 0],
      ],
      "#475569",
      0.05,
    );
    const bulb = kit.bulb([3, 1.38, 0.1]);
    for (const side of [-1, 1]) {
      kit.box([0.3, 0.72, 0.72], kit.metal("#94A3B8"), [side * 1.3, top, 0]);
      kit.cylinder(0.05, 1.9, kit.metal("#94A3B8"), [side * 1.3, 1.2, -0.3]);
    }
    const paint = kit.material("#C8713A", { opacity: 0.42 });
    const rod = kit.cylinder(0.34, 2.35, paint, [0, top, 0]);
    rod.rotation.z = Math.PI / 2;
    const end = kit.metal("#C8713A");
    for (const side of [-1, 1]) {
      const cap = kit.cylinder(0.345, 0.1, end, [side * 1.12, top, 0]);
      cap.rotation.z = Math.PI / 2;
    }
    const fire = flames(kit, [0, 1.12, 0], 4, 0.42);
    const name = tag(kit, "Copper");
    const free = kit.electrons(26);
    const runs = [curve, second, third].map((line, i) =>
      flow(kit, line, i === 1 ? 8 : 6),
    );
    kit.label("Bulb", [3.62, 1.95, 0]);
    let drift = 0;
    return ({ t, dt, v }) => {
      const share = current(v.m, v.h);
      const first = clamp(v.m);
      const next = clamp(v.m - 1);
      const tone = mixColor(SAMPLES[0].color, SAMPLES[1].color, first).lerp(
        new THREE.Color(SAMPLES[2].color),
        next,
      );
      paint.color.copy(tone);
      end.color.copy(tone);
      name([0, top + 0.62, 0], true, sample(v.m).name);
      fire(v.h, t);
      bulb.set(share);
      drift += dt * share * 0.55;
      const count =
        v.m < 0.5 ? 26 : v.m < 1.5 ? 2 + Math.round(15 * v.h ** 1.5) : 0;
      free.forEach((ball, i) => {
        ball.visible = i < count;
        const [x, y, z] = roam(i, t, [0, top, 0], [2.1, 0.36, 0.3], 2.4);
        // The left wire comes from the negative pole, so electrons drift to the right.
        const moved = ((((x + 1.05 + drift) % 2.1) + 2.1) % 2.1) - 1.05;
        ball.position.set(moved, y, z);
      });
      runs.forEach((run, i) =>
        run(dt, (i === 1 ? -0.16 : i ? -0.2 : -0.12) * share, share > 0.03),
      );
    };
  },
};

export default function ConductOrNot() {
  return <Stage lab={lab} />;
}
