"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem, CPK_METAL,
} from "./model-ui";

type CFMode = "octahedral" | "d_orbitals" | "split" | "electron_jump";
const MODES: { key: CFMode; label: string }[] = [
  { key: "octahedral",    label: "Octahedral Complex" },
  { key: "d_orbitals",    label: "d-Orbital Lobes" },
  { key: "split",         label: "Crystal Field Split" },
  { key: "electron_jump", label: "Electron Jump (colour)" },
];

const LIGAND_COLORS: Record<string, { color: number; label: string }> = {
  water:   { color: 0x3b82f6, label: "H₂O (weak field)" },
  ammonia: { color: 0x22d3ee, label: "NH₃ (medium)" },
  cn:      { color: 0xf59e0b, label: "CN⁻ (strong field)" },
};

type Ligand = "water" | "ammonia" | "cn";
const LIGANDS: { key: Ligand; label: string }[] = [
  { key: "water",   label: "H₂O" },
  { key: "ammonia", label: "NH₃" },
  { key: "cn",      label: "CN⁻" },
];

const DELTA_O: Record<Ligand, number> = { water: 1.0, ammonia: 1.4, cn: 2.1 };
const ABSORBED_COLOR: Record<Ligand, string> = {
  water:   "#f97316",
  ammonia:  "#a3e635",
  cn:       "#a78bfa",
};
const OBSERVED_COLOR: Record<Ligand, string> = {
  water:   "#3b82f6",
  ammonia:  "#c026d3",
  cn:       "#f59e0b",
};

const D_ELECTRONS: Record<string, number> = {
  "Ti³⁺": 1, "V³⁺": 2, "Cr³⁺": 3, "Mn²⁺": 5, "Fe³⁺": 5,
  "Fe²⁺": 6, "Co²⁺": 7, "Ni²⁺": 8, "Cu²⁺": 9, "Zn²⁺": 10,
};
type IonKey = keyof typeof D_ELECTRONS;
const ION_KEYS = Object.keys(D_ELECTRONS) as IonKey[];

const OCTAHEDRAL_POS = [
  V3( 2.2,  0, 0), V3(-2.2,  0, 0),
  V3( 0,  2.2, 0), V3( 0, -2.2, 0),
  V3( 0,  0,  2.2), V3( 0,  0, -2.2),
];

function unpaired(d: number): number { return d <= 5 ? d : 10 - d; }

function buildOctahedral(ligandColor: number, ligandLabel: string): THREE.Group {
  const g = new THREE.Group();
  const metal = makeSphere(0.55, 0xd97706);
  g.add(metal);
  OCTAHEDRAL_POS.forEach((p) => {
    const lig = makeSphere(0.32, ligandColor);
    lig.position.copy(p);
    g.add(lig);
    g.add(makeBond(V3(0, 0, 0), p, 0x475569, 0.075));
  });
  const lbl = makeLabel(`[M(${ligandLabel})₆]ⁿ⁺`, "#e2e8f0", 44, 360, 110);
  lbl.position.set(0, -3.0, 0);
  g.add(lbl);
  return g;
}

function buildDOrbitals(): THREE.Group {
  const g = new THREE.Group();
  // eg lobes pointing along axes (highlight repulsion)
  const egColor = 0xec4899;
  const t2gColor = 0x22d3ee;
  const makeLobeM = (rx: number, ry: number, rz: number, px: number, py: number, pz: number, col: number) => {
    const geo = new THREE.SphereGeometry(1, 20, 16);
    geo.scale(rx, ry, rz);
    const mat = new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.65, roughness: 0.3, depthWrite: false });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(px, py, pz);
    return m;
  };
  // t2g set
  [-1, 1].forEach((s1) => [-1, 1].forEach((s2) => {
    g.add(makeLobeM(0.75, 0.75, 0.3, s1 * 0.9, s2 * 0.9, 0, t2gColor));
    g.add(makeLobeM(0.3,  0.75, 0.75, 0, s1 * 0.9, s2 * 0.9, t2gColor));
    g.add(makeLobeM(0.75, 0.3,  0.75, s1 * 0.9, 0, s2 * 0.9, t2gColor));
  }));
  // eg set
  [-1, 1].forEach((s) => {
    g.add(makeLobeM(1.1, 0.4, 0.4, s * 1.15, 0, 0, egColor));
    g.add(makeLobeM(0.4, 1.1, 0.4, 0, s * 1.15, 0, egColor));
  });
  // ligands (ghost)
  OCTAHEDRAL_POS.forEach((p) => {
    const lig = makeSphere(0.22, 0x3b82f6, true, 0.5);
    lig.position.copy(p);
    g.add(lig);
  });
  const t2gLbl = makeLabel("t₂g (lower)", "#22d3ee", 42, 300, 100);
  t2gLbl.position.set(-2.4, -2.8, 0);
  g.add(t2gLbl);
  const egLbl = makeLabel("eɡ (higher, points at ligands)", "#ec4899", 36, 500, 100);
  egLbl.position.set(0.5, -3.4, 0);
  g.add(egLbl);
  return g;
}

