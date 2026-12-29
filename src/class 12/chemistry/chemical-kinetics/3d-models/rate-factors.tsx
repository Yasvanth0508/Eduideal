"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import {
  COLORS,
  noise,
  smooth,
  wrap,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import {
  Stage,
  type Lab,
  type Mode,
} from "../../electrochemistry/3d-models/stage";
import { grow, mix } from "../../biomolecules/3d-models/mol";
import { GO, HUE, pace } from "../../electrochemistry/3d-models/reaction";
import { gauge, swarm, TONE } from "./parts";

const X = 2.25;
const RUN = 100;

/** How many times faster vessel B runs than vessel A. */
const faster = (mode: string, v: Record<string, number>) =>
  ({
    concentration: v.conc,
    temperature: 2 ** ((v.temp - 300) / 10),
    catalyst: 5,
    surface: v.cut,
    radiation: v.light / 100,
  })[mode] ?? 1;
const done = (time: number, factor: number) =>
  1 - Math.exp(-0.0028 * time * factor);

const three = (
  id: string,
  label: string,
  titles: [string, string, string],
  texts: [string, string, string],
  legend: Mode["legend"],
  takeaway: string,
  equation?: string,
  demo: Record<string, number> = {},
): Mode => ({
  id,
  label,
  steps: titles.map((title, i) => ({
    title,
    text: texts[i],
    equation: i === 1 ? undefined : equation,
    set: { go: i ? RUN : 0, ...demo },
  })),
  legend,
  takeaway,
});
const legend: Mode["legend"] = [
  [TONE.reactant, "Reactant"],
  [TONE.product, "Product"],
];

