"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, makeArrow, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type FajanMode = "mno_ionic" | "mno2_amp" | "mn2o7_acidic" | "trend" | "oxide_reactions";
const MODES: { key: FajanMode; label: string }[] = [
  { key: "mno_ionic",    label: "MnO (+2, basic)" },
  { key: "mno2_amp",     label: "MnO₂ (+4, amphot.)" },
  { key: "mn2o7_acidic", label: "Mn₂O₇ (+7, acidic)" },
  { key: "trend",        label: "Trend  Basic→Acidic" },
  { key: "oxide_reactions", label: "Reactions" },
];

function ionicBond(metalColor: number, oColor: number, ox: number): THREE.Group {
  const g = new THREE.Group();
  const m = makeSphere(0.5, metalColor);
  m.position.set(ox - 0.9, 0, 0);
  const o = makeSphere(0.42, oColor);
  o.position.set(ox + 0.9, 0, 0);
  g.add(m); g.add(o);
  g.add(makeBond(V3(ox - 0.9, 0, 0), V3(ox + 0.9, 0, 0), 0x475569, 0.08));
  return g;
}

function covalentBond(metalColor: number, oColor: number, ox: number, nBonds: number): THREE.Group {
  const g = new THREE.Group();
  const m = makeSphere(0.44, metalColor);
  m.position.set(ox, 0, 0);
  g.add(m);
  const angles = Array.from({ length: nBonds }, (_, i) => (Math.PI * 2 * i) / nBonds);
  angles.forEach((a) => {
    const op = V3(ox + Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0);
    const o = makeSphere(0.33, oColor);
    o.position.copy(op);
    g.add(o);
    // partial double-bond for covalent
    const off = new THREE.Vector3().crossVectors(new THREE.Vector3(Math.cos(a), Math.sin(a), 0), V3(0, 0, 1)).multiplyScalar(0.07);
    g.add(makeBond(V3(ox, 0, 0).clone().add(off), op.clone().add(off), oColor, 0.045));
    g.add(makeBond(V3(ox, 0, 0).clone().sub(off), op.clone().sub(off), oColor, 0.045));
  });
  // electron cloud shared region
  angles.forEach((a) => {
    const mid = V3(ox + Math.cos(a) * 0.65, Math.sin(a) * 0.65, 0);
    const ec = makeSphere(0.18, oColor, true, 0.5);
    ec.position.copy(mid);
    g.add(ec);
  });
  return g;
}

function buildMnOBasic(): THREE.Group {
  const g = new THREE.Group();
  g.add(ionicBond(0xdb2777, 0xef4444, 0));
  const lbl = makeLabel("MnO  —  Mn²⁺O²⁻  ionic", "#e2e8f0", 44, 380, 100);
  lbl.position.set(0, 1.6, 0);
  g.add(lbl);
  const os = makeLabel("Mn: +2  |  Basic oxide", "#fbbf24", 40, 320, 100);
  os.position.set(0, 2.4, 0);
  g.add(os);
  const rxn = makeLabel("MnO + H₂SO₄ → MnSO₄ + H₂O", "#86efac", 36, 500, 90);
  rxn.position.set(0, -2.0, 0);
  g.add(rxn);
  const note = makeLabel("Dissolves in acid, NOT in base", "#94a3b8", 36, 400, 90);
  note.position.set(0, -2.8, 0);
  g.add(note);
  return g;
}

function buildMnO2Amphoteric(): THREE.Group {
  const g = new THREE.Group();
  g.add(covalentBond(0xdb2777, 0xfcd34d, 0, 2));
  const lbl = makeLabel("MnO₂  —  partly covalent", "#e2e8f0", 44, 380, 100);
  lbl.position.set(0, 2.0, 0);
  g.add(lbl);
  const os = makeLabel("Mn: +4  |  Amphoteric oxide", "#fbbf24", 40, 340, 100);
  os.position.set(0, 2.8, 0);
  g.add(os);
  const rxn1 = makeLabel("MnO₂ + H₂SO₄ → MnSO₄ + H₂O + ½O₂", "#86efac", 32, 580, 90);
  rxn1.position.set(0, -2.0, 0);
  g.add(rxn1);
  const rxn2 = makeLabel("MnO₂ + 2KOH → K₂MnO₃ + H₂O", "#60a5fa", 32, 480, 90);
  rxn2.position.set(0, -2.8, 0);
  g.add(rxn2);
  return g;
}

