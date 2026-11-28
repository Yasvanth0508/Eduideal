"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, makeArrow, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type CatMode = "approach" | "adsorbed" | "product" | "v2o5_cycle" | "energy_profile";
const MODES: { key: CatMode; label: string }[] = [
  { key: "approach",      label: "Reactants Approach" },
  { key: "adsorbed",      label: "Bonds Weakened" },
  { key: "product",       label: "Products Leave" },
  { key: "v2o5_cycle",    label: "V₂O₅ Cycle" },
  { key: "energy_profile", label: "Energy Profile" },
];

function buildSurface(metalColor: number, nxs = 5, nzs = 4): THREE.Group {
  const g = new THREE.Group();
  const sp = 1.3;
  for (let xi = 0; xi < nxs; xi++) {
    for (let zi = 0; zi < nzs; zi++) {
      const a = makeSphere(0.44, metalColor);
      a.position.set((xi - (nxs - 1) / 2) * sp, -1.5, (zi - (nzs - 1) / 2) * sp);
      g.add(a);
    }
  }
  return g;
}

function n2Molecule(ox: number, oy: number, oz: number): THREE.Group {
  const g = new THREE.Group();
  const n1 = makeSphere(0.3, 0x3b82f6);
  const n2 = makeSphere(0.3, 0x3b82f6);
  n1.position.set(ox - 0.3, oy, oz);
  n2.position.set(ox + 0.3, oy, oz);
  g.add(n1); g.add(n2);
  g.add(makeBond(V3(ox - 0.3, oy, oz), V3(ox + 0.3, oy, oz), 0x3b82f6, 0.07));
  return g;
}

function h2Molecule(ox: number, oy: number, oz: number): THREE.Group {
  const g = new THREE.Group();
  const h1 = makeSphere(0.22, 0xf4f4f5);
  const h2 = makeSphere(0.22, 0xf4f4f5);
  h1.position.set(ox - 0.3, oy, oz);
  h2.position.set(ox + 0.3, oy, oz);
  g.add(h1); g.add(h2);
  g.add(makeBond(V3(ox - 0.3, oy, oz), V3(ox + 0.3, oy, oz), 0x94a3b8, 0.06));
  return g;
}

function nh3Molecule(ox: number, oy: number, oz: number): THREE.Group {
  const g = new THREE.Group();
  const n = makeSphere(0.3, 0x3b82f6);
  n.position.set(ox, oy, oz);
  g.add(n);
  [[0.5, -0.4, 0.3], [-0.5, -0.4, 0.3], [0, -0.4, -0.5]].forEach(([dx, dy, dz]) => {
    const h = makeSphere(0.18, 0xf4f4f5);
    h.position.set(ox + dx, oy + dy, oz + dz);
    g.add(h);
    g.add(makeBond(V3(ox, oy, oz), V3(ox + dx, oy + dy, oz + dz), 0x94a3b8, 0.055));
  });
  return g;
}

function buildApproach(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildSurface(0xb45309));
  // N2 above surface
  g.add(n2Molecule(-2, 1.0, 0));
  // H2 above surface
  g.add(h2Molecule(2, 1.0, 0));
  // approach arrows
  makeArrow(V3(-2, 1.0, 0), V3(-2, -0.6, 0), 0x60a5fa, g);
  makeArrow(V3(2, 1.0, 0), V3(2, -0.6, 0), 0x60a5fa, g);
  const lbl = makeLabel("N₂ and H₂ approach Fe surface (Haber process)", "#a78bfa", 38, 640, 100);
  lbl.position.set(0, 2.4, 0);
  g.add(lbl);
  return g;
}

function buildAdsorbed(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildSurface(0xb45309));
  // N atoms adsorbed (bond broken)
  [-1.3, 0, 1.3].forEach((x) => {
    const n = makeSphere(0.3, 0x3b82f6);
    n.position.set(x, -0.9, -0.6);
    g.add(n);
    g.add(makeBond(V3(x, -0.9, -0.6), V3(x, -1.5, -0.6), 0x1e3a5f, 0.07));
  });
  // H atoms adsorbed
  [-1.3, 0, 1.3].forEach((x) => {
    const h = makeSphere(0.2, 0xf4f4f5);
    h.position.set(x, -0.9, 0.6);
    g.add(h);
    g.add(makeBond(V3(x, -0.9, 0.6), V3(x, -1.5, 0.6), 0x1e3a5f, 0.065));
  });
  const lbl = makeLabel("Bonds broken — atoms adsorbed on surface free valencies", "#fbbf24", 36, 700, 90);
  lbl.position.set(0, 0.8, 0);
  g.add(lbl);
  const note = makeLabel("Adsorption is exothermic; this energy activates bond breaking", "#94a3b8", 34, 700, 90);
  note.position.set(0, 0.1, 0);
  g.add(note);
  return g;
}

