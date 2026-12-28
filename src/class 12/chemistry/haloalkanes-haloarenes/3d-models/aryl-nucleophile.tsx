"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  columns,
  HEAT,
  hexagon,
  kekule,
  L,
  mixed,
  NEW,
  parts,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const up = hexagon(at(0, -0.4), 1, 90);
const lying = hexagon(at(-0.35, 0), 0.92);
const COOK = [
  { name: "No NO₂", value: "623 K", share: 0.95, color: "#94A3B8" },
  { name: "One NO₂", value: "443 K", share: 0.5, color: "#E98A15" },
  { name: "Two NO₂", value: "368 K", share: 0.3, color: "#E98A15" },
  { name: "Three NO₂", value: "Warm water", share: 0.12, color: "#C0222E" },
];

/** Hydroxide adds to the carbon that holds chlorine. NO₂ helps only from para. */
const attack = (para: boolean) => {
  const drop = para ? 0 : -0.75;
  const place = para ? lying : hexagon(at(-0.35, drop), 0.86);
  const seat = place(0, 2);
  const n = place(para ? 3 : 2, 2);
  const [nx, ny] = [n[0], n[1] - 2.2];
  return mixed({
    id: para ? "nitro" : "meta",
    label: para ? "NO₂ at para" : "NO₂ at meta",
    final: 2,
    ...parts(kekule("r", place, para ? ["A", [1, 4], "A"] : ["A"]), {
      atoms: {
        X: a("Cl", para ? [seat, at(1.25, 0.95), at(2.9, 1.3)] : [seat], {
          r: 0.4,
          charge: para ? "  -" : undefined,
        }),
        O: a(
          "OH",
          para
            ? [at(3.1, -0.9), at(1.3, -0.75), seat]
            : [at(3.2, -1.5), at(2.35, -1.4), at(3.2, -1.5)],
          {
            color: ATOM.O,
            r: 0.36,
            charge: para ? "-  " : "-",
          },
        ),
        N: a("N", [n], { r: 0.32, charge: "+" }),
        p: a("O", [at(nx + (para ? -0.65 : -0.85), ny + (para ? 0.75 : 0.1))], {
          r: 0.28,
          charge: para ? " - " : undefined,
        }),
        q: a(
          "O",
          [at(nx + (para ? -0.65 : 0.55), ny + (para ? -0.75 : 0.65))],
          { r: 0.28, charge: "-" },
        ),
      },
      links: [
        ["r0", "X", para ? "110" : "1"],
        ["r0", "O", para ? "011" : "0.0", NEW],
        [para ? "r3" : "r2", "N", para ? "121" : "1"],
        ["N", "p", para ? "212" : "2"],
        ["N", "q", "1"],
      ],
    }),
    glow: [["r0", "100"]],
    steps: [
      {
        f: 0,
        title: para
          ? "Nitro group opposite chlorine"
          : "Nitro group one place away",
        text: para
          ? "NO₂ pulls electrons out of the ring. The carbon that holds chlorine, in gold, becomes open to attack."
          : "Here NO₂ is at the meta position. OH⁻ comes towards the same carbon.",
        equation: para
          ? "p-Chloronitrobenzene + OH⁻"
          : "m-Chloronitrobenzene + OH⁻",
      },
      {
        f: 1,
        title: para
          ? "OH⁻ adds and the charge moves away"
          : "The charge has nowhere to go",
        text: para
          ? "Carbon holds both OH and Cl for a moment. The extra negative charge travels through the ring to the oxygen atoms of NO₂, which keeps it stable."
          : "From this position the negative charge cannot reach NO₂ by resonance, so the intermediate is not helped.",
      },
      {
        f: 2,
        title: para ? "Chloride leaves" : "OH⁻ turns back",
        text: para
          ? "Cl⁻ leaves and the ring regains its double bonds. Acid then gives p-nitrophenol."
          : "The reaction does not become easier. A meta nitro group is of little use here.",
        equation: para ? "443 K instead of 623 K" : undefined,
      },
    ],
    labels: para
      ? [["Charge held by NO₂", ["N", 0.15, -1.25], [1], "#1D4ED8"]]
      : [["No resonance help", ["N", 1.75, -0.35], [1], "#64748B"]],
    legend: [L.C, L.Cl, L.O, L.N, ["#1D4ED8", "Negative charge"], L.bond],
    takeaway: para
      ? "NO₂ at ortho or para speeds up substitution because it can share the negative charge."
      : "NO₂ helps from ortho and para only.",
  });
};