function buildMn2O7Acidic(): THREE.Group {
  const g = new THREE.Group();
  g.add(covalentBond(0xdb2777, 0xf87171, 0, 4));
  const lbl = makeLabel("Mn₂O₇  —  highly covalent", "#e2e8f0", 44, 400, 100);
  lbl.position.set(0, 2.2, 0);
  g.add(lbl);
  const os = makeLabel("Mn: +7  |  Acidic oxide (like SO₃)", "#fbbf24", 40, 400, 100);
  os.position.set(0, 3.0, 0);
  g.add(os);
  const rxn = makeLabel("Mn₂O₇ + H₂O → 2HMnO₄ (permanganic acid)", "#f87171", 34, 580, 90);
  rxn.position.set(0, -2.0, 0);
  g.add(rxn);
  const note = makeLabel("Dissolves in base, reacts with water → acid", "#94a3b8", 34, 540, 90);
  note.position.set(0, -2.8, 0);
  g.add(note);
  return g;
}

function buildTrend(): THREE.Group {
  const g = new THREE.Group();
  const oxides = [
    { name: "MnO", os: "+2", type: "Basic",       color: 0x2563eb, x: -4.5, nB: 1 },
    { name: "Mn₃O₄", os: "+8/3", type: "Basic",   color: 0x2563eb, x: -2.5, nB: 1 },
    { name: "Mn₂O₃", os: "+3", type: "Basic",     color: 0x2563eb, x: -0.5, nB: 1 },
    { name: "MnO₂", os: "+4", type: "Amphot.",    color: 0x7c3aed, x:  1.5, nB: 2 },
    { name: "Mn₂O₇", os: "+7", type: "Acidic",   color: 0xef4444, x:  3.5, nB: 4 },
  ];
  const typeColors: Record<string, number> = { Basic: 0x2563eb, "Amphot.": 0x7c3aed, Acidic: 0xef4444 };
  oxides.forEach((ox) => {
    const a = makeSphere(0.44, ox.color);
    a.position.set(ox.x, 0, 0);
    g.add(a);
    const nLbl = makeLabel(ox.name, "#e2e8f0", 36, 220, 90);
    nLbl.position.set(ox.x, 1.0, 0);
    g.add(nLbl);
    const osLbl = makeLabel(ox.os, "#fbbf24", 34, 140, 80);
    osLbl.position.set(ox.x, 1.7, 0);
    g.add(osLbl);
    const tLbl = makeLabel(ox.type, `#${typeColors[ox.type].toString(16).padStart(6, "0")}`, 34, 200, 80);
    tLbl.position.set(ox.x, -1.0, 0);
    g.add(tLbl);
  });

  const arrow = new THREE.ArrowHelper(V3(1, 0, 0), V3(-5.5, -2.0, 0), 10.5, 0x94a3b8, 0.3, 0.16);
  g.add(arrow);
  const tLbl = makeLabel("Increasing oxidation state  →  Basic → Amphoteric → Acidic", "#a78bfa", 36, 740, 90);
  tLbl.position.set(-0.5, -2.8, 0);
  g.add(tLbl);

  return g;
}

function buildOxideReactions(): THREE.Group {
  const g = new THREE.Group();
  const rows = [
    { label: "MnO (basic) + H₂SO₄",    result: "→ MnSO₄ + H₂O",   color: "#2563eb" },
    { label: "MnO (basic) + NaOH",     result: "→ no reaction",     color: "#64748b" },
    { label: "Cr₂O₃ (amphoteric) + H₂SO₄", result: "→ Cr₂(SO₄)₃ + H₂O", color: "#7c3aed" },
    { label: "Cr₂O₃ (amphoteric) + NaOH",  result: "→ NaCrO₂ + H₂O",   color: "#7c3aed" },
    { label: "V₂O₅ (acidic) + NaOH",   result: "→ NaVO₃ + H₂O",   color: "#ef4444" },
    { label: "Mn₂O₇ (acidic) + H₂O",   result: "→ 2HMnO₄",         color: "#ef4444" },
  ];
  rows.forEach((r, i) => {
    const lbl = makeLabel(`${r.label}  ${r.result}`, r.color, 30, 760, 80);
    lbl.position.set(0, 2.2 - i * 0.8, 0);
    g.add(lbl);
  });
  const title = makeLabel("Oxide reactions: summary", "#e2e8f0", 44, 480, 110);
  title.position.set(0, 3.1, 0);
  g.add(title);
  return g;
}

