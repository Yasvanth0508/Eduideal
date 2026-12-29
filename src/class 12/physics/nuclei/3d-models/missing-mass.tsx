"use client";

import React from "react";
import {
  clamp,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  balance,
  burst,
  depthLight,
  mix,
  NUC,
  nuclide,
  pack,
  photon,
  swarm,
} from "../../shared/nuclei";

/** Z, A and measured mass of the nucleus in u. */
const NUCLEI: [z: number, a: number, mass: number][] = [
  [2, 4, 4.00151],
  [6, 12, 11.99671],
  [8, 16, 15.99053],
  [26, 56, 55.92067],
];
const facts = (k: number) => {
  const [z, a, mass] = NUCLEI[Math.round(k)];
  const parts = z * 1.00727 + (a - z) * 1.00866;
  const defect = parts - mass;
  return { z, a, mass, parts, defect, energy: defect * 931.5 };
};
const OXYGEN = facts(2);

const lab: Lab = {
  title: "The Mystery of the Missing Mass",
  badge: "Δm → E_b",
  night: "ember",
  view: { position: [0.6, 3.2, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "k",
      label: "Nucleus",
      min: 0,
      max: 3,
      step: 1,
      initial: 2,
      modes: ["join", "balance"],
      display: (value) => nuclide(facts(value).z, facts(value).a),
    },
    {
      id: "e",
      label: "Energy you supply",
      unit: "MeV",
      min: 0,
      max: 160,
      step: 2.5,
      initial: 0,
      modes: ["break"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "break")
      return [
        ["Binding energy of oxygen-16", "127.5 MeV"],
        ["Still missing", `${Math.max(0, 127.5 - v.e).toFixed(1)} MeV`],
      ];
    const { z, a, mass, parts, defect, energy } = facts(v.k);
    return [
      [`${z} protons + ${a - z} neutrons`, `${parts.toFixed(5)} u`],
      ["Finished nucleus", `${mass.toFixed(5)} u`],
      ["Mass defect Δm", `${defect.toFixed(5)} u`],
      ["Binding energy", `${energy.toFixed(1)} MeV`],
      ["For each nucleon", `${(energy / a).toFixed(2)} MeV`],
    ];
  },
  modes: [
    {
      id: "join",
      label: "Join",
      steps: [
        {
          title: "Nucleons come together",
          text: "8 protons and 8 neutrons fall together and form an oxygen nucleus. At this moment energy flies out as gamma light.",
          equation: "E_b = 127.5 MeV",
          set: { k: 2 },
        },
        {
          title: "Helium",
          text: "Even for the small helium nucleus 28 MeV are released. This is why the alpha particle is so stable.",
          set: { k: 0 },
        },
        {
          title: "Iron",
          text: "56 nucleons release much more energy in total. For each nucleon it is 8.8 MeV, the highest value of all.",
          set: { k: 3 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
        [NUC.gamma, "Energy released"],
      ],
      takeaway: "The binding energy is released when the nucleus is formed.",
    },
    {
      id: "balance",
      label: "Weigh",
      steps: [
        {
          title: "Before and after",
          text: "On the left pan are the loose nucleons, on the right pan is the finished nucleus with exactly the same nucleons. The nucleus is lighter!",
          equation: "16.12744 u > 15.99053 u",
          set: { k: 2 },
        },
        {
          title: "Where is the mass?",
          text: "The missing mass has gone away as energy. It is called the mass defect.",
          equation: "Δm = [Z m_p + (A − Z) m_n] − M",
          set: { k: 1 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway:
        "A nucleus is always lighter than its separate nucleons. The tilt is drawn much larger than it is.",
    },
    {
      id: "break",
      label: "Pull apart",
      steps: [
        {
          title: "Try to break it",
          text: "To separate the nucleons again you must pay back the energy. A little energy only makes the nucleus tremble.",
          set: { e: 60 },
        },
        {
          title: "Pay the full price",
          text: "Only with 127.5 MeV or more does the oxygen nucleus fall apart into 16 separate nucleons.",
          equation: "Energy supplied ≥ E_b",
          set: { e: 130 },
        },
      ],
      legend: [
        [NUC.energy, "Energy supplied"],
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway:
        "Binding energy is the energy needed to separate a nucleus into its nucleons.",
    },
  ],
  build(kit, mode) {
    if (mode === "balance") {
      const scale = balance(kit, [0, 0, 0], 2.15, 3.1);
      const loose = swarm(kit, 56, 0.17, scale.left);
      const bound = swarm(kit, 56, 0.17, scale.right);
      const tags = [
        kit.label("", [0, -1.62, 0.6], { parent: scale.left }),
        kit.label("", [0, -1.62, 0.6], { parent: scale.right }),
      ];
      const word = kit.label("", [0, 3.75, 0], { tone: NUC.energy });
      const glow = kit.halo(NUC.energy, 1.8, [0, -0.7, 0], scale.right);
      glow.userData.lift = -2;
      let known = -1;
      return ({ t, dt, v }) => {
        const k = Math.round(v.k);
        const { z, a, mass, parts, defect } = facts(k);
        if (k !== known) {
          known = k;
          const kinds = mix(z, a);
          const spots = pack(a);
          const reach = Math.hypot(...spots[a - 1]);
          const side = Math.ceil(Math.sqrt(a / (a > 20 ? 3 : 1)));
          for (let i = 0; i < 56; i++) {
            const layer = Math.floor(i / side ** 2);
            const wide = Math.min(0.4, 1.35 / side);
            loose.put(
              i,
              ((i % side) - (side - 1) / 2) * wide,
              -1.04 + layer * 0.36,
              ((Math.floor(i / side) % side) - (side - 1) / 2) * wide,
              i < a ? 1 : 0,
            );
            const p = spots[Math.min(i, a - 1)];
            bound.put(
              i,
              p[0] * 0.17,
              -1.2 + (reach + 1) * 0.17 + p[1] * 0.17,
              p[2] * 0.17,
              i < a ? 1 : 0,
            );
            if (i < a) {
              const color = kinds[i] ? NUC.proton : NUC.neutron;
              loose.paint(i, color);
              bound.paint(i, color, a > 4 ? depthLight(p, reach) : 1);
            }
          }
          glow.position.y = -1.2 + (reach + 1) * 0.17;
          glow.scale.setScalar((reach + 1) * 0.8);
          tags[0](`${parts.toFixed(5)} u`);
          tags[1](`${mass.toFixed(5)} u`);
          word(`Missing: ${defect.toFixed(5)} u`);
        }
        scale.set(0.75 + 0.06 * Math.sin(t * 1.4), dt || 0.016);
      };
    }

    const O: V3 = [mode === "join" ? -0.4 : 0, 2.2, 0];
    const most = 56;
    const balls = swarm(kit, most, 0.2);
    const glow = kit.halo(NUC.energy, 3, O);
    glow.userData.lift = -3;
    // Directions from which the nucleons arrive.
    const ways = pack(most).map((p, i): V3 => {
      const y = 1 - (2 * (i + 0.5)) / most;
      const flat = Math.sqrt(1 - y * y);
      return [
        Math.cos(i * 2.4) * flat * 3.4,
        y * 1.75,
        Math.sin(i * 2.4) * flat * 1.7 + p[2] * 0.02,
      ];
    });
    let known = -1;
    let kinds: boolean[] = [];
    const repaint = (z: number, a: number) => {
      kinds = mix(z, a);
      const spots = pack(a);
      const reach = Math.hypot(...spots[a - 1]);
      for (let i = 0; i < a; i++)
        balls.paint(
          i,
          kinds[i] ? NUC.proton : NUC.neutron,
          a > 4 ? depthLight(spots[i], reach) : 1,
        );
    };

    if (mode === "break") {
      repaint(OXYGEN.z, OXYGEN.a);
      const spots = pack(16);
      const beam = [-1, 1].map((side) => ({
        side,
        lights: Array.from({ length: 9 }, () => kit.halo(NUC.energy, 0.42)),
      }));
      const meter = kit.meter([0, 0.5, 0.6]);
      const word = kit.label("", [0, 4.3, 0]);
      let open = 0;
      return ({ t, dt, v }) => {
        const share = v.e / 127.5;
        const broken = v.e >= 127.5;
        open += ((broken ? 1 : 0) - open) * Math.min(1, dt * 1.6);
        const wild = 0.012 + 0.075 * clamp(share) * (1 - open);
        for (let i = 0; i < most; i++) {
          if (i >= 16) {
            balls.put(i, 0, 0, 0, 0);
            continue;
          }
          const p = spots[i];
          const w = ways[(i * 7) % most];
          const swell = 1 + 0.16 * clamp(share) * (1 - open);
          balls.put(
            i,
            O[0] +
              p[0] * 0.2 * swell +
              (w[0] * 0.82 - p[0] * 0.2) * open +
              Math.sin(t * 13 + i * 2) * wild,
            O[1] +
              p[1] * 0.2 * swell +
              (w[1] * 0.82 - p[1] * 0.2) * open +
              Math.sin(t * 15 + i * 3) * wild,
            p[2] * 0.2 * swell +
              (w[2] - p[2] * 0.2) * open +
              Math.sin(t * 11 + i) * wild,
          );
        }
        for (const { side, lights } of beam)
          lights.forEach((light, i) => {
            const u = wrap(t * 0.5 + i / 9);
            light.visible = v.e > 2;
            light.position.set(side * (4.3 - 3.5 * u), O[1], 0.2);
            light.material.opacity = 0.25 + 0.7 * clamp(share);
          });
        glow.scale.setScalar(2.4 + share * 1.6);
        glow.material.opacity = (0.2 + 0.6 * clamp(share)) * (1 - open * 0.7);
        meter.set(`${v.e.toFixed(0)} MeV`);
        word(
          broken
            ? "Separated: 8 protons and 8 neutrons"
            : v.e < 5
              ? "Oxygen-16"
              : "It trembles, but it holds together",
        );
      };
    }

    const flash = burst(kit, NUC.energy, 2, 18);
    const rays = [0, 1, 2, 3].map(() => photon(kit, NUC.gamma, 1.1));
    const word = kit.label("", [O[0], 4.3, 0]);
    const mass = kit.meter([3.1, 1.1, 0.2]);
    kit.label("Mass in u", [3.1, 1.78, 0.2]);
    const released = kit.meter([3.1, 2.75, 0.2]);
    kit.label("Energy released in MeV", [2.9, 3.43, 0.2], { tone: NUC.gamma });
    return ({ t, v }) => {
      const k = Math.round(v.k);
      const { z, a, mass: whole, parts, energy } = facts(k);
      if (k !== known) {
        known = k;
        repaint(z, a);
      }
      const s = wrap(t * 0.13) * 7.7;
      const near = smooth(s, 0.8, 3) ** 2 * (1 - smooth(s, 7.1, 7.7));
      const after = s - 3;
      const spots = pack(a);
      for (let i = 0; i < most; i++) {
        if (i >= a) {
          balls.put(i, 0, 0, 0, 0);
          continue;
        }
        const w = ways[Math.floor(((i * 7) % a) * (most / a))];
        const p = spots[i];
        const drift = 0.05 * (1 - near);
        const shiver = 0.012 + 0.06 * near * (1 - smooth(after, 0, 1.2));
        balls.put(
          i,
          O[0] +
            w[0] * 0.75 * (1 - near) +
            p[0] * 0.2 * near +
            Math.sin(t * 2 + i) * drift +
            Math.sin(t * 12 + i * 2) * shiver,
          O[1] +
            w[1] * (1 - near) +
            p[1] * 0.2 * near +
            Math.cos(t * 1.7 + i) * drift +
            Math.sin(t * 14 + i * 3) * shiver,
          w[2] * (1 - near) + p[2] * 0.2 * near,
        );
      }
      glow.material.opacity = 0.65 * near;
      glow.scale.setScalar(1.6 + Math.cbrt(a) * 0.75);
      flash(O, after / 1.2);
      rays.forEach((ray, i) => {
        const angle = 0.6 + i * 1.65;
        ray(
          [O[0] + Math.cos(angle) * 0.6, O[1] + Math.sin(angle) * 0.6, 0.2],
          [O[0] + Math.cos(angle) * 4.4, O[1] + Math.sin(angle) * 2.8, 0.6],
          after / 1.7,
        );
      });
      const done = after > 0 && s < 7.1;
      mass.set((done ? whole : parts).toFixed(4));
      released.set(done ? energy.toFixed(1) : "0.0");
      word(
        done
          ? `${nuclide(z, a)}: lighter than its parts`
          : `${z} protons + ${a - z} neutrons`,
      );
    };
  },
};

export default function MissingMass() {
  return <Stage lab={lab} />;
}