function buildProduct(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildSurface(0xb45309));
  // NH3 molecules desorbing
  g.add(nh3Molecule(-2.5, 0.5, 0));
  g.add(nh3Molecule(0, 0.5, 0));
  g.add(nh3Molecule(2.5, 0.5, 0));
  makeArrow(V3(-2.5, 0.8, 0), V3(-2.5, 2.0, 0), 0x86efac, g);
  makeArrow(V3(0, 0.8, 0), V3(0, 2.0, 0), 0x86efac, g);
  makeArrow(V3(2.5, 0.8, 0), V3(2.5, 2.0, 0), 0x86efac, g);
  const lbl = makeLabel("NH₃ leaves the surface — catalyst regenerated", "#86efac", 40, 600, 100);
  lbl.position.set(0, 2.8, 0);
  g.add(lbl);
  return g;
}

function buildV2O5Cycle(): THREE.Group {
  const g = new THREE.Group();
  // V2O5 (V5+)
  const v5 = makeSphere(0.5, 0xfbbf24);
  v5.position.set(-3.0, 0, 0);
  g.add(v5);
  const v5Lbl = makeLabel("V₂O₅  (V⁵⁺)", "#fbbf24", 44, 280, 100);
  v5Lbl.position.set(-3.0, 1.2, 0);
  g.add(v5Lbl);

  // arrow1: V5+ + SO2 -> V4+ + SO3
  makeArrow(V3(-1.8, 0, 0), V3(1.8, 0, 0), 0xef4444, g);
  const a1Lbl = makeLabel("+ SO₂  →  + SO₃", "#f87171", 38, 380, 90);
  a1Lbl.position.set(0, 0.7, 0);
  g.add(a1Lbl);
  const os1Lbl = makeLabel("V⁵⁺ → V⁴⁺", "#fbbf24", 36, 240, 90);
  os1Lbl.position.set(0, -0.6, 0);
  g.add(os1Lbl);

  // V2O4 (V4+)
  const v4 = makeSphere(0.5, 0xd97706);
  v4.position.set(3.0, 0, 0);
  g.add(v4);
  const v4Lbl = makeLabel("V₂O₄  (V⁴⁺)", "#d97706", 44, 280, 100);
  v4Lbl.position.set(3.0, 1.2, 0);
  g.add(v4Lbl);

  // arrow2: V4+ + O2 -> V5+ (curved downward)
  const pts2 = Array.from({ length: 20 }, (_, i) => {
    const t = i / 19;
    const x = -3 + 6 * t;
    const y = -1.5 - Math.sin(Math.PI * t) * 0.6;
    return V3(x, y, 0);
  });
  const geo2 = new THREE.BufferGeometry().setFromPoints(pts2);
  g.add(new THREE.Line(geo2, new THREE.LineBasicMaterial({ color: 0x60a5fa })));
  makeArrow(pts2[18], pts2[19], 0x60a5fa, g);
  const a2Lbl = makeLabel("+ ½O₂ → regenerated", "#60a5fa", 38, 460, 90);
  a2Lbl.position.set(0, -2.5, 0);
  g.add(a2Lbl);

  const title = makeLabel("V₂O₅ catalytic cycle (Contact Process: 2SO₂ + O₂ → 2SO₃)", "#a78bfa", 36, 760, 90);
  title.position.set(0, 2.4, 0);
  g.add(title);

  return g;
}

