"use client";

import React from "react";
import { smooth, Stage, vector, wrap, type Lab } from "../../shared/lab";
import { span, tag } from "../../shared/optics";
import { core, hole, roam, SOLID } from "../../shared/solid";

const HALF = 3.4;
const Y = 2.15;
const HIGH = 2.3;
const DEEP = 1.2;
/** Half width of the depletion region in the drawing. */
const REGION = 0.98;
const FULL = [0, 0.45, 1, 1, 1];

const lab: Lab = {
  title: "Birth of a P-N Junction",
  badge: "Diffusion = drift",
  view: { position: [0.3, 3.2, 9.1], target: [0, 1.95, 0] },
  readouts: (_, mode) =>
    mode === "form"
      ? [
          ["Width of the depletion region", "about 10⁻⁷ m"],
          ["Barrier potential", "Si 0.7 V, Ge 0.3 V"],
          ["Free carriers inside it", "none"],
        ]
      : [
          ["Diffusion current", "majority carriers, p → n"],
          ["Drift current", "minority carriers, n → p"],
          ["Net current", "zero"],
        ],
  modes: [
    {
      id: "form",
      label: "How it forms",
      steps: [
        {
          title: "Two sides of one crystal",
          text: "The p-side on the left is full of holes. The n-side on the right is full of free electrons. The fixed ions between them keep both sides neutral.",
        },
        {
          title: "Diffusion",
          text: "Particles spread to places where there are few of them. So holes move into the n-side and electrons into the p-side. When they meet, an electron fills a hole and both disappear.",
          equation: "Holes p → n,  electrons n → p",
        },
        {
          title: "Naked ions remain",
          text: "Near the junction no free carriers are left. Only the fixed ions stay: negative on the p-side, positive on the n-side. This is the depletion region.",
          equation: "Depletion region = no free carriers",
        },
        {
          title: "A wall of voltage",
          text: "The ions make an electric field from the n-side to the p-side. It pushes the majority carriers back. This is the potential barrier: 0.7 V in silicon.",
          equation: "E = V_B / d",
        },
      ],
      legend: [
        [SOLID.hole, "Holes"],
        [SOLID.electron, "Free electrons"],
        [SOLID.acceptor, "Fixed negative ions"],
        [SOLID.donor, "Fixed positive ions"],
      ],
      takeaway:
        "The junction builds its own barrier. It grows until no more majority carriers can cross.",
    },
    {
      id: "balance",
      label: "Two equal currents",
      steps: [
        {
          title: "Diffusion never stops",
          text: "A few fast majority carriers still climb over the barrier. This is the diffusion current.",
          equation: "Diffusion: over the barrier",
        },
        {
          title: "Drift goes the other way",
          text: "Each side also has a few minority carriers, made by heat. When one of them comes near the junction, the field sweeps it across at once. This is the drift current.",
          equation: "Drift: with the field",
        },
        {
          title: "Equilibrium",
          text: "Both currents are equally strong and opposite. So no net current flows through a diode without a battery.",
          equation: "Diffusion current = drift current",
        },
      ],
      legend: [
        [SOLID.hole, "Holes"],
        [SOLID.electron, "Free electrons"],
        ["#C0222E", "Diffusion current"],
        ["#2563EB", "Drift current"],
      ],
      takeaway:
        "Equilibrium does not mean rest. Two currents run, but they cancel each other.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 3.4);
    [SOLID.p, SOLID.n].forEach((color, i) => {
      const block = kit.box(
        [HALF, HIGH, DEEP],
        kit.material(color, { opacity: 0.32 }),
        [(i ? 1 : -1) * (HALF / 2), Y, 0],
      );
      block.userData.lift = -1.5;
    });
    for (const [i, x] of [-HALF - 0.07, HALF + 0.07].entries())
      kit.box([0.14, HIGH, DEEP], kit.metal(i ? "#94A3B8" : "#94A3B8"), [
        x,
        Y,
        0,
      ]);
    const wall = kit.box(
      [1, HIGH + 0.02, DEEP + 0.02],
      kit.material("#FDE68A", { opacity: 0.4 }),
      [0, Y, 0],
    );
    wall.userData.lift = -1.2;
    kit.label("p-side", [-2.5, Y + HIGH / 2 + 0.3, 0], { tone: SOLID.hole });
    kit.label("n-side", [2.5, Y + HIGH / 2 + 0.3, 0], { tone: "#2563EB" });
    // Fixed ions on a regular grid. They are pale until their carrier is gone.
    const ions = [-1, 1].flatMap((side) =>
      Array.from({ length: 18 }, (_, i) => {
        const x = side * (0.26 + (i % 6) * 0.58);
        const y = Y - 0.72 + Math.floor(i / 6) * 0.72;
        const strong = core(kit, side < 0 ? -1 : 1, 0.17);
        strong.position.set(x, y, 0.28);
        const pale = kit.ion("", side < 0 ? "#A7DEDB" : "#D3C4F5", 0.12);
        pale.position.set(x, y, 0.1);
        return { x, strong, pale };
      }),
    );
    const holes = Array.from({ length: 15 }, () => hole(kit, 0.115));
    const electrons = kit.electrons(15);
    const pairs = Array.from({ length: 4 }, () => ({
      hole: hole(kit, 0.115),
      electron: kit.electron(),
      flash: kit.halo("#FDBA3B", 1),
    }));
    const minority = {
      electrons: kit.electrons(2),
      holes: [hole(kit, 0.115), hole(kit, 0.115)],
    };
    const field = [0.62, 0, -0.62].map((dy) => ({
      dy,
      arrow: vector(kit, "#0F766E", 0.035),
    }));
    const fieldName = tag(kit, "Electric field E", "#0F766E");
    const width = span(kit, "#B45309");
    const regionName = tag(kit, "Depletion region", "#B45309");
    const currents = [
      vector(kit, "#C0222E", 0.06),
      vector(kit, "#2563EB", 0.06),
    ];
    const currentNames = [
      tag(kit, "diffusion current", "#C0222E"),
      tag(kit, "drift current", "#2563EB"),
    ];
    let clock = 0;
    let before = -1;
    let open = 0;
    return ({ t, dt, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const balance = mode === "balance";
      const goal = balance ? 1 : FULL[step];
      open += (goal - open) * Math.min(1, dt * 0.9);
      if (balance) open = 1;
      const w = REGION * open;
      wall.visible = open > 0.05;
      wall.scale.x = Math.max(0.01, 2 * w);
      ions.forEach(({ x, strong, pale }) => {
        const bare = smooth((w - Math.abs(x)) / 0.2, 0, 1);
        strong.visible = bare > 0.05;
        strong.scale.setScalar(Math.max(0.05, bare));
        pale.visible = bare < 0.6;
      });
      const room = HALF - w - 0.3;
      holes.forEach((ball, i) => {
        const [x, y, z] = roam(
          i,
          t,
          [-(w + 0.15 + room / 2), Y, 0.05],
          [room, 1.9, 0.8],
          1.7,
        );
        ball.position.set(x, y, z);
      });
      electrons.forEach((ball, i) => {
        const [x, y, z] = roam(
          i + 50,
          t,
          [w + 0.15 + room / 2, Y, 0.05],
          [room, 1.9, 0.8],
          1.7,
        );
        ball.position.set(x, y, z);
      });
      // Pairs that meet at the junction and disappear.
      pairs.forEach(({ hole: left, electron: right, flash }, i) => {
        const busy = balance ? i < 1 && step === 0 : step === 1 || step === 2;
        const beat = wrap(t * 0.3 + i / 4);
        const go = smooth(beat, 0.05, 0.62);
        const y = Y - 0.75 + i * 0.5;
        const away = 1.7 * (1 - go);
        left.visible = right.visible = busy && beat < 0.62 && !balance;
        left.position.set(-away + 0.12, y, 0.4);
        right.position.set(away - 0.12, y, 0.4);
        const burst = smooth(beat, 0.6, 0.66) * (1 - smooth(beat, 0.7, 0.92));
        flash.visible = busy && !balance && burst > 0.03;
        flash.position.set(0, y, 0.4);
        flash.scale.setScalar(0.4 + burst * 0.7);
        flash.material.opacity = burst;
      });
      // Crossing carriers of the two balanced currents.
      const cross = (k: number) => wrap(t * 0.24 + k * 0.5);
      const over = balance && step !== 1;
      const swept = balance && step !== 0;
      if (balance) {
        const a = cross(0);
        pairs[0].hole.visible = pairs[0].electron.visible = over;
        pairs[0].hole.position.set(
          -1.7 + 3.4 * a,
          Y + 0.72 + 0.35 * Math.sin(Math.PI * a),
          0.5,
        );
        pairs[0].electron.position.set(
          1.7 - 3.4 * a,
          Y + 0.38 + 0.3 * Math.sin(Math.PI * a),
          0.5,
        );
      }
      minority.electrons.forEach((ball, i) => {
        ball.visible = balance;
        const [x, y] = roam(
          i + 90,
          t,
          [-2.3, Y - 0.6, 0.4],
          [1.6, 0.7, 0],
          1.4,
        );
        const beat = cross(0.5);
        const go = i === 0 && swept ? smooth(beat, 0.25, 0.75) : 0;
        ball.position.set(x + (1.7 - x) * go, y + (Y - 0.42 - y) * go, 0.5);
      });
      minority.holes.forEach((ball, i) => {
        ball.visible = balance;
        const [x, y] = roam(i + 95, t, [2.3, Y - 0.6, 0.4], [1.6, 0.7, 0], 1.4);
        const beat = cross(0.5);
        const go = i === 0 && swept ? smooth(beat, 0.25, 0.75) : 0;
        ball.position.set(x + (-1.7 - x) * go, y + (Y - 0.78 - y) * go, 0.5);
      });
      const strong = balance ? step === 1 : step === 3;
      field.forEach(({ dy, arrow }) =>
        arrow([w * 0.85, Y + dy, 0.75], [-w * 0.85, Y + dy, 0.75], strong),
      );
      fieldName(
        [0, balance ? Y + HIGH / 2 + 0.3 : Y - HIGH / 2 - 0.55, 0.6],
        strong,
      );
      const measure = !balance && step >= 2;
      width(
        [-w, Y + HIGH / 2 + 0.24, 0.4],
        [w, Y + HIGH / 2 + 0.24, 0.4],
        measure,
      );
      regionName([0, Y + HIGH / 2 + 0.55, 0.4], measure);
      currents[0]([-0.95, 0.62, 0.7], [0.95, 0.62, 0.7], over);
      currentNames[0]([2.05, 0.62, 0.7], over);
      currents[1]([0.95, 0.26, 0.7], [-0.95, 0.26, 0.7], swept);
      currentNames[1]([-1.95, 0.26, 0.7], swept);
    };
  },
};

export default function JunctionForms() {
  return <Stage lab={lab} />;
}
