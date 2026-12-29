"use client";

import React from "react";
import {
  clamp,
  column,
  num,
  rod,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { CH, charged, fieldLines, plus, times } from "../../shared/charges";
import { angle, dashes } from "../../shared/optics";

const O: V3 = [0, 2.2, 0];
const HALF = 1;

const lab: Lab = {
  title: "The Field Turns the Dipole",
  badge: "τ = pE sin θ",
  night: "storm",
  view: { position: [0.3, 3, 8.6], target: [0, 2.1, 0] },
  controls: [
    {
      id: "w",
      label: "Angle θ between p and E",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 45,
      modes: ["hold"],
    },
    {
      id: "E",
      label: "Field strength",
      min: 0.5,
      max: 2,
      step: 0.1,
      initial: 1,
      display: (value) => `${num(value, 1)} × E₀`,
      modes: ["hold", "swing"],
    },
  ],
  readouts: (v, mode) =>
    mode === "hold"
      ? [
          ["Net force", "0"],
          ["Torque", `${num(v.E * Math.sin((v.w * Math.PI) / 180), 2)} × pE₀`],
          [
            "State",
            v.w < 3
              ? "stable equilibrium"
              : v.w > 177
                ? "unstable equilibrium"
                : "the field turns it",
          ],
        ]
      : mode === "swing"
        ? [["Net force", "0"]]
        : [["Field", "not uniform"]],
  modes: [
    {
      id: "hold",
      label: "Hold it",
      steps: [
        {
          title: "Two equal and opposite forces",
          text: "The field pulls +q forward and −q backward with the same force. The dipole does not move away. But the two forces form a couple.",
          equation: "F = qE",
          set: { w: 45, E: 1 },
        },
        {
          title: "Largest torque",
          text: "At 90° the forces are farthest apart from each other. The torque has its largest value.",
          equation: "τ = pE sin 90° = pE",
          set: { w: 90, E: 1 },
        },
        {
          title: "No torque at 0°",
          text: "The dipole points along the field. Both forces lie on one line. This is stable: after a small push it comes back.",
          set: { w: 0, E: 1 },
        },
        {
          title: "No torque at 180°",
          text: "Here the torque is zero too. But this is unstable: after the smallest push the dipole turns right round.",
          set: { w: 180, E: 1 },
        },
      ],
      legend: [
        [CH.force, "Forces on the charges"],
        [CH.total, "Dipole moment p"],
        [CH.surface, "Torque"],
        [CH.field, "Uniform field"],
      ],
      takeaway: "In a uniform field there is a torque, but no net force.",
    },
    {
      id: "swing",
      label: "Let it go",
      steps: [
        {
          title: "It swings like a compass needle",
          text: "Set free, the dipole turns towards the field, swings past it, comes back, and finally rests along the field.",
          set: { E: 1 },
        },
        {
          title: "A stronger field",
          text: "In a stronger field the torque is larger and the dipole swings faster.",
          set: { E: 2 },
        },
      ],
      legend: [
        [CH.force, "Forces on the charges"],
        [CH.total, "Dipole moment p"],
      ],
      takeaway: "The torque always turns p into the direction of E.",
    },
    {
      id: "uneven",
      label: "Uneven field",
      steps: [
        {
          title: "p along the field",
          text: "The lines are closer together on the right: there the field is stronger. The force on +q is larger, so the dipole is pulled to the strong side.",
        },
        {
          title: "p against the field",
          text: "Now −q sits in the stronger field. The dipole is pushed to the weak side.",
        },
        {
          title: "Comb and paper",
          text: "A charged comb makes a dipole of each neutral bit of paper. Its field is stronger near the comb. So the paper jumps to the comb.",
        },
      ],
      legend: [
        [CH.force, "Forces on the charges"],
        [CH.surface, "Net force"],
        [CH.field, "Field lines"],
      ],
      takeaway: "In a non-uniform field there is also a net force.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.4, 2.6);
    const uneven = mode === "uneven";
    const lines = fieldLines(kit, 15, {
      radius: 0.013,
      heads: 3,
      opacity: 0.55,
    });
    lines.draw(mode, () =>
      Array.from({ length: 15 }, (_, i) => {
        const y = ((i % 5) - 2) * (uneven ? 0.72 : 0.78);
        const z = (Math.floor(i / 5) - 1) * 0.95;
        return Array.from({ length: 34 }, (_, k): V3 => {
          const u = k / 33;
          const squeeze = uneven ? 1.15 - 0.85 * u : 1;
          return [(u - 0.5) * 7.6, O[1] + y * squeeze, z * squeeze - 0.3];
        });
      }),
    );
    kit.label(uneven ? "Weak field" : "Uniform field E", [-3.1, 4.25, 0], {
      tone: CH.field,
    });
    if (uneven) kit.label("Strong field", [2.2, 3.7, 0], { tone: CH.field });
    const dipole = kit.group(O);
    const balls = [charged(kit, 0.27, dipole), charged(kit, 0.27, dipole)];
    balls[0].set(-4);
    balls[1].set(4);
    const bar = rod(kit, "#DCE7F2", 0.055, dipole);
    const moment = vector(kit, CH.total, 0.045);
    const pulls = [vector(kit, CH.force, 0.055), vector(kit, CH.force, 0.055)];
    if (uneven) {
      const net = vector(kit, CH.surface, 0.075);
      const comb = kit.group([2.75, O[1], 0.2]);
      const plastic = kit.material("#22B8CF", { clearcoat: 1 });
      kit.box([0.3, 2.6, 0.16], plastic, [0.3, 0, 0], comb);
      for (let i = 0; i < 15; i++)
        kit.box([0.55, 0.07, 0.1], plastic, [-0.1, (i - 7) * 0.17, 0], comb);
      for (let i = 0; i < 5; i++)
        kit.text("−", 0.4, "#0B2A3A", [0.32, (i - 2) * 0.48, 0.14], comb);
      const paper = kit.box(
        [1.5, 0.75, 0.05],
        kit.material("#F8FAFC", { opacity: 0.9 }),
        [0, 0, -0.05],
        dipole,
      );
      paper.userData.lift = -0.4;
      let x = 0;
      let time = 0;
      let last = -1;
      return ({ dt, t, step }) => {
        lines.flow(t * 0.12);
        if (step !== last) {
          last = step;
          time = 0;
        }
        time += dt || 0.016;
        const with_ = step === 2;
        comb.visible = with_;
        paper.visible = with_;
        const way = step === 1 ? -1 : 1;
        const run = smooth(time % 5.5, 1.2, 3.4);
        x = way * run * (with_ ? 1.45 : 1.6) - way * 0.5;
        const reach = with_ ? 0.45 : 0.75;
        dipole.position.set(x, O[1], 0);
        const strength = (at: number) => 0.42 * Math.exp(0.33 * at);
        const spots = [-1, 1].map((side) => x + side * way * reach);
        const forces = spots.map((at, i) => (i ? 1 : -1) * strength(at) * 1.6);
        balls.forEach((ball, i) => {
          ball.group.position.set((i ? 1 : -1) * way * reach, 0, 0);
          ball.group.scale.setScalar(with_ ? 0.72 : 1);
          const side = Math.sign(forces[i]);
          pulls[i](
            [spots[i] + side * 0.28, O[1] + (i ? 0.0 : 0), 0.35],
            [spots[i] + side * 0.28 + forces[i], O[1], 0.35],
            !with_,
          );
        });
        bar([-reach * way, 0, 0], [reach * way, 0, 0]);
        moment(
          [x - way * 0.55, O[1] - 0.72, 0],
          [x + way * 0.55, O[1] - 0.72, 0],
        );
        const sum = forces[0] + forces[1];
        net(
          [x, O[1] + 0.78, 0.2],
          [
            x + Math.sign(sum) * clamp(Math.abs(sum) * 1.9, 0.5, 1.4),
            O[1] + 0.78,
            0.2,
          ],
        );
      };
    }
    const guide = dashes(kit, "#8FA7BF");
    const arc = angle(kit, "#F8FAFC");
    const spin = angle(kit, CH.surface, 0.04);
    const holder = kit.group();
    kit.label("θ", [0, 0, 0], { parent: holder });
    const gauge = column(kit, [3.35, 0.7, 0.4], 2.4, CH.surface, 0.17);
    kit.label("Torque", [3.35, 3.4, 0.4], { tone: CH.surface });
    let now = 2.6;
    let speed = 0;
    let key = "";
    return ({ dt, t, v, step }) => {
      lines.flow(t * 0.12);
      if (mode === "swing") {
        const next = `${step}`;
        if (next !== key) {
          key = next;
          now = 2.5;
          speed = 0;
        }
        const s = Math.min(0.04, dt || 0.016);
        speed += (-Math.sin(now) * 7 * v.E - speed * 0.42) * s;
        now += speed * s;
      } else {
        // A shaky hand near the unstable position shows how it wants to turn.
        now = (v.w * Math.PI) / 180;
      }
      const way: V3 = [Math.cos(now), Math.sin(now), 0];
      balls.forEach((ball, i) =>
        ball.group.position.set(...times(way, i ? HALF : -HALF)),
      );
      bar(times(way, -HALF), times(way, HALF));
      moment(
        plus(O, plus(times(way, -0.62), [0, 0, 0.2])),
        plus(O, plus(times(way, 0.62), [0, 0, 0.2])),
      );
      const pull = 0.5 + v.E * 0.42;
      [-1, 1].forEach((side, i) => {
        const at = plus(O, times(way, side * HALF));
        pulls[i](
          [at[0] + side * 0.28, at[1], 0.15],
          [at[0] + side * (0.28 + pull), at[1], 0.15],
        );
      });
      guide([O[0] - 1.6, O[1], 0], [O[0] + 1.6, O[1], 0]);
      const degrees = (now * 180) / Math.PI;
      arc([O[0], O[1]], 0.5, 0, degrees);
      const half = now / 2;
      holder.visible = Math.abs(degrees) > 14;
      holder.position.set(
        O[0] + Math.cos(half) * 0.78,
        O[1] + Math.sin(half) * 0.78,
        0.3,
      );
      const torque = v.E * Math.sin(now);
      gauge(Math.abs(torque) / 2);
      // Curved arrow that shows the turning direction.
      spin(
        [O[0], O[1]],
        1.55,
        degrees,
        degrees - clamp(torque * 34, -60, 60),
        Math.abs(torque) > 0.06,
      );
    };
  },
};

export default function DipoleTurns() {
  return <Stage lab={lab} />;
}
