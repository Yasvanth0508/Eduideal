"use client";

import React from "react";
import { ABOUT } from "./about";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import {
  Stage,
  type Lab,
  type Mode,
} from "../../electrochemistry/3d-models/stage";
import { grow, mix } from "../../biomolecules/3d-models/mol";
import { board, cycle, gauge, hill, rule, swarm, TONE } from "./parts";

/** Illustrative energies in kJ mol⁻¹. */
const START = 60;
const END = 25;
const EA = { none: 80, pos: 40, neg: 105 };
const HUES = { none: "#64748B", pos: TONE.catalyst, neg: "#EA580C" };
/** Attempts needed before one collision succeeds in the picture. */
const TRIES = { none: 3, pos: 1, neg: 6 };
type Kind = keyof typeof EA;
const KINDS: Kind[] = ["none", "pos", "neg"];
const SCALE = 0.0178;
const levels = (kind: Kind) => ({
  start: START,
  peak: START + EA[kind],
  end: END,
});

const legend: Mode["legend"] = [
  [TONE.reactant, "A"],
  [TONE.other, "B"],
  [TONE.product, "AB"],
];
const right = { position: [2.7, 2.8, 7.6] as V3, target: [2.6, 1.95, 0] as V3 };

const single = (
  id: Kind,
  label: string,
  equation: string,
  texts: [string, string, string],
  takeaway: string,
): Mode => ({
  id,
  label,
  steps: [
    { title: "A and B in the jar", text: texts[0], equation },
    { title: "The hill they must cross", text: texts[1], view: right },
    { title: "How fast AB forms", text: texts[2] },
  ],
  legend: [...legend, [HUES[id], "Energy hill"]],
  takeaway,
});

