"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  flames,
  glow,
  INK,
  num,
  plot,
  spread,
  Stage,
  winding,
  wrap,
  type Lab,
} from "../../shared/lab";

const COLOR = { metal: "#C8713A", semi: "#2F6FE0", alloy: "#0E9AA7" };
const metal = (rise: number) => 1 + 0.0039 * rise;
const alloy = (rise: number) => 1 + 1.7e-4 * rise;
/** Silicon-like fall with an energy gap of 1.1 eV. Shown against its cold value. */
const semi = (rise: number) =>
  Math.exp((0.35 / 8.62e-5) * (1 / (300 + rise) - 1 / 300));
const coil = (t: number) => (230 / 3.2) * alloy(t - 27);

const lab: Lab = {
  title: "What Heat Does to Resistance",
  badge: "ρ = m / ne²τ",
  view: { position: [0.3, 3, 9.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "h",
      label: "Temperature rise",
      unit: "°C",
      min: 0,
      max: 400,
      step: 10,
      initial: 0,
      modes: ["metal", "semi", "alloy"],
    },
    {
      id: "t",
      label: "Temperature of the coil",
      unit: "°C",
      min: 27,
      max: 1027,
      step: 10,
      initial: 27,
      modes: ["heater"],
    },
  ],
  readouts: (v, mode) =>
    mode === "heater"
      ? [
          ["Resistance", `${num(coil(v.t), 1)} Ω`],
          ["Current from 230 V", `${num(230 / coil(v.t))} A`],
        ]
      : [
          [
            "Resistivity compared with cold",
            `${num({ metal, semi, alloy }[mode as "metal"](v.h), 3)} ×`,
          ],
          [
            "Free carriers n",
            mode === "semi" ? "rise strongly" : "do not change",
          ],
          [
            "Relaxation time τ",
            v.h < 5
              ? "normal"
              : mode === "alloy"
                ? "almost the same"
                : "shorter",
          ],
        ],
  modes: [
    {
      id: "metal",
      label: "Metal",
      steps: [
        {
          title: "A cool metal",
          text: "The ions hardly vibrate. The electrons slip through with few collisions.",
          set: { h: 0 },
        },
        {
          title: "Heat it",
          text: "The ions shake strongly and get in the way. Collisions come more often, so τ becomes smaller. The number of free electrons stays the same.",
          equation: "ρ ∝ 1 / τ",
          set: { h: 200 },
        },
        {
          title: "The graph climbs",
          text: "The resistance of a metal rises almost along a straight line.",
          equation: "R_t = R_o (1 + αΔt), α positive",
          set: { h: 400 },
        },
      ],
      legend: [
        [INK.electron, "Free electron"],
        [INK.ion, "Metal ion"],
        [COLOR.metal, "Metal"],
      ],
      takeaway:
        "In a metal n is fixed and τ falls with heat, so the resistivity rises.",
    },
    {
      id: "semi",
      label: "Semiconductor",
      steps: [
        {
          title: "Cold: few carriers",
          text: "Most electrons are locked in bonds. Only a few are free, so the resistance is high.",
          set: { h: 0 },
        },
        {
          title: "Heat sets electrons free",
          text: "Vibrations break bonds. The number of carriers grows much faster than τ falls.",
          set: { h: 150 },
        },
        {
          title: "The graph dives",
          text: "The resistivity drops steeply. So α is negative for semiconductors.",
          equation: "n ↑↑ , τ ↓ → ρ ↓",
          set: { h: 400 },
        },
      ],
      legend: [
        [INK.electron, "Free electron"],
        ["#6B7A99", "Atom"],
        [COLOR.semi, "Semiconductor"],
      ],
      takeaway:
        "In a semiconductor heating frees many more carriers, so the resistivity falls.",
    },
    {
      id: "alloy",
      label: "Alloy",
      steps: [
        {
          title: "A mixed lattice",
          text: "Nichrome has different atoms in no regular order. Electrons collide often even when it is cold.",
          set: { h: 0 },
        },
        {
          title: "Heat adds very little",
          text: "The extra vibrations hardly change a path that is already crowded. The line stays nearly flat.",
          equation: "α ≈ 0",
          set: { h: 400 },
        },
      ],
      legend: [
        [INK.electron, "Free electron"],
        ["#94A3B8", "Nickel"],
        ["#5B7C99", "Chromium"],
        [COLOR.alloy, "Alloy"],
      ],
      takeaway:
        "Alloys such as manganin and constantan are used for standard resistors because α is almost zero.",
    },
    {
      id: "heater",
      label: "Heater coil",
      steps: [
        {
          title: "Switch on at 27 °C",
          text: "A nichrome element on 230 V first draws 3.2 A.",
          equation: "R₁ = 230 / 3.2 = 71.9 Ω",
          set: { t: 27 },
        },
        {
          title: "It heats up",
          text: "The coil begins to glow. Its resistance grows a little, so the current falls.",
          set: { t: 450 },
        },
        {
          title: "Steady at 2.8 A",
          text: "When the current settles at 2.8 A, the resistance is 82.1 Ω. The temperature rise is about 840 °C.",
          equation: "t₂ − t₁ = (R₂ − R₁) / (R₁α)",
          set: { t: 867 },
        },
      ],
      legend: [
        ["#F2590D", "Hot nichrome coil"],
        [COLOR.alloy, "Its resistance"],
      ],
      takeaway:
        "The change of resistance works as a thermometer: 27 °C + 840 °C = 867 °C.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-2.1, 0, 4.4, 2.2);
    if (mode === "heater") {
      const paint = kit.material("#94A3B8");
      kit.mesh(winding(0.48, 3, 9, 0.075), paint, [-2.1, 2.2, 0]);
      for (const side of [-1, 1]) {
        kit.box([0.22, 1.9, 0.6], kit.material(INK.dark), [
          -2.1 + side * 1.72,
          1.6,
          0,
        ]);
        kit.cylinder(0.09, 0.4, kit.metal(INK.gold), [
          -2.1 + side * 1.72,
          2.7,
          0,
        ]);
      }
      const halo = kit.material("#F97316", { opacity: 0.15 });
      kit.cylinder(0.8, 2.9, halo, [-2.1, 2.2, 0]).rotation.z = Math.PI / 2;
      const meter = kit.meter([-2.1, 0.85, 0.7]);
      const graph = plot(
        kit,
        [0.75, 0.75, 0],
        3.1,
        2.6,
        ["Temperature (°C)", "Resistance (Ω)"],
        [0, 1100],
        [0, 100],
      );
      graph.curve(COLOR.alloy)(coil, 0, 1050, 27);
      const dot = graph.dot(INK.current);
      const tag = kit.group([0, 0, 0], graph.group);
      const value = kit.label("", [0, 0.4, 0.1], {
        parent: tag,
        tone: COLOR.alloy,
      });
      return ({ v }) => {
        const heat = clamp((v.t - 27) / 1000);
        paint.color.copy(glow(0.05 + heat * 0.72));
        halo.opacity = 0.02 + heat * 0.3;
        meter.set(`${(230 / coil(v.t)).toFixed(2)} A`);
        dot(v.t, coil(v.t));
        tag.position.set(...graph.place(v.t, coil(v.t)));
        value(`${num(coil(v.t), 1)} Ω`);
      };
    }
    const crystal = mode === "semi" ? "#6B7A99" : INK.ion;
    kit.box(
      [3.7, 2.7, 1.4],
      kit.material("#E2E8F0", { opacity: 0.25 }),
      [-2.15, 2.35, 0],
    );
    const homes = Array.from(
      { length: 20 },
      (_, i) =>
        new THREE.Vector3(
          -3.65 + (i % 5) * 0.75,
          1.3 + Math.floor(i / 5) * 0.7,
          -0.1,
        ),
    );
    const ions = homes.map((_, i) =>
      kit.ion(
        mode === "semi" ? "" : "+",
        mode === "alloy"
          ? spread(i, 1) > 0.35
            ? "#94A3B8"
            : "#5B7C99"
          : crystal,
        mode === "alloy" ? 0.17 + spread(i) * 0.08 : 0.2,
      ),
    );
    const electrons = Array.from({ length: 16 }, () =>
      kit.ion("−", INK.electron, 0.115, undefined, "#713f12"),
    );
    const fire = flames(kit, [-2.15, 0.32, 0.3], 5, 0.62);
    const graph = plot(
      kit,
      [0.75, 0.75, 0],
      3.1,
      2.7,
      ["Temperature rise (°C)", "ρ compared with cold"],
      [0, 400],
      [0, 2.8],
    );
    const all = { metal, semi, alloy };
    (Object.keys(all) as (keyof typeof all)[]).forEach((name) =>
      graph.curve(
        name === mode ? COLOR[name] : "#CBD5E1",
        name === mode ? 0.055 : 0.03,
      )(all[name]),
    );
    kit.label("Metal", [2.5, 3.2, 0.2], { tone: COLOR.metal });
    kit.label("Alloy", [3.3, 2.05, 0.2], { tone: COLOR.alloy });
    kit.label("Semiconductor", [2.1, 1.2, 0.2], { tone: COLOR.semi });
    const dot = graph.dot(COLOR[mode as "metal"], 0.15);
    let phase = 0;
    return ({ dt, t, v }) => {
      const heat = v.h / 400;
      const shake = 0.015 + heat * 0.1;
      ions.forEach((ball, i) =>
        ball.position.set(
          homes[i].x + Math.sin(t * 10 + i * 1.7) * shake,
          homes[i].y + Math.cos(t * 9 + i * 2.3) * shake,
          homes[i].z,
        ),
      );
      phase +=
        dt *
        (mode === "metal" ? 0.16 / metal(v.h) : mode === "alloy" ? 0.06 : 0.1);
      const shown = mode === "semi" ? 2 + Math.round(heat * 14) : 12;
      electrons.forEach((ball, i) => {
        ball.visible = i < shown;
        const u = wrap(phase + spread(i, 0));
        const bumps = 5 + heat * 9;
        ball.position.set(
          -0.45 - u * 3.4,
          1.65 +
            spread(i, 1) * 1.45 +
            Math.sin(u * bumps * Math.PI + i * 2) * (0.1 + heat * 0.09),
          0.42,
        );
      });
      fire(heat, t);
      dot(v.h, all[mode as "metal"](v.h));
    };
  },
};

export default function HotConductors() {
  return <Stage lab={lab} />;
}
