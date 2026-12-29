"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import * as THREE from "three";
import { smooth, type Kit } from "../../electrochemistry/3d-models/kit";
import {
  hexagon,
  reaction,
  processLab,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, L, NEW } from "./bits";

const HIGH = 0.95;
const left = { at: at(-2.75, HIGH), size: 0.74 };
const right = { at: at(1.85, HIGH), size: 0.74 };
const a = hexagon(left.at, left.size);
const b = hexagon(right.at, right.size);

const dye = (color: string, name: string) => (kit: Kit) => {
  const beaker = kit.beaker([0, 0, 0], 1.15, 1.75, "#E3F0FA", 1.25);
  const start = new THREE.Color("#E3F0FA");
  const end = new THREE.Color(color);
  kit.label("Nearly colourless", [0, 0.75, 1.3], { steps: [0, 1] });
  kit.label(name, [0, 0.75, 1.3], { steps: [2, 3], tone: color });
  return (_: unknown, u: number) => {
    const part = smooth(u, 1.2, 1.9);
    beaker.liquid.setColor(start.clone().lerp(end, part), 0.35 + 0.4 * part);
  };
};

const couple = (
  id: string,
  label: string,
  partner: string,
  color: string,
  charge: string | undefined,
  texts: [string, string, string, string],
  equations: [string, string],
  shade: string,
  shadeName: string,
) =>
  reaction({
    id,
    label,
    final: 2,
    rings: [left, right],
    // Both rings are one molecule after coupling.
    names: { "2:CHO": "", "2:CH2N": "" },
    atoms: {
      a0: { text: "", r: 0.16, at: [a(0)] },
      b3: { text: "", r: 0.16, at: [b(3)] },
      b0: { text: "", r: 0.16, at: [b(0)] },
      Na: {
        text: "N",
        r: 0.33,
        charge: "+  ",
        at: [a(0, 2.05), a(0, 2.05), at(-1.15, HIGH + 0.3)],
      },
      Nb: {
        text: "N",
        r: 0.33,
        at: [at(-0.35, HIGH), at(-0.35, HIGH), at(-0.2, HIGH - 0.3)],
      },
      H: {
        text: "H",
        charge: "  +",
        r: 0.17,
        at: [b(3, 1.7), b(3, 1.7), at(0.7, HIGH + 1.15)],
      },
      Cl: {
        text: "Cl",
        r: 0.32,
        charge: "-",
        at: [
          at(-1.5, HIGH + 1.25),
          at(-1.5, HIGH + 1.25),
          at(1.4, HIGH + 1.15),
        ],
      },
      G: { text: partner, color, charge, r: 0.38, at: [b(0, 2.1)] },
    } as Record<string, Atom>,
    links: [
      ["a0", "Na", "1"],
      ["Na", "Nb", "332"],
      ["b3", "H", "110"],
      ["Nb", "b3", "0.1", NEW],
      ["b0", "G", "1"],
    ],
    glow: [["b3", "110"]],
    steps: [
      { f: 0, title: "Two rings meet", text: texts[0], equation: equations[0] },
      { f: 1, title: "The end nitrogen attacks para", text: texts[1] },
      {
        f: 2,
        title: "Both nitrogens stay",
        text: texts[2],
        equation: equations[1],
      },
      {
        f: 2,
        title: "Why there is colour",
        text: texts[3],
        view: { position: [0.1, 3.1, 8.9], target: [0.05, 2.15, 0] },
      },
    ],
    labels: [
      ["Diazonium ion", at(-2, HIGH - 1.05), [0], ATOM.N],
      ["Para place", ["b3", -0.1, -0.55], [0, 1], "#E9A20B"],
      ["–N=N– bridge", at(-0.65, HIGH + 1), [2, 3], NEW],
    ],
    legend: [
      L.N,
      [color, `${partner} group`],
      L.Cl,
      L.ring,
      [shade, shadeName],
    ],
    takeaway:
      "In coupling the nitrogen is kept. In the replacement reactions it is lost as N₂.",
    extra: dye(shade, shadeName),
  });

export const lab = processLab({
  title: "Azo Coupling Makes a Dye",
  badge: "10.6 · NITROGEN IS KEPT",
  view: { position: [0.1, 3.4, 9.4], target: [0.05, 2.05, 0] },
  readouts: (_, mode) => [
    ["Medium", mode === "phenol" ? "Alkaline" : "Mildly acidic"],
    [
      "Product",
      mode === "phenol" ? "p-Hydroxyazobenzene" : "p-Aminoazobenzene",
    ],
    ["Colour", mode === "phenol" ? "Orange" : "Yellow"],
  ],
  modes: [
    couple(
      "phenol",
      "With phenol",
      "OH",
      ATOM.O,
      undefined,
      [
        "The diazonium ion is on the left and phenol on the right. The solution is kept cold and alkaline.",
        "In alkali phenol becomes phenoxide, which is very rich in electrons. The para carbon, in gold, joins the end nitrogen.",
        "The para hydrogen leaves and is taken up by the alkali. An –N=N– bridge now links the rings. No nitrogen gas forms.",
        "Electrons spread over both rings and the –N=N– bridge. This long shared system absorbs visible light, so we see orange.",
      ],
      ["C₆H₅N₂⁺Cl⁻ + C₆H₅OH + NaOH", "→ C₆H₅–N=N–C₆H₄–OH + NaCl + H₂O"],
      "#F97316",
      "Orange dye",
    ),
    couple(
      "aniline",
      "With aniline",
      "NH₂",
      ATOM.N,
      undefined,
      [
        "The same diazonium ion now meets aniline in a mildly acidic solution.",
        "The –NH₂ group makes the para carbon rich in electrons. It joins the end nitrogen.",
        "The para hydrogen leaves with chloride and the –N=N– bridge forms.",
        "Changing –OH to –NH₂ changes the light that is absorbed, so this dye is yellow.",
      ],
      ["C₆H₅N₂⁺Cl⁻ + C₆H₅NH₂", "→ C₆H₅–N=N–C₆H₄–NH₂ + HCl"],
      "#FACC15",
      "Yellow dye",
    ),
  ],
});

export default function AzoCoupling() {
  return <Stage lab={lab} about={ABOUT["azo-coupling"]} />;
}
