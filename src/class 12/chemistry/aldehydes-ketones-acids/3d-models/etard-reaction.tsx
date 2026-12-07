"use client";

import React from "react";
import { ReactionSimulation } from "./reaction-engine";
import {
  BREAK,
  FORM,
  NORMAL,
  SpecBuilder,
  on,
  ringIds,
  sh,
  type AtomPatch,
  type BondPatch,
  type ReactionSpec,
  type Vec3,
} from "./molecule-kit";

export const spec: ReactionSpec = (() => {
  const b = new SpecBuilder();

  /* ---- left: toluene ---- */
  b.ring("lr", -6.6, 0);
  b.atom("lC", "C", [-4.5, 0, 0]);
  b.bond("lr0", "lC");
  b.atom("lHu", "H", [-4.5, 1.05, 0]);
  b.atom("lHd", "H", [-4.5, -1.05, 0]);
  b.atom("lHr", "H", [-3.45, 0, 0]);
  b.bond("lC", "lHu");
  b.bond("lC", "lHd");
  b.bond("lC", "lHr");
  b.label("lName", "C₆H₅CH₃ (toluene)", [-5.8, -1.9]);
  b.flow(-2.9, -1.1, "2 CrO₂Cl₂", "CS₂ (solvent)");

  /* ---- zone: toluene copy ---- */
  b.ring("pr", 0.2, 0);
  b.atom("pC", "C", [2.3, 0, 0]);
  b.bond("pr0", "pC");
  b.atom("pHu", "H", [2.3, 1.05, 0]);
  b.atom("pHd", "H", [2.3, -1.05, 0]);
  b.atom("pHr", "H", [3.35, 0, 0]);
  const cHu = b.bond("pC", "pHu");
  const cHd = b.bond("pC", "pHd");
  b.bond("pC", "pHr");

  /* ---- two CrO2Cl2 molecules (top = 1, bottom = 2) ---- */
  const pre: Record<string, Vec3> = {};
  const fin: Record<string, Vec3> = {};
  const bondsF: Record<string, BondPatch> = {};
  const bondsH: Record<string, BondPatch> = {};
  const toFinal: Record<string, AtomPatch> = {};
  const allReagent: string[] = [];
  ([1, 2] as const).forEach((k) => {
    const sy = k === 1 ? 1 : -1;
    const f: Record<string, Vec3> = {
      oa: [2.85, 0.95 * sy, 0],
      cr: [3.8, 1.5 * sy, 0],
      ob: [3.8, 2.6 * sy, 0],
      cla: [4.75, 0.95 * sy, 0],
      clb: [4.75, 2.05 * sy, 0],
    };
    const shift: [number, number] = [0.9, 1.15 * sy];
    const id = (n: string) => `${n}${k}`;
    b.atom(id("oa"), "O", sh(f.oa, ...shift));
    b.atom(id("cr"), "Cr", sh(f.cr, ...shift));
    b.atom(id("ob"), "O", sh(f.ob, ...shift));
    b.atom(id("cla"), "Cl", sh(f.cla, ...shift));
    b.atom(id("clb"), "Cl", sh(f.clb, ...shift));
    const oaCr = b.bond(id("oa"), id("cr"), 2);
    const obCr = b.bond(id("ob"), id("cr"), 2);
    b.bond(id("cr"), id("cla"));
    b.bond(id("cr"), id("clb"));
    const cOa = b.bond("pC", id("oa"), 0);
    const hu = k === 1 ? "pHu" : "pHd";
    const hOb = b.bond(hu, id("ob"), 0);
    ["oa", "cr", "ob", "cla", "clb"].forEach((n) => {
      pre[id(n)] = sh(f[n], ...shift);
      fin[id(n)] = f[n];
      toFinal[id(n)] = { p: f[n] };
      allReagent.push(id(n));
    });
    bondsF[oaCr] = { ord: 1 };
    bondsF[obCr] = { ord: 1 };
    bondsF[cOa] = { ord: 1, c: FORM };
    bondsF[hOb] = { ord: 1, c: FORM };
    bondsF[k === 1 ? cHu : cHd] = { ord: 0, c: BREAK };
    bondsH[cOa] = k === 1 ? { ord: 2, c: FORM } : { ord: 0, c: BREAK };
    bondsH[id("oa") + "~" + id("cr")] = { ord: 0, c: BREAK };
  });

  b.label("reagLbl", "2 CrO₂Cl₂", [7.0, 0], "reag");
  b.label("complex", "Etard complex: C₆H₅CH(OCrOHCl₂)₂", [3.3, -4.5], "mol");
  b.label("benz", "C₆H₅CHO (benzaldehyde)", [1.6, -2.2], "prod");
  b.label("resid", "Cr(III) residues leave", [7.0, 0], "warn");

  /* hydrolysis drift of the leaving fragments */
  const grp1: [string, Vec3][] = [
    ["cr1", fin.cr1],
    ["ob1", fin.ob1],
    ["cla1", fin.cla1],
    ["clb1", fin.clb1],
  ];
  const grp2: [string, Vec3][] = [
    ["oa2", fin.oa2],
    ["cr2", fin.cr2],
    ["ob2", fin.ob2],
    ["cla2", fin.cla2],
    ["clb2", fin.clb2],
  ];
  const hydroAtoms: Record<string, AtomPatch> = {
    pHr: { p: [2.85, -0.95, 0] },
    pHu: { p: sh([3.3, 3.47, 0], 2.6, 0.4), o: 0.72 },
    pHd: { p: sh([3.3, -3.47, 0], 2.6, -0.4), o: 0.72 },
  };
  grp1.forEach(([id, p]) => (hydroAtoms[id] = { p: sh(p, 2.6, 0.4), o: 0.72 }));
  grp2.forEach(([id, p]) => (hydroAtoms[id] = { p: sh(p, 2.6, -0.4), o: 0.72 }));

  const steps: ReactionSpec["steps"] = [
    {
      label: "Step 1 · Reactant",
      title: "Toluene (C₆H₅–CH₃)",
      text: "Toluene is a benzene ring with a methyl (–CH₃) group. The methyl carbon has three C–H bonds.",
      hint: "Reactant: C₆H₅CH₃",
      note: "The Etard reaction oxidises only the –CH₃ side chain of toluene. The ring stays unchanged.",
      patch: {
        atoms: on(...ringIds("lr"), "lC", "lHu", "lHd", "lHr"),
        labels: on("lName"),
      },
    },
    {
      label: "Step 2 · Reagent",
      title: "Chromyl chloride (CrO₂Cl₂) in CS₂",
      text: "Two molecules of chromyl chloride, CrO₂Cl₂, are added. The solvent is carbon disulphide (CS₂).",
      hint: "Reagent: 2 CrO₂Cl₂ in CS₂",
      note: "CS₂ is the solvent. It does not take part in the reaction.",
      patch: { arrows: on("arrow"), labels: on("cond", "cond2") },
    },
    {
      label: "Step 3 · Reaction zone",
      title: "Toluene meets 2 CrO₂Cl₂",
      text: "Toluene and two CrO₂Cl₂ molecules meet. In each CrO₂Cl₂ the chromium (grey) has two Cr=O bonds and two Cr–Cl bonds. One molecule is above and one is below the methyl group.",
      hint: "2 CrO₂Cl₂ approach the CH₃ group",
      note: "Two of the three methyl C–H bonds are going to react (blue H, top and bottom).",
      patch: {
        atoms: on(...ringIds("pr"), "pC", "pHu", "pHd", "pHr", ...allReagent),
        labels: on("reagLbl"),
      },
    },
    {
      label: "Step 4 · Etard complex",
      title: "Chromium complex forms",
      text: "Each CrO₂Cl₂ slides in. One Cr=O oxygen bonds to the methyl carbon (new C–O). The other Cr=O oxygen takes the H from a C–H bond, so it becomes Cr–OH. Both Cr=O double bonds become single bonds.",
      hint: "C–H breaks · C–O forms · Cr=O → Cr–O",
      note: "Product: C₆H₅CH(OCrOHCl₂)₂, the Etard complex. It is stable and stops further oxidation.",
      patch: {
        atoms: {
          ...toFinal,
          pHu: { p: [3.3, 3.47, 0] },
          pHd: { p: [3.3, -3.47, 0] },
        },
        bonds: bondsF,
        labels: { reagLbl: { o: 0 }, complex: { o: 1 } },
      },
    },
    {
      label: "Step 5 · Hydrolysis",
      title: "H₃O⁺ gives benzaldehyde",
      text: "Adding water/acid (H₃O⁺) breaks the complex. One C–O bond stays and becomes C=O. The other C–O bond breaks. The chromium fragments leave and the remaining H sits on the CHO carbon.",
      hint: "Complex + H₃O⁺ → C₆H₅CHO",
      note: "Final product: benzaldehyde, C₆H₅CHO. The reaction stops at the aldehyde and does not go on to benzoic acid.",
      patch: {
        atoms: hydroAtoms,
        bonds: {
          ...bondsH,
          [cHu]: { c: NORMAL },
        },
        labels: { complex: { o: 0 }, benz: { o: 1 }, resid: { o: 1 } },
      },
    },
  ];

  return {
    title: "Etard Reaction",
    badge: "PREPARATION OF ALDEHYDES • 3D SIMULATION",
    equation: {
      left: "C₆H₅CH₃ + 2 CrO₂Cl₂",
      cond: "CS₂, then H₃O⁺",
      right: "C₆H₅CHO",
    },
    facts: [
      { label: "Starting material", value: "Toluene" },
      { label: "Product", value: "Benzaldehyde" },
      { label: "Reagent", value: "Chromyl chloride" },
      { label: "Intermediate", value: "Chromium complex" },
    ],
    key: {
      title: "Why it stops at the aldehyde",
      text: "The aldehyde is “locked” inside the chromium complex (two bulky O–Cr groups on one carbon). It cannot be oxidised further until water breaks the complex, so benzoic acid is not formed.",
    },
    memory:
      "Etard = Chromyl chloride (Cr + Cl). Toluene → Benzaldehyde. “E-Cr”: Etard needs Chromium.",
    footnote: "Ring C–H atoms are hidden to keep the picture clear.",
    cam: { z: 19, tx: 0.2, ty: 0.2 },
    atoms: b.atoms,
    bonds: b.bonds,
    labels: b.labels,
    arrows: b.arrows,
    steps,
  };
})();

export default function EtardReactionModel({
  preview = false,
}: {
  preview?: boolean;
}) {
  return <ReactionSimulation spec={spec} preview={preview} />;
}
