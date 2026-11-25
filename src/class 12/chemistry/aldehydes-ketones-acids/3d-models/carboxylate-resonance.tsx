"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem, addDipoleArrow,
} from "./model-ui";

type ViewMode = "structure" | "resonance-a" | "resonance-b" | "hybrid";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure",   label: "Structure" },
  { key: "resonance-a", label: "Form A (C=O)" },
  { key: "resonance-b", label: "Form B (C–O⁻)" },
  { key: "hybrid",      label: "Hybrid (Equal bonds)" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  // Core: R–COO⁻
  const C  = V(0, 0, 0);
  const O1 = V(1.1,  0.85, 0);    // "double-bond" O in Form A
  const O2 = V(1.1, -0.85, 0);    // "single-bond" O in Form A
  const R  = V(-1.2, 0, 0);

  group.add(makeBond(C, R, 0x94a3b8, 0.08));

  if (mode === "structure" || mode === "hybrid") {
    // Equal bonds in hybrid
    const bondColor = mode === "hybrid" ? 0xa78bfa : 0x94a3b8;
    const r1 = mode === "hybrid" ? 0.07 : 0.07;
    group.add(makeBond(C, O1, bondColor, r1));
    group.add(makeBond(C, O2, bondColor, r1));

    if (mode === "hybrid") {
      // Both C–O bonds are intermediate — show partial double using dotted style (two thin bonds)
      makeDoubleBond(C, O1, group, 0xa78bfa, 0.038);
      makeDoubleBond(C, O2, group, 0xa78bfa, 0.038);
    }
  }

  if (mode === "resonance-a") {
    makeDoubleBond(C, O1, group, 0xef4444);
    group.add(makeBond(C, O2, 0x94a3b8, 0.07));
    const minusLabel = makeLabel("O⁻", "#f87171", 50);
    minusLabel.position.copy(O2.clone().add(V(0.5, -0.5, 0.2)));
    group.add(minusLabel);
  }

  if (mode === "resonance-b") {
    group.add(makeBond(C, O1, 0x94a3b8, 0.07));
    makeDoubleBond(C, O2, group, 0xef4444);
    const minusLabel = makeLabel("O⁻", "#f87171", 50);
    minusLabel.position.copy(O1.clone().add(V(0.5, 0.5, 0.2)));
    group.add(minusLabel);
  }

  // Atoms
  const cAtom = makeSphere(CPK.C.radius, mode === "hybrid" ? 0x7c3aed : CPK.C.color);
  cAtom.position.copy(C);
  group.add(cAtom);

  [O1, O2].forEach((oPos) => {
    const col = mode === "hybrid" ? 0xc4b5fd : CPK.O.color;
    const oAtom = makeSphere(CPK.O.radius, col);
    oAtom.position.copy(oPos);
    group.add(oAtom);
  });

  const rAtom = makeSphere(CPK.R.radius, CPK.R.color);
  rAtom.position.copy(R);
  group.add(rAtom);

  // Labels
  const cLabel = makeLabel("C", "#e2e8f0", 44);
  cLabel.position.copy(C.clone().add(V(-0.05, -0.55, 0.2)));
  group.add(cLabel);

  if (mode === "hybrid") {
    const eqLabel = makeLabel("Equal C–O bond lengths", "#c4b5fd", 38);
    eqLabel.position.set(0.5, 1.8, 0);
    group.add(eqLabel);

    const chargeLabel = makeLabel("½ charge on each O", "#f9a8d4", 38);
    chargeLabel.position.set(0.5, -1.8, 0);
    group.add(chargeLabel);
  }

  if (mode === "structure") {
    const rLabel = makeLabel("R", "#94a3b8", 44);
    rLabel.position.copy(R.clone().add(V(-0.5, 0.4, 0)));
    group.add(rLabel);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#64748b", label: "R group" },
  { color: "#a78bfa", label: "Equal bonds (hybrid)" },
];

export default function CarboxylateResonance({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 0.5, 7),
    cameraTarget:   V(0, 0, 0),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Carboxylate ion (RCOO⁻): </strong>Formed when a carboxylic acid loses H⁺ from the –OH group. The resulting anion is resonance stabilised.</p>
        <p><strong className="text-white">Why stable? </strong>The negative charge is not confined to one oxygen. It is shared equally between both oxygens via resonance.</p>
      </div>
    ),
    "resonance-a": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Resonance form A: </strong>The double bond is between C and O1. O2 carries the full negative charge (shown as O⁻).</p>
        <p><strong className="text-white">Important: </strong>This is not the real structure — it is one of two contributors to the resonance hybrid.</p>
      </div>
    ),
    "resonance-b": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Resonance form B: </strong>The double bond switches to C–O2. Now O1 carries the negative charge.</p>
        <p><strong className="text-white">Forms A and B are equivalent. </strong>They contribute equally (50% each) to the hybrid.</p>
      </div>
    ),
    "hybrid": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">Resonance hybrid: </strong>Both C–O bonds are equal in length (between single and double). Each oxygen carries −½ charge.</p>
        <p><strong className="text-white">Consequence: </strong>This equal sharing stabilises the anion far more than localised negative charge on one oxygen. Hence RCOOH is a stronger acid than ROH or C₆H₅OH.</p>
        <p><strong className="text-white">Bond length: </strong>~127 pm — shorter than a C–O single bond (143 pm) but longer than C=O (120 pm).</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Carboxylate Ion Resonance"
      formula="RCOO⁻"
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