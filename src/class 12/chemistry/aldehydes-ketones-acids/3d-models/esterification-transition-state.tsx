"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "acid-alcohol" | "tetrahedral" | "ester-product";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "acid-alcohol",   label: "Acid + Alcohol" },
  { key: "tetrahedral",    label: "Tetrahedral Intermediate" },
  { key: "ester-product",  label: "Ester Product" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  if (mode === "acid-alcohol") {
    // Carboxylic acid left
    const C1 = V(-1.5, 0, 0);
    const O1 = V(-0.5, 0.9, 0);   // C=O
    const O2 = V(-0.5, -0.9, 0);  // C-OH
    const H1 = V(0.4, -1.3, 0);   // OH hydrogen
    const R1 = V(-2.7, 0, 0);

    makeDoubleBond(C1, O1, group, 0xef4444);
    group.add(makeBond(C1, O2, 0x94a3b8, 0.07));
    group.add(makeBond(O2, H1, 0x94a3b8, 0.055));
    group.add(makeBond(C1, R1, 0x94a3b8, 0.08));
    [C1, O1, O2, R1].forEach((p) => {
      const col = p === O1 || p === O2 ? CPK.O.color : p === R1 ? CPK.R.color : CPK.C.color;
      const r   = p === O1 || p === O2 ? CPK.O.radius : p === R1 ? CPK.R.radius : CPK.C.radius;
      const s = makeSphere(r, col);
      s.position.copy(p);
      group.add(s);
    });
    const hAtom = makeSphere(CPK.H.radius, CPK.H.color);
    hAtom.position.copy(H1);
    group.add(hAtom);

    const lAcid = makeLabel("RCOOH", "#fca5a5", 44);
    lAcid.position.set(-1.5, -2.0, 0);
    group.add(lAcid);

    // Alcohol right
    const O3 = V(1.6, 0, 0);
    const H2 = V(2.5, 0.65, 0);
    const R2 = V(0.6, -0.9, 0.3);
    group.add(makeBond(O3, H2, 0x94a3b8, 0.055));
    group.add(makeBond(O3, R2, 0x94a3b8, 0.08));
    const o3a = makeSphere(CPK.O.radius, CPK.O.color);
    o3a.position.copy(O3);
    group.add(o3a);
    const h2a = makeSphere(CPK.H.radius, CPK.H.color);
    h2a.position.copy(H2);
    group.add(h2a);
    const r2a = makeSphere(CPK.R.radius, CPK.R.color);
    r2a.position.copy(R2);
    group.add(r2a);

    const lAlc = makeLabel("R′OH", "#93c5fd", 44);
    lAlc.position.set(1.6, -2.0, 0);
    group.add(lAlc);

    const plus = makeLabel("+", "#e2e8f0", 52);
    plus.position.set(0, 0.5, 0);
    group.add(plus);

    const cond = makeLabel("H⁺ catalyst, Δ", "#fbbf24", 38);
    cond.position.set(0, 2.2, 0);
    group.add(cond);
  }

  if (mode === "tetrahedral") {
    // Central sp3 carbon with 4 groups
    const C  = V(0, 0, 0);
    // OH (from C=O protonation)
    const OH1 = V(0,     1.3,  0);
    const HH1 = V(0.6,   1.9,  0.3);
    // OH (from alcohol, incoming)
    const OH2 = V(0,    -1.3,  0);
    const HH2 = V(-0.6, -1.9, -0.3);
    // R groups
    const R1  = V(-1.3,  0,    0.5);
    const R2  = V( 1.3,  0,    0.5);

    [OH1, OH2, R1, R2].forEach((p) => {
      const col = p === OH1 || p === OH2 ? CPK.O.color : CPK.R.color;
      const r   = p === OH1 || p === OH2 ? CPK.O.radius : CPK.R.radius;
      group.add(makeBond(C, p, p === R1 || p === R2 ? 0x94a3b8 : 0xef4444, 0.07));
      const s = makeSphere(r, col);
      s.position.copy(p);
      group.add(s);
    });
    // H on each OH
    group.add(makeBond(OH1, HH1, 0x94a3b8, 0.055));
    group.add(makeBond(OH2, HH2, 0x94a3b8, 0.055));
    [HH1, HH2].forEach((p) => {
      const h = makeSphere(CPK.H.radius, CPK.H.color);
      h.position.copy(p);
      group.add(h);
    });

    // Central C (highlighted sp3)
    const cAtom = makeSphere(CPK.C.radius + 0.05, 0x7c3aed);
    cAtom.position.copy(C);
    group.add(cAtom);

    const lC = makeLabel("sp³ C (tetrahedral)", "#c4b5fd", 40);
    lC.position.set(0, -2.4, 0);
    group.add(lC);

    const lTitle = makeLabel("Tetrahedral intermediate", "#fbbf24", 42);
    lTitle.position.set(0, 2.4, 0);
    group.add(lTitle);

    const lH2O = makeLabel("One –OH will leave as H₂O", "#86efac", 36);
    lH2O.position.set(0, -3.0, 0);
    group.add(lH2O);
  }

  if (mode === "ester-product") {
    const C  = V(0, 0, 0);
    const O1 = V(0.9,  0.9, 0);   // C=O
    const O2 = V(0.9, -0.9, 0);   // C-OR′ ester oxygen
    const R1 = V(-1.2,  0,  0);
    const R2 = V(2.0,  -0.9, 0.3);

    makeDoubleBond(C, O1, group, 0xef4444);
    group.add(makeBond(C, O2, 0x94a3b8, 0.07));
    group.add(makeBond(O2, R2, 0x94a3b8, 0.08));
    group.add(makeBond(C, R1, 0x94a3b8, 0.08));

    const cAtom = makeSphere(CPK.C.radius, CPK.C.color);
    cAtom.position.copy(C);
    group.add(cAtom);
    [O1, O2].forEach((p) => {
      const o = makeSphere(CPK.O.radius, CPK.O.color);
      o.position.copy(p);
      group.add(o);
    });
    [R1, R2].forEach((p) => {
      const r = makeSphere(CPK.R.radius, CPK.R.color);
      r.position.copy(p);
      group.add(r);
    });

    const lEster = makeLabel("RCOOR′ (ester)", "#86efac", 44);
    lEster.position.set(0.3, 2.0, 0);
    group.add(lEster);

    const lH2O = makeLabel("+ H₂O", "#fca5a5", 44);
    lH2O.position.set(0.3, -2.0, 0);
    group.add(lH2O);

    const lRev = makeLabel("Reversible ⇌", "#fbbf24", 38);
    lRev.position.set(0, -2.9, 0);
    group.add(lRev);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#64748b", label: "R / R′ group" },
  { color: "#7c3aed", label: "sp³ carbon (intermediate)" },
];

export default function EsterificationTransitionState({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("acid-alcohol");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1, 8.5),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "acid-alcohol": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Fischer esterification: </strong>A carboxylic acid and an alcohol react in the presence of an acid catalyst (conc. H₂SO₄ or dry HCl) to give an ester and water.</p>
        <p><strong className="text-white">Reversible: </strong>The reaction is an equilibrium. Yield is improved by using excess alcohol or removing water as it forms.</p>
      </div>
    ),
    "tetrahedral": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">Tetrahedral intermediate: </strong>After protonation of C=O, the alcohol oxygen attacks the activated carbonyl carbon, creating an sp³ intermediate with four groups: R, R′O, and two –OH.</p>
        <p><strong className="text-green-300">Next step: </strong>One –OH picks up H⁺ and leaves as water. The remaining OR′ gives the ester C=O.</p>
        <p><strong className="text-white">Key insight: </strong>This intermediate is never isolated, but X-ray evidence on stable analogues confirms the tetrahedral carbon geometry. This is why the topic is in nucleophilic acyl substitution.</p>
      </div>
    ),
    "ester-product": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-300">Ester (RCOOR′): </strong>The sp² carbonyl is restored. The –OR′ group from the alcohol is now bonded to the carbonyl carbon.</p>
        <p><strong className="text-white">Water as by-product: </strong>The H from the acid –OH and the O from the alcohol –OH leave together as H₂O. This is why removing water drives the reaction forward (Le Chatelier).</p>
        <p><strong className="text-white">Uses: </strong>Fischer esterification is used to make fragrances (ethyl acetate, isoamyl acetate) and pharmaceutical esters (aspirin from salicylic acid + acetic acid).</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Esterification Tetrahedral Intermediate"
      formula="RCOOH + R′OH ⇌ RCOOR′ + H₂O"
      modes={MODES} mode={mode} onModeChange={setMode}
      rotating={rotating} onRotatingChange={setRotating}
      mountRef={mountRef} wrapperRef={wrapperRef}
      onZoomIn={zoomIn} onZoomOut={zoomOut} onResetView={resetView}
      legend={LEGEND} preview={preview}
    >
      {footerContent[mode]}
    </ModelShell>
  );
}