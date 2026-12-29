"use client";

import React from "react";
import { ABOUT } from "./about";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { ATOM, atom, bond, follower, grow, halo } from "./mol";

type State = "sugar" | "hexane" | "cyano" | "acid" | "acetate" | "diacid";
const STATES: State[] = [
  "sugar",
  "hexane",
  "cyano",
  "acid",
  "acetate",
  "diacid",
];
/** What sits in a position for each state. "=" marks a double bond. */
type Slot = { on: number; at: V3; holds: Partial<Record<State, string>> };

const height = (i: number) => 5.15 - i * 0.82;
const upper = { position: [1.6, 5, 7.6] as V3, target: [0, 4.35, 0] as V3 };
const lower = { position: [1.6, 2.8, 7.6] as V3, target: [0, 2, 0] as V3 };

export const lab: Lab = {
  title: "Reading the Open Chain",
  badge: "2.4 – 2.10 · FISCHER STRUCTURE",
  view: { position: [2.4, 4.2, 11.4], target: [0, 3.1, 0] },
  modes: [
    {
      id: "glucose",
      label: "D-Glucose",
      steps: [
        {
          title: "Six carbons, one aldehyde",
          text: "Glucose is an aldohexose. C-1 carries the aldehyde and the other five carbons each carry one OH. On C-5 the OH points right, so this is the D form.",
          equation: "CHO–(CHOH)₄–CH₂OH",
        },
        {
          title: "Heat with HI: a straight chain",
          text: "Every oxygen is stripped away and n-hexane is left. All six carbons must therefore be joined in one unbranched line.",
          equation: "Glucose + HI, heat → n-hexane",
        },
        {
          title: "HCN finds the carbonyl",
          text: "HCN adds across the C=O at C-1 and gives a cyanohydrin. Hydroxylamine also reacts here and gives an oxime.",
          equation: ">C=O + HCN → >C(OH)CN",
          view: upper,
        },
        {
          title: "Bromine water proves an aldehyde",
          text: "This mild oxidant changes only C-1, from CHO to COOH. A ketone would not react this way.",
          equation: "Glucose → gluconic acid",
          view: upper,
        },
        {
          title: "Five acetates, five OH groups",
          text: "Acetic anhydride turns each OH into an acetate, shown in gold. Count them: there are five, all on different carbons.",
          equation: "Glucose + 5(CH₃CO)₂O → pentaacetate",
        },
        {
          title: "Nitric acid oxidises both ends",
          text: "This stronger oxidant turns C-1 and C-6 into COOH. C-6 must have been a primary alcohol.",
          equation: "Glucose → saccharic acid",
          view: lower,
        },
      ],
      legend: [
        [ATOM.C, "Carbon"],
        [ATOM.O, "O or OH"],
        [ATOM.H, "Hydrogen"],
        [ATOM.N, "CN"],
        [ATOM.gold, "Acetate, OAc"],
      ],
      takeaway:
        "Each reagent answers one question about the structure. The pentaacetate really forms from the ring. It is drawn open here so the groups are easy to count.",
    },
    {
      id: "fructose",
      label: "D-Fructose",
      steps: [
        {
          title: "The carbonyl moves to C-2",
          text: "Fructose has the same formula as glucose, but its C=O is at C-2. That makes it a ketohexose.",
          equation: "C₆H₁₂O₆ · ketone at C-2",
          view: upper,
        },
        {
          title: "The lower half matches glucose",
          text: "C-3, C-4 and C-5 carry their OH groups on the same sides as in glucose. The OH on C-5 is on the right, so fructose belongs to the D series.",
          view: lower,
        },
        {
          title: "D does not mean dextrorotatory",
          text: "D describes the shape at C-5. The sign describes the rotation of light. Fructose is D but rotates light to the left, so it is written D-(−)-fructose.",
        },
      ],
      legend: [
        [ATOM.C, "Carbon"],
        [ATOM.O, "O or OH"],
        [ATOM.H, "Hydrogen"],
      ],
      takeaway:
        "Glucose has an aldehyde, fructose a ketone. Below C-2 the two are identical.",
    },
  ],
  build(kit, mode) {
    const fructose = mode === "fructose";
    const side = (right: boolean): V3 => [right ? 0.72 : -0.72, 0, 0.22];
    const slots: Slot[] = [];
    if (fructose) {
      slots.push(
        { on: 0, at: [0.66, 0.34, 0.1], holds: { sugar: "OH" } },
        { on: 0, at: [-0.66, 0.34, 0.1], holds: { sugar: "H" } },
        { on: 0, at: [0, 0.68, 0], holds: { sugar: "H" } },
        { on: 1, at: side(true), holds: { sugar: "=O" } },
      );
    } else {
      slots.push(
        {
          on: 0,
          at: [0.66, 0.36, 0.1],
          holds: {
            sugar: "=O",
            hexane: "H",
            cyano: "OH",
            acid: "=O",
            acetate: "=O",
            diacid: "=O",
          },
        },
        {
          on: 0,
          at: [-0.66, 0.36, 0.1],
          holds: {
            sugar: "H",
            hexane: "H",
            cyano: "CN",
            acid: "OH",
            acetate: "H",
            diacid: "OH",
          },
        },
        { on: 0, at: [0, 0.68, 0], holds: { hexane: "H", cyano: "H" } },
      );
    }
    // Fischer projection: OH right at C-2, left at C-3, right at C-4 and C-5.
    [true, false, true, true].forEach((right, k) => {
      const on = k + 1;
      if (fructose && on === 1) return;
      const all = (text: string, acetate = text, hexane = "H") => ({
        sugar: text,
        hexane,
        cyano: text,
        acid: text,
        acetate,
        diacid: text,
      });
      slots.push(
        { on, at: side(right), holds: all("OH", "OAc") },
        { on, at: side(!right), holds: all("H") },
      );
    });
    slots.push(
      {
        on: 5,
        at: [0.66, -0.34, 0.1],
        holds: {
          sugar: "OH",
          hexane: "H",
          cyano: "OH",
          acid: "OH",
          acetate: "OAc",
          diacid: "=O",
        },
      },
      {
        on: 5,
        at: [-0.66, -0.34, 0.1],
        holds: {
          sugar: "H",
          hexane: "H",
          cyano: "H",
          acid: "H",
          acetate: "H",
          diacid: "OH",
        },
      },
      {
        on: 5,
        at: [0, -0.68, 0],
        holds: { sugar: "H", hexane: "H", cyano: "H", acid: "H", acetate: "H" },
      },
    );

    const carbons = Array.from({ length: 6 }, (_, i): V3 => [0, height(i), 0]);
    carbons.forEach((at, i) => {
      atom(kit, `C${i + 1}`, undefined, 0.23).position.set(...at);
      if (i) bond(kit, undefined, "#6B7685", 0.08).set(carbons[i - 1], at);
    });
    const parts = slots.map((slot) => {
      const texts = [...new Set(Object.values(slot.holds))];
      const at: V3 = [slot.at[0], height(slot.on) + slot.at[1], slot.at[2]];
      return {
        ...slot,
        end: at,
        stick: bond(kit),
        balls: texts.map((text) => {
          const name = text.replace("=", "");
          const ball = atom(
            kit,
            name,
            undefined,
            name === "OAc" ? 0.27 : undefined,
            name === "OAc" ? ATOM.gold : name === "CN" ? ATOM.N : undefined,
          );
          ball.position.set(...at);
          return {
            text,
            ball,
            size: follower(text === slot.holds.sugar ? 1 : 0, 5),
          };
        }),
      };
    });
    kit.shadow(0, 0, 3.4, 2.2);
    const first = halo(kit, 0.42);
    const last = halo(kit, 0.42);
    if (fructose) {
      kit.label("Ketone", [1.75, height(1), 0.2], {
        to: [0.98, height(1), 0.2],
        steps: [0],
        tone: COLORS.brand,
      });
      kit.label("OH on the right: D series", [2.15, height(4), 0.2], {
        to: [0.98, height(4), 0.2],
        steps: [1, 2],
      });
    } else {
      kit.label("Aldehyde", [1.75, height(0) + 0.4, 0.2], {
        to: [0.92, height(0) + 0.38, 0.1],
        steps: [0],
        tone: COLORS.brand,
      });
      kit.label("OH on the right: D series", [2.15, height(4), 0.2], {
        to: [0.98, height(4), 0.2],
        steps: [0],
      });
      (
        [
          [1, "n-Hexane"],
          [2, "Cyanohydrin"],
          [3, "Gluconic acid"],
          [4, "Glucose pentaacetate"],
          [5, "Saccharic acid"],
        ] as const
      ).forEach(([step, name]) =>
        kit.label(
          name,
          step === 5 ? [2, height(5), 0] : [2, height(0) + 0.2, 0],
          { steps: [step], tone: COLORS.brand },
        ),
      );
    }

    return ({ t, dt, step }) => {
      const state = fructose ? "sugar" : STATES[step];
      parts.forEach(({ on, end, holds, stick, balls }) => {
        const wanted = holds[state];
        let largest = 0;
        balls.forEach(({ text, ball, size }) => {
          const now = size(text === wanted ? 1 : 0, dt);
          grow(ball, now);
          largest = Math.max(largest, now);
        });
        stick.set(carbons[on], end, largest > 0.3, wanted?.startsWith("="));
      });
      first(
        carbons[fructose ? 1 : 0],
        fructose
          ? step === 0
          : step === 0 || step === 2 || step === 3 || step === 5,
        t,
      );
      last(carbons[fructose ? 4 : 5], fructose ? step > 0 : step === 5, t);
    };
  },
};

export default function GlucoseChain() {
  return <Stage lab={lab} about={ABOUT["glucose-chain"]} />;
}
