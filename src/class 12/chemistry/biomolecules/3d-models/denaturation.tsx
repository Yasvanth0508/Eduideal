"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, noise, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { bond, dots, mix, smooth } from "./mol";

const COUNT = 15;
const CHAINS: { colour: string; home: V3 }[] = [
  { colour: "#2F6FE0", home: [-1.0, 1.95, 0.35] },
  { colour: "#2E9E5B", home: [1.0, 2.15, 0.2] },
  { colour: "#B9649A", home: [0.05, 2.95, -0.35] },
];

/** Compact ball: a spiral wrapped over a small sphere. */
const native = (i: number): V3 => {
  const u = i / (COUNT - 1);
  const y = 1 - 2 * u;
  const r = Math.sqrt(Math.max(0.05, 1 - y * y));
  const turn = u * Math.PI * 5.2;
  return [Math.cos(turn) * r * 0.58, y * 0.52, Math.sin(turn) * r * 0.58];
};
/** Loose, opened-out thread. */
const open = (i: number, k: number): V3 => {
  const u = i / (COUNT - 1) - 0.5;
  return [
    u * 2.7 * Math.cos(k * 1.05) + Math.sin(i * 1.3 + k) * 0.2,
    u * 1.5 * Math.sin(k * 1.05 + 0.4) + Math.cos(i * 1.7 + k * 2) * 0.26,
    (noise(i, k + 3) - 0.5) * 0.9,
  ];
};