function buildInteractiveOxidationState(oxState: number): THREE.Group {
  const g = new THREE.Group();
  // t goes from 0 (+2, ionic) to 1 (+7, covalent)
  const t = Math.max(0, Math.min(1, (oxState - 2) / 5));

  // Mn cation shrinks as oxidation state rises; O anion polarises toward Mn
  const mnRadius = 0.54 - t * 0.16;
  const oRadius = 0.44 - t * 0.08;
  const separation = 1.9 - t * 0.65;

  const mn = makeSphere(mnRadius, 0xdb2777);
  mn.position.set(-separation / 2, 0, 0);
  g.add(mn);

  const oColor = t < 0.35 ? 0x2563eb : t < 0.7 ? 0x7c3aed : 0xef4444;
  const o = makeSphere(oRadius, oColor);
  o.position.set(separation / 2, 0, 0);
  g.add(o);

  // Electron cloud: shifts from O toward the shared region between Mn and O
  const cloudX = separation / 2 - t * (separation * 0.5);
  const cloud = makeSphere(0.42 + t * 0.1, oColor, true, 0.25 + t * 0.25);
  cloud.scale.set(1.0 + t * 0.85, 1.0 - t * 0.15, 1.0 - t * 0.15);
  cloud.position.set(cloudX, 0, 0);
  g.add(cloud);

  if (t < 0.35) {
    g.add(makeBond(V3(-separation / 2, 0, 0), V3(separation / 2, 0, 0), 0x475569, 0.06));
  } else {
    const off = V3(0, 0.08, 0);
    g.add(makeBond(V3(-separation / 2, 0, 0).add(off), V3(separation / 2, 0, 0).add(off), oColor, 0.05));
    g.add(makeBond(V3(-separation / 2, 0, 0).sub(off), V3(separation / 2, 0, 0).sub(off), oColor, 0.05));
  }

  const info =
    oxState <= 3
      ? { formula: oxState === 2 ? "MnO" : "Mn₂O₃", nature: "Basic oxide (ionic)", rxn: "Reacts with acid: MnO + H₂SO₄ → MnSO₄ + H₂O", color: "#60a5fa" }
      : oxState <= 5
        ? { formula: "MnO₂", nature: "Amphoteric oxide (partly covalent)", rxn: "Reacts with both acid & base (e.g. KOH → K₂MnO₃)", color: "#a78bfa" }
        : { formula: "Mn₂O₇", nature: "Acidic oxide (covalent, shared cloud)", rxn: "Reacts with base / water: Mn₂O₇ + H₂O → 2HMnO₄", color: "#f87171" };

  const title = makeLabel(`Mn(+${oxState})  ·  ${info.formula}  —  ${info.nature}`, info.color, 38, 660, 100);
  title.position.set(0, 2.1, 0);
  g.add(title);

  const rxnLbl = makeLabel(info.rxn, "#e2e8f0", 30, 740, 90);
  rxnLbl.position.set(0, -1.9, 0);
  g.add(rxnLbl);

  return g;
}

function buildScene(mode: FajanMode, oxState: number | null): THREE.Group {
  if (oxState !== null) return buildInteractiveOxidationState(oxState);
  if (mode === "mno_ionic") return buildMnOBasic();
  if (mode === "mno2_amp") return buildMnO2Amphoteric();
  if (mode === "mn2o7_acidic") return buildMn2O7Acidic();
  if (mode === "trend") return buildTrend();
  return buildOxideReactions();
}

