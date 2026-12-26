"use client";

import React from "react";
import { smooth, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import {
  burst,
  comet,
  mix,
  NUC,
  nucleus,
  nuclide,
  pack,
  photon,
  straight,
  swarm,
} from "../../shared/nuclei";

const Y = 2.15;
const ALPHA = "#FFB45E";

const lab: Lab = {
  title: "Three Ways to Decay",
  badge: "α · β · γ",
  night: "ember",
  view: { position: [0.6, 3.1, 9], target: [0, 2.05, 0] },
  modes: [
    {
      id: "alpha",
      label: "Alpha",
      steps: [
        {
          title: "A piece breaks off",
          text: "The uranium nucleus is too large. Two protons and two neutrons leave it together. This group is a helium nucleus, called an alpha particle.",
          equation: "²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He",
        },
      ],
      legend: [
        [ALPHA, "Alpha particle"],
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway: "Alpha decay: Z falls by 2 and A falls by 4.",
    },
    {
      id: "beta",
      label: "Beta",
      steps: [
        {
          title: "A neutron changes",
          text: "Carbon-14 has too many neutrons. One neutron turns into a proton. At this moment an electron and an antineutrino are made and fly out.",
          equation: "¹⁴₆C → ¹⁴₇N + e⁻ + antineutrino",
        },
      ],
      legend: [
        [NUC.electron, "Electron (beta particle)"],
        ["#8FF0E2", "Antineutrino"],
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway:
        "Beta decay with an electron: Z rises by 1 and A stays the same.",
    },
    {
      id: "gamma",
      label: "Gamma",
      steps: [
        {
          title: "Calming down",
          text: "After a decay the new nucleus often has too much energy and trembles. It gives this energy away as a gamma photon and becomes calm.",
          equation: "Only energy goes out",
        },
      ],
      legend: [
        [NUC.gamma, "Gamma photon"],
        [NUC.energy, "Extra energy"],
      ],
      takeaway: "Gamma decay: Z and A do not change.",
    },
    {
      id: "stop",
      label: "Who gets through?",
      steps: [
        {
          title: "Paper, aluminium, lead",
          text: "A sheet of paper stops alpha particles. Beta particles pass through paper, but not through some millimetres of aluminium. Gamma rays are only weakened by thick lead.",
        },
      ],
      legend: [
        [ALPHA, "Alpha"],
        [NUC.electron, "Beta"],
        [NUC.gamma, "Gamma"],
      ],
      takeaway: "Alpha is stopped most easily, gamma least easily.",
    },
  ],
  build(kit, mode) {
    if (mode === "stop") {
      const walls: [number, number, string, string][] = [
        [-0.9, 0.05, "#F4EFE2", "Paper"],
        [0.9, 0.24, "#B9C6DA", "Aluminium"],
        [2.7, 0.7, "#5E6B80", "Lead"],
      ];
      for (const [x, thick, color, name] of walls) {
        const wall = kit.box(
          [thick, 3, 1.7],
          name === "Paper" ? kit.material(color) : kit.metal(color),
          [x, 1.95, -0.35],
        );
        wall.userData.lift = -1.5;
        kit.label(name, [x, 3.85, 0], { tone: color });
      }
      const rows = [
        { y: 2.95, end: -0.95, color: ALPHA, name: "α" },
        { y: 1.95, end: 0.8, color: NUC.electron, name: "β" },
      ];
      for (const { y, name, color } of [
        ...rows,
        { y: 0.95, color: NUC.gamma, name: "γ" },
      ]) {
        const source = kit.cylinder(0.22, 0.6, kit.metal("#7C8FB0"), [
          -3.5,
          y,
          0.35,
        ]);
        source.rotation.z = Math.PI / 2;
        kit.text(name, 0.66, color, [-3.55, y, 0.75]);
      }
      const runs = rows.map(({ end, color, name }) => ({
        end,
        comets: [0, 1, 2].map(() =>
          comet(kit, color, {
            ball: name === "α" ? 0.15 : 0.08,
            sign: name === "α" ? "+" : "−",
          }),
        ),
        flash: burst(kit, color, 0.5, 8),
      }));
      const waves = [0, 1, 2].map(() => ({
        full: photon(kit, NUC.gamma, 0.8),
        rest: photon(kit, "#7A5AA6", 0.6),
      }));
      return ({ t }) => {
        runs.forEach(({ end, comets, flash }, k) => {
          const y = rows[k].y;
          const path = straight([-3.15, y, 0.4], [end, y, 0.4]);
          comets.forEach((fly, i) => fly(path, wrap(t * 0.32 + i / 3) * 1.02));
          flash([end, y, 0.45], wrap(t * 0.96));
        });
        waves.forEach(({ full, rest }, i) => {
          const u = wrap(t * 0.24 + i / 3) * 1.35;
          full([-3.15, 0.95, 0.4], [2.35, 0.95, 0.4], u);
          rest(
            [3.1, 0.95, 0.4],
            [4.1, 0.95, 0.4],
            u - 0.95 > 0 ? (u - 0.95) * 2.5 : 0,
            i === 0,
          );
        });
      };
    }

    const O: V3 = [mode === "alpha" ? -1.2 : -0.6, Y, 0];
    const word = kit.label("", [O[0], 4.2, 0]);
    const flash = burst(kit, mode === "gamma" ? NUC.gamma : NUC.energy, 1.5);

    if (mode === "gamma") {
      const body = nucleus(kit, 28, 32, { ball: 0.2, at: O, glow: NUC.energy });
      const wave = photon(kit, NUC.gamma, 1.5);
      return ({ t }) => {
        const s = wrap(t * 0.16) * 6.2;
        const wild = s < 3 ? smooth(s, 0, 1) : 1 - smooth(s, 3, 3.3);
        body.shake(t * (1 + wild * 0.6), 0.01 + 0.07 * wild);
        body.group.rotation.y = t * 0.3;
        body.halo!.material.opacity = 0.1 + 0.8 * wild;
        body.halo!.scale.setScalar(body.radius * (3.6 + wild * 1.6));
        flash([O[0] + 0.8, Y, 0.4], (s - 2.95) / 0.9);
        wave([O[0] + 1, Y, 0.3], [4.4, Y + 0.7, 0.8], (s - 3) / 2.4);
        word(
          s < 3 ? "Nucleus with extra energy" : "Calm nucleus, same Z and A",
        );
      };
    }

    const big = mode === "alpha";
    const total = big ? 238 : 14;
    const protons = big ? 92 : 6;
    const ball = big ? 0.165 : 0.27;
    const spots = pack(total);
    const kinds = mix(protons, total);
    const balls = swarm(kit, total, ball);
    const size = Math.hypot(...spots[total - 1]);
    const glow = kit.halo(big ? "#FF9D7A" : "#7FB4FF", size * ball * 4.4, O);
    glow.userData.lift = -3;
    glow.material.opacity = 0.45;
    // The alpha group: two protons and two neutrons at the right-hand skin.
    const order = spots
      .map(([x, , z], i) => ({ i, rank: x + z * 0.35 }))
      .sort((a, b) => b.rank - a.rank);
    const pair = (proton: boolean) =>
      order.filter(({ i }) => kinds[i] === proton).slice(0, 2);
    const leaving = [...pair(true), ...pair(false)].map(({ i }) => i);
    const changing = order.find(({ i }) => !kinds[i])!.i;
    kinds.forEach((proton, i) =>
      balls.paint(
        i,
        proton ? NUC.proton : NUC.neutron,
        big
          ? 0.6 + 0.4 * Math.min(1, (Math.hypot(...spots[i]) / size) ** 2)
          : 1,
      ),
    );
    const four = pack(4);
    const electron = comet(kit, NUC.electron, { ball: 0.11, sign: "−" });
    const ghost = comet(kit, "#8FF0E2", { ball: 0.05, tail: 5 });
    const trail = kit.halo(ALPHA, 1.5);
    trail.visible = big;
    const tag = kit.group([0, 0, 0]);
    kit.label(big ? "⁴₂He" : "e⁻", [0, 0.6, 0], {
      parent: tag,
      tone: big ? ALPHA : NUC.electron,
    });
    let changed = false;
    return ({ t }) => {
      const s = wrap(t * 0.14) * 7;
      const go = Math.max(0, s - 2);
      const recoil = big ? -0.06 * go : 0;
      const away: V3 = [O[0] + 1.5 + go * 1.05, Y + 0.12 + go * 0.12, 0.6];
      const free = smooth(go, 0, 0.45);
      const tremble =
        0.012 + 0.05 * smooth(s, 0.6, 2) * (1 - smooth(s, 2, 2.4));
      spots.forEach(([x, y, z], i) => {
        const k = big ? leaving.indexOf(i) : -1;
        const w = (n: number) => Math.sin(t * 11 + i * n) * tremble;
        let p: V3 = [
          O[0] + x * ball + recoil + w(1.7),
          Y + y * ball + w(2.3),
          z * ball + w(3.1),
        ];
        if (k >= 0) {
          const q = four[k];
          p = [
            p[0] + (away[0] + q[0] * ball - p[0]) * free,
            p[1] + (away[1] + q[1] * ball - p[1]) * free,
            p[2] + (away[2] + q[2] * ball - p[2]) * free,
          ];
        }
        balls.put(i, ...p);
      });
      trail.position.set(...away);
      trail.material.opacity = 0.6 * free;
      flash([O[0] + size * ball, Y, 0.4], go / 0.9);
      const done = go > 0;
      if (!big) {
        if (done !== changed) {
          changed = done;
          balls.paint(changing, done ? NUC.proton : NUC.neutron);
        }
        const from: V3 = [O[0] + 0.5, Y, 0.3];
        electron(straight(from, [4.2, Y + 0.9, 0.8]), go / 3.6, done);
        ghost(straight(from, [3.4, Y - 1.5, -0.8]), go / 3, done);
        tag.position.set(
          from[0] + ((4.2 - from[0]) * go) / 3.6,
          Y + (0.9 * go) / 3.6 - 0.15,
          0.6,
        );
      } else tag.position.set(...away);
      tag.visible = go > 0.4 && go < (big ? 5 : 3.5);
      word(
        big
          ? done
            ? nuclide(90, 234)
            : nuclide(92, 238)
          : done
            ? `${nuclide(7, 14)}: 7 protons`
            : `${nuclide(6, 14)}: 6 protons`,
      );
    };
  },
};

export default function ThreeDecays() {
  return <Stage lab={lab} />;
}