export const lab = processLab({
  title: "Why Aryl Halides Resist Nucleophiles",
  badge: "9.1–9.2 · HALOARENES",
  view: { position: [0.2, 3, 8.6], target: [0, 2.15, 0] },
  readouts: (_, mode) =>
    mode === "conditions"
      ? COOK.map(({ name, value }) => [name, value])
      : mode === "resonance"
        ? [
            ["C–Cl bond", "Part double bond"],
            ["Ordinary SN1 or SN2", "Not possible"],
          ]
        : [
            [
              "Substitution by OH⁻",
              mode === "nitro" ? "Easier" : "No help from NO₂",
            ],
          ],
  modes: [
    mixed({
      id: "resonance",
      label: "Shared lone pair",
      final: 3,
      atoms: {
        ...kekule("r", up, ["A"]).atoms,
        X: a("Cl", [up(0, 2)], { r: 0.42, charge: " +++" }),
        r1: a("", [up(1)], { r: 0.18, charge: "   -" }),
        r3: a("", [up(3)], { r: 0.18, charge: "  - " }),
        r5: a("", [up(5)], { r: 0.18, charge: " -  " }),
      },
      // Double bonds of the four resonance pictures.
      links: [
        ["X", "r0", "1222"],
        ["r0", "r1", "2111"],
        ["r1", "r2", "1221"],
        ["r2", "r3", "2112"],
        ["r3", "r4", "1211"],
        ["r4", "r5", "2122"],
        ["r5", "r0", "1111"],
      ],
      pairs: [["X", [0.6, 0.8], "1000"]],
      glow: [
        ["r5", "0100"],
        ["r3", "0010"],
        ["r1", "0001"],
      ],
      steps: [
        {
          f: 0,
          title: "Chlorine has lone pairs to share",
          text: "In chlorobenzene the lone pair of chlorine sits beside the ring.",
          equation: "C₆H₅–Cl",
        },
        {
          f: 1,
          title: "The pair moves into the ring",
          text: "Chlorine forms a double bond with the ring. An ortho carbon becomes negative.",
        },
        {
          f: 2,
          title: "On to para",
          text: "The charge reaches the para carbon. In every such picture C=Cl is a double bond.",
        },
        {
          f: 3,
          title: "A bond that is hard to break",
          text: "The real molecule is a blend of these pictures. Its C–Cl bond is partly double, so chlorine does not leave easily. The ring also blocks an attack from behind.",
        },
      ],
      legend: [L.C, L.Cl, L.pair, ["#1D4ED8", "Extra electrons"]],
      takeaway:
        "Resonance, sp² carbon, the blocked back side and an unstable phenyl cation all make haloarenes slow with nucleophiles.",
    }),
    attack(true),
    attack(false),
    reaction({
      id: "conditions",
      label: "How hot?",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.5, 9.4], target: [0, 1.75, 0] },
      steps: [
        {
          f: 0,
          title: "Turning C–Cl into C–OH",
          text: "Plain chlorobenzene needs 623 K and 300 atm with NaOH.",
          equation: "C₆H₅Cl → C₆H₅OH",
        },
        {
          f: 1,
          title: "Each NO₂ makes it easier",
          text: "With one, two and three NO₂ groups at ortho and para, the temperature needed keeps falling. With three, warm water is enough.",
          equation: "2,4,6-Trinitrochlorobenzene → picric acid",
        },
      ],
      legend: [[HEAT, "Temperature needed"]],
      takeaway:
        "More NO₂ groups at ortho and para, milder conditions. Bars show the order of temperature.",
      extra(kit) {
        const show = columns(kit, COOK, { gap: 2, height: 2.9, radius: 0.42 });
        return () => show();
      },
    }),
  ],
});

export default function ArylNucleophile() {
  return <Stage lab={lab} about={ABOUT["aryl-nucleophile"]} />;
}
