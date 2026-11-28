"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeLabel, makeBond, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type PTabMode = "overview" | "d_block" | "f_block" | "pseudo";
const MODES: { key: PTabMode; label: string }[] = [
  { key: "overview", label: "Full Blocks" },
  { key: "d_block",  label: "d-Block Series" },
  { key: "f_block",  label: "f-Block Placement" },
  { key: "pseudo",   label: "Pseudo-transition" },
];

function buildPlatform(
  color: number, x: number, y: number, z: number,
  width: number, height: number, depth: number,
  label: string, labelColor: string,
  group: THREE.Group,
) {
  const geo = new THREE.BoxGeometry(width, height, depth);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15, transparent: true, opacity: 0.82 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  group.add(mesh);
  const lbl = makeLabel(label, labelColor, 44, 320, 100);
  lbl.position.set(x, y + height / 2 + 0.4, z);
  group.add(lbl);
}

function buildOverview(): THREE.Group {
  const g = new THREE.Group();
  buildPlatform(0x2563eb, -4.5, 0, 0, 2.5, 0.3, 3.5, "s-block", "#93c5fd", g);
  buildPlatform(0xdb2777, 0, 1.0, 0, 7.0, 0.3, 3.5, "d-block", "#f9a8d4", g);
  buildPlatform(0x16a34a, 4.5, 0, 0, 2.5, 0.3, 3.5, "p-block", "#86efac", g);
  buildPlatform(0x92400e, 0, -2.0, 0, 11.5, 0.2, 2.5, "f-block", "#fcd34d", g);
  const title = makeLabel("Modern Periodic Table — Block Structure", "#e2e8f0", 44, 640, 110);
  title.position.set(0, 2.4, 0);
  g.add(title);
  const bridge = makeLabel("d-block bridges s and p blocks → 'transition'", "#a78bfa", 38, 580, 90);
  bridge.position.set(0, -3.2, 0);
  g.add(bridge);
  return g;
}

function buildDBlock(): THREE.Group {
  const g = new THREE.Group();
  const series = [
    { label: "3d  (n=4)  Sc→Zn", color: 0x2563eb, y: 1.5 },
    { label: "4d  (n=5)  Y→Cd",  color: 0x7c3aed, y: 0.0 },
    { label: "5d  (n=6)  La,Hf→Hg", color: 0xdb2777, y: -1.5 },
    { label: "6d  (n=7)  Ac,Rf→Cn",  color: 0x059669, y: -3.0 },
  ];
  series.forEach(({ label, color, y }) => {
    buildPlatform(color, 0, y, 0, 10, 0.25, 1.1, label, "#e2e8f0", g);
  });
  const title = makeLabel("d-block series: electrons fill (n−1)d orbitals", "#a78bfa", 40, 640, 100);
  title.position.set(0, 2.6, 0);
  g.add(title);
  return g;
}

function buildFBlock(): THREE.Group {
  const g = new THREE.Group();
  // separate slab at the bottom
  buildPlatform(0xfbbf24, -2.0, 1.5, 0, 5.0, 0.25, 1.0, "Lanthanoids  Ce–Lu  (4f)", "#fde68a", g);
  buildPlatform(0xf59e0b, -2.0, 0.0, 0, 5.0, 0.25, 1.0, "Actinoids  Th–Lr  (5f)",  "#fcd34d", g);

  // main d-block stub
  buildPlatform(0x2563eb, 3.5, 1.5, 0, 1.2, 0.25, 1.0, "La (6s²5d¹)", "#93c5fd", g);
  buildPlatform(0x2563eb, 3.5, 0.0, 0, 1.2, 0.25, 1.0, "Ac (7s²6d¹)", "#93c5fd", g);

  // sliding arrows
  const arrowMat = new THREE.LineBasicMaterial({ color: 0x94a3b8 });
  const arr1 = new THREE.BufferGeometry().setFromPoints([V3(2.8, 1.5, 0), V3(-0.0, 1.5, 0)]);
  g.add(new THREE.Line(arr1, arrowMat));
  const arr2 = new THREE.BufferGeometry().setFromPoints([V3(2.8, 0.0, 0), V3(-0.0, 0.0, 0)]);
  g.add(new THREE.Line(arr2, arrowMat));

  const note = makeLabel("f-block placed separately at the bottom to keep the table compact", "#94a3b8", 36, 720, 90);
  note.position.set(0, -1.4, 0);
  g.add(note);
  const subset = makeLabel("Subset of periods 6 and 7", "#fbbf24", 40, 400, 100);
  subset.position.set(-2.0, -2.2, 0);
  g.add(subset);
  return g;
}