export const lab: Lab = {
  title: "What Changes the Rate?",
  badge: "3.1–3.6 · A AND B COMPARED",
  view: { position: [0.3, 3.6, 9.8], target: [0.2, 1.65, 0] },
  controls: [
    { ...GO, label: "Time", display: (v) => `${(v / 5).toFixed(0)} s` },
    {
      id: "conc",
      label: "Concentration in B",
      min: 1,
      max: 3,
      step: 0.5,
      initial: 2,
      display: (v) => `${v} × A`,
      modes: ["concentration"],
    },
    {
      id: "temp",
      label: "Temperature of B",
      unit: "K",
      min: 300,
      max: 330,
      step: 5,
      initial: 320,
      modes: ["temperature"],
    },
    {
      id: "cut",
      label: "Marble in B",
      min: 1,
      max: 3,
      step: 1,
      initial: 3,
      display: (v) => (v === 1 ? "1 block" : `${v ** 3} pieces`),
      modes: ["surface"],
    },
    {
      id: "light",
      label: "Light on B",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 80,
      modes: ["radiation"],
    },
  ],
  readouts: (v, mode) =>
    mode === "nature"
      ? [
          ["A · Ag⁺ + Cl⁻", v.go > 20 ? "Finished almost at once" : "Ready"],
          ["B · H₂ + I₂ at room temperature", "Hardly any change"],
        ]
      : mode === "radiation"
        ? [
            ["A · in the dark", "No visible change"],
            ["B · in light", v.light ? `${v.light} % light` : "Light is off"],
          ]
        : [
            ["B compared with A", `${faster(mode, v).toFixed(1)} × faster`],
            ...(mode === "surface"
              ? ([["Exposed area of B", `${v.cut} × A`]] as [string, string][])
              : []),
          ],
  modes: [
    three(
      "nature",
      "Reactants",
      ["Ions and molecules", "Start both", "Bonds take time to break"],
      [
        "Beaker A holds silver ions and chloride ions. Jar B holds H₂ and I₂ molecules.",
        "White silver chloride forms in A straight away. Nothing seems to happen in B at room temperature.",
        "In A no bond has to break, so the ions simply join. In B the strong H–H and I–I bonds must break first.",
      ],
      [
        [HUE.K, "Ag⁺"],
        [HUE.Cl, "Cl⁻"],
        ["#CBD5E1", "AgCl solid"],
        [HUE.I, "I₂"],
      ],
      "Different bonds need different amounts of energy to break, so different reactants react at different rates.",
      "Ag⁺ + Cl⁻ → AgCl↓",
    ),
    three(
      "concentration",
      "Concentration",
      ["Few and many", "Run both", "More collisions"],
      [
        "Both beakers have the same volume and temperature. B holds more reactant.",
        "Product collects faster in B. Compare the two red columns.",
        "Crowded molecules meet more often each second. White flashes mark the collisions.",
      ],
      legend,
      "The greater the concentration of a reactant, the faster the reaction. A first order reaction is shown.",
      "Rate = k[R]",
      { conc: 2 },
    ),
    three(
      "temperature",
      "Temperature",
      ["Cool and warm", "Run both", "More molecules get over the barrier"],
      [
        "A stays at 300 K. B stands on a hot plate.",
        "B forms product much faster.",
        "The molecules move only slightly faster, but many more of them now have the energy needed to react.",
      ],
      [...legend, ["#F97316", "Hot plate"]],
      "For many reactions the rate about doubles for every 10 K rise.",
      "+10 K → rate × 2",
      { temp: 320 },
    ),
    three(
      "catalyst",
      "Catalyst",
      ["Same reactants", "Run both", "The catalyst is still there"],
      [
        "Both beakers start alike, but B also holds a solid catalyst.",
        "Product forms faster around the purple catalyst.",
        "The catalyst offers an easier path. It is not used up, so all of it remains at the end.",
      ],
      [...legend, [TONE.catalyst, "Catalyst"]],
      "A catalyst speeds up a reaction without being consumed.",
    ),
    three(
      "surface",
      "Surface area",
      ["One block or many pieces", "Add acid", "More surface to attack"],
      [
        "Both beakers hold the same mass of marble. In B it is cut into smaller pieces.",
        "Bubbles of carbon dioxide rise faster in B and its marble shrinks sooner.",
        "Acid can only attack marble at its surface. Cutting each edge into three gives three times the area.",
      ],
      [
        ["#C3CAD3", "Marble"],
        ["#BFE3C9", "Hydrochloric acid"],
        ["#FFFFFF", "CO₂ bubbles"],
      ],
      "The greater the surface area, the faster the reaction. A powder reacts faster than a lump.",
      "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",
      { cut: 3 },
    ),
    three(
      "radiation",
      "Light",
      ["Dark and bright", "Switch on the lamp", "Light supplies the energy"],
      [
        "Both jars hold hydrogen and chlorine. A is kept in the dark.",
        "Light falls on B and hydrogen chloride forms there. A stays the same.",
        "Light energy breaks Cl–Cl bonds and starts the reaction. Brighter light starts more of them.",
      ],
      [...legend, ["#FACC15", "Light"]],
      "The rate of some reactions increases with the intensity of light.",
      "H₂ + Cl₂ → 2HCl",
      { light: 80 },
    ),
  ],
  build(kit, mode) {
    const run = pace(17);
    const liquid = mode === "nature" || mode === "surface" ? 1.9 : 0.02;
    const color = mode === "surface" ? "#BFE3C9" : "#BFE0F7";
    const names: Record<string, [string, string]> = {
      nature: ["A · Ions", "B · Covalent molecules"],
      concentration: ["A · Dilute", "B · Concentrated"],
      temperature: ["A · 300 K", "B · Heated"],
      catalyst: ["A · No catalyst", "B · With catalyst"],
      surface: ["A · One block", "B · Cut into pieces"],
      radiation: ["A · Dark", "B · Light"],
    };
    const base = mode === "temperature" ? 0.3 : 0;
    [-X, X].forEach((x, i) => {
      kit.beaker(
        [x, base, 0],
        1.3,
        2.6,
        color,
        mode === "nature" && i ? 0.02 : liquid,
      );
      kit.label(names[mode][i], [x, base + 2.95, 0], {
        tone: i ? COLORS.brand : TONE.bad,
      });
    });
    if (mode === "nature") return nature(kit, run);

    const made = [-X, X].map((x) =>
      gauge(kit, [x + 1.72, 0, 0.5], 2.2, TONE.product, 0.15),
    );
    [-X, X].forEach((x) =>
      kit.label(mode === "surface" ? "CO₂" : "Product", [x + 1.72, 2.5, 0.5]),
    );

    if (mode === "surface") {
      const marble = kit.material("#C3CAD3", { roughness: 0.6 });
      const block = kit.box([1.1, 1.1, 1.1], marble, [-X, 0.6, 0]);
      block.rotation.y = 0.4;
      const sets = [1, 2, 3].map((n) => {
        const group = kit.group([X, 0, 0]);
        group.rotation.y = 0.4;
        const edge = 1.1 / n;
        const pitch = edge * 1.16;
        for (let i = 0; i < n ** 3; i++) {
          kit.box(
            [edge, edge, edge],
            marble,
            [
              ((i % n) - (n - 1) / 2) * pitch,
              edge / 2 + 0.05 + Math.floor(i / n ** 2) * pitch,
              ((Math.floor(i / n) % n) - (n - 1) / 2) * pitch,
            ],
            group,
          );
        }
        return group;
      });
      const foam = [
        kit.bubbles(5, "#ffffff", 0.075),
        kit.bubbles(5, "#ffffff", 0.075),
        kit.bubbles(9, "#ffffff", 0.075),
      ];
      return ({ t, dt, v }) => {
        const time = run(v.go, dt);
        const parts = Math.round(v.cut);
        const a = done(time, 1);
        const b = done(time, v.cut);
        const shrink = (part: number) => Math.cbrt(1 - part);
        block.scale.setScalar(shrink(a));
        block.position.y = 0.05 + 0.55 * shrink(a);
        sets.forEach((group, i) => {
          group.visible = i + 1 === parts;
          group.children.forEach((piece) => piece.scale.setScalar(shrink(b)));
        });
        const on = time > 1;
        foam[0](t, [-X, 0.5, 0], 1.35, [1, 0.6, 1], on, 0.35);
        foam[1](t + 3, [X, 0.5, 0], 1.35, [1.2, 0.7, 1.1], on, 0.4);
        foam[2](t, [X, 0.5, 0], 1.35, [1.4, 0.8, 1.3], on && parts > 1, 0.5);
        made[0](a);
        made[1](b);
      };
    }

    const many = mode === "concentration" ? 30 : 16;
    const few = mode === "concentration" ? 10 : 16;
    const jars = [few, many].map((count, i) =>
      swarm(
        kit,
        [i ? X : -X, base, 0],
        1.22,
        2.45,
        Array.from({ length: count }, () => TONE.reactant),
        0.16,
        i * 9,
      ),
    );

    let heat: THREE.MeshMatcapMaterial | null = null;
    if (mode === "temperature") {
      [-X, X].forEach((x, i) => {
        kit.cylinder(1.5, 0.22, kit.metal("#64748B"), [x, 0.11, 0]);
        const plate = kit.material(i ? "#F97316" : "#CBD5E1");
        kit.cylinder(1.3, 0.06, plate, [x, 0.25, 0]);
        if (i) heat = plate;
      });
    }
    if (mode === "catalyst") {
      const purple = kit.material(TONE.catalyst, { roughness: 0.3 });
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const piece = kit.box([0.36, 0.26, 0.36], purple, [
          X + Math.cos(angle) * 0.66,
          0.2,
          Math.sin(angle) * 0.66,
        ]);
        piece.rotation.y = i * 0.7;
      }
      kit.label("Catalyst", [X, 0.3, 1.5], { tone: TONE.catalyst });
    }
    const rays: THREE.Object3D[] = [];
    let beam: THREE.Mesh | null = null;
    if (mode === "radiation") {
      const dark = new THREE.MeshBasicMaterial({ color: "#475569" });
      kit.box([3.1, 2.75, 0.06], dark, [-X, 1.4, -1.5]).userData.lift = -6;
      const lamp = kit.group([X + 1.2, 4.15, 0.4]);
      lamp.rotation.z = -0.5;
      kit.cylinder(0.16, 0.4, kit.metal("#64748B"), [0, 0.3, 0], lamp);
      kit.cylinder(0.48, 0.45, kit.material("#334155"), [0, 0, 0], lamp, 0.16);
      kit.mesh(
        new THREE.SphereGeometry(0.2, 16, 12),
        kit.material("#FDE68A", { clearcoat: 1 }),
        [0, -0.22, 0],
        lamp,
      );
      beam = kit.cylinder(
        1.05,
        2.5,
        kit.material("#FDE047", { opacity: 0.24 }),
        [-0.02, -1.5, 0],
        lamp,
        0.36,
      );
      for (let i = 0; i < 8; i++) rays.push(kit.ion("", "#FACC15", 0.07, lamp));
    }

    const hits = [0, 0];
    return ({ t, dt, v }) => {
      const time = run(v.go, dt);
      const factor = faster(mode, v);
      jars.forEach((jar, i) => {
        const shown =
          i && mode === "concentration" ? Math.round(10 * v.conc) : few;
        jar.items.forEach(({ ball }, k) => {
          ball.visible = k < shown;
        });
        const rate =
          mode === "radiation" ? (i ? factor * 6 : 0) : i ? factor : 1;
        // In the concentration demo each molecule reacts equally often.
        const part = done(time, mode === "concentration" ? 2 : rate);
        const changed = Math.round(part * shown);
        jar.items.forEach(({ paint }, k) =>
          paint(k < changed ? TONE.product : TONE.reactant),
        );
        const warm = i && mode === "temperature" ? Math.sqrt(v.temp / 300) : 1;
        jar.move(dt, 1.05 * warm, (a, b, place) => {
          hits[i]++;
          if (mode === "concentration" || hits[i] % 3 === 0)
            jar.spark(place, "#ffffff");
        });
        made[i](mode === "concentration" ? (part * shown) / 16 : part);
      });
      heat?.color
        .set("#CBD5E1")
        .lerp(new THREE.Color("#F2590D"), smooth(v.temp, 300, 325));
      const lit = v.light / 100;
      if (beam) (beam.material as THREE.Material).opacity = 0.02 + 0.28 * lit;
      rays.forEach((ray, i) => {
        const u = wrap(t * 0.8 + i / rays.length);
        ray.position.set(
          (noise(i, 2) - 0.5) * (0.4 + u * 1.3),
          -0.3 - u * 2.4,
          (noise(i, 5) - 0.5) * (0.4 + u),
        );
        grow(ray, lit > i / rays.length ? 1 : 0);
      });
    };
  },
};

