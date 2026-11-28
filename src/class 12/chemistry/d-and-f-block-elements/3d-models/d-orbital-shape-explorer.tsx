"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type OrbMode = "dxy" | "dyz" | "dxz" | "dx2y2" | "dz2" | "all5";
const MODES: { key: OrbMode; label: string }[] = [
  { key: "dxy",   label: "dxy" },
  { key: "dyz",   label: "dyz" },
  { key: "dxz",   label: "dxz" },
  { key: "dx2y2", label: "dx²–y²" },
  { key: "dz2",   label: "dz²" },
  { key: "all5",  label: "All five" },
];

const LOBE_COLORS: Record<string, [number, number]> = {
  dxy:   [0xf59e0b, 0x7c3aed],
  dyz:   [0x06b6d4, 0xf43f5e],
  dxz:   [0x10b981, 0xf97316],
  dx2y2: [0xec4899, 0x3b82f6],
  dz2:   [0xa78bfa, 0x34d399],
};

function makeLobe(
  rx: number, ry: number, rz: number,
  px: number, py: number, pz: number,
  color: number,
  opacity: number,
): THREE.Mesh {
  const geo = new THREE.SphereGeometry(1, 24, 20);
  geo.scale(rx, ry, rz);
  const mat = new THREE.MeshStandardMaterial({
    color,
    transparent: true,
    opacity,
    roughness: 0.3,
    metalness: 0.05,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(px, py, pz);
  return m;
}

function buildDxy(c: [number, number], op: number): THREE.Group {
  const g = new THREE.Group();
  const lx = 0.9; const ly = 0.9; const lz = 0.4;
  const off = 0.95;
  g.add(makeLobe(lx, ly, lz,  off,  off, 0, c[0], op));
  g.add(makeLobe(lx, ly, lz, -off, -off, 0, c[0], op));
  g.add(makeLobe(lx, ly, lz,  off, -off, 0, c[1], op));
  g.add(makeLobe(lx, ly, lz, -off,  off, 0, c[1], op));
  return g;
}

function buildDyz(c: [number, number], op: number): THREE.Group {
  const g = new THREE.Group();
  const lx = 0.4; const ly = 0.9; const lz = 0.9;
  const off = 0.95;
  g.add(makeLobe(lx, ly, lz, 0,  off,  off, c[0], op));
  g.add(makeLobe(lx, ly, lz, 0, -off, -off, c[0], op));
  g.add(makeLobe(lx, ly, lz, 0,  off, -off, c[1], op));
  g.add(makeLobe(lx, ly, lz, 0, -off,  off, c[1], op));
  return g;
}

function buildDxz(c: [number, number], op: number): THREE.Group {
  const g = new THREE.Group();
  const lx = 0.9; const ly = 0.4; const lz = 0.9;
  const off = 0.95;
  g.add(makeLobe(lx, ly, lz,  off, 0,  off, c[0], op));
  g.add(makeLobe(lx, ly, lz, -off, 0, -off, c[0], op));
  g.add(makeLobe(lx, ly, lz,  off, 0, -off, c[1], op));
  g.add(makeLobe(lx, ly, lz, -off, 0,  off, c[1], op));
  return g;
}

function buildDx2y2(c: [number, number], op: number): THREE.Group {
  const g = new THREE.Group();
  const lx = 1.1; const ly = 0.4; const lz = 0.4;
  const ly2 = 0.4; const lz2 = 0.4;
  const off = 1.1;
  g.add(makeLobe(lx, ly, lz,   off, 0, 0, c[0], op));
  g.add(makeLobe(lx, ly, lz,  -off, 0, 0, c[0], op));
  g.add(makeLobe(ly2, lz2, lx,  0,  off, 0, c[1], op));
  g.add(makeLobe(ly2, lz2, lx,  0, -off, 0, c[1], op));
  return g;
}

function buildDz2(c: [number, number], op: number): THREE.Group {
  const g = new THREE.Group();
  g.add(makeLobe(0.4, 1.3, 0.4, 0,  1.3, 0, c[0], op));
  g.add(makeLobe(0.4, 1.3, 0.4, 0, -1.3, 0, c[0], op));
  // torus-like donut ring
  const torusGeo = new THREE.TorusGeometry(0.9, 0.22, 16, 48);
  const torusMat = new THREE.MeshStandardMaterial({
    color: c[1], transparent: true, opacity: op * 0.8,
    roughness: 0.3, metalness: 0.05, depthWrite: false,
  });
  g.add(new THREE.Mesh(torusGeo, torusMat));
  return g;
}

function buildOrbital(key: OrbMode, opacity: number): THREE.Group {
  const g = new THREE.Group();
  const addOrb = (type: Exclude<OrbMode, "all5">, ox: number, oy: number, oz: number, scale: number) => {
    const col = LOBE_COLORS[type];
    let orb: THREE.Group;
    if (type === "dxy")   orb = buildDxy(col, opacity);
    else if (type === "dyz")   orb = buildDyz(col, opacity);
    else if (type === "dxz")   orb = buildDxz(col, opacity);
    else if (type === "dx2y2") orb = buildDx2y2(col, opacity);
    else orb = buildDz2(col, opacity);
    orb.scale.setScalar(scale);
    orb.position.set(ox, oy, oz);
    g.add(orb);
  };

  if (key === "all5") {
    addOrb("dxy",   -3.0, 0, 0, 0.72);
    addOrb("dyz",   -1.5, 0, 0, 0.72);
    addOrb("dxz",    0.0, 0, 0, 0.72);
    addOrb("dx2y2",  1.5, 0, 0, 0.72);
    addOrb("dz2",    3.0, 0, 0, 0.72);
    const labels = ["dxy", "dyz", "dxz", "dx²–y²", "dz²"];
    const xs = [-3.0, -1.5, 0.0, 1.5, 3.0];
    labels.forEach((lbl, i) => {
      const sp = makeLabel(lbl, "#e2e8f0", 36, 280, 100);
      sp.position.set(xs[i], -2.0, 0);
      g.add(sp);
    });
  } else {
    addOrb(key, 0, 0, 0, 1.3);
    const lbl = makeLabel(key === "dx2y2" ? "dx²–y²" : key, "#e2e8f0", 52, 320, 120);
    lbl.position.set(0, -2.4, 0);
    g.add(lbl);
  }

  // nucleus dot
  const nucleus = makeSphere(0.18, 0xfbbf24);
  g.add(nucleus);

  // axes
  const axisLen = key === "all5" ? 2.0 : 2.5;
  const axisMat = new THREE.LineBasicMaterial({ color: 0x334155, linewidth: 1 });
  [
    [V3(-axisLen, 0, 0), V3(axisLen, 0, 0)],
    [V3(0, -axisLen, 0), V3(0, axisLen, 0)],
    [V3(0, 0, -axisLen), V3(0, 0, axisLen)],
  ].forEach(([a, b]) => {
    const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
    g.add(new THREE.Line(geo, axisMat));
  });
  if (key !== "all5") {
    const axLabels = [["x", "#94a3b8"], ["y", "#94a3b8"], ["z", "#94a3b8"]];
    const axPos = [V3(axisLen + 0.3, 0, 0), V3(0, axisLen + 0.3, 0), V3(0, 0, axisLen + 0.3)];
    axLabels.forEach(([t, c], i) => {
      const sp = makeLabel(t, c, 44, 80, 80);
      sp.position.copy(axPos[i]);
      g.add(sp);
    });
  }

  return g;
}

const LEGEND: LegendItem[] = [
  { color: "#f59e0b", label: "dxy lobe (+)" },
  { color: "#7c3aed", label: "dxy lobe (−)" },
  { color: "#06b6d4", label: "dyz lobe (+)" },
  { color: "#ec4899", label: "dx²–y² lobe" },
  { color: "#a78bfa", label: "dz² lobe" },
  { color: "#fbbf24", label: "Nucleus" },
];

const FOOTER: Record<OrbMode, React.ReactNode> = {
  dxy: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">dxy orbital:</strong> Four lobes lying <strong>between</strong> the x and y axes at 45°. It is one of the three t₂g orbitals in an octahedral field.</p>
      <p>In a d-block element the electrons in this orbital do not point directly at ligands, so they are stabilised (lower energy) in an octahedral complex.</p>
    </div>
  ),
  dyz: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-cyan-300">dyz orbital:</strong> Four lobes between the y and z axes. Also a t₂g orbital — does not point at axial ligands.</p>
    </div>
  ),
  dxz: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-emerald-300">dxz orbital:</strong> Four lobes between the x and z axes. The third t₂g orbital.</p>
    </div>
  ),
  dx2y2: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-pink-300">dx²–y² orbital:</strong> Four lobes pointing <strong>along</strong> the x and y axes. It is one of the two eg orbitals and points directly at equatorial ligands in an octahedral complex.</p>
      <p>Electrons in eg orbitals experience more repulsion from ligands → they are at <strong>higher energy</strong> than t₂g. The energy difference is Δo (crystal field splitting).</p>
    </div>
  ),
  dz2: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-violet-300">dz² orbital:</strong> Two lobes along the z-axis plus a torus (ring) in the xy-plane. The second eg orbital — points at axial ligands.</p>
      <p>Both eg orbitals are destabilised in an octahedral field by +0.6 Δo each, while each t₂g orbital is stabilised by −0.4 Δo.</p>
    </div>
  ),
  all5: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-purple-300">All five d orbitals shown together.</strong> In a free ion they are degenerate (same energy). In an octahedral ligand field they split into lower-energy t₂g (dxy, dyz, dxz) and higher-energy eg (dx²–y², dz²).</p>
      <p>This splitting, Δo, is the basis of <strong>colour</strong> (d–d transition absorbs visible light), <strong>magnetism</strong> (depends on how many unpaired electrons remain), and <strong>CFSE</strong>.</p>
    </div>
  ),
};

export default function DOrbitalShapeExplorer({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<OrbMode>("all5");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildOrbital(mode, 0.72), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 2, 10),
    cameraTarget: V3(0, 0, 0),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildOrbital(mode, 0.72)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="d-Orbital Shape Explorer"
      formula="(n−1)d orbitals"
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