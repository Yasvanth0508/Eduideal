"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type OFMode = "mn_oxygen" | "mn_fluorine" | "pi_overlap" | "comparison";
const MODES: { key: OFMode; label: string }[] = [
  { key: "mn_oxygen",   label: "Mn + Oxygen (+7)" },
  { key: "mn_fluorine", label: "Mn + Fluorine (+4)" },
  { key: "pi_overlap",  label: "π Overlap (pπ–dπ)" },
  { key: "comparison",  label: "O vs F summary" },
];

function buildMnO4G(): THREE.Group {
  const g = new THREE.Group();
  const C = V3(0, 0, 0);
  const oPos = [
    V3( 1.4,  1.0, 0),
    V3(-1.4,  1.0, 0),
    V3( 0.0, -1.6, 0.8),
    V3( 0.0, -1.6, -0.8),
  ];
  const mn = makeSphere(0.5, 0xdb2777);
  g.add(mn);
  oPos.forEach((op) => {
    const o = makeSphere(0.33, 0xef4444);
    o.position.copy(op);
    g.add(o);
    // double bond visual
    const off = new THREE.Vector3().crossVectors(op, V3(0, 0, 1)).normalize().multiplyScalar(0.08);
    g.add(makeBond(V3(0,0,0).clone().add(off), op.clone().add(off), 0xef4444, 0.055));
    g.add(makeBond(V3(0,0,0).clone().sub(off), op.clone().sub(off), 0xef4444, 0.055));
  });
  // π cloud lobes between Mn and O
  oPos.forEach((op) => {
    const mid = op.clone().multiplyScalar(0.5);
    const cloud = makeSphere(0.22, 0xfbbf24, true, 0.6);
    cloud.position.copy(mid);
    g.add(cloud);
  });
  const lbl = makeLabel("MnO₄⁻  (Mn: +7)", "#fbbf24", 46, 360, 110);
  lbl.position.set(0, 2.6, 0);
  g.add(lbl);
  const note = makeLabel("O forms pπ–dπ bond → stabilises +7", "#86efac", 38, 520, 100);
  note.position.set(0, -2.5, 0);
  g.add(note);
  return g;
}

function buildMnF4(): THREE.Group {
  const g = new THREE.Group();
  const C = V3(0, 0, 0);
  const fPos = [
    V3( 1.5,  0, 0), V3(-1.5,  0, 0),
    V3( 0,  1.5, 0), V3( 0, -1.5, 0),
  ];
  const mn = makeSphere(0.5, 0xdb2777);
  g.add(mn);
  fPos.forEach((fp) => {
    const f = makeSphere(0.3, 0x22c55e);
    f.position.copy(fp);
    g.add(f);
    g.add(makeBond(C, fp, 0x475569, 0.075));
  });
  const lbl = makeLabel("MnF₄  (Mn: +4)", "#fbbf24", 46, 300, 110);
  lbl.position.set(0, 2.6, 0);
  g.add(lbl);
  const note = makeLabel("F only σ bond → cannot stabilise +7", "#f87171", 38, 520, 100);
  note.position.set(0, -2.5, 0);
  g.add(note);
  return g;
}

function buildPiOverlap(): THREE.Group {
  const g = new THREE.Group();
  const C = V3(0, 0, 0);
  const oPos = V3(2.0, 0, 0);

  // metal d orbital lobe
  const dLobe = makeSphere(0.7, 0xdb2777, true, 0.6);
  dLobe.position.set(0.75, 0, 0);
  g.add(dLobe);
  const dLobe2 = makeSphere(0.5, 0xdb2777, true, 0.4);
  dLobe2.position.set(-0.65, 0, 0);
  g.add(dLobe2);

  // O p-orbital lobes (perpendicular to bond)
  const pLobe1 = makeSphere(0.5, 0xef4444, true, 0.65);
  pLobe1.position.set(2.0, 0.6, 0);
  g.add(pLobe1);
  const pLobe2 = makeSphere(0.5, 0xef4444, true, 0.65);
  pLobe2.position.set(2.0, -0.6, 0);
  g.add(pLobe2);

  // sigma bond
  g.add(makeBond(C, oPos, 0x94a3b8, 0.075));

  // overlap region
  const overlap = makeSphere(0.35, 0xfbbf24, true, 0.75);
  overlap.position.set(1.4, 0, 0);
  g.add(overlap);

  const mn = makeSphere(0.44, 0xdb2777);
  g.add(mn);
  const o = makeSphere(0.3, 0xef4444);
  o.position.copy(oPos);
  g.add(o);

  const dLbl = makeLabel("Mn 3d", "#db2777", 42, 220, 90);
  dLbl.position.set(0, -1.2, 0);
  g.add(dLbl);
  const pLbl = makeLabel("O 2p", "#ef4444", 42, 180, 90);
  pLbl.position.set(2.0, 1.4, 0);
  g.add(pLbl);
  const ovLbl = makeLabel("pπ–dπ overlap", "#fbbf24", 40, 320, 90);
  ovLbl.position.set(1.4, 0.9, 0);
  g.add(ovLbl);

  // F comparison — no overlap
  const fPos = V3(-2.5, 0, 0);
  const f = makeSphere(0.3, 0x22c55e);
  f.position.copy(fPos);
  g.add(f);
  g.add(makeBond(C, fPos, 0x475569, 0.075));
  const noOv = makeLabel("F: only σ, no π", "#f87171", 40, 320, 90);
  noOv.position.set(-2.5, -1.2, 0);
  g.add(noOv);

  const title = makeLabel("O can form pπ–dπ; F cannot", "#a78bfa", 44, 500, 110);
  title.position.set(0, 2.5, 0);
  g.add(title);

  return g;
}

