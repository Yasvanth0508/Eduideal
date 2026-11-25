"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "structure" | "resonance" | "meta-direction";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure",     label: "Structure" },
  { key: "resonance",     label: "Ring–CHO Conjugation" },
  { key: "meta-direction",label: "Meta-Direction" },
];

function benzeneRing(cx: number, cy: number, cz: number, r: number, group: THREE.Group): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    pts.push(V(cx + r * Math.cos(a), cy + r * Math.sin(a), cz));
  }
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % 6];
    if (i % 2 === 0) makeDoubleBond(p, q, group, 0x64748b, 0.042);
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
  const pts = benzeneRing(0, 0, 0, 1.0, group);

  // CHO at C1 (top vertex, index 0)
  const C1 = pts[0]; // ring C1
  const cho_C  = C1.clone().add(V(0, 1.3, 0));
  const cho_O  = cho_C.clone().add(V(0.9, 0.7, 0));
  const cho_H  = cho_C.clone().add(V(0.85, -0.7, 0.3));

  makeDoubleBond(cho_C, cho_O, group, 0xef4444);
  group.add(makeBond(cho_C, cho_H, 0x94a3b8, 0.06));
  group.add(makeBond(C1, cho_C, 0x94a3b8, 0.07));

  const choC_atom = makeSphere(CPK.C.radius, CPK.C.color);
  choC_atom.position.copy(cho_C);
  group.add(choC_atom);
  const choO_atom = makeSphere(CPK.O.radius, CPK.O.color);
  choO_atom.position.copy(cho_O);
  group.add(choO_atom);
  const choH_atom = makeSphere(CPK.H.radius, CPK.H.color);
  choH_atom.position.copy(cho_H);
  group.add(choH_atom);

  // Ring H atoms (not at C1 — CHO is there)
  pts.forEach((p, i) => {
    if (i === 0) return;
    const dirOut = p.clone().normalize().multiplyScalar(0.4);
    const hPos   = p.clone().add(dirOut);
    group.add(makeBond(p, hPos, 0x94a3b8, 0.055));
    const h = makeSphere(CPK.H.radius, CPK.H.color);
    h.position.copy(hPos);
    group.add(h);
  });

  if (mode === "resonance") {
    // Show π-conjugation between ring and CHO
    const piCloud = makeSphere(1.5, 0xa78bfa, true, 0.15);
    piCloud.scale.set(1.2, 2.5, 0.25);
    piCloud.position.set(0, 0.5, 0);
    group.add(piCloud);

    const lConj = makeLabel("π-conjugation with ring", "#c4b5fd", 40);
    lConj.position.set(0, 3.0, 0);
    group.add(lConj);

    const lLess = makeLabel("Less reactive than aliphatic CHO", "#fca5a5", 36);
    lLess.position.set(0, -2.5, 0);
    group.add(lLess);
  }

  if (mode === "meta-direction") {
    // Highlight meta positions (indices 2 and 4)
    [2, 4].forEach((idx) => {
      const glow = makeSphere(0.32, 0x22c55e, true, 0.7);
      glow.position.copy(pts[idx]);
      group.add(glow);
      const lbl = makeLabel("meta ✓", "#86efac", 38);
      const dir = pts[idx].clone().normalize().multiplyScalar(1.5);
      lbl.position.copy(pts[idx].clone().add(dir));
      group.add(lbl);
    });

    // Cross on ortho and para (indices 1, 3, 5)
    [1, 3, 5].forEach((idx) => {
      const glow = makeSphere(0.22, 0xef4444, true, 0.5);
      glow.position.copy(pts[idx]);
      group.add(glow);
    });

    const lTitle = makeLabel("–CHO: deactivating, meta-directing", "#fbbf24", 38);
    lTitle.position.set(0, 2.9, 0);
    group.add(lTitle);

    const lWhy = makeLabel("ortho/para depleted by resonance", "#fca5a5", 34);
    lWhy.position.set(0, -2.5, 0);
    group.add(lWhy);
  }

  if (mode === "structure") {
    const lName = makeLabel("Benzaldehyde C₆H₅CHO", "#fbbf24", 40);
    lName.position.set(0, 3.2, 0);
    group.add(lName);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#a78bfa", label: "π-conjugation cloud" },
  { color: "#22c55e", label: "Meta positions (preferred)" },
  { color: "#ef4444", label: "Ortho/para (depleted)" },
];

export default function Benzaldehyde({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 0.5, 8.5),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Benzaldehyde (C₆H₅CHO): </strong>The simplest aromatic aldehyde. The –CHO group is directly attached to the benzene ring. The molecule is essentially planar because of conjugation.</p>
        <p><strong className="text-white">Properties: </strong>Pleasant almond-like smell. Gives positive Tollens' test (silver mirror) but negative Fehling's test. Undergoes Cannizzaro reaction (no α-H).</p>
      </div>
    ),
    "resonance": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">Ring–CHO π-conjugation: </strong>The π electrons of the benzene ring are delocalised into the C=O, partially reducing the electrophilicity of the carbonyl carbon. This is why benzaldehyde is less reactive toward nucleophilic addition than aliphatic aldehydes.</p>
        <p><strong className="text-white">Consequence: </strong>Benzaldehyde does not show nucleophilic addition as effectively as CH₃CHO. It does undergo the Cannizzaro reaction (no α-H) and Tollens' test.</p>
      </div>
    ),
    "meta-direction": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-300">Meta positions (green): </strong>The –CHO group withdraws electrons by resonance from the ortho and para positions, leaving the meta positions relatively electron-rich. Electrophilic substitution (NO₂⁺, Br⁺) therefore occurs at the meta position.</p>
        <p><strong className="text-red-400">Ortho/para (red): </strong>These positions are depleted of electron density and are deactivated toward electrophilic attack.</p>
        <p><strong className="text-white">Product: </strong>Nitration gives m-nitrobenzaldehyde; bromination gives m-bromobenzaldehyde.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Benzaldehyde"
      formula="C₆H₅CHO"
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