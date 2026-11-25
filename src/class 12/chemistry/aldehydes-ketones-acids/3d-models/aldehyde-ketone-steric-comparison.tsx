"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "side-by-side" | "approach" | "size-comparison";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "side-by-side",    label: "Side-by-Side" },
  { key: "approach",        label: "Nucleophile Approach" },
  { key: "size-comparison", label: "R-Group Size" },
];

// ── Aldehyde fragment (left side, centred at x = -2.2) ───────────────────────
function buildAldehyde(group: THREE.Group, ox: number) {
  const C  = V(ox, 0, 0);
  const O  = V(ox + 1.0,  0.75, -0.3);
  const H  = V(ox + 1.0, -0.6,   0.4);
  const R1 = V(ox - 1.0,  0.9,   0.3);

  makeDoubleBond(C, O, group, 0xef4444);
  group.add(makeBond(C, H,  0x94a3b8, 0.06));
  group.add(makeBond(C, R1, 0x94a3b8, 0.08));

  const cAtom = makeSphere(CPK.C.radius, CPK.C.color);
  cAtom.position.copy(C);
  group.add(cAtom);
  const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
  oAtom.position.copy(O);
  group.add(oAtom);
  const hAtom = makeSphere(CPK.H.radius, CPK.H.color);
  hAtom.position.copy(H);
  group.add(hAtom);
  const r1Atom = makeSphere(CPK.R.radius, CPK.R.color);
  r1Atom.position.copy(R1);
  group.add(r1Atom);
}

// ── Ketone fragment (right side, centred at x = +2.2) ────────────────────────
function buildKetone(group: THREE.Group, ox: number, bulky = false) {
  const C  = V(ox, 0, 0);
  const O  = V(ox + 1.0,  0.75, -0.3);
  const R1 = V(ox - 1.0,  0.9,   0.3);
  const R2 = V(ox + 0.3, -1.1,   0.5);
  const rRadius = bulky ? 0.6 : 0.34;
  const rColor  = bulky ? 0xf59e0b : CPK.R.color;

  makeDoubleBond(C, O, group, 0xef4444);
  group.add(makeBond(C, R1, 0x94a3b8, 0.08));
  group.add(makeBond(C, R2, 0x94a3b8, 0.08));

  const cAtom = makeSphere(CPK.C.radius, CPK.C.color);
  cAtom.position.copy(C);
  group.add(cAtom);
  const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
  oAtom.position.copy(O);
  group.add(oAtom);
  const r1Atom = makeSphere(CPK.R.radius, CPK.R.color);
  r1Atom.position.copy(R1);
  group.add(r1Atom);
  const r2Atom = makeSphere(rRadius, rColor);
  r2Atom.position.copy(R2);
  group.add(r2Atom);
}

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  if (mode === "side-by-side") {
    const aldGroup = new THREE.Group();
    buildAldehyde(aldGroup, 0);
    aldGroup.position.x = -2.5;
    group.add(aldGroup);

    const ketGroup = new THREE.Group();
    buildKetone(ketGroup, 0);
    ketGroup.position.x = 2.5;
    group.add(ketGroup);

    const lAld = makeLabel("Aldehyde", "#93c5fd", 46);
    lAld.position.set(-2.5, -1.8, 0);
    group.add(lAld);

    const lKet = makeLabel("Ketone", "#fca5a5", 46);
    lKet.position.set(2.5, -1.8, 0);
    group.add(lKet);

    const lH = makeLabel("H", "#f4f4f5", 44);
    lH.position.set(-1.5, -0.95, 0.5);
    group.add(lH);

    const lR = makeLabel("R", "#94a3b8", 44);
    lR.position.set(3.5, -1.35, 0.6);
    group.add(lR);

    const lR2 = makeLabel("R", "#94a3b8", 44);
    lR2.position.set(2.8, -0.75, 0.75);
    group.add(lR2);

    // Dividing line
    const lineGeo = new THREE.BufferGeometry().setFromPoints([V(0, -2.2, 0), V(0, 2.2, 0)]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x334155 });
    group.add(new THREE.Line(lineGeo, lineMat));
  }

  if (mode === "approach") {
    // Aldehyde — nucleophile reaches easily
    const aldG = new THREE.Group();
    buildAldehyde(aldG, 0);
    aldG.position.x = -2.5;
    group.add(aldG);

    const nu1 = makeSphere(0.22, 0x22c55e);
    nu1.position.set(-1.1, -0.6, 0.6);
    group.add(nu1);
    const arr1 = new THREE.ArrowHelper(
      new THREE.Vector3(1, 0.4, -0.4).normalize(),
      V(-1.4, -0.75, 0.9), 0.9, 0x22c55e, 0.18, 0.1,
    );
    group.add(arr1);
    const lSucc = makeLabel("Nu⁻ reaches easily", "#86efac", 36);
    lSucc.position.set(-2.5, -2.0, 0);
    group.add(lSucc);

    // Ketone — nucleophile blocked
    const ketG = new THREE.Group();
    buildKetone(ketG, 0);
    ketG.position.x = 2.5;
    group.add(ketG);

    const nu2 = makeSphere(0.22, 0xef4444);
    nu2.position.set(3.9, -0.6, 0.9);
    group.add(nu2);
    // blocked X mark
    const blockLabel = makeLabel("✕ blocked", "#f87171", 44);
    blockLabel.position.set(2.5, -2.0, 0);
    group.add(blockLabel);

    const lineGeo2 = new THREE.BufferGeometry().setFromPoints([V(0, -2.2, 0), V(0, 2.2, 0)]);
    group.add(new THREE.Line(lineGeo2, new THREE.LineBasicMaterial({ color: 0x334155 })));
  }

  if (mode === "size-comparison") {
    // Three ketones with increasing R size
    [-2.8, 0, 2.8].forEach((x, i) => {
      const g = new THREE.Group();
      buildKetone(g, 0, i === 2);
      g.position.x = x;
      group.add(g);
      const labels = ["Small R", "Medium R", "Bulky t-Bu"];
      const colors  = ["#86efac", "#fbbf24", "#f87171"];
      const lbl = makeLabel(labels[i], colors[i], 38);
      lbl.position.set(x, -1.9, 0);
      group.add(lbl);
    });
    const reactivity = makeLabel("Reactivity: left > middle > right", "#e2e8f0", 36);
    reactivity.position.set(0, 2.0, 0);
    group.add(reactivity);
  }

  return group;
}

