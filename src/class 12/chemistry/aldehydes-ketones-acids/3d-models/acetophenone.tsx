"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "structure" | "friedel-crafts" | "iodoform";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure",     label: "Structure" },
  { key: "friedel-crafts",label: "Friedel–Crafts Acylation" },
  { key: "iodoform",      label: "Iodoform Test" },
];

function benzRing(cx: number, cy: number, r: number, group: THREE.Group): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    pts.push(V(cx + r * Math.cos(a), cy + r * Math.sin(a), 0));
  }
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % 6];
    if (i % 2 === 0) makeDoubleBond(p, q, group, 0x64748b, 0.04);
    else group.add(makeBond(p, q, 0x64748b, 0.07));
  });
  pts.forEach((p) => {
    const c = makeSphere(CPK.C.radius * 0.88, CPK.C.color);
    c.position.copy(p);
    group.add(c);
  });
  return pts;
}

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();
  const pts = benzRing(0, 0, 1.0, group);

  // Ring H atoms (skip top vertex, C=O there)
  pts.forEach((p, i) => {
    if (i === 0) return;
    const dirOut = new THREE.Vector3(p.x, p.y, 0).normalize().multiplyScalar(0.38);
    const hPos   = p.clone().add(dirOut);
    group.add(makeBond(p, hPos, 0x94a3b8, 0.055));
    const h = makeSphere(CPK.H.radius, CPK.H.color);
    h.position.copy(hPos);
    group.add(h);
  });

  // C=O at top (index 0)
  const C1 = pts[0];
  const CO_C = C1.clone().add(V(0, 1.2, 0));
  const CO_O = CO_C.clone().add(V(0, 1.0, 0));
  // CH₃
  const CH3 = CO_C.clone().add(V(1.3, 0, 0.3));
  const hm1 = CH3.clone().add(V(0.6,  0.5, 0.5));
  const hm2 = CH3.clone().add(V(0.6, -0.5, 0.5));
  const hm3 = CH3.clone().add(V(0.6,  0,  -0.6));

  makeDoubleBond(CO_C, CO_O, group, 0xef4444);
  group.add(makeBond(C1, CO_C, 0x94a3b8, 0.07));
  group.add(makeBond(CO_C, CH3, 0x94a3b8, 0.08));
  [hm1, hm2, hm3].forEach((p) => {
    const col = mode === "iodoform" ? 0xfbbf24 : CPK.H.color;
    group.add(makeBond(CH3, p, mode === "iodoform" ? 0xfbbf24 : 0x94a3b8, 0.055));
    const hAtom = makeSphere(CPK.H.radius, col);
    hAtom.position.copy(p);
    group.add(hAtom);
  });

  const coC_atom = makeSphere(CPK.C.radius, CPK.C.color);
  coC_atom.position.copy(CO_C);
  group.add(coC_atom);
  const coO_atom = makeSphere(CPK.O.radius, CPK.O.color);
  coO_atom.position.copy(CO_O);
  group.add(coO_atom);
  const ch3Atom = makeSphere(CPK.C.radius, CPK.C.color);
  ch3Atom.position.copy(CH3);
  group.add(ch3Atom);

  if (mode === "structure") {
    const lName = makeLabel("Acetophenone C₆H₅COCH₃", "#fbbf24", 40);
    lName.position.set(0, 3.5, 0);
    group.add(lName);
    const lPrep = makeLabel("Friedel–Crafts acylation product", "#93c5fd", 36);
    lPrep.position.set(0, -2.5, 0);
    group.add(lPrep);
  }

  if (mode === "friedel-crafts") {
    // Acylium ion CH₃CO⁺ approaching ring
    const acylC = V(2.5, 0.5, 0);
    const acylO = V(3.4, 1.1, 0);
    makeDoubleBond(acylC, acylO, group, 0xef4444);
    const acyl_c = makeSphere(CPK.C.radius, 0x22c55e);
    acyl_c.position.copy(acylC);
    group.add(acyl_c);
    const acyl_o = makeSphere(CPK.O.radius, CPK.O.color);
    acyl_o.position.copy(acylO);
    group.add(acyl_o);
    // arrow toward ring
    const arrDir = new THREE.Vector3().subVectors(pts[2], acylC).normalize();
    group.add(new THREE.ArrowHelper(arrDir, acylC, 0.9, 0x22c55e, 0.18, 0.11));

    const lAcyl = makeLabel("CH₃CO⁺ acylium", "#86efac", 40);
    lAcyl.position.set(3.0, -0.3, 0);
    group.add(lAcyl);
    const lCond = makeLabel("AlCl₃ catalyst", "#fbbf24", 38);
    lCond.position.set(0, 3.5, 0);
    group.add(lCond);
    const lMono = makeLabel("No further acylation (ring deactivated)", "#fca5a5", 34);
    lMono.position.set(0, -2.5, 0);
    group.add(lMono);
  }

  if (mode === "iodoform") {
    const lH = makeLabel("3 × α-H on CH₃", "#fbbf24", 40);
    lH.position.set(0, 3.5, 0);
    group.add(lH);
    const lProd = makeLabel("I₂ + NaOH → CHI₃↓ + C₆H₅COONa", "#fde68a", 36);
    lProd.position.set(0, -2.5, 0);
    group.add(lProd);
    const lDist = makeLabel("Distinguishes acetophenone from benzophenone", "#86efac", 32);
    lDist.position.set(0, -3.2, 0);
    group.add(lDist);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#fbbf24", label: "α-H of CH₃ (iodoform mode)" },
  { color: "#22c55e", label: "Acylium ion (Friedel–Crafts mode)" },
];

export default function Acetophenone({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1, 9),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Acetophenone (C₆H₅COCH₃): </strong>An aryl ketone — the C=O carbon is bonded to the benzene ring on one side and a CH₃ group on the other. The planar ring is conjugated with C=O.</p>
        <p><strong className="text-white">Not an aldehyde: </strong>Gives no silver mirror with Tollens'. Not a Fehling's positive. No α-H on the ring side, only on CH₃.</p>
      </div>
    ),
    "friedel-crafts": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-300">Acylium ion (green): </strong>AlCl₃ abstracts Cl⁻ from CH₃COCl to generate CH₃CO⁺ (acylium ion). This electrophile attacks the benzene ring by EAS.</p>
        <p><strong className="text-white">Why monosubstitution only? </strong>The –COCH₃ product deactivates the ring (withdraws electrons), preventing a second Friedel–Crafts reaction. This is an advantage over Friedel–Crafts alkylation.</p>
        <p><strong className="text-white">Industrial use: </strong>Acetophenone is the starting material for many pharmaceuticals including aspirin derivatives and dyes.</p>
      </div>
    ),
    "iodoform": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-amber-300">Three α-H on CH₃ (amber): </strong>Acetophenone has the CH₃CO– group, so it gives a positive iodoform test: yellow CHI₃ precipitate forms with I₂/NaOH.</p>
        <p><strong className="text-white">Diagnostic use: </strong>This distinguishes acetophenone (positive) from benzophenone (C₆H₅COC₆H₅, negative — no CH₃ group). One of the classic CBSE distinction questions.</p>
        <p><strong className="text-white">Product: </strong>CHI₃ (iodoform) + sodium benzoate (C₆H₅COONa).</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Acetophenone"
      formula="C₆H₅COCH₃"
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