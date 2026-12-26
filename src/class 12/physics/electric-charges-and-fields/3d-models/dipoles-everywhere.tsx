"use client";

import React from "react";
import {
  clamp,
  num,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  CH,
  charged,
  dipoleLines,
  fieldLines,
  plus,
  size,
  times,
} from "../../shared/charges";
import { rod } from "../../shared/lab";
import { span } from "../../shared/optics";

const O: V3 = [0, 2.35, 0];

const lab: Lab = {
  title: "Dipoles Everywhere",
  badge: "p = q × 2a",
  night: "storm",
  view: { position: [0.3, 3.2, 8.4], target: [0, 2.05, 0] },
  controls: [
    {
      id: "q",
      label: "Charge q",
      unit: "μC",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 3,
      modes: ["moment"],
    },
    {
      id: "d",
      label: "Distance 2a",
      unit: "mm",
      min: 2,
      max: 8,
      step: 0.5,
      initial: 5,
      modes: ["moment"],
    },
    {
      id: "w",
      label: "Bend the molecule",
      unit: "°",
      min: 104,
      max: 180,
      step: 1,
      initial: 104,
      modes: ["molecule"],
    },
  ],
  readouts: (v, mode) =>
    mode === "moment"
      ? [
          ["Dipole moment p", `${num(v.q * v.d, 1)} nC m`],
          ["Total charge", "0"],
        ]
      : [
          [
            "Dipole moment",
            v.w > 178 ? "zero" : v.w < 106 ? "1.85 D, as in water" : "not zero",
          ],
        ],
  modes: [
    {
      id: "moment",
      label: "Dipole moment",
      steps: [
        {
          title: "Two charges, one dipole",
          text: "Two equal and opposite charges at a small distance form a dipole. The arrow p points from the negative to the positive charge.",
          equation: "p = q × 2a",
          set: { q: 3, d: 5 },
        },
        {
          title: "More distance",
          text: "A longer dipole has a larger dipole moment.",
          set: { q: 3, d: 8 },
        },
        {
          title: "More charge",
          text: "More charge also makes the dipole moment larger. Only the product counts.",
          set: { q: 5, d: 5 },
        },
      ],
      legend: [
        [CH.plus, "Charge +q"],
        [CH.minus, "Charge −q"],
        [CH.total, "Dipole moment p"],
      ],
      takeaway: "p is a vector from −q to +q. Its unit is C m.",
    },
    {
      id: "field",
      label: "Not without a field",
      steps: [
        {
          title: "Total charge zero, field not zero",
          text: "The charges sit at different places. Near the dipole their fields do not cancel.",
        },
        {
          title: "Far away",
          text: "From far away the two charges seem to be at the same place. Their fields nearly cancel. The dipole field falls as 1/r³.",
          view: { position: [0.8, 6.2, 15.5], target: [0, 2, 0] },
        },
      ],
      legend: [
        [CH.field, "Field lines"],
        [CH.plus, "Positive charge"],
        [CH.minus, "Negative charge"],
      ],
      takeaway: "A dipole is neutral, but it has a field.",
    },
    {
      id: "molecule",
      label: "Molecules",
      steps: [
        {
          title: "Water is a dipole",
          text: "The oxygen atom pulls the electrons of both bonds. The molecule is bent, so the two small dipoles add up. The oxygen side is negative.",
          set: { w: 104 },
        },
        {
          title: "Make it straight",
          text: "If the molecule were straight, the two small dipoles would point in opposite directions and cancel.",
          set: { w: 180 },
        },
        {
          title: "Carbon dioxide",
          text: "CO₂ is really straight. The centres of the positive and the negative charge lie at the same place. So its dipole moment is zero.",
          equation: "p₁ + p₂ = 0",
          set: { w: 180 },
        },
      ],
      legend: [
        [CH.force, "Dipole of one bond"],
        [CH.total, "Dipole moment of the molecule"],
      ],
      takeaway:
        "Water is polar. Carbon dioxide is not polar, because it is symmetrical.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 2.8);
    if (mode === "moment") {
      const balls = [charged(kit, 0.36), charged(kit, 0.36)];
      const bar = rod(kit, "#C9D6E6", 0.05);
      const p = vector(kit, CH.total, 0.075);
      const ruler = span(kit, "#F8FAFC");
      const under = kit.label("", [0, 0.92, 0]);
      const holder = kit.group([0, 3.55, 0]);
      const word = kit.label("", [0, 0, 0], { parent: holder, tone: CH.total });
      kit.label("−q", [0, 0.6, 0], { parent: balls[0].group });
      kit.label("+q", [0, 0.6, 0], { parent: balls[1].group });
      return ({ t, v }) => {
        const half = v.d * 0.28;
        const tilt = 0.05 * Math.sin(t);
        const ends = [-1, 1].map((side): V3 => [
          side * half * Math.cos(tilt),
          O[1] - 0.25 + side * half * Math.sin(tilt),
          0,
        ]);
        balls.forEach((ball, i) => {
          ball.group.position.set(...ends[i]);
          ball.set(i ? v.q : -v.q);
          const size = 0.75 + v.q * 0.09;
          ball.group.scale.setScalar(size);
        });
        bar(ends[0], ends[1]);
        const long = clamp(v.q * v.d * 0.09, 0.3, 3.4);
        p([-long / 2, 3.2, 0], [long / 2, 3.2, 0]);
        ruler([ends[0][0], 1.25, 0], [ends[1][0], 1.25, 0]);
        under(`2a = ${num(v.d, 1)} mm`);
        word(`p = ${num(v.q * v.d, 1)} nC m`);
      };
    }
    if (mode === "field") {
      const half = 0.55;
      const at: V3[] = [
        [-half, O[1] - 0.2, 0],
        [half, O[1] - 0.2, 0],
      ];
      at.forEach((place, i) => {
        const ball = charged(kit, 0.27);
        ball.group.position.set(...place);
        ball.set(i ? 4 : -4);
      });
      const lines = fieldLines(kit, 40, { heads: 3, radius: 0.017 });
      lines.draw("dipole", () =>
        dipoleLines(
          at[1],
          at[0],
          26,
          0.27,
          (p) => size(plus(p, times(O, -1))) > 4.6 || p[1] < 0.05,
        ),
      );
      return ({ t }) => lines.flow(t * 0.15);
    }
    const centre = kit.ion("", "#FF6B6B", 0.62);
    const carbon = kit.ion("", "#5F6B7A", 0.55);
    const small = [0, 1].map(() => kit.ion("", "#F4F9FF", 0.4));
    const large = [0, 1].map(() => kit.ion("", "#FF6B6B", 0.56));
    const bonds = [rod(kit, "#DCE7F2", 0.12), rod(kit, "#DCE7F2", 0.12)];
    const parts = [vector(kit, CH.force, 0.05), vector(kit, CH.force, 0.05)];
    const total = vector(kit, CH.total, 0.075);
    const word = kit.label("", [0, 4.2, 0]);
    const signs = ["δ−", "δ+", "δ+"].map((text) => {
      const group = kit.group();
      const write = kit.label(text, [0, 0, 0], { parent: group });
      return { group, write };
    });
    return ({ t, v, step }) => {
      const gas = step === 2;
      const half = ((v.w / 2) * Math.PI) / 180;
      const tilt = 0.05 * Math.sin(t * 0.8);
      const middle: V3 = [0, O[1] + 0.35, 0];
      const far = gas ? 1.6 : 1.35;
      const ways = [-1, 1].map((side): V3 => [
        side * Math.sin(half + side * tilt),
        -Math.cos(half + side * tilt),
        0,
      ]);
      centre.visible = !gas;
      carbon.visible = gas;
      centre.position.set(...middle);
      carbon.position.set(...middle);
      ways.forEach((way, i) => {
        const at = plus(middle, times(way, far));
        small[i].visible = !gas;
        large[i].visible = gas;
        small[i].position.set(...at);
        large[i].position.set(...at);
        bonds[i](middle, at);
        // Each bond dipole points from the negative to the positive end.
        const front: V3 = [0, 0, 0.75];
        const near = plus(plus(middle, times(way, 0.35)), front);
        const end = plus(plus(middle, times(way, 1.25)), front);
        parts[i](gas ? end : near, gas ? near : end);
        signs[i + 1].group.position.set(
          ...plus(middle, times(way, far + 0.75)),
        );
        signs[i + 1].write(gas ? "δ−" : "δ+");
      });
      signs[0].group.position.set(0, middle[1] + 0.95, 0);
      signs[0].write(gas ? "δ+" : "δ−");
      const sum = gas ? 0 : Math.cos(half) * 2.6;
      total(
        [0, middle[1] - 0.15, 1.05],
        [0, middle[1] - 0.15 - sum * smooth(1), 1.05],
        sum > 0.08,
      );
      word(
        gas
          ? "Carbon dioxide CO₂"
          : v.w > 178
            ? "A straight water molecule does not exist"
            : "Water H₂O",
      );
    };
  },
};

export default function DipolesEverywhere() {
  return <Stage lab={lab} />;
}
