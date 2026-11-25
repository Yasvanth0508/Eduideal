"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "reactant" | "approach" | "product";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "reactant", label: "Aldehyde + CN⁻" },
  { key: "approach", label: "CN⁻ Approach" },
  { key: "product",  label: "Cyanohydrin Product" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  // ── Aldehyde core (always present) ──
  const C  = V(0, 0, 0);
  const O  = V(0.9,  0.85, -0.3);
  const H  = V(0.9, -0.65,  0.4);
  const CH3 = V(-1.1, 0, 0.3);
  const H1 = V(-1.5, 0.8,  0.6);
  const H2 = V(-1.5, -0.8, 0.6);
  const H3 = V(-1.5, 0,   -0.6);

  if (mode !== "product") {
    makeDoubleBond(C, O, group, 0xef4444);
  } else {
    // sp3 — single bond to O-H
    group.add(makeBond(C, O, 0xef4444, 0.07));
  }
  group.add(makeBond(C, H,   0x94a3b8, 0.06));
  group.add(makeBond(C, CH3, 0x94a3b8, 0.08));
  [H1, H2, H3].forEach((p) => group.add(makeBond(CH3, p, 0x94a3b8, 0.055)));

  // atoms
  const cAtom = makeSphere(CPK.C.radius, mode === "product" ? 0x7c3aed : CPK.C.color);
  cAtom.position.copy(C);
  group.add(cAtom);

  const oCol = mode === "product" ? 0xfca5a5 : CPK.O.color;
  const oAtom = makeSphere(CPK.O.radius, oCol);
  oAtom.position.copy(O);
  group.add(oAtom);

  const hAtom = makeSphere(CPK.H.radius, CPK.H.color);
  hAtom.position.copy(H);
  group.add(hAtom);
  const ch3Atom = makeSphere(CPK.C.radius, CPK.C.color);
  ch3Atom.position.copy(CH3);
  group.add(ch3Atom);
  [H1, H2, H3].forEach((p) => {
    const h = makeSphere(CPK.H.radius, CPK.H.color);
    h.position.copy(p);
    group.add(h);
  });

  // ── CN group ──
  const CN_C  = V(0, -1.5,  0.6);  // approach from below
  const CN_N  = V(0, -2.55, 1.0);

  if (mode === "reactant") {
    // CN⁻ floating below — not bonded
    const cnC = makeSphere(CPK.C.radius, 0x22c55e);
    cnC.position.set(-1.5, -1.5, 0.6);
    group.add(cnC);
    const cnN = makeSphere(CPK.N.radius, 0x60a5fa);
    cnN.position.set(-1.5, -2.55, 1.0);
    group.add(cnN);
    // triple bond
    const from = V(-1.5, -1.5, 0.6);
    const to   = V(-1.5, -2.55, 1.0);
    makeDoubleBond(from, to, group, 0x22c55e);

    const lCN = makeLabel("CN⁻", "#86efac", 46);
    lCN.position.set(-2.0, -1.0, 0.8);
    group.add(lCN);
    const lAld = makeLabel("RCHO", "#fca5a5", 46);
    lAld.position.set(0.5, 1.5, 0);
    group.add(lAld);
  }

  if (mode === "approach") {
    // CN⁻ moving toward carbon at 107° (Bürgi–Dunitz-like from below)
    const from = V(0, -1.6, 0.7);
    const to   = V(0, -2.6, 1.1);
    makeDoubleBond(from, to, group, 0x22c55e);
    const cnC2 = makeSphere(CPK.C.radius, 0x22c55e);
    cnC2.position.copy(from);
    group.add(cnC2);
    const cnN2 = makeSphere(CPK.N.radius, 0x60a5fa);
    cnN2.position.copy(to);
    group.add(cnN2);

    // Arrow from CN to carbonyl C
    const arrDir = new THREE.Vector3().subVectors(C, from.clone().add(V(0, 0.5, -0.3))).normalize();
    group.add(new THREE.ArrowHelper(arrDir, from.clone().add(V(0, 0.3, -0.1)), 0.9, 0x22c55e, 0.18, 0.11));

    const angLabel = makeLabel("~107°", "#fbbf24", 42);
    angLabel.position.set(0.8, -0.9, 0.5);
    group.add(angLabel);

    const lbl = makeLabel("CN⁻ attacks C", "#86efac", 40);
    lbl.position.set(0, -2.5, 0);
    group.add(lbl);
  }

  if (mode === "product") {
    // CN bonded to C
    const pCN_C = V(0, -1.2, 0.7);
    const pCN_N = V(0, -2.2, 1.1);
    makeDoubleBond(pCN_C, pCN_N, group, 0x22c55e);
    group.add(makeBond(C, pCN_C, 0x22c55e, 0.07));
    const cnC3 = makeSphere(CPK.C.radius, 0x22c55e);
    cnC3.position.copy(pCN_C);
    group.add(cnC3);
    const cnN3 = makeSphere(CPK.N.radius, 0x60a5fa);
    cnN3.position.copy(pCN_N);
    group.add(cnN3);

    // OH (H added to O)
    const hOH = V(1.65, 1.35, -0.5);
    group.add(makeBond(O, hOH, 0x94a3b8, 0.055));
    const hOHAtom = makeSphere(CPK.H.radius, CPK.H.color);
    hOHAtom.position.copy(hOH);
    group.add(hOHAtom);

    const lProd = makeLabel("Cyanohydrin", "#c4b5fd", 44);
    lProd.position.set(0, 2.2, 0);
    group.add(lProd);

    const sp3Label = makeLabel("sp³ carbon now", "#fbbf24", 38);
    sp3Label.position.set(0, -2.4, 0);
    group.add(sp3Label);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#22c55e", label: "CN carbon" },
  { color: "#3b82f6", label: "Nitrogen (N)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
];

export default function CyanohydrinFormation({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("reactant");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1, 8),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "reactant": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Setup: </strong>Aldehyde (RCHO) and CN⁻ ion. HCN alone is too weak — a trace of base generates CN⁻ which is the actual nucleophile.</p>
        <p><strong className="text-green-400">CN⁻: </strong>The carbon of CN⁻ is the nucleophile. It attacks the electrophilic carbonyl carbon of the aldehyde.</p>
      </div>
    ),
    "approach": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-amber-400">~107° approach angle: </strong>The nucleophile does not attack head-on. It approaches at approximately 107° to the C=O bond — the Bürgi–Dunitz trajectory — from the face of the trigonal planar carbon.</p>
        <p><strong className="text-white">Why this angle? </strong>It maximises overlap between the CN⁻ lone pair and the empty π* orbital of C=O while avoiding the filled π cloud.</p>
      </div>
    ),
    "product": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">sp³ carbon: </strong>The carbonyl carbon is now tetrahedral. All four groups (R, H, CN, O) are arranged around it. Rotate to see the 3D shape.</p>
        <p><strong className="text-white">OH group: </strong>The O⁻ intermediate picks up H⁺ from HCN to give the –OH of the cyanohydrin.</p>
        <p><strong className="text-white">Synthetic use: </strong>Hydrolysis of –CN gives –COOH (α-hydroxy acid). Reduction gives –CH₂NH₂ (amino alcohol). One carbon has been added to the chain.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Cyanohydrin Formation"
      formula="RCHO + HCN → RCH(OH)CN"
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