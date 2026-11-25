"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "sp2-reactant" | "approach" | "sp3-product";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "sp2-reactant", label: "sp² Reactant" },
  { key: "approach",     label: "Bürgi–Dunitz Approach" },
  { key: "sp3-product",  label: "sp³ Alkoxide" },
];

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  // Carbonyl: C at origin, O at top-right, two R groups
  const C  = V(0, 0, 0);
  const O  = V(1.1,  1.0, 0);
  const R1 = V(-1.1, 0.8, 0.3);
  const R2 = V(-1.1, -0.8, 0.3);

  if (mode === "sp2-reactant") {
    makeDoubleBond(C, O, group, 0xef4444);
    group.add(makeBond(C, R1, 0x94a3b8, 0.08));
    group.add(makeBond(C, R2, 0x94a3b8, 0.08));

    const cAtom = makeSphere(CPK.C.radius, 0x2563eb);  // bright to show sp2
    cAtom.position.copy(C);
    group.add(cAtom);
    const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
    oAtom.position.copy(O);
    group.add(oAtom);
    [R1, R2].forEach((p) => {
      const r = makeSphere(CPK.R.radius, CPK.R.color);
      r.position.copy(p);
      group.add(r);
    });

    // Molecular plane indicator
    const planeGeo = new THREE.PlaneGeometry(3.0, 2.0);
    const planeMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.position.set(0, 0.1, 0);
    plane.rotation.x = Math.PI / 2;
    group.add(plane);

    const lSp2 = makeLabel("sp² planar C", "#93c5fd", 44);
    lSp2.position.set(0, -1.8, 0);
    group.add(lSp2);
    const lAngle = makeLabel("120° angles", "#cbd5e1", 38);
    lAngle.position.set(0, -2.5, 0);
    group.add(lAngle);
  }

  if (mode === "approach") {
    // Reactant (lighter)
    makeDoubleBond(C, O, group, 0xef4444);
    group.add(makeBond(C, R1, 0x94a3b8, 0.08));
    group.add(makeBond(C, R2, 0x94a3b8, 0.08));
    const cAtom = makeSphere(CPK.C.radius, 0x2563eb);
    cAtom.position.copy(C);
    group.add(cAtom);
    const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
    oAtom.position.copy(O);
    group.add(oAtom);
    [R1, R2].forEach((p) => {
      const r = makeSphere(CPK.R.radius, CPK.R.color);
      r.position.copy(p);
      group.add(r);
    });

    // Nucleophile approaching from below at ~107°
    const nuStart = V(0.5, -2.2, 0.9);
    const nuSphere = makeSphere(0.28, 0x22c55e);
    nuSphere.position.copy(nuStart);
    group.add(nuSphere);

    // Trajectory arrow
    const arrDir = new THREE.Vector3().subVectors(C.clone().add(V(0, 0.2, 0)), nuStart).normalize();
    group.add(new THREE.ArrowHelper(arrDir, nuStart, 1.6, 0x22c55e, 0.22, 0.13));

    // 107° angle label
    const lAngle = makeLabel("107° (Bürgi–Dunitz)", "#fbbf24", 42);
    lAngle.position.set(1.0, -2.0, 0.5);
    group.add(lAngle);

    const lNu = makeLabel("Nu:⁻", "#86efac", 46);
    lNu.position.copy(nuStart.clone().add(V(-0.8, -0.4, 0)));
    group.add(lNu);

    const lFace = makeLabel("Attacks from above/below plane", "#cbd5e1", 36);
    lFace.position.set(0, 2.5, 0);
    group.add(lFace);
  }

  if (mode === "sp3-product") {
    // Now sp3: 4 bonds, no double bond
    const Nu = V(0.5, -1.3, 0.8);    // nucleophile now bonded
    const O2 = V(1.1,  1.1, -0.3);   // O now has negative charge (O⁻)

    group.add(makeBond(C, Nu, 0x22c55e, 0.07));
    group.add(makeBond(C, O2, 0xef4444, 0.07));
    group.add(makeBond(C, R1, 0x94a3b8, 0.08));
    group.add(makeBond(C, R2, 0x94a3b8, 0.08));

    const cAtom = makeSphere(CPK.C.radius, 0x7c3aed);  // purple = sp3
    cAtom.position.copy(C);
    group.add(cAtom);
    const oAtom = makeSphere(CPK.O.radius, 0xf87171);
    oAtom.position.copy(O2);
    group.add(oAtom);
    const nuAtom = makeSphere(0.28, 0x22c55e);
    nuAtom.position.copy(Nu);
    group.add(nuAtom);
    [R1, R2].forEach((p) => {
      const r = makeSphere(CPK.R.radius, CPK.R.color);
      r.position.copy(p);
      group.add(r);
    });

    const minusO = makeLabel("O⁻", "#f87171", 50);
    minusO.position.copy(O2.clone().add(V(0.6, 0.4, 0.2)));
    group.add(minusO);

    const lSp3 = makeLabel("sp³ tetrahedral C", "#c4b5fd", 44);
    lSp3.position.set(0, -2.4, 0);
    group.add(lSp3);

    const lStep2 = makeLabel("H⁺ → product (fast)", "#86efac", 38);
    lStep2.position.set(0, 2.5, 0);
    group.add(lStep2);

    const lNu2 = makeLabel("Nu", "#86efac", 44);
    lNu2.position.copy(Nu.clone().add(V(-0.7, -0.5, 0)));
    group.add(lNu2);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#2563eb", label: "sp² carbon (reactant)" },
  { color: "#7c3aed", label: "sp³ carbon (product)" },
  { color: "#ef4444", label: "Oxygen (O/O⁻)" },
  { color: "#22c55e", label: "Nucleophile (Nu⁻)" },
  { color: "#64748b", label: "R group" },
];

