"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  hexagon,
  reaction,
  processLab,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, gas, HUE, hotplate, L, NEW } from "./bits";

const ring = { at: at(-1.7, 0), size: 0.95 };
const corner = hexagon(ring.at, ring.size);
const seat = corner(0, 1.95);

interface Swap {
  id: string;
  label: string;
  /** Group that ends on the ring. */
  group: string;
  color: string;
  reagent: string;
  name: string;
  product: string;
  note: string;
  helper?: "copper" | "heat";
}
const SWAPS: Swap[] = [
  {
    id: "chloro",
    label: "–Cl",
    group: "Cl",
    color: HUE.Cl,
    reagent: "CuCl / HCl",
    name: "Sandmeyer reaction",
    product: "Chlorobenzene",
    helper: "copper",
    note: "Copper(I) chloride helps chloride to enter. With copper powder and HCl it is called the Gattermann reaction, which gives a lower yield.",
  },
  {
    id: "bromo",
    label: "–Br",
    group: "Br",
    color: HUE.Br,
    reagent: "CuBr / HBr",
    name: "Sandmeyer reaction",
    product: "Bromobenzene",
    helper: "copper",
    note: "The same reaction with copper(I) bromide puts bromine on the ring.",
  },
  {
    id: "cyano",
    label: "–CN",
    group: "CN",
    color: "#0E9AA7",
    reagent: "CuCN / KCN",
    name: "Sandmeyer reaction",
    product: "Benzonitrile",
    helper: "copper",
    note: "This adds one carbon atom to the ring. The –CN group can later be changed into –COOH or –CH₂NH₂.",
  },
  {
    id: "iodo",
    label: "–I",
    group: "I",
    color: HUE.I,
    reagent: "KI",
    name: "Replacement by iodide",
    product: "Iodobenzene",
    note: "Potassium iodide is enough. No copper is needed.",
  },
  {
    id: "fluoro",
    label: "–F",
    group: "F",
    color: HUE.F,
    reagent: "HBF₄, then heat",
    name: "Balz–Schiemann reaction",
    product: "Fluorobenzene",
    helper: "heat",
    note: "The fluoroborate salt is separated and heated. Fluorine stays on the ring and BF₃ leaves.",
  },
  {
    id: "hydroxy",
    label: "–OH",
    group: "OH",
    color: ATOM.O,
    reagent: "H₂O, warm",
    name: "Replacement by –OH",
    product: "Phenol",
    helper: "heat",
    note: "Warm water is enough. This is why the salt must be kept cold until it is used.",
  },
  {
    id: "hydro",
    label: "–H",
    group: "H",
    color: ATOM.H,
    reagent: "H₃PO₂ or C₂H₅OH",
    name: "Replacement by –H",
    product: "Benzene",
    note: "A mild reducing agent puts hydrogen in place of nitrogen. The –NH₂ group is removed from the ring in this way.",
  },
  {
    id: "nitro",
    label: "–NO₂",
    group: "NO₂",
    color: ATOM.O,
    reagent: "HBF₄, then NaNO₂ / Cu",
    name: "Replacement by –NO₂",
    product: "Nitrobenzene",
    helper: "copper",
    note: "The fluoroborate is warmed with sodium nitrite solution and copper.",
  },
];

export const lab = processLab({
  title: "What a Diazonium Salt Can Become",
  badge: "10.4–10.5 · N₂ LEAVES",
  view: { position: [0.1, 3.3, 9.2], target: [0, 2.2, 0] },
  readouts: (_, mode) => {
    const swap = SWAPS.find(({ id }) => id === mode)!;
    return [
      ["Reagent", swap.reagent],
      ["Reaction", swap.name],
      ["Product", swap.product],
    ];
  },
  modes: SWAPS.map((swap) =>
    reaction({
      id: swap.id,
      label: swap.label,
      final: 2,
      rings: [ring],
      atoms: {
        c0: { text: "", r: 0.18, at: [corner(0)] },
        Na: {
          text: "N",
          r: 0.36,
          charge: "+  ",
          at: [seat, at(0.6, 0.75), at(1.35, 1.75)],
        },
        Nb: {
          text: "N",
          r: 0.36,
          at: [at(1.35, 0), at(1.65, 1.05), at(2.3, 1.75)],
        },
        E: {
          text: swap.group,
          color: swap.color,
          r: swap.group === "H" ? 0.24 : swap.group.length > 1 ? 0.4 : 0.37,
          at: [at(3.1, -0.9), at(1.2, -0.65), seat],
        },
      } as Record<string, Atom>,
      links: [
        ["c0", "Na", "1.0"],
        ["Na", "Nb", "3"],
        ["c0", "E", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "One cold salt, many products",
          text: "The –N₂⁺ group sits on the ring. It is a very good leaving group because it becomes stable nitrogen gas.",
          equation: "C₆H₅–N₂⁺X⁻",
        },
        {
          f: 1,
          title: swap.name,
          text: swap.note,
          equation: `Reagent: ${swap.reagent}`,
        },
        {
          f: 2,
          title: `${swap.product} is formed`,
          text: `N₂ bubbles away and ${swap.label} takes its place on the ring.`,
          equation: `C₆H₅N₂⁺ → C₆H₅${swap.label} + N₂↑`,
        },
      ],
      labels: [
        ["Leaving group", ["Nb", -0.35, 0.72], [0], ATOM.N],
        [
          swap.reagent,
          ["E", 0, -0.66],
          [0, 1],
          swap.color === ATOM.H ? "#94A3B8" : swap.color,
        ],
        [swap.product, at(-1.5, -1.5), [2], NEW],
        ["N₂ gas", at(1.85, 2.3), [2], ATOM.N],
      ],
      legend: [
        L.N,
        [swap.color, `Incoming ${swap.label}`],
        L.ring,
        L.bond,
        ...(swap.helper === "copper"
          ? ([["#C8713A", "Copper or Cu(I)"]] as [string, string][])
          : []),
      ],
      takeaway:
        "The diazonium salt is a crossroads: nitrogen leaves and almost any group can enter the ring.",
      extra(kit) {
        const bubbles = gas(kit, [1.9, 3.4, 0]);
        const heat = swap.helper === "heat" ? hotplate(kit, 0, 1.4) : null;
        if (swap.helper === "copper") {
          const metal = kit.metal("#C8713A");
          [-0.5, 0.15, 0.75].forEach((x, i) => {
            kit.box([0.62, 0.3, 0.55], metal, [
              x,
              0.17,
              0.3 - i * 0.25,
            ]).rotation.y = i * 0.6;
          });
          kit.label("Copper", [0.1, 0.25, 1.1], { tone: "#C8713A" });
        }
        return ({ t }, u) => {
          bubbles(t, u > 1.85);
          heat?.(smooth(u, 0.3, 1.2));
        };
      },
    }),
  ),
});

export default function DiazoniumReactions() {
  return <Stage lab={lab} about={ABOUT["diazonium-reactions"]} />;
}