/** Ions join at once; covalent molecules only bounce. */
function nature(kit: Kit, run: ReturnType<typeof pace>) {
  const pairs = [0, 1, 2, 3, 4, 5].map((i) => {
    const angle = (i * Math.PI) / 3;
    const spot = (turn: number, reach: number, y: number): V3 => [
      -X + Math.cos(angle + turn) * reach,
      y,
      Math.sin(angle + turn) * reach,
    ];
    const silver = kit.ion("Ag⁺", HUE.K, 0.21);
    const chloride = kit.ion("Cl⁻", HUE.Cl, 0.21);
    const solid = kit.box(
      [0.44, 0.24, 0.3],
      kit.material("#E8EDF3", { roughness: 0.7 }),
      spot(0, 0.62, 0.2),
    );
    solid.rotation.y = i;
    return {
      silver,
      chloride,
      solid,
      from: spot(0, 0.88, 0.6 + (i % 3) * 0.5),
      other: spot(0.9, 0.7, 0.85 + ((i + 1) % 3) * 0.45),
      meet: spot(0.4, 0.62, 0.85 + (i % 2) * 0.35),
      rest: spot(0, 0.62, 0.2),
    };
  });
  kit.label("AgCl", [-X, 0.35, 1.6], { steps: [1, 2] });
  const gas = [0, 1, 2, 3, 4, 5].map((i) => {
    const iodine = i % 2 === 1;
    const group = kit.group();
    const radius = iodine ? 0.24 : 0.16;
    for (const side of [-1, 1]) {
      kit.ion(
        iodine ? "I" : "H",
        iodine ? HUE.I : "#E9EEF4",
        radius,
        group,
        iodine ? "#ffffff" : "#334155",
      ).position.x = side * radius * 0.95;
    }
    return group;
  });
  return ({
    t,
    dt,
    v,
  }: {
    t: number;
    dt: number;
    v: Record<string, number>;
  }) => {
    const u = run(v.go, dt) / 100;
    pairs.forEach(({ silver, chloride, solid, from, other, meet, rest }, i) => {
      const join = smooth(u, 0.04 + i * 0.02, 0.28 + i * 0.02);
      const sink = smooth(u, 0.3 + i * 0.02, 0.5 + i * 0.03);
      const bob = Math.sin(t * 1.4 + i) * 0.05 * (1 - join);
      const place = (start: V3, side: number): V3 => {
        const [x, y, z] = mix(mix(start, meet, join), rest, sink);
        return [x + side * 0.16 * join, y + bob, z];
      };
      silver.position.set(...place(from, -1));
      chloride.position.set(...place(other, 1));
      grow(silver, 1 - smooth(u, 0.34 + i * 0.02, 0.48 + i * 0.03));
      grow(chloride, 1 - smooth(u, 0.34 + i * 0.02, 0.48 + i * 0.03));
      grow(solid, smooth(u, 0.36 + i * 0.02, 0.52 + i * 0.03));
    });
    gas.forEach((group, i) => {
      const s = t * (0.55 + (i % 3) * 0.12) + i * 2.1;
      group.position.set(
        X + Math.sin(s) * 0.72,
        1.25 + Math.sin(s * 0.83 + i) * 0.8,
        Math.cos(s * 1.13 + i) * 0.66,
      );
      group.rotation.set(s * 0.6, s * 0.4, s * 0.8);
    });
  };
}

export default function RateFactors() {
  return <Stage lab={lab} about={ABOUT["rate-factors"]} />;
}
