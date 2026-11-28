"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, makeArrow, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type MagMode = "spin" | "diamagnetic" | "paramagnetic" | "ferromagnetic";
const MODES: { key: MagMode; label: string }[] = [
  { key: "spin",          label: "Electron Spin" },
  { key: "diamagnetic",   label: "Diamagnetic" },
  { key: "paramagnetic",  label: "Paramagnetic" },
  { key: "ferromagnetic", label: "Ferromagnetic" },
];

function buildSpinModel(): THREE.Group {
  const g = new THREE.Group();
  // two electrons
  const e1 = makeSphere(0.35, 0xf43f5e);
  e1.position.set(-1.2, 0, 0);
  g.add(e1);
  const e2 = makeSphere(0.35, 0x60a5fa);
  e2.position.set(1.2, 0, 0);
  g.add(e2);

  // spin arrows
  makeArrow(V3(-1.2, 0.5, 0), V3(-1.2, 1.4, 0), 0xf43f5e, g);
  makeArrow(V3(1.2, 1.4, 0), V3(1.2, 0.5, 0), 0x60a5fa, g);

  // field lines (small circles)
  [-0.6, 0, 0.6].forEach((r) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r + 0.3, 0.025, 8, 36),
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.5 }),
    );
    ring.position.set(-1.2, 0, 0);
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
  });

  const l1 = makeLabel("Spin ↑ (ms = +½)", "#f43f5e", 40, 340, 100);
  l1.position.set(-1.2, 2.2, 0);
  g.add(l1);
  const l2 = makeLabel("Spin ↓ (ms = −½)", "#60a5fa", 40, 340, 100);
  l2.position.set(1.2, 2.2, 0);
  g.add(l2);
  const muLbl = makeLabel("Each electron acts as a tiny magnet", "#a78bfa", 40, 540, 100);
  muLbl.position.set(0, -1.6, 0);
  g.add(muLbl);

  return g;
}

function buildDiamagnetic(): THREE.Group {
  const g = new THREE.Group();
  // paired electrons in orbital
  const orbGeo = new THREE.TorusGeometry(0.7, 0.05, 10, 48);
  const orbMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.3 });
  g.add(new THREE.Mesh(orbGeo, orbMat));

  const e1 = makeSphere(0.22, 0xf43f5e);
  e1.position.set(-0.2, 0.7, 0);
  const e2 = makeSphere(0.22, 0x60a5fa);
  e2.position.set(0.2, 0.7, 0);
  g.add(e1); g.add(e2);
  makeArrow(V3(-0.2, 0.7, 0), V3(-0.2, 1.3, 0), 0xf43f5e, g);
  makeArrow(V3(0.2, 1.3, 0), V3(0.2, 0.7, 0), 0x60a5fa, g);

  // external field lines
  for (let i = -2; i <= 2; i++) {
    const lineMat = new THREE.LineBasicMaterial({ color: 0x1e3a5f });
    const lineGeo = new THREE.BufferGeometry().setFromPoints([V3(i * 0.6, -2.0, 0), V3(i * 0.6, 2.0, 0)]);
    g.add(new THREE.Line(lineGeo, lineMat));
  }

  const lbl = makeLabel("μ = 0  —  Diamagnetic (repelled slightly)", "#94a3b8", 40, 580, 100);
  lbl.position.set(0, -2.6, 0);
  g.add(lbl);
  const ex = makeLabel("Examples: Zn²⁺, Sc³⁺, La³⁺, Lu³⁺, Cu⁺", "#e2e8f0", 36, 540, 90);
  ex.position.set(0, -3.4, 0);
  g.add(ex);

  return g;
}

function buildParamagnetic(fieldOn: boolean): THREE.Group {
  const g = new THREE.Group();
  // 5 unpaired electrons (Mn²⁺)
  const positions = Array.from({ length: 5 }, (_, i) => V3((i - 2) * 1.3, 0, 0));
  positions.forEach((p) => {
    const e = makeSphere(0.3, 0xf43f5e);
    e.position.copy(p);
    g.add(e);
    // spins aligned with field if on, random if off
    const dy = fieldOn ? 0.9 : (Math.random() > 0.5 ? 0.9 : -0.9);
    const from = fieldOn
      ? V3(p.x, p.y + 0.35, p.z)
      : V3(p.x, p.y + (dy > 0 ? 0.35 : -0.35), p.z);
    const to = V3(p.x, p.y + dy, p.z);
    makeArrow(from, to, 0xfbbf24, g);
  });

  if (fieldOn) {
    for (let i = -3; i <= 3; i++) {
      const lineMat = new THREE.LineBasicMaterial({ color: 0x1e3a5f });
      const lineGeo = new THREE.BufferGeometry().setFromPoints([V3(i * 0.7, -2.0, 0), V3(i * 0.7, 2.0, 0)]);
      g.add(new THREE.Line(lineGeo, lineMat));
    }
  }

  const mu = Math.sqrt(5 * 7);
  const lbl = makeLabel(`μ = √(n(n+2)) = √35 = ${mu.toFixed(2)} BM  —  Paramagnetic`, "#fbbf24", 38, 640, 100);
  lbl.position.set(0, -2.4, 0);
  g.add(lbl);
  const ex = makeLabel("Mn²⁺ (d⁵, 5 unpaired): most paramagnetic divalent 3d ion", "#a78bfa", 36, 640, 90);
  ex.position.set(0, -3.2, 0);
  g.add(ex);
  const st = makeLabel(fieldOn ? "External field: spins align → attracted strongly" : "No field: spins random → no net moment", "#e2e8f0", 36, 640, 90);
  st.position.set(0, 2.4, 0);
  g.add(st);

  return g;
}