export default function NucleophilicAdditionTransitionState({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("sp2-reactant");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1.2, 8),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "sp2-reactant": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-blue-300">sp² carbon (blue): </strong>The carbonyl carbon is planar with 120° bond angles. The blue shaded plane shows the molecular plane. The π* orbital extends above and below this plane — that is where the nucleophile must attack.</p>
        <p><strong className="text-white">Why planar? </strong>sp² hybridisation uses three orbitals for σ bonds. The remaining p orbital (pointing up and down) overlaps with oxygen's p orbital to form the π bond of C=O.</p>
      </div>
    ),
    "approach": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-amber-300">Bürgi–Dunitz angle (~107°): </strong>The nucleophile does not attack along the C=O axis. It approaches at approximately 107° to the C=O bond, overlapping with the π* orbital of C=O rather than the filled π orbital.</p>
        <p><strong className="text-white">From which face? </strong>The nucleophile comes from above or below the molecular plane — both faces are equivalent for symmetric carbonyl compounds. For asymmetric ones, the less hindered face is preferred.</p>
        <p><strong className="text-white">Rate-determining: </strong>This step (Step 1) is slow because a new covalent bond must form and the geometry at carbon must change.</p>
      </div>
    ),
    "sp3-product": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">sp³ carbon (purple): </strong>After nucleophilic attack the carbon has four single bonds arranged tetrahedrally. The π bond is broken. Hybridisation has changed from sp² to sp³.</p>
        <p><strong className="text-red-300">Alkoxide intermediate (O⁻): </strong>The oxygen now carries the full negative charge. It is a tetrahedral alkoxide ion — a strong base.</p>
        <p><strong className="text-green-300">Step 2 (fast): </strong>The alkoxide picks up H⁺ from the solvent (water or acid) to give the neutral product — the final cyanohydrin, alcohol, hemiacetal, etc. depending on the nucleophile used.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Nucleophilic Addition Trajectory (Bürgi–Dunitz)"
      formula="Nu⁻ → C=O"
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