function buildComparison(): THREE.Group {
  const g = new THREE.Group();
  // left: O column
  const oHeader = makeLabel("Oxygen (O)", "#ef4444", 48, 320, 110);
  oHeader.position.set(-3.0, 2.8, 0);
  g.add(oHeader);
  [
    "Forms pπ–dπ with Mn 3d",
    "Mn up to +7 (Mn₂O₇)",
    "High lattice energy in MnO",
    "Cr up to +6 (CrO₄²⁻)",
  ].forEach((txt, i) => {
    const lbl = makeLabel(txt, "#fca5a5", 34, 480, 90);
    lbl.position.set(-3.0, 1.6 - i * 1.1, 0);
    g.add(lbl);
  });

  // right: F column
  const fHeader = makeLabel("Fluorine (F)", "#22c55e", 48, 320, 110);
  fHeader.position.set(3.0, 2.8, 0);
  g.add(fHeader);
  [
    "Only σ bond (no pπ–dπ)",
    "Mn only up to +4 (MnF₄)",
    "High lattice energy in MnF₂",
    "Co up to +3 (CoF₃)",
  ].forEach((txt, i) => {
    const lbl = makeLabel(txt, "#86efac", 34, 480, 90);
    lbl.position.set(3.0, 1.6 - i * 1.1, 0);
    g.add(lbl);
  });

  const divLine = new THREE.BufferGeometry().setFromPoints([V3(0, -2.5, 0), V3(0, 3.0, 0)]);
  g.add(new THREE.Line(divLine, new THREE.LineBasicMaterial({ color: 0x334155 })));

  const bottom = makeLabel("Higher OS with O than F, despite F being more electronegative", "#a78bfa", 36, 760, 90);
  bottom.position.set(0, -3.2, 0);
  g.add(bottom);

  return g;
}

function buildScene(mode: OFMode): THREE.Group {
  if (mode === "mn_oxygen")   return buildMnO4G();
  if (mode === "mn_fluorine") return buildMnF4();
  if (mode === "pi_overlap")  return buildPiOverlap();
  return buildComparison();
}

const LEGEND: LegendItem[] = [
  { color: "#db2777", label: "Mn metal" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#22c55e", label: "Fluorine (F)" },
  { color: "#fbbf24", label: "pπ–dπ overlap region" },
];

const FOOTER: Record<OFMode, React.ReactNode> = {
  mn_oxygen: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-red-300">Mn + Oxygen:</strong> The 2p orbital of oxygen has the right energy and shape to form a sideways π bond with the Mn 3d orbital. This pπ–dπ overlap donates electron density back to the metal, stabilising the high +7 state.</p>
    </div>
  ),
  mn_fluorine: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-green-300">Mn + Fluorine:</strong> Fluorine's 2p orbital is too contracted and too low in energy to form a good π overlap with Mn 3d. Only a σ bond forms. Without the π stabilisation, the highest state achievable is +4 (MnF₄). MnF₇ does not exist.</p>
    </div>
  ),
  pi_overlap: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">pπ–dπ overlap:</strong> The yellow region shows where the O 2p and Mn 3d lobes overlap sideways. This is the π component of the double bond in MnO₄⁻. Fluorine is too electronegative to donate this way, so only single bonds form.</p>
    </div>
  ),
  comparison: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-violet-300">Why oxygen stabilises higher states than fluorine,</strong> despite fluorine being more electronegative: oxygen uses multiple bonding (pπ–dπ) to stabilise high oxidation states. Fluorine cannot form such bonds.</p>
    </div>
  ),
};

export default function OxygenVsFluorineBonding({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<OFMode>("comparison");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 0, 11),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Oxygen vs Fluorine in High Oxidation States"
      formula="pπ–dπ bonding"
      modes={MODES} mode={mode} onModeChange={setMode}
      rotating={rotating} onRotatingChange={setRotating}
      mountRef={mountRef} wrapperRef={wrapperRef}
      onZoomIn={zoomIn} onZoomOut={zoomOut} onResetView={resetView}
      legend={LEGEND} preview={preview}
    >
      {FOOTER[mode]}
    </ModelShell>
  );
}