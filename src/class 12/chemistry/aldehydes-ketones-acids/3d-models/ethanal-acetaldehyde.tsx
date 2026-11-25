"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "structure" | "alpha-hydrogen" | "enolate";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure",      label: "Structure" },
  { key: "alpha-hydrogen", label: "α-Hydrogen" },
  { key: "enolate",        label: "Enolate Ion" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  // CH₃CHO: C1 (aldehyde) and C2 (methyl)
  const C1 = V(0.6, 0, 0);       // CHO carbon
  const O  = V(1.5, 0.9, -0.3);  // aldehyde O
  const H1 = V(1.5, -0.7, 0.4);  // aldehyde H
  const C2 = V(-0.7, 0, 0.3);    // alpha carbon (CH₃)
  const Ha = V(-1.1,  0.9,  0.8); // alpha H
  const Hb = V(-1.1, -0.8,  0.9); // alpha H
  const Hc = V(-1.1,  0.0, -0.7); // alpha H

  makeDoubleBond(C1, O, group, 0xef4444);
  group.add(makeBond(C1, H1, 0x94a3b8, 0.06));
  group.add(makeBond(C1, C2, 0x94a3b8, 0.08));

  const alphaHColor = mode === "alpha-hydrogen" ? 0xfbbf24 : mode === "enolate" ? 0x334155 : CPK.H.color;

  [Ha, Hb, Hc].forEach((p) => {
    group.add(makeBond(C2, p, mode === "alpha-hydrogen" ? 0xfbbf24 : 0x94a3b8, 0.06));
    const h = makeSphere(CPK.H.radius, alphaHColor);
    h.position.copy(p);
    group.add(h);
  });

  // Atoms
  const c1Col = mode === "enolate" ? 0x7c3aed : CPK.C.color;
  const c2Col = mode === "alpha-hydrogen" ? 0xfbbf24 : mode === "enolate" ? 0x22c55e : CPK.C.color;
  const c1a = makeSphere(CPK.C.radius, c1Col);
  c1a.position.copy(C1);
  group.add(c1a);
  const c2a = makeSphere(CPK.C.radius, c2Col);
  c2a.position.copy(C2);
  group.add(c2a);
  const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
  oAtom.position.copy(O);
  group.add(oAtom);
  const h1a = makeSphere(CPK.H.radius, CPK.H.color);
  h1a.position.copy(H1);
  group.add(h1a);

  if (mode === "structure") {
    const lC1 = makeLabel("C=O", "#fca5a5", 42);
    lC1.position.copy(C1.clone().add(V(0.3, -0.7, 0.2)));
    group.add(lC1);
    const lC2 = makeLabel("CH₃ (α)", "#93c5fd", 42);
    lC2.position.copy(C2.clone().add(V(-0.8, 0.5, 0)));
    group.add(lC2);
  }

  if (mode === "alpha-hydrogen") {
    const lAlpha = makeLabel("α-H atoms (acidic)", "#fbbf24", 42);
    lAlpha.position.set(-0.7, 2.0, 0);
    group.add(lAlpha);
    const lWhy = makeLabel("–I effect of C=O weakens C–H", "#cbd5e1", 36);
    lWhy.position.set(-0.1, -2.0, 0);
    group.add(lWhy);
  }

  if (mode === "enolate") {
    // Show negative charge delocalisation on O
    const chargeO = makeSphere(0.22, 0xf87171, true, 0.7);
    chargeO.position.copy(O.clone().add(V(0, 0.3, 0)));
    group.add(chargeO);

    const minusO = makeLabel("O⁻", "#f87171", 50);
    minusO.position.copy(O.clone().add(V(0.6, 0.5, 0.2)));
    group.add(minusO);

    // Arrow from C2 to O showing resonance
    const lRes = makeLabel("⇌ resonance", "#c4b5fd", 40);
    lRes.position.set(0, -2.0, 0);
    group.add(lRes);

    const lEnol = makeLabel("Enolate nucleophile at C2", "#86efac", 38);
    lEnol.position.set(-0.1, 2.3, 0);
    group.add(lEnol);

    const lMissH = makeLabel("H removed by OH⁻", "#fbbf24", 38);
    lMissH.position.set(-1.5, -2.7, 0);
    group.add(lMissH);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#fbbf24", label: "α-Hydrogen (acidic)" },
  { color: "#22c55e", label: "α-Carbon (nucleophile)" },
];

export default function EthanolAcetaldehyde({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1, 7),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Ethanal (CH₃CHO): </strong>The simplest aldehyde with an α-carbon. The methyl group is the α-carbon — adjacent to the C=O.</p>
        <p><strong className="text-white">sp² geometry: </strong>C1 (the CHO carbon) is planar with 120° angles. C2 (methyl) is sp³ tetrahedral.</p>
        <p><strong className="text-white">Positive iodoform test: </strong>Ethanal is the only aldehyde that gives CHI₃ with I₂/NaOH, because it has the CH₃CO– group.</p>
      </div>
    ),
    "alpha-hydrogen": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-amber-300">α-H atoms (amber): </strong>The three H atoms on the methyl carbon (C2 = α-carbon) are more acidic than ordinary C–H bonds.</p>
        <p><strong className="text-white">Why acidic? </strong>The electron-withdrawing C=O (–I effect) weakens the adjacent C–H bonds. The resulting carbanion (enolate) is stabilised by resonance with C=O.</p>
        <p><strong className="text-white">Consequence: </strong>These H atoms can be removed by a base (OH⁻), enabling aldol condensation, halogenation and other α-H reactions.</p>
      </div>
    ),
    "enolate": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-300">Enolate ion: </strong>OH⁻ removes one α-H from C2 (amber in previous view). The resulting carbanion is stabilised by resonance — the negative charge shifts onto the electronegative oxygen.</p>
        <p><strong className="text-red-300">O⁻ (red glow): </strong>Shows where the charge partially resides in the resonance structure. The enolate is a nucleophile at C2 (green) which attacks the carbonyl carbon of another aldehyde molecule in the aldol step.</p>
        <p><strong className="text-white">Rate-determining step: </strong>Enolate formation (H removal) is slow. The subsequent nucleophilic attack is fast.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Ethanal (Acetaldehyde)"
      formula="CH₃CHO"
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