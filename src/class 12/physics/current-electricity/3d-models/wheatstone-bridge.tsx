"use client";

import React from "react";
import {
  clamp,
  column,
  flow,
  INK,
  num,
  Stage,
  zigzag,
  cell,
  type Lab,
  type V3,
} from "../../shared/lab";

const VOLTS = 6;
const SECRET = 36;
const G = 50;
const bridge = (mode: string, v: Record<string, number>) => {
  const [P, Q, R, S] =
    mode === "find" ? [10, 20, v.R, SECRET] : [v.P, v.Q, v.R, v.S];
  const top = (VOLTS * Q) / (P + Q);
  const bottom = (VOLTS * S) / (R + S);
  const ig = (top - bottom) / ((P * Q) / (P + Q) + (R * S) / (R + S) + G);
  return { P, Q, R, S, top, bottom, ig, even: Math.abs(top - bottom) < 0.012 };
};
const arm = (id: string, initial: number, modes?: string[]) => ({
  id,
  label: `Resistance ${id}`,
  unit: "Ω",
  min: 2,
  max: 60,
  step: 1,
  initial,
  modes,
});

const lab: Lab = {
  title: "The Balanced Bridge",
  badge: "P / Q = R / S",
  view: { position: [0.3, 3, 9.2], target: [0, 1.95, 0] },
  controls: [
    arm("P", 10, ["balance"]),
    arm("Q", 20, ["balance"]),
    arm("R", 30),
    arm("S", 20, ["balance"]),
  ],
  readouts: (v, mode) => {
    const { P, Q, R, S, ig, even } = bridge(mode, v);
    return [
      ["P / Q", num(P / Q, 3)],
      ["R / S", mode === "find" && !even ? "?" : num(R / S, 3)],
      [
        "Galvanometer",
        even
          ? "0 mA: balanced"
          : `${num(Math.abs(ig) * 1000, 1)} mA, ${ig > 0 ? "B to D" : "D to B"}`,
      ],
      ...(mode === "find"
        ? ([
            [
              "Unknown S = Q R / P",
              even ? `${num((Q * R) / P, 1)} Ω` : "not balanced yet",
            ],
          ] as [string, string][])
        : []),
    ];
  },
  modes: [
    {
      id: "balance",
      label: "Balance it",
      steps: [
        {
          title: "Two roads from A to C",
          text: "The current splits at A. One part goes through P and Q, the other through R and S. A galvanometer joins the middle points B and D.",
          set: { P: 10, Q: 20, R: 30, S: 20 },
        },
        {
          title: "Different levels",
          text: "The purple columns show the potential at B and D. They are not equal, so a current crosses the bridge and the needle moves.",
        },
        {
          title: "Bring them level",
          text: "Raise S to 60 Ω. Now B and D are at the same potential and the needle returns to zero.",
          equation: "10 / 20 = 30 / 60",
          set: { S: 60 },
        },
        {
          title: "Why the ratio works",
          text: "No current crosses, so I₁ runs through P and Q, and I₂ through R and S. Equal drops give I₁P = I₂R and I₁Q = I₂S. Divide them.",
          equation: "P / Q = R / S",
        },
      ],
      legend: [
        [INK.positive, "Current"],
        [INK.voltage, "Potential at B and D"],
        [INK.gold, "Galvanometer"],
      ],
      takeaway:
        "In a balanced bridge no current flows through the galvanometer, because B and D have the same potential.",
    },
    {
      id: "find",
      label: "Find the unknown",
      steps: [
        {
          title: "A mystery resistor",
          text: "P is 10 Ω and Q is 20 Ω. S is hidden. Move R until the needle points to zero.",
          set: { R: 40 },
        },
        {
          title: "Close",
          text: "At R = 25 Ω the needle is nearer to zero, but the potentials at B and D are still not equal.",
          set: { R: 25 },
        },
        {
          title: "Zero",
          text: "At R = 18 Ω the bridge is balanced. Three known values give the fourth.",
          equation: "S = Q R / P = 20 × 18 / 10 = 36 Ω",
          set: { R: 18 },
        },
      ],
      legend: [
        [INK.positive, "Current"],
        [INK.voltage, "Potential at B and D"],
        [INK.gold, "Galvanometer"],
      ],
      takeaway:
        "A bridge measures a resistance by comparing it with known ones. The meter only has to show zero.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-0.7, 0, 7, 2.4);
    const A: V3 = [-3.3, 2.3, 0];
    const B: V3 = [-0.8, 3.75, 0];
    const C: V3 = [1.7, 2.3, 0];
    const D: V3 = [-0.8, 0.95, 0];
    const names = ["P", "Q", "R", "S"] as const;
    const tones = [INK.current, INK.gold, "#0E9AA7", INK.negative];
    const sides: [V3, V3][] = [
      [A, B],
      [B, C],
      [A, D],
      [D, C],
    ];
    const tags = sides.map(([from, to], i) => {
      const mid: V3 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0];
      const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
      const tilt = kit.group(mid);
      tilt.rotation.z = angle;
      const whole = Math.hypot(to[0] - from[0], to[1] - from[1]);
      zigzag(kit, [0, 0, 0], 1.3, tones[i], tilt, 0.065);
      for (const side of [-1, 1]) {
        const lead = kit.cylinder(
          0.045,
          (whole - 1.3) / 2,
          kit.material("#475569"),
          [(side * (whole + 1.3)) / 4, 0, 0],
          tilt,
        );
        lead.rotation.z = Math.PI / 2;
      }
      const up = i < 2 ? 0.55 : -0.55;
      return kit.label(
        "",
        [mid[0] + (i % 2 ? 0.45 : -0.45), mid[1] + up, 0.2],
        { tone: tones[i] },
      );
    });
    (
      [
        ["A", A, 0, 0.36],
        ["B", B, 0, 0.35],
        ["C", C, 0, 0.36],
        ["D", D, 0.34, -0.08],
      ] as const
    ).forEach(([name, at, dx, dy]) => {
      kit.ion("", INK.dark, 0.11).position.set(...at);
      kit.text(name, 0.6, INK.dark, [at[0] + dx, at[1] + dy, 0.1]);
    });
    kit.cylinder(0.04, B[1] - D[1], kit.material("#475569"), [
      -0.8,
      (B[1] + D[1]) / 2,
      -0.05,
    ]);
    const dial = kit.cylinder(
      0.52,
      0.16,
      kit.material(INK.gold),
      [-0.8, 2.35, 0.05],
    );
    dial.rotation.x = Math.PI / 2;
    const face = kit.cylinder(
      0.43,
      0.18,
      kit.material("#ffffff"),
      [-0.8, 2.35, 0.07],
    );
    face.rotation.x = Math.PI / 2;
    face.userData.lift = 0.2;
    kit.text("0", 0.4, "#64748B", [-0.8, 2.63, 0.2]).plane.renderOrder = 7;
    const needle = kit.group([-0.8, 2.12, 0.24]);
    const hand = kit.box(
      [0.045, 0.48, 0.03],
      kit.material(INK.current),
      [0, 0.22, 0],
      needle,
    );
    hand.userData.lift = 0.8;
    kit.wire([A, [-3.75, 2.3, 0], [-3.75, 0.35, 0], [-1.35, 0.35, 0]]);
    kit.wire([C, [2.15, 2.3, 0], [2.15, 0.35, 0], [-0.3, 0.35, 0]]);
    cell(kit, [-0.8, 0.35, 0], { size: 0.7, flip: true });
    const plus = () => kit.ion("+", INK.positive, 0.11);
    const upper = flow(
      kit,
      kit.path([
        A,
        [-2.05, 3.03, 0.12],
        [-0.85, 3.7, 0.12],
        [-0.75, 3.7, 0.12],
        [0.45, 3.03, 0.12],
        C,
      ]),
      10,
      plus,
    );
    const lower = flow(
      kit,
      kit.path([
        A,
        [-2.05, 1.62, 0.12],
        [-0.85, 1, 0.12],
        [-0.75, 1, 0.12],
        [0.45, 1.62, 0.12],
        C,
      ]),
      10,
      plus,
    );
    const cross = flow(
      kit,
      kit.path([
        [-0.8, 3.65, 0.15],
        [-0.8, 3, 0.15],
      ]),
      2,
      plus,
      0.2,
    );
    const crossLow = flow(
      kit,
      kit.path([
        [-0.8, 1.7, 0.15],
        [-0.8, 1.05, 0.15],
      ]),
      2,
      plus,
      0.2,
    );
    const bars = [2.85, 3.55].map((x) =>
      column(kit, [x, 0.65, 0], 2.5, INK.voltage, 0.2),
    );
    kit.text("B", 0.6, INK.voltage, [2.85, 0.4, 0.35]);
    kit.text("D", 0.6, INK.voltage, [3.55, 0.4, 0.35]);
    const level = kit.label("", [3.15, 3.65, 0], { tone: INK.voltage });
    return ({ dt, v }) => {
      const { P, Q, R, S, top, bottom, ig, even } = bridge(mode, v);
      [P, Q, R, S].forEach((value, i) =>
        tags[i](
          `${names[i]} = ${mode === "find" && i === 3 && !even ? "?" : `${num(value, 0)} Ω`}`,
        ),
      );
      needle.rotation.z = clamp(-ig * 26, -0.85, 0.85);
      upper(dt, 3.4 / (P + Q + 8));
      lower(dt, 3.4 / (R + S + 8));
      const moving = !even;
      cross(dt, ig * 30, moving);
      crossLow(dt, ig * 30, moving);
      bars[0](top / VOLTS);
      bars[1](bottom / VOLTS);
      level(even ? "Same level" : `${num(top, 1)} V and ${num(bottom, 1)} V`);
    };
  },
};

export default function WheatstoneBridge() {
  return <Stage lab={lab} />;
}
