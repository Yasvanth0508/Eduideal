"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type HydMode = "cu1" | "cu2" | "comparison" | "disproportionation";
const MODES: { key: HydMode; label: string }[] = [
  { key: "cu1",              label: "Cu⁺ (d¹⁰)" },
  { key: "cu2",              label: "Cu²⁺ (d⁹)" },
  { key: "comparison",       label: "Side-by-Side" },
  { key: "disproportionation", label: "2Cu⁺ → Cu²⁺ + Cu" },
];

function waterMolecule(pos: THREE.Vector3, angle: number, group: THREE.Group) {
  const q = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), angle);
  const oPos = pos.clone();
  const h1 = V3(0.5, -0.4, 0).applyQuaternion(q).add(oPos);
  const h2 = V3(-0.5, -0.4, 0).applyQuaternion(q).add(oPos);
  const o = makeSphere(0.22, 0xef4444);
  o.position.copy(oPos);
  group.add(o);
  [h1, h2].forEach((h) => {
    const hm = makeSphere(0.14, 0xf4f4f5);
    hm.position.copy(h);
    group.add(hm);
    group.add(makeBond(oPos, h, 0x94a3b8, 0.045));
  });
}

function buildIonScene(charge: 1 | 2, offset: number): THREE.Group {
  const g = new THREE.Group();
  const o = V3(offset, 0, 0);
  const metalColor = charge === 1 ? 0x92400e : 0xd97706;
  const metalR = charge === 1 ? 0.52 : 0.46;
  const metal = makeSphere(metalR, metalColor);
  metal.position.copy(o);
  g.add(metal);

  const lbl = makeLabel(`Cu${charge === 1 ? "⁺" : "²⁺"}  d${charge === 1 ? "10" : "9"}`, charge === 1 ? "#fde68a" : "#fb923c", 48, 300, 110);
  lbl.position.set(offset, metalR + 1.3, 0);
  g.add(lbl);

  // water molecules
  const nWater = charge === 1 ? 2 : 6;
  const radius = charge === 1 ? 1.6 : 1.3;
  Array.from({ length: nWater }).forEach((_, i) => {
    const a = (Math.PI * 2 * i) / nWater;
    const wx = offset + Math.cos(a) * radius;
    const wy = Math.sin(a) * radius;
    const wPos = V3(wx, wy, 0);
    waterMolecule(wPos, a + Math.PI, g);
    // dashed line to show attraction
    const dashMat = new THREE.LineDashedMaterial({ color: charge === 2 ? 0xfb923c : 0x94a3b8, dashSize: 0.08, gapSize: 0.06 });
    const dashGeo = new THREE.BufferGeometry().setFromPoints([o, wPos]);
    const line = new THREE.Line(dashGeo, dashMat);
    line.computeLineDistances();
    g.add(line);
  });

  // hydration energy label
  const hydLabel = makeLabel(
    charge === 2 ? "ΔhydH = −2121 kJ/mol" : "ΔhydH = −593 kJ/mol",
    charge === 2 ? "#fb923c" : "#94a3b8",
    38, 380, 100,
  );
  hydLabel.position.set(offset, -metalR - 1.5, 0);
  g.add(hydLabel);

  return g;
}

function buildComparison(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildIonScene(1, -3.5));
  g.add(buildIonScene(2,  3.5));
  const vs = makeLabel("vs", "#94a3b8", 54, 120, 100);
  vs.position.set(0, 0, 0);
  g.add(vs);
  const note = makeLabel("Higher charge density → more water → more stable", "#86efac", 36, 640, 100);
  note.position.set(0, -3.4, 0);
  g.add(note);
  return g;
}

