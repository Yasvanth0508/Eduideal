"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "structure" | "steric" | "iodoform";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure", label: "Structure" },
  { key: "steric",    label: "Steric Shield" },
  { key: "iodoform",  label: "Iodoform Test" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  const C1 = V(0, 0, 0);       // central carbonyl C
  const O  = V(0, 1.3, 0);     // C=O oxygen (above)
  const C2 = V(-1.3, -0.7, 0.3); // left CH₃
  const C3 = V( 1.3, -0.7, 0.3); // right CH₃

  const h = (cx: number, cy: number, cz: number): THREE.Vector3[] => [
    V(cx - 0.6, cy - 0.5, cz + 0.8),
    V(cx + 0.6, cy - 0.5, cz + 0.8),
    V(cx,       cy + 0.5, cz + 0.8),
  ];

  makeDoubleBond(C1, O, group, 0xef4444);
  group.add(makeBond(C1, C2, 0x94a3b8, 0.08));
  group.add(makeBond(C1, C3, 0x94a3b8, 0.08));

  h(-1.3, -0.7, 0.3).forEach((p, i) => {
    const col = mode === "iodoform" && i < 3 ? 0xfbbf24 : CPK.H.color;
    group.add(makeBond(C2, p, mode === "iodoform" ? 0xfbbf24 : 0x94a3b8, 0.055));
    const hAtom = makeSphere(CPK.H.radius, col);
    hAtom.position.copy(p);
    group.add(hAtom);
  });
  h(1.3, -0.7, 0.3).forEach((p, i) => {
    const col = mode === "iodoform" && i < 3 ? 0xfbbf24 : CPK.H.color;
    group.add(makeBond(C3, p, mode === "iodoform" ? 0xfbbf24 : 0x94a3b8, 0.055));
    const hAtom = makeSphere(CPK.H.radius, col);
    hAtom.position.copy(p);
    group.add(hAtom);
  });

  const c1Col = mode === "steric" ? 0x7c3aed : CPK.C.color;
  const cAtom = makeSphere(CPK.C.radius, c1Col);
  cAtom.position.copy(C1);
  group.add(cAtom);
  const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
  oAtom.position.copy(O);
  group.add(oAtom);
  [C2, C3].forEach((p) => {
    const c = makeSphere(CPK.C.radius, CPK.C.color);
    c.position.copy(p);
    group.add(c);
  });

  if (mode === "structure") {
    const lC = makeLabel("Propanone (CH₃COCH₃)", "#fbbf24", 40);
    lC.position.set(0, 2.4, 0);
    group.add(lC);
    const lSym = makeLabel("Symmetric ketone", "#cbd5e1", 36);
    lSym.position.set(0, -2.2, 0);
    group.add(lSym);
  }

  if (mode === "steric") {
    // Translucent shield hemispheres around C1
    const shield = makeSphere(1.1, 0x7c3aed, true, 0.18);
    shield.position.copy(C1);
    group.add(shield);

    const lShield = makeLabel("Two R groups shield C", "#c4b5fd", 40);
    lShield.position.set(0, 2.5, 0);
    group.add(lShield);

    const lNu = makeLabel("Nu⁻ approach hindered", "#f87171", 38);
    lNu.position.set(0, -2.4, 0);
    group.add(lNu);
  }

  if (mode === "iodoform") {
    const lH = makeLabel("6 × α-H (all three I)", "#fbbf24", 40);
    lH.position.set(0, 2.5, 0);
    group.add(lH);

    const lReact = makeLabel("I₂ + NaOH → CHI₃↓ (yellow)", "#fde68a", 38);
    lReact.position.set(0, -2.3, 0);
    group.add(lReact);

    const lRule = makeLabel("Both CH₃ groups react", "#86efac", 36);
    lRule.position.set(0, -3.0, 0);
    group.add(lRule);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#fbbf24", label: "α-H (iodoform mode)" },
  { color: "#7c3aed", label: "Steric shield" },
];

export default function PropanoneAcetone({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1.5, 8),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Propanone (acetone, CH₃COCH₃): </strong>The simplest and most important ketone. Symmetric structure — both groups attached to C=O are identical CH₃ groups.</p>
        <p><strong className="text-white">Uses: </strong>Common laboratory solvent, nail-polish remover, precursor for acrylic glass (Perspex). Used as acetone in clinical ketosis diagnosis.</p>
      </div>
    ),
    "steric": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">Steric shield (purple): </strong>Both sides of the carbonyl carbon are occupied by CH₃ groups. A nucleophile approaching C=O must displace these groups, raising the activation energy.</p>
        <p><strong className="text-white">Compare with aldehydes: </strong>In an aldehyde, one side has only H — a nucleophile can approach from the H side with minimal steric clash. This is why RCHO &gt; RCOR′ in reactivity.</p>
        <p><strong className="text-white">NaHSO₃ equilibrium: </strong>Propanone does react with NaHSO₃ but the equilibrium lies further left than for ethanal (steric reason). Di-tert-butyl ketone does not react at all.</p>
      </div>
    ),
    "iodoform": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-amber-300">Six α-H atoms (amber): </strong>Both CH₃ groups each have three α-H atoms. In the iodoform (haloform) reaction, all three H of one CH₃ are successively replaced by I.</p>
        <p><strong className="text-white">Iodoform test positive: </strong>CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ + CH₃COONa + 3NaI + 3H₂O</p>
        <p><strong className="text-white">Diagnostic: </strong>Yellow CHI₃ precipitate (distinctive antiseptic smell) confirms the CH₃CO– group. Used to distinguish propanone from other ketones like pentan-3-one.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Propanone (Acetone)"
      formula="CH₃COCH₃"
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