const BASE_LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#64748b", label: "R group" },
];

export default function AldehydeKetoneStericComparison({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("side-by-side");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1.2, 9),
    cameraTarget:   V(0, 0, 0),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const legend: LegendItem[] = [
    ...BASE_LEGEND,
    ...(mode === "approach"
      ? [{ color: "#22c55e", label: "Nu⁻ (success)" }, { color: "#ef4444", label: "Nu⁻ (blocked)" }]
      : []),
  ];

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "side-by-side": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Key difference: </strong>In an aldehyde one bond at the carbonyl carbon is to H (small). In a ketone, both bonds go to carbon groups (R), which are larger.</p>
        <p><strong className="text-white">Consequence: </strong>The carbonyl carbon of an aldehyde is more exposed. Nucleophiles can approach it more easily than the more hindered carbonyl carbon of a ketone.</p>
      </div>
    ),
    "approach": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-400">Aldehyde (left): </strong>The nucleophile (green sphere) can approach the electrophilic carbonyl carbon from the unhindered H side. The arrow shows a clear path.</p>
        <p><strong className="text-red-400">Ketone (right): </strong>Both sides of the carbonyl carbon are shielded by R groups. The red sphere is blocked and cannot reach the carbon centre easily.</p>
        <p><strong className="text-white">Order: </strong>HCHO &gt; RCHO &gt; RCOR′ in nucleophilic addition reactivity.</p>
      </div>
    ),
    "size-comparison": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-400">Small R (left): </strong>Little steric crowding — high reactivity. Example: propanone.</p>
        <p><strong className="text-amber-400">Medium R (centre): </strong>Moderate crowding — lower reactivity. Example: butanone.</p>
        <p><strong className="text-red-400">Bulky t-Bu (right, amber): </strong>Maximum shielding — very low reactivity. Example: di-tert-butyl ketone barely reacts with NaHSO₃.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Steric Hindrance: Aldehyde vs Ketone"
      formula="RCHO vs RCOR′"
      modes={MODES} mode={mode} onModeChange={setMode}
      rotating={rotating} onRotatingChange={setRotating}
      mountRef={mountRef} wrapperRef={wrapperRef}
      onZoomIn={zoomIn} onZoomOut={zoomOut} onResetView={resetView}
      legend={legend} preview={preview}
    >
      {footerContent[mode]}
    </ModelShell>
  );
}