function buildSplit(ligand: Ligand, ionKey: IonKey): THREE.Group {
  const g = new THREE.Group();
  const delta = DELTA_O[ligand];
  const d = D_ELECTRONS[ionKey];
  const n = unpaired(d);

  // energy level bars
  const barW = 1.4; const barH = 0.08;
  const t2gY = -1.0 * delta;
  const egY  =  1.5 * delta;

  const barGeo = new THREE.BoxGeometry(barW, barH, 0.12);
  const egMat  = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.3 });
  const t2gMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.3 });

  [-0.8, 0, 0.8].forEach((x) => {
    const bar = new THREE.Mesh(barGeo, t2gMat);
    bar.position.set(x, t2gY, 0);
    g.add(bar);
  });
  [-0.5, 0.5].forEach((x) => {
    const bar = new THREE.Mesh(barGeo, egMat);
    bar.position.set(x, egY, 0);
    g.add(bar);
  });

  // delta_o brace
  const braceMat = new THREE.LineBasicMaterial({ color: 0xfbbf24 });
  const pts = [V3(1.6, t2gY, 0), V3(1.8, t2gY, 0), V3(1.8, egY, 0), V3(1.6, egY, 0)];
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), braceMat));
  const dLbl = makeLabel(`Δo = ${delta.toFixed(1)}×`, "#fbbf24", 44, 240, 100);
  dLbl.position.set(2.5, (t2gY + egY) / 2, 0);
  g.add(dLbl);

  // electrons
  const t2gPos = [[-0.8, t2gY], [0, t2gY], [0.8, t2gY]];
  const egPos  = [[-0.5, egY], [0.5, egY]];
  const fillT = Math.min(d, 3);
  const fillE = d <= 5 ? Math.max(0, d - 3) : Math.min(2, d - 3);
  const pairT = d > 5 ? Math.min(d - 5, 3) : 0;
  const pairE = d > 5 ? Math.max(0, d - 8) : 0;

  t2gPos.slice(0, fillT).forEach(([x, y]) => {
    const e = makeSphere(0.17, 0xf43f5e);
    e.position.set((x as number) - 0.1, y as number, 0.3);
    g.add(e);
  });
  t2gPos.slice(0, pairT).forEach(([x, y]) => {
    const e = makeSphere(0.17, 0x60a5fa);
    e.position.set((x as number) + 0.1, y as number, 0.3);
    g.add(e);
  });
  egPos.slice(0, fillE).forEach(([x, y]) => {
    const e = makeSphere(0.17, 0xf43f5e);
    e.position.set((x as number) - 0.1, y as number, 0.3);
    g.add(e);
  });
  egPos.slice(0, pairE).forEach(([x, y]) => {
    const e = makeSphere(0.17, 0x60a5fa);
    e.position.set((x as number) + 0.1, y as number, 0.3);
    g.add(e);
  });

  const mu = Math.sqrt(n * (n + 2));
  const infoTex = `${ionKey}  d${d}  |  ${n} unpaired  |  μ = ${mu.toFixed(2)} BM`;
  const infoLbl = makeLabel(infoTex, "#a78bfa", 38, 580, 100);
  infoLbl.position.set(0, t2gY - 1.6, 0);
  g.add(infoLbl);

  const t2gL = makeLabel("t₂g", "#22d3ee", 40, 180, 90);
  t2gL.position.set(-2.0, t2gY, 0);
  g.add(t2gL);
  const egL = makeLabel("eɡ", "#ec4899", 40, 140, 90);
  egL.position.set(-1.6, egY, 0);
  g.add(egL);

  return g;
}