export const lab: Lab = {
  title: "Boiling an Egg: Denaturation",
  badge: "7.5 · 10.6 · LOSING THE FOLD",
  view: { position: [2.2, 4.5, 10], target: [0.35, 2.25, 0] },
  controls: [
    {
      id: "heat",
      label: "Temperature",
      unit: "°C",
      min: 20,
      max: 100,
      step: 1,
      initial: 20,
    },
  ],
  readouts: (v) => [
    [
      "Egg white",
      v.heat < 58
        ? "Clear and runny"
        : v.heat < 78
          ? "Turning cloudy"
          : "White and solid",
    ],
    [
      "Secondary and tertiary structure",
      v.heat < 58 ? "Intact" : v.heat < 75 ? "Breaking" : "Lost",
    ],
    ["Primary structure", "Intact"],
  ],
  modes: [
    {
      id: "egg",
      label: "Egg white",
      steps: [
        {
          title: "Native protein",
          text: "Egg white is mostly water and globular proteins such as albumin. Each chain is folded into a compact ball that dissolves well.",
          set: { heat: 20 },
        },
        {
          title: "Heat breaks the weak bonds",
          text: "Heating shakes the chains. The hydrogen bonds that hold the fold, shown in gold, break and each ball opens out.",
          set: { heat: 68 },
        },
        {
          title: "The threads tangle",
          text: "Opened chains stick to each other and trap the water between them. The egg white turns solid and white: this is coagulation.",
          set: { heat: 95 },
        },
        {
          title: "What survives",
          text: "Follow any one chain from bead to bead. The peptide bonds are still there, so the primary structure is intact. Only the shape is lost.",
          set: { heat: 95 },
          view: { position: [1.2, 3.4, 6.2], target: [0, 2.35, 0] },
        },
        {
          title: "Cooling does not undo it",
          text: "A boiled egg stays boiled. Milk curdles in a similar way when bacteria make lactic acid: here the pH changes instead of the temperature.",
          set: { heat: 95 },
        },
      ],
      legend: [
        ["#2F6FE0", "Protein chains"],
        ["#E9B21E", "Weak bonds in the fold"],
        [COLORS.brand, "Contacts between chains"],
      ],
      takeaway:
        "Denaturation destroys the secondary and tertiary structure. The primary structure stays. Temperatures are approximate.",
    },
  ],
  build(kit) {
    // Hot plate with a glowing ring.
    kit.cylinder(
      2.35,
      0.34,
      kit.material("#374151", { roughness: 0.55 }),
      [0, 0.17, 0],
    );
    const glow = new THREE.MeshBasicMaterial({ color: "#475569" });
    const ring = kit.mesh(
      new THREE.TorusGeometry(1.7, 0.06, 6, 48),
      glow,
      [0, 0.36, 0],
    );
    ring.rotation.x = Math.PI / 2;
    const cold = new THREE.Color("#64748B");
    const hot = new THREE.Color("#FF6A2B");
    const pot = kit.beaker([0, 0.4, 0], 2.15, 3.35, "#FBE7A8", 2.95);
    const raw = new THREE.Color("#FBE9B0");
    const cooked = new THREE.Color("#FFFFFF");
    const tint = new THREE.Color();
    const bubbles = kit.bubbles(7, "#FFFFFF", 0.08);

    // Thermometer.
    const column = kit.group([3.35, 0, 0]);
    kit.cylinder(
      0.17,
      3.6,
      kit.material("#E8F0F7", { opacity: 0.45 }),
      [0, 2.4, 0],
      column,
    ).renderOrder = 4;
    kit.mesh(
      new THREE.SphereGeometry(0.28, 18, 12),
      kit.material(COLORS.brand, { clearcoat: 0.5 }),
      [0, 0.55, 0],
      column,
    );
    const mercury = kit.cylinder(
      0.08,
      1,
      kit.material(COLORS.brand),
      [0, 1, 0],
      column,
    );
    kit.shadow(3.35, 0, 1.4, 1.4);
    [20, 60, 100].forEach((value) =>
      kit.label(`${value} °C`, [0.75, 0.85 + ((value - 20) / 80) * 3.0, 0], {
        parent: column,
      }),
    );

    const chains = CHAINS.map(({ colour, home }) => ({
      home,
      beads: Array.from({ length: COUNT }, () => kit.ion("", colour, 0.125)),
      sticks: Array.from({ length: COUNT }, () =>
        bond(kit, undefined, colour, 0.06),
      ),
      ties: [0, 1, 2, 3, 4].map(() => dots(kit, 3, "#E9B21E")),
    }));
    const contacts = Array.from({ length: 7 }, () =>
      dots(kit, 3, COLORS.brand, undefined, 0.04),
    );
    kit.label("Folded protein", [-3.3, 2.5, 0.4], {
      to: [-1.55, 2.4, 0.35],
      steps: [0],
    });
    kit.label("Unfolding", [-3.3, 2.7, 0.4], { steps: [1] });
    kit.label("Tangled network", [-3.4, 2.9, 0.4], {
      steps: [2, 3],
      tone: COLORS.brand,
    });

    return ({ t, v }) => {
      const loose = smooth(v.heat, 54, 76);
      const set = smooth(v.heat, 72, 92);
      const shake = (1 - set) * (0.012 + ((v.heat - 20) / 80) * 0.05);
      glow.color.copy(cold).lerp(hot, smooth(v.heat, 25, 80));
      pot.liquid.setColor(tint.copy(raw).lerp(cooked, set), 0.26 + 0.34 * set);
      mercury.scale.y = 0.3 + ((v.heat - 20) / 80) * 3.0;
      mercury.position.y = 0.6 + mercury.scale.y / 2;
      bubbles(t, [0, 0.6, 0], 2.4, [3, 0.1, 2.4], v.heat > 84, 0.5);

      const points = chains.map(({ home }, k) =>
        Array.from({ length: COUNT }, (_, i): V3 => {
          const p = mix(native(i), open(i, k), loose);
          const pull = 1 - 0.42 * set;
          return [
            home[0] * pull + p[0] + Math.sin(t * 9 + i * 2.1 + k) * shake,
            home[1] +
              (2.35 - home[1]) * 0.4 * set +
              p[1] +
              Math.cos(t * 8 + i * 1.7) * shake,
            home[2] * pull + p[2],
          ];
        }),
      );
      chains.forEach(({ beads, sticks, ties }, k) => {
        beads.forEach((bead, i) => {
          bead.position.set(...points[k][i]);
          if (i) sticks[i].set(points[k][i - 1], points[k][i]);
        });
        ties.forEach((tie, n) =>
          tie(points[k][n * 2], points[k][n * 2 + 5], loose < 0.12 + n * 0.09),
        );
      });
      // Nearest pairs between neighbouring chains hold the network together.
      contacts.forEach((contact, n) => {
        const a = n % 3;
        const b = (a + 1) % 3;
        const i = 2 + ((n * 5) % 11);
        let best = 0;
        let reach = Infinity;
        points[b].forEach((p, j) => {
          const distance = Math.hypot(
            p[0] - points[a][i][0],
            p[1] - points[a][i][1],
            p[2] - points[a][i][2],
          );
          if (distance < reach) {
            reach = distance;
            best = j;
          }
        });
        contact(points[a][i], points[b][best], set > 0.8 && reach < 1.3);
      });
    };
  },
};

export default function Denaturation() {
  return <Stage lab={lab} about={ABOUT["denaturation"]} />;
}