function buildDisproportionation(): THREE.Group {
  const g = new THREE.Group();

  // 2 Cu+ on the left
  [-1.2, 1.2].forEach((x) => {
    const cu = makeSphere(0.44, 0x92400e);
    cu.position.set(x - 4.5, 0, 0);
    g.add(cu);
  });
  const lbl2cu = makeLabel("2 Cu⁺", "#fde68a", 48, 220, 100);
  lbl2cu.position.set(-4.5, -1.2, 0);
  g.add(lbl2cu);

  // arrow
  const arrowDir = V3(1, 0, 0);
  g.add(new THREE.ArrowHelper(arrowDir, V3(-2.0, 0, 0), 2.0, 0x86efac, 0.3, 0.18));
  const eTex = makeLabel("ΔE = +0.36 V (spontaneous)", "#86efac", 36, 500, 100);
  eTex.position.set(0, 0.7, 0);
  g.add(eTex);

  // products
  const cu2 = makeSphere(0.46, 0xd97706);
  cu2.position.set(2.0, 0.6, 0);
  g.add(cu2);
  const cu2Lbl = makeLabel("Cu²⁺", "#fb923c", 46, 200, 100);
  cu2Lbl.position.set(2.0, 1.4, 0);
  g.add(cu2Lbl);

  const cuMetal = makeSphere(0.5, 0xb45309);
  cuMetal.position.set(3.5, -0.5, 0);
  g.add(cuMetal);
  const cuMetalLbl = makeLabel("Cu(s)", "#d97706", 46, 200, 100);
  cuMetalLbl.position.set(3.5, -1.4, 0);
  g.add(cuMetalLbl);

  const plus = makeLabel("+", "#e2e8f0", 52, 100, 100);
  plus.position.set(2.9, 0.1, 0);
  g.add(plus);

  // E0 labels
  const e1 = makeLabel("E°(Cu⁺/Cu)   = +0.52 V", "#22d3ee", 36, 420, 100);
  e1.position.set(0, -1.6, 0);
  g.add(e1);
  const e2 = makeLabel("E°(Cu²⁺/Cu⁺) = +0.16 V", "#f87171", 36, 420, 100);
  e2.position.set(0, -2.4, 0);
  g.add(e2);

  return g;
}

function buildScene(mode: HydMode): THREE.Group {
  if (mode === "cu1")     return buildIonScene(1,  0);
  if (mode === "cu2")     return buildIonScene(2,  0);
  if (mode === "comparison") return buildComparison();
  return buildDisproportionation();
}

const LEGEND: LegendItem[] = [
  { color: "#92400e", label: "Cu⁺ (d¹⁰)" },
  { color: "#d97706", label: "Cu²⁺ (d⁹)" },
  { color: "#ef4444", label: "O of water" },
  { color: "#f4f4f5", label: "H of water" },
  { color: "#86efac", label: "Spontaneous direction" },
];

const FOOTER: Record<HydMode, React.ReactNode> = {
  cu1: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-200">Cu⁺ (d¹⁰):</strong> Large, low charge density. Only a few water molecules are attracted weakly. Hydration enthalpy ≈ −593 kJ/mol.</p>
      <p>In aqueous solution this is not enough to stabilise the ion — it undergoes disproportionation.</p>
    </div>
  ),
  cu2: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-orange-300">Cu²⁺ (d⁹):</strong> Smaller, higher charge density. Six water molecules bind tightly in an octahedral arrangement. Hydration enthalpy ≈ −2121 kJ/mol.</p>
      <p>The huge gain in hydration enthalpy more than compensates for the extra ionisation energy needed to form Cu²⁺, which is why Cu²⁺ is the stable aqueous form.</p>
    </div>
  ),
  comparison: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-green-300">Key comparison:</strong> The hydration enthalpy of Cu²⁺ (−2121) is about 3.6× that of Cu⁺ (−593). Although Cu → Cu²⁺ costs more ionisation energy, the hydration gain wins, so Cu²⁺ is thermodynamically favoured in water.</p>
    </div>
  ),
  disproportionation: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-green-300">2Cu⁺(aq) → Cu²⁺(aq) + Cu(s):</strong> E°cell = 0.52 − 0.16 = +0.36 V, so the reaction is spontaneous. ΔG° is negative.</p>
      <p>This is why Cu⁺ <strong>cannot exist in aqueous solution</strong> — it immediately converts to Cu²⁺ and copper metal.</p>
    </div>
  ),
};

export default function HydrationShellModel({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<HydMode>("comparison");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 0, 11),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Hydration Shell and Cu⁺ Instability"
      formula="Cu⁺ vs Cu²⁺ in water"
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