function buildElectronJump(ligand: Ligand): THREE.Group {
  const g = new THREE.Group();
  const delta = DELTA_O[ligand];
  const t2gY = -1.0 * delta;
  const egY  =  1.5 * delta;
  const barGeo = new THREE.BoxGeometry(1.4, 0.08, 0.12);

  [-0.8, 0, 0.8].forEach((x) => {
    const bar = new THREE.Mesh(barGeo, new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.3 }));
    bar.position.set(x, t2gY, 0);
    g.add(bar);
  });
  [-0.5, 0.5].forEach((x) => {
    const bar = new THREE.Mesh(barGeo, new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.3 }));
    bar.position.set(x, egY, 0);
    g.add(bar);
  });

  // one electron in t2g
  const e1 = makeSphere(0.22, 0xf43f5e);
  e1.position.set(-0.8, t2gY, 0.4);
  g.add(e1);

  // arrow of jump
  const arrowDir = new THREE.Vector3(0.3, egY - t2gY, 0).normalize();
  g.add(new THREE.ArrowHelper(arrowDir, V3(-0.8, t2gY + 0.3, 0), (egY - t2gY) * 0.85, 0xfbbf24, 0.3, 0.16));

  // absorbed photon colour swatch
  const col = new THREE.Color(ABSORBED_COLOR[ligand]);
  const swatchGeo = new THREE.PlaneGeometry(1.2, 0.5);
  const swatchMat = new THREE.MeshBasicMaterial({ color: col.getHex(), transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const swatch = new THREE.Mesh(swatchGeo, swatchMat);
  swatch.position.set(-3.0, (t2gY + egY) / 2, 0);
  g.add(swatch);
  const absLbl = makeLabel(`Absorbs: ${ABSORBED_COLOR[ligand]}`, "#e2e8f0", 36, 380, 100);
  absLbl.position.set(-3.0, (t2gY + egY) / 2 - 0.7, 0);
  g.add(absLbl);

  const col2 = new THREE.Color(OBSERVED_COLOR[ligand]);
  const swatch2Geo = new THREE.PlaneGeometry(1.2, 0.5);
  const swatch2Mat = new THREE.MeshBasicMaterial({ color: col2.getHex(), transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const swatch2 = new THREE.Mesh(swatch2Geo, swatch2Mat);
  swatch2.position.set(3.0, (t2gY + egY) / 2, 0);
  g.add(swatch2);
  const obsLbl = makeLabel(`Observed: ${OBSERVED_COLOR[ligand]}`, "#e2e8f0", 36, 420, 100);
  obsLbl.position.set(3.0, (t2gY + egY) / 2 - 0.7, 0);
  g.add(obsLbl);

  const dLbl = makeLabel(`Δo (${ligand}): ${delta.toFixed(1)}×`, "#fbbf24", 42, 280, 100);
  dLbl.position.set(1.8, (t2gY + egY) / 2, 0);
  g.add(dLbl);

  return g;
}

function build(mode: CFMode, ligand: Ligand, ionKey: IonKey): THREE.Group {
  const lc = LIGAND_COLORS[ligand];
  if (mode === "octahedral")    return buildOctahedral(lc.color, ligand === "cn" ? "CN" : ligand === "ammonia" ? "NH₃" : "H₂O");
  if (mode === "d_orbitals")    return buildDOrbitals();
  if (mode === "split")         return buildSplit(ligand, ionKey);
  return buildElectronJump(ligand);
}

const LEGEND: LegendItem[] = [
  { color: "#d97706", label: "Metal ion" },
  { color: "#3b82f6", label: "Ligand (H₂O)" },
  { color: "#22d3ee", label: "t₂g orbitals (lower E)" },
  { color: "#ec4899", label: "eg orbitals (higher E)" },
  { color: "#f43f5e", label: "Spin-up e⁻" },
  { color: "#60a5fa", label: "Spin-down e⁻" },
];

export default function CrystalFieldSplittingStudio({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CFMode>("octahedral");
  const [rotating, setRotating] = useState(true);
  const [ligand, setLigand] = useState<Ligand>("water");
  const [ion, setIon] = useState<IonKey>("Ti³⁺");

  const buildFn = useCallback(() => build(mode, ligand, ion), [mode, ligand, ion]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, buildFn, rotating, {
    cameraPosition: V3(0, 1, 11),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => build(mode, ligand, ion)); }, [mode, ligand, ion, rebuildMolecule]);

  const footer = (
    <div className="space-y-2 leading-relaxed text-slate-300">
      <div className="flex flex-wrap gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Ligand:</span>
        {LIGANDS.map(({ key, label }) => (
          <button
            key={key} type="button" onClick={() => setLigand(key)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
              ligand === key ? "bg-cyan-700 text-white" : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >{label}</button>
        ))}
        <span className="ml-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Ion:</span>
        {ION_KEYS.map((k) => (
          <button
            key={k} type="button" onClick={() => setIon(k)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
              ion === k ? "bg-purple-700 text-white" : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >{k}</button>
        ))}
      </div>
      {mode === "octahedral" && <p><strong className="text-cyan-300">Octahedral complex</strong> — six ligands occupy the ±x, ±y and ±z positions. The metal is at the centre. Ligands pointing directly at the eg lobes destabilise those orbitals.</p>}
      {mode === "d_orbitals" && <p><strong className="text-pink-300">eg lobes (pink)</strong> point directly at the ligands → they are repelled and go up in energy. <strong className="text-cyan-300">t₂g lobes (cyan)</strong> point between ligands → they are stabilised.</p>}
      {mode === "split" && <p><strong className="text-amber-300">Crystal field splitting Δo</strong> — the energy gap between t₂g and eg levels. It depends on the ligand strength (see CN⁻ vs H₂O) and determines how many unpaired electrons remain and hence the magnetic moment.</p>}
      {mode === "electron_jump" && <p><strong className="text-amber-300">d–d transition</strong> — an electron absorbs a photon of energy exactly equal to Δo and jumps from t₂g to eg. The colour we see is the complementary of the absorbed light. Stronger ligands → larger Δo → shorter wavelength absorbed.</p>}
    </div>
  );

  return (
    <ModelShell
      title="Crystal Field Splitting Studio"
      formula="[M(L)₆]ⁿ⁺ octahedral"
      modes={MODES} mode={mode} onModeChange={setMode}
      rotating={rotating} onRotatingChange={setRotating}
      mountRef={mountRef} wrapperRef={wrapperRef}
      onZoomIn={zoomIn} onZoomOut={zoomOut} onResetView={resetView}
      legend={LEGEND} preview={preview}
    >
      {footer}
    </ModelShell>
  );
}