export const lab: Lab = {
  title: "Positive and Negative Catalysts",
  badge: "10.1–10.5 · CATALYSIS",
  view: { position: [0.4, 3.5, 10.8], target: [0.35, 1.8, 0] },
  readouts: (_, mode) =>
    mode === "intro"
      ? [
          ["Catalyst before", "4 pieces"],
          ["Catalyst after", "4 pieces"],
        ]
      : mode === "compare"
        ? [
            ["Eₐ without catalyst", `${EA.none} kJ mol⁻¹`],
            ["Eₐ with positive catalyst", `${EA.pos} kJ mol⁻¹`],
            ["Eₐ with negative catalyst", `${EA.neg} kJ mol⁻¹`],
            ["ΔH in all three", `${END - START} kJ mol⁻¹`],
          ]
        : [
            ["Activation energy", `${EA[mode as Kind]} kJ mol⁻¹`],
            ["ΔH", `${END - START} kJ mol⁻¹`],
            ["Values", "Illustrative"],
          ],
  modes: [
    {
      id: "intro",
      label: "What it does",
      steps: [
        {
          title: "A and B reach the catalyst",
          text: "On this solid catalyst, A and B settle side by side on the surface.",
          equation: "A + B → AB",
        },
        {
          title: "They join more easily",
          text: "The surface holds them close together and weakens their bonds, so less energy is needed.",
        },
        {
          title: "Product leaves, catalyst stays",
          text: "AB moves away and the same surface is ready for the next pair. Nothing of the catalyst is used up.",
        },
      ],
      legend: [...legend, [TONE.catalyst, "Catalyst"]],
      takeaway:
        "A catalyst changes the rate only. It does not change ΔG, so it cannot start a non-spontaneous reaction.",
      view: { position: [0, 3.7, 9], target: [0, 1.5, 0] },
    },
    single(
      "none",
      "None",
      "A + B → AB",
      [
        "Without a catalyst A and B collide often, but AB forms slowly.",
        "The ball needs 80 kJ mol⁻¹ to get over. Most attempts roll back.",
        "Watch the red column. It rises slowly.",
      ],
      "The higher the activation energy, the fewer molecules can cross it at a given temperature.",
    ),
    single(
      "pos",
      "Positive",
      "A + B → AB (faster)",
      [
        "The mixture is the same but a positive catalyst is present.",
        "The purple hill is only half as high. The dotted grey line marks the old peak. Start and finish have not moved.",
        "More molecules cross every second and AB fills the column quickly.",
      ],
      "A positive catalyst lowers the activation energy and speeds up the reaction.",
    ),
    single(
      "neg",
      "Negative",
      "A + B → AB (slower)",
      [
        "A negative catalyst, or inhibitor, is present in this jar.",
        "The orange hill is higher than the old peak. Nearly every attempt fails.",
        "AB forms even more slowly than without a catalyst.",
      ],
      "A negative catalyst raises the activation energy and slows down the reaction.",
    ),
    {
      id: "compare",
      label: "Compare",
      steps: [
        {
          title: "One reaction, three hills",
          text: "All three curves begin at the energy of A + B and end at the energy of AB. Only the peak changes.",
          view: { position: [-1.3, 2.8, 7.7], target: [-1.3, 1.95, 0] },
        },
        {
          title: "The race",
          text: "The same time has passed for all three columns. The lowest hill gives the most product.",
        },
        {
          title: "What stays the same",
          text: "ΔH, ΔG and the position of equilibrium do not depend on the catalyst.",
          equation: "ΔG = ΔH − TΔS",
        },
      ],
      legend: [
        [HUES.none, "No catalyst"],
        [HUES.pos, "Positive catalyst"],
        [HUES.neg, "Negative catalyst"],
      ],
      takeaway:
        "Lower Eₐ means faster, higher Eₐ means slower. The energy released is the same.",
    },
  ],
  build(kit, mode) {
    if (mode === "intro") {
      kit.shadow(0, 0, 6.4, 3.4);
      const purple = kit.material(TONE.catalyst, { roughness: 0.35 });
      const deep = kit.material("#6D28B0", { roughness: 0.5 });
      kit.box([4.6, 0.3, 1.9], deep, [0, 0.16, 0]);
      const sites = [-1.65, -0.55, 0.55, 1.65];
      sites.forEach((x) =>
        kit.cylinder(0.46, 0.18, purple, [x, 0.4, 0.05], undefined, 0.4),
      );
      kit.label("Catalyst surface", [0, 0.2, 1.4], { tone: TONE.catalyst });
      const a = kit.ion("A", TONE.reactant, 0.36);
      const b = kit.ion("B", TONE.other, 0.36);
      const done = [0, 1].map(() => {
        const group = kit.group();
        kit.ion("A", TONE.product, 0.36, group).position.x = -0.32;
        kit.ion("B", TONE.product, 0.36, group).position.x = 0.32;
        return group;
      });
      const link = kit.cylinder(
        0.1,
        1,
        kit.material("#E9A20B"),
        [0, 0.88, 0.05],
      );
      link.rotation.z = Math.PI / 2;
      return ({ t, step }) => {
        const u = cycle(t, 6.5, 0.4);
        // Each tour step lingers on its own part of the cycle.
        const s = step === 0 ? Math.min(u * 1.2, 0.42) : u;
        const land = smooth(s, 0, 0.36);
        const close = smooth(s, 0.42, 0.62);
        const leave = smooth(s, 0.7, 1);
        a.position.set(
          ...mix(
            mix([-2.6, 3.4, 0.4], [-0.55, 0.86, 0.05], land),
            [-0.33, 0.9, 0.05],
            close,
          ),
        );
        b.position.set(
          ...mix(
            mix([2.6, 3.4, 0.4], [0.55, 0.86, 0.05], land),
            [0.33, 0.9, 0.05],
            close,
          ),
        );
        const joined = s > 0.64;
        grow(a, joined ? 0 : 1);
        grow(b, joined ? 0 : 1);
        link.visible = close > 0.05 && !joined;
        link.scale.y = 1 - 0.3 * close;
        done[0].position.set(0.3 * leave, 0.9 + leave * 2.5, 0.05);
        done[0].rotation.z = leave * 0.5;
        grow(done[0], joined ? 1 - smooth(leave, 0.9, 1) : 0);
        grow(done[1], 0);
      };
    }

    if (mode === "compare") {
      const wide = 4.3;
      const axes = board(kit, [-3.35, 0.5, 0], wide, 3.1, [
        "Reaction path",
        "Energy",
      ]);
      const tracks = KINDS.map((kind, i) =>
        hill(
          kit,
          axes,
          wide,
          SCALE,
          HUES[kind],
          levels(kind),
          undefined,
          0.02 + i * 0.05,
        ),
      );
      kit.label("A + B", [0.35, START * SCALE - 0.25, 0.1], { parent: axes });
      kit.label("AB", [wide - 0.3, END * SCALE - 0.22, 0.1], { parent: axes });
      const fills = KINDS.map((kind, i) => {
        const x = 1.95 + i * 1.05;
        kit.label(["None", "Positive", "Negative"][i], [x, 0.12, 0.85], {
          tone: HUES[kind],
        });
        return gauge(kit, [x, 0.35, 0.2], 2.8, HUES[kind], 0.28);
      });
      kit.label("AB formed", [3, 3.55, 0.2]);
      return ({ t }) => {
        const race = cycle(t, 14, 3);
        KINDS.forEach((kind, i) => {
          const speed = { none: 1, pos: 3.4, neg: 0.4 }[kind];
          fills[i](1 - Math.exp(-0.75 * race * speed));
          tracks[i].roll(cycle(t + i, 4.5 / Math.sqrt(speed), 0.4));
        });
      };
    }

    const kind = mode as Kind;
    const X = -2.7;
    kit.beaker([X, 0, 0], 1.45, 2.9, "#EAF2FA", 0.02);
    const jar = swarm(
      kit,
      [X, 0, 0],
      1.36,
      2.75,
      Array.from({ length: 16 }, (_, i) =>
        i % 2 ? TONE.other : TONE.reactant,
      ),
      0.19,
    );
    if (kind !== "none") {
      const lump = kit.material(HUES[kind], { roughness: 0.35 });
      for (let i = 0; i < 5; i++) {
        const angle = i * 1.26;
        kit.box([0.36, 0.26, 0.36], lump, [
          X + Math.cos(angle) * 0.75,
          0.2,
          Math.sin(angle) * 0.75,
        ]).rotation.y = i;
      }
      kit.label(
        kind === "pos" ? "Positive catalyst" : "Negative catalyst",
        [X, 0.25, 1.75],
        {
          tone: HUES[kind],
        },
      );
    }
    const fill = gauge(kit, [-0.75, 0, 0.4], 2.4, TONE.product, 0.17);
    kit.label("AB formed", [-0.75, 2.72, 0.4], { tone: TONE.product });

    const wide = 3.9;
    const axes = board(kit, [0.5, 0.5, 0], wide, 3.1, [
      "Reaction path",
      "Energy",
    ]);
    const track = hill(kit, axes, wide, SCALE, HUES[kind], levels(kind));
    const top = START + EA[kind];
    if (kind !== "none") {
      const old = (START + EA.none) * SCALE;
      for (let i = 0; i < 9; i++) {
        const x = wide * 0.24 + i * 0.25;
        rule(kit, "#94A3B8", axes)([x, old, 0], [x + 0.14, old, 0]);
      }
      kit.label(
        "Without catalyst",
        [wide * 0.84, old + (kind === "pos" ? 0.2 : -0.2), 0.1],
        { parent: axes },
      );
    }
    rule(
      kit,
      "#94A3B8",
      axes,
    )([0, START * SCALE, 0], [wide * 0.7, START * SCALE, 0]);
    const ea = kit.arrow(
      [0, 0, 0],
      [0, (top - START) * SCALE - 0.06, 0],
      HUES[kind],
      0.045,
    );
    axes.add(ea);
    ea.position.set(wide * 0.5, START * SCALE, 0.12);
    kit.label(`Eₐ = ${EA[kind]}`, [wide * 0.5, START * SCALE - 0.2, 0.12], {
      parent: axes,
      tone: HUES[kind],
    });
    kit.label("A + B", [0.4, START * SCALE - 0.25, 0.1], { parent: axes });
    kit.label("AB", [wide - 0.3, END * SCALE - 0.22, 0.1], { parent: axes });

    const tries = TRIES[kind];
    const speed = { none: 0.1, pos: 0.34, neg: 0.04 }[kind];
    let made = 0;
    return ({ t, dt }) => {
      made += dt * speed;
      if (made > 9.5) made = 0;
      const pairs = Math.min(8, Math.floor(made));
      jar.items.forEach(({ paint }, i) =>
        paint(
          Math.floor(i / 2) < pairs
            ? TONE.product
            : i % 2
              ? TONE.other
              : TONE.reactant,
        ),
      );
      jar.move(dt, 1.15, (_a, _b, place) => jar.spark(place, "#ffffff"));
      fill(Math.min(8, made) / 8);

      const beat = 2.6;
      const attempt = Math.floor(t / beat) % tries;
      const u = (t % beat) / beat;
      if (attempt === tries - 1) track.roll(smooth(u, 0, 0.9));
      else {
        const reach = 0.3 + 0.07 * (attempt % 3);
        track.roll(Math.max(0, reach * Math.sin(Math.PI * u)));
      }
    };
  },
};

export default function Catalysts() {
  return <Stage lab={lab} about={ABOUT["catalysts"]} />;
}