function buildEnergyProfile(): THREE.Group {
  const g = new THREE.Group();
  // Energy profile bars / line
  const pts = [
    V3(-4.5, -1.5, 0),
    V3(-3.0, -1.5, 0),
    V3(-1.5,  2.0, 0),  // uncatalysed Ea peak
    V3( 0.0,  0.0, 0),
    V3( 1.5,  0.0, 0),
    V3( 3.0, -1.0, 0),
    V3( 4.5, -1.0, 0),
  ];
  const uncat = new THREE.BufferGeometry().setFromPoints([pts[0], pts[1], pts[2], pts[5], pts[6]]);
  g.add(new THREE.Line(uncat, new THREE.LineBasicMaterial({ color: 0xef4444 })));

  // catalysed path with lower Ea
  const catPts = [
    V3(-4.5, -1.5, 0),
    V3(-3.0, -1.5, 0),
    V3(-1.5,  0.5, 0),  // lower Ea
    V3( 0.0, -0.5, 0),  // intermediate
    V3( 1.5,  0.6, 0),  // second Ea
    V3( 3.0, -1.0, 0),
    V3( 4.5, -1.0, 0),
  ];
  const cat = new THREE.BufferGeometry().setFromPoints(catPts);
  g.add(new THREE.Line(cat, new THREE.LineBasicMaterial({ color: 0x22d3ee })));

  // labels
  const uncatLbl = makeLabel("Without catalyst (high Ea)", "#ef4444", 36, 460, 90);
  uncatLbl.position.set(-1.5, 2.6, 0);
  g.add(uncatLbl);
  const catLbl = makeLabel("With catalyst (lower Ea, two steps)", "#22d3ee", 36, 540, 90);
  catLbl.position.set(-1.5, 1.2, 0);
  g.add(catLbl);

  const reactLbl = makeLabel("Reactants", "#94a3b8", 38, 280, 90);
  reactLbl.position.set(-4.5, -2.3, 0);
  g.add(reactLbl);
  const prodLbl = makeLabel("Products", "#94a3b8", 38, 240, 90);
  prodLbl.position.set(4.5, -2.1, 0);
  g.add(prodLbl);

  const eaLine = new THREE.BufferGeometry().setFromPoints([V3(-3.0, -1.5, 0), V3(-1.5, -1.5, 0), V3(-1.5, 2.0, 0)]);
  g.add(new THREE.Line(eaLine, new THREE.LineBasicMaterial({ color: 0xfbbf24 })));
  const eaLbl = makeLabel("Ea (uncatalysed)", "#fbbf24", 34, 360, 90);
  eaLbl.position.set(-0.8, 0.0, 0);
  g.add(eaLbl);

  return g;
}

function buildScene(mode: CatMode): THREE.Group {
  if (mode === "approach")       return buildApproach();
  if (mode === "adsorbed")       return buildAdsorbed();
  if (mode === "product")        return buildProduct();
  if (mode === "v2o5_cycle")     return buildV2O5Cycle();
  return buildEnergyProfile();
}

const LEGEND: LegendItem[] = [
  { color: "#b45309", label: "Fe surface (Haber)" },
  { color: "#fbbf24", label: "V₂O₅ (V⁵⁺) / Contact process" },
  { color: "#3b82f6", label: "N atom" },
  { color: "#f4f4f5", label: "H atom" },
  { color: "#ef4444", label: "Uncatalysed path" },
  { color: "#22d3ee", label: "Catalysed path" },
];

const FOOTER: Record<CatMode, React.ReactNode> = {
  approach: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-violet-300">Step 1 — Approach:</strong> N₂ and H₂ molecules move towards the iron surface. The transition metal has <em>free valencies</em> at the surface and <em>variable oxidation states</em>, both of which are essential for catalysis.</p>
    </div>
  ),
  adsorbed: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Step 2 — Adsorption:</strong> Molecules adsorb on the surface (exothermic). The energy released weakens the N≡N and H–H bonds. Atoms are now held as individual species on the surface, ready to combine.</p>
    </div>
  ),
  product: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-green-300">Step 3 — Desorption:</strong> N and H atoms combine to form NH₃, which then desorbs from the surface. The catalyst (Fe) is regenerated, unchanged, ready for the next cycle. Mo promoter increases the number of active sites.</p>
    </div>
  ),
  v2o5_cycle: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">V₂O₅ in the Contact Process:</strong> V⁵⁺ oxidises SO₂ to SO₃ and is itself reduced to V⁴⁺. Then O₂ reoxidises V⁴⁺ back to V⁵⁺. Net: 2SO₂ + O₂ → 2SO₃. The catalyst changes oxidation state (+5 ⇌ +4) in each cycle — this is <em>variable oxidation state</em> as the basis of catalysis.</p>
    </div>
  ),
  energy_profile: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">Energy profile:</strong> The catalyst provides an alternative reaction path with a lower activation energy Ea. For V₂O₅ there are two steps (two humps). Each step has a lower Ea than the single uncatalysed step, so the rate is much faster. The overall ΔH is unchanged.</p>
    </div>
  ),
};

export default function CatalystSurfaceAdsorption({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CatMode>("approach");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 2, 12),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Catalyst Surface Adsorption"
      formula="Fe (Haber) · V₂O₅ (Contact)"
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