function buildPseudo(): THREE.Group {
  const g = new THREE.Group();
  const data = [
    { sym: "Zn²⁺  3d¹⁰", r: 0.5, color: 0x64748b, label: "d-block but NOT transition" },
    { sym: "Cd²⁺  4d¹⁰", r: 0.5, color: 0x94a3b8, label: "d-block but NOT transition" },
    { sym: "Hg²⁺  5d¹⁰", r: 0.5, color: 0xe2e8f0, label: "d-block but NOT transition" },
  ];
  const xs = [-3, 0, 3];
  data.forEach((d, i) => {
    const a = makeSphere(d.r, d.color);
    a.position.set(xs[i], 0, 0);
    g.add(a);
    const lbl1 = makeLabel(d.sym, "#e2e8f0", 42, 280, 100);
    lbl1.position.set(xs[i], 1.2, 0);
    g.add(lbl1);
    const lbl2 = makeLabel(d.label, "#f87171", 32, 380, 90);
    lbl2.position.set(xs[i], -1.2, 0);
    g.add(lbl2);
    // d10 annotation
    const cloud = makeSphere(0.72, d.color, true, 0.2);
    cloud.position.set(xs[i], 0, 0);
    g.add(cloud);
    const dLbl = makeLabel("d¹⁰ — fully filled", "#fbbf24", 34, 300, 90);
    dLbl.position.set(xs[i], -2.0, 0);
    g.add(dLbl);
  });
  const title = makeLabel("Pseudo-transition elements: d-block but no partly filled d", "#a78bfa", 40, 700, 100);
  title.position.set(0, 2.4, 0);
  g.add(title);
  const rule = makeLabel("All transition elements are d-block, but NOT vice versa", "#86efac", 38, 680, 90);
  rule.position.set(0, -3.0, 0);
  g.add(rule);
  return g;
}

function buildScene(mode: PTabMode): THREE.Group {
  if (mode === "overview") return buildOverview();
  if (mode === "d_block")  return buildDBlock();
  if (mode === "f_block")  return buildFBlock();
  return buildPseudo();
}

const LEGEND: LegendItem[] = [
  { color: "#2563eb", label: "s-block / 3d series" },
  { color: "#db2777", label: "d-block" },
  { color: "#16a34a", label: "p-block" },
  { color: "#fbbf24", label: "f-block (lanthanoids)" },
  { color: "#f59e0b", label: "f-block (actinoids)" },
  { color: "#64748b", label: "Pseudo-transition (Zn, Cd, Hg)" },
];

const FOOTER: Record<PTabMode, React.ReactNode> = {
  overview: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">d-block (groups 3–12)</strong> rises above the s and p platforms, showing that it bridges the two and hence is called the transition block.</p>
    </div>
  ),
  d_block: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p>Four d-block series exist. In each, the last electron enters an (n–1)d orbital. The valence shell ns has a constant electron count while the penultimate shell fills — which causes similar chemistry across each series.</p>
    </div>
  ),
  f_block: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">f-block placement:</strong> Lanthanoids and actinoids logically belong after La and Ac in the d-block, but are shown separately at the bottom to keep the table a manageable width.</p>
    </div>
  ),
  pseudo: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-slate-300">Pseudo-transition elements (Zn, Cd, Hg):</strong> They are in the d-block (groups 12) but have d¹⁰ in the ground state <em>and</em> in their most common +2 state. No partly filled d-orbital exists in any oxidation state, so they fail the transition-element definition. White/colourless salts, diamagnetic.</p>
    </div>
  ),
};

export default function PeriodicTableBlockPlacement({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<PTabMode>("overview");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 3, 13),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Periodic Table Block Placement"
      formula="s, d, p, f blocks"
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