const LEGEND: LegendItem[] = [
  { color: "#db2777", label: "Mn cation" },
  { color: "#2563eb", label: "Basic / ionic oxide" },
  { color: "#7c3aed", label: "Amphoteric oxide" },
  { color: "#ef4444", label: "Acidic / covalent oxide" },
];

const FOOTER: Record<FajanMode, React.ReactNode> = {
  mno_ionic: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">MnO (+2, Basic):</strong> Low positive charge gives low polarising power, so the bond is predominantly ionic (<span className="font-mono">Mn²⁺ O²⁻</span>). Basic oxides dissolve in acids to form salts, not in bases.</p>
    </div>
  ),
  mno2_amp: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-violet-300">MnO₂ (+4, Amphoteric):</strong> Higher charge pulls the oxide electron cloud inward (Fajan&apos;s rule), giving partly covalent character. Amphoteric oxides react with both acids and bases.</p>
    </div>
  ),
  mn2o7_acidic: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-rose-300">Mn₂O₇ (+7, Acidic):</strong> Very high charge density strongly polarises <span className="font-mono">O²⁻</span>, producing a shared covalent electron cloud. Dissolves in water/base to form permanganic acid (<span className="font-mono">HMnO₄</span>).</p>
    </div>
  ),
  trend: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Oxidation-state trend:</strong> As oxidation state rises from +2 to +7, ionic character decreases and covalent character increases—shifting the oxide from basic → amphoteric → acidic.</p>
    </div>
  ),
  oxide_reactions: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-emerald-300">Acid–base reactions:</strong> Low-state oxides (<span className="font-mono">MnO, CrO, V₂O₃</span>) react with acids; middle oxides (<span className="font-mono">MnO₂, Cr₂O₃</span>) react with both; high-state oxides (<span className="font-mono">Mn₂O₇, CrO₃, V₂O₅</span>) react with bases.</p>
    </div>
  ),
};

export default function FajanPolarisationOxideAcidity({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<FajanMode>("mno_ionic");
  const [oxSlider, setOxSlider] = useState<number | null>(null);
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode, oxSlider), [mode, oxSlider]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 1.5, 11),
    showGrid: true,
  });

  useEffect(() => {
    rebuildMolecule(() => buildScene(mode, oxSlider));
  }, [mode, oxSlider, rebuildMolecule]);

  const handleModeChange = (nextMode: FajanMode) => {
    setOxSlider(null);
    setMode(nextMode);
  };

  return (
    <ModelShell
      title="Fajan's Polarisation & Oxide Acidity"
      formula="MnO (+2) → MnO₂ (+4) → Mn₂O₇ (+7)"
      modes={MODES}
      mode={mode}
      onModeChange={handleModeChange}
      rotating={rotating}
      onRotatingChange={setRotating}
      mountRef={mountRef}
      wrapperRef={wrapperRef}
      onZoomIn={zoomIn}
      onZoomOut={zoomOut}
      onResetView={resetView}
      legend={LEGEND}
      preview={preview}
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-700/70 bg-slate-800/60 px-3 py-2 text-xs text-slate-200">
          <label htmlFor="fajan-ox-slider" className="font-medium text-amber-300">
            Oxidation state slider: {oxSlider !== null ? `+${oxSlider}` : "Preset mode"}
          </label>
          <input
            id="fajan-ox-slider"
            type="range"
            min={2}
            max={7}
            step={1}
            value={oxSlider ?? (mode === "mno_ionic" ? 2 : mode === "mno2_amp" ? 4 : 7)}
            onChange={(e) => setOxSlider(Number(e.target.value))}
            className="h-1.5 w-40 cursor-pointer accent-amber-400"
          />
          <span className="text-slate-400">
            {oxSlider === null
              ? "Drag to inspect +2 → +7 cloud shift"
              : oxSlider <= 3
                ? "Basic (ionic)"
                : oxSlider <= 5
                  ? "Amphoteric (partly covalent)"
                  : "Acidic (covalent)"}
          </span>
        </div>
        {FOOTER[mode]}
      </div>
    </ModelShell>
  );
}
