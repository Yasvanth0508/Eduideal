"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem, addDipoleArrow,
} from "./model-ui";

type ViewMode = "structure" | "polarity" | "cannizzaro";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure",  label: "Structure" },
  { key: "polarity",   label: "Polarity" },
  { key: "cannizzaro", label: "Cannizzaro Overview" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  // HCHO: C at origin, O above-right, two H atoms below-left and below-right
  const C  = V(0, 0, 0);
  const O  = V(1.1,  0.85, 0);
  const H1 = V(-0.9,  0.75, 0);
  const H2 = V(-0.9, -0.75, 0);

  makeDoubleBond(C, O, group, mode === "polarity" ? 0xf59e0b : 0xef4444);
  group.add(makeBond(C, H1, 0x94a3b8, 0.06));
  group.add(makeBond(C, H2, 0x94a3b8, 0.06));

  const cAtom = makeSphere(CPK.C.radius, mode === "polarity" ? 0x2563eb : CPK.C.color);
  cAtom.position.copy(C);
  group.add(cAtom);

  const oAtom = makeSphere(CPK.O.radius, mode === "polarity" ? 0xf87171 : CPK.O.color);
  oAtom.position.copy(O);
  group.add(oAtom);

  [H1, H2].forEach((p) => {
    const h = makeSphere(CPK.H.radius, CPK.H.color);
    h.position.copy(p);
    group.add(h);
  });

  if (mode === "structure") {
    const lH1 = makeLabel("H", "#f4f4f5", 44);
    lH1.position.copy(H1.clone().add(V(-0.5, 0.4, 0.1)));
    group.add(lH1);
    const lH2 = makeLabel("H", "#f4f4f5", 44);
    lH2.position.copy(H2.clone().add(V(-0.5, -0.4, 0.1)));
    group.add(lH2);
    const lC = makeLabel("sp² C", "#93c5fd", 40);
    lC.position.copy(C.clone().add(V(-0.3, -0.65, 0.2)));
    group.add(lC);
    const lO = makeLabel("O", "#fca5a5", 44);
    lO.position.copy(O.clone().add(V(0.6, 0, 0.2)));
    group.add(lO);
    const lPlane = makeLabel("All atoms in one plane", "#cbd5e1", 36);
    lPlane.position.set(0, -1.9, 0);
    group.add(lPlane);
    const lMost = makeLabel("Most reactive aldehyde", "#fde68a", 36);
    lMost.position.set(0, 2.0, 0);
    group.add(lMost);
  }

  if (mode === "polarity") {
    addDipoleArrow(group, C, O, V(0, 0, 0.35));
    const lTitle = makeLabel("Strong dipole: no alkyl groups", "#fbbf24", 38);
    lTitle.position.set(0, -1.9, 0);
    group.add(lTitle);
    const lReact = makeLabel("Highest electrophilicity on C", "#86efac", 36);
    lReact.position.set(0, 2.2, 0);
    group.add(lReact);
  }

  if (mode === "cannizzaro") {
    // Two HCHO molecules + NaOH → CH₃OH + HCOONa
    // Left HCHO
    const g1 = new THREE.Group();
    makeDoubleBond(V(0,0,0), V(1.1, 0.85, 0), g1, 0xef4444);
    g1.add(makeBond(V(0,0,0), V(-0.9, 0.75,0), 0x94a3b8, 0.06));
    g1.add(makeBond(V(0,0,0), V(-0.9,-0.75,0), 0x94a3b8, 0.06));
    [V(0,0,0), V(1.1,0.85,0), V(-0.9,0.75,0), V(-0.9,-0.75,0)].forEach((p, i) => {
      const col = i === 0 ? CPK.C.color : i === 1 ? CPK.O.color : CPK.H.color;
      const r   = i === 0 ? CPK.C.radius : i === 1 ? CPK.O.radius : CPK.H.radius;
      const atom = makeSphere(r, col);
      atom.position.copy(p);
      g1.add(atom);
    });
    g1.position.x = -2.5;
    group.add(g1);

    const plus = makeLabel("+", "#e2e8f0", 52);
    plus.position.set(0, 0.3, 0);
    group.add(plus);

    // Right HCHO
    const g2 = g1.clone();
    g2.position.x = 1.5;
    group.add(g2);

    const cond = makeLabel("conc. NaOH", "#fbbf24", 40);
    cond.position.set(0, 2.2, 0);
    group.add(cond);

    const lProd = makeLabel("→ CH₃OH + HCOONa", "#86efac", 40);
    lProd.position.set(0, -2.1, 0);
    group.add(lProd);

    const lRule = makeLabel("No α-H: disproportionation", "#fde68a", 36);
    lRule.position.set(0, -2.8, 0);
    group.add(lRule);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
];

export default function MethanolFormaldehyde({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 0.5, 7),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Methanal (HCHO): </strong>The simplest aldehyde. All four atoms (C, O, H, H) lie in one plane — the molecule is completely planar.</p>
        <p><strong className="text-white">Highest reactivity: </strong>No alkyl group is attached to the carbonyl carbon, so there is no +I effect and no steric shielding. Methanal is the most reactive aldehyde toward nucleophilic addition.</p>
        <p><strong className="text-white">Uses: </strong>Formalin (40% aq. HCHO) preserves biological specimens. HCHO is used in Bakelite manufacture.</p>
      </div>
    ),
    "polarity": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-amber-300">Strongest dipole: </strong>With no alkyl groups, the carbonyl carbon has the maximum δ+ character. This makes HCHO the most electrophilic of all carbonyl compounds.</p>
        <p><strong className="text-white">Consequence: </strong>Even water acts as a nucleophile — HCHO hydrates nearly completely in water to form methanediol (CH₂(OH)₂).</p>
      </div>
    ),
    "cannizzaro": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">No α-H: </strong>HCHO has no α-carbon at all. It therefore cannot undergo aldol condensation and instead undergoes Cannizzaro disproportionation with conc. NaOH.</p>
        <p><strong className="text-white">Products: </strong>One HCHO is oxidised to formate (HCOONa) while the other is reduced to methanol (CH₃OH). This is a hydride-transfer reaction.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Methanal (Formaldehyde)"
      formula="HCHO"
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