function buildFerromagnetic(): THREE.Group {
  const g = new THREE.Group();
  // domain structure
  const domains = [
    { x: -2.5, dir: 1,  color: 0xef4444 },
    { x: -0.8, dir: 1,  color: 0xef4444 },
    { x:  0.8, dir: -1, color: 0x3b82f6 },
    { x:  2.5, dir: 1,  color: 0xef4444 },
  ];
  domains.forEach((d) => {
    for (let i = -1; i <= 1; i++) {
      const e = makeSphere(0.25, d.color);
      e.position.set(d.x + i * 0.5, 0, 0);
      g.add(e);
      const from = d.dir > 0 ? V3(d.x + i * 0.5, 0.3, 0) : V3(d.x + i * 0.5, -0.3, 0);
      const to   = d.dir > 0 ? V3(d.x + i * 0.5, 0.9, 0) : V3(d.x + i * 0.5, -0.9, 0);
      makeArrow(from, to, d.dir > 0 ? 0xef4444 : 0x3b82f6, g);
    }
  });

  const lbl = makeLabel("Ferromagnetic: domains aligned → retains magnetism after field removed", "#fbbf24", 36, 760, 90);
  lbl.position.set(0, -1.8, 0);
  g.add(lbl);
  const ex = makeLabel("Examples: Fe, Co, Ni", "#86efac", 44, 300, 100);
  ex.position.set(0, -2.8, 0);
  g.add(ex);
  const diff = makeLabel("Blue domain is anti-aligned — switching it aligns the whole material", "#94a3b8", 32, 700, 90);
  diff.position.set(0, 2.0, 0);
  g.add(diff);

  return g;
}

function buildScene(mode: MagMode): THREE.Group {
  if (mode === "spin")          return buildSpinModel();
  if (mode === "diamagnetic")   return buildDiamagnetic();
  if (mode === "paramagnetic")  return buildParamagnetic(true);
  return buildFerromagnetic();
}

const LEGEND: LegendItem[] = [
  { color: "#f43f5e", label: "Spin-up (↑)" },
  { color: "#60a5fa", label: "Spin-down (↓)" },
  { color: "#fbbf24", label: "Aligned spin / domain" },
  { color: "#3b82f6", label: "Anti-aligned domain" },
  { color: "#7c3aed", label: "Magnetic field lines" },
];

const FOOTER: Record<MagMode, React.ReactNode> = {
  spin: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-rose-300">Electron spin:</strong> Each electron rotates on its own axis, creating a tiny magnetic dipole. Clockwise spin is ms = +½ (up, red) and anticlockwise is ms = −½ (down, blue). Two electrons in the same orbital have opposite spins and their fields cancel.</p>
    </div>
  ),
  diamagnetic: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-slate-300">Diamagnetic substances</strong> have all electrons paired. Net magnetic moment μ = 0 (√[0×2] = 0). They are weakly repelled by a magnetic field. Examples in d-block: Zn²⁺, Sc³⁺, Ti⁴⁺, Cu⁺. In f-block: La³⁺, Ce⁴⁺, Lu³⁺ (empty or full 4f).</p>
    </div>
  ),
  paramagnetic: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Paramagnetic substances</strong> have one or more unpaired electrons (μ ≠ 0). When a field is applied the spins align with it and the substance is attracted. Mn²⁺ (d⁵, 5 unpaired) gives the maximum μ of 5.92 BM among divalent 3d ions.</p>
    </div>
  ),
  ferromagnetic: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-rose-300">Ferromagnetic materials</strong> (Fe, Co, Ni) have microscopic magnetic domains where all spins are aligned. They are strongly attracted to a field and, crucially, they retain their magnetism after the field is removed (permanent magnets). The 3d metals Fe, Co and Ni are the only elemental ferromagnets at room temperature.</p>
    </div>
  ),
};

export default function SpinMagneticFieldModel({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<MagMode>("paramagnetic");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 1, 11),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Spin and Magnetic Field"
      formula="Diamagnetic · Paramagnetic · Ferromagnetic"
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