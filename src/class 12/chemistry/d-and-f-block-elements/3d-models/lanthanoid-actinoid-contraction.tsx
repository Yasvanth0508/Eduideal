"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeLabel, makeBond, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type LanMode = "contraction" | "poor_shielding" | "zr_hf" | "comparison";
const MODES: { key: LanMode; label: string }[] = [
  { key: "contraction",    label: "Size Decrease" },
  { key: "poor_shielding", label: "Poor f Shielding" },
  { key: "zr_hf",         label: "Zr ≈ Hf (consequence)" },
  { key: "comparison",     label: "Ln vs An contraction" },
];

const LN_RADII = [103.2, 101, 99, 98.3, 97, 95.8, 94.7, 93.8, 92.3, 91.2, 90.1, 89, 88, 86.8, 86.1];
const LN_SYMS  = ["La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu"];
const AN_RADII = [112, 110, 108, 106, 104, 103, 101, 100, 98, 96, 95, 94, 93, 92, 91];
const AN_SYMS  = ["Ac", "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr"];

function buildContraction(isAn: boolean): THREE.Group {
  const g = new THREE.Group();
  const radii = isAn ? AN_RADII : LN_RADII;
  const syms  = isAn ? AN_SYMS  : LN_SYMS;
  const color = isAn ? 0xf59e0b : 0x818cf8;
  const refR = radii[0];
  const scale = 0.012;
  const sp = 1.3;
  const offset = -(radii.length - 1) * sp / 2;

  radii.forEach((r, i) => {
    const dispR = r * scale;
    const atom = makeSphere(dispR, color);
    atom.position.set(offset + i * sp, 0, 0);
    g.add(atom);
    const lbl = makeLabel(syms[i], "#e2e8f0", 28, 180, 70);
    lbl.position.set(offset + i * sp, -dispR - 0.5, 0);
    g.add(lbl);
    if (i > 0) {
      const shrink = (((refR - r) / refR) * 100).toFixed(1);
      if (i === radii.length - 1) {
        const sLbl = makeLabel(`Total: −${shrink}%`, isAn ? "#fbbf24" : "#a78bfa", 40, 280, 100);
        sLbl.position.set(offset + i * sp, dispR + 0.5, 0);
        g.add(sLbl);
      }
    }
  });

  const title = makeLabel(`${isAn ? "Actinoid" : "Lanthanoid"} Contraction`, color === 0xf59e0b ? "#fbbf24" : "#a78bfa", 44, 540, 110);
  title.position.set(0, 2.0, 0);
  g.add(title);

  return g;
}

function buildPoorShielding(): THREE.Group {
  const g = new THREE.Group();
  // cutaway atom: nucleus, inner shells, 4f lobes (distorted/sparse)
  const nucleus = makeSphere(0.3, 0xfbbf24);
  g.add(nucleus);

  // core shells
  for (let r = 0.5; r <= 1.2; r += 0.35) {
    const shell = makeSphere(r, 0x1e3a5f, true, 0.3);
    g.add(shell);
  }

  // 4f lobes — irregular, sparse, asymmetric
  const fColor = 0x818cf8;
  [
    [1.5, 0.7, 0], [1.5, -0.7, 0], [-1.5, 0.7, 0], [-1.5, -0.7, 0],
    [0, 1.5, 0.7], [0, 1.5, -0.7], [0, -1.5, 0.7],
  ].forEach(([x, y, z]) => {
    const lobe = makeSphere(0.3, fColor, true, 0.6);
    lobe.position.set(x, y, z);
    g.add(lobe);
  });

  // outer electron
  const outer = makeSphere(0.22, 0x60a5fa);
  outer.position.set(0, 2.5, 0);
  g.add(outer);
  const outerLbl = makeLabel("6s² (outer e⁻)", "#60a5fa", 40, 320, 100);
  outerLbl.position.set(0, 3.2, 0);
  g.add(outerLbl);

  // dashed line showing poor screening
  const dashMat = new THREE.LineDashedMaterial({ color: 0xf87171, dashSize: 0.1, gapSize: 0.08 });
  const dashGeo = new THREE.BufferGeometry().setFromPoints([V3(0, 0, 0), V3(0, 2.5, 0)]);
  const dl = new THREE.Line(dashGeo, dashMat);
  dl.computeLineDistances();
  g.add(dl);

  const title = makeLabel("4f lobes: distorted shape → poor shielding", "#818cf8", 40, 640, 100);
  title.position.set(0, -2.4, 0);
  g.add(title);
  const nLbl = makeLabel("Nucleus", "#fbbf24", 40, 220, 90);
  nLbl.position.set(0.8, 0, 0.3);
  g.add(nLbl);

  return g;
}

function buildZrHf(): THREE.Group {
  const g = new THREE.Group();

  // Zr
  const zr = makeSphere(0.72, 0x38bdf8);
  zr.position.set(-2.5, 0, 0);
  g.add(zr);
  const zrLbl = makeLabel("Zr  r = 160 pm  (4d)", "#38bdf8", 44, 360, 100);
  zrLbl.position.set(-2.5, -1.3, 0);
  g.add(zrLbl);

  // the 14 lanthanoid insert
  const lanColor = 0x818cf8;
  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14;
    const lAtom = makeSphere(0.14, lanColor, true, 0.7);
    lAtom.position.set(Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0.5);
    g.add(lAtom);
  }
  const insertLbl = makeLabel("14 lanthanoids between Zr and Hf", "#818cf8", 36, 540, 90);
  insertLbl.position.set(0, 1.8, 0);
  g.add(insertLbl);

  // Hf
  const hf = makeSphere(0.72, 0x7dd3fc);
  hf.position.set(2.5, 0, 0);
  g.add(hf);
  const hfLbl = makeLabel("Hf  r = 159 pm  (5d)", "#7dd3fc", 44, 360, 100);
  hfLbl.position.set(2.5, -1.3, 0);
  g.add(hfLbl);

  const eqLbl = makeLabel("Zr ≈ Hf  (1 pm difference!)", "#86efac", 48, 480, 110);
  eqLbl.position.set(0, -2.4, 0);
  g.add(eqLbl);

  return g;
}

function buildComparison(): THREE.Group {
  const g = new THREE.Group();
  const lnColor = 0x818cf8;
  const anColor = 0xf59e0b;
  const sp = 1.2;
  const off = -(LN_RADII.length - 1) * sp / 2;

  LN_RADII.forEach((r, i) => {
    const atom = makeSphere(r * 0.011, lnColor);
    atom.position.set(off + i * sp, 1.5, 0);
    g.add(atom);
  });
  AN_RADII.forEach((r, i) => {
    const atom = makeSphere(r * 0.011, anColor);
    atom.position.set(off + i * sp, -1.5, 0);
    g.add(atom);
  });

  const lnLbl = makeLabel("Lanthanoids (4f) — smaller contraction", "#818cf8", 38, 560, 100);
  lnLbl.position.set(0, 3.0, 0);
  g.add(lnLbl);
  const anLbl = makeLabel("Actinoids (5f) — greater contraction", "#fbbf24", 38, 540, 100);
  anLbl.position.set(0, -3.0, 0);
  g.add(anLbl);
  const reason = makeLabel("5f electrons shield even more poorly than 4f", "#94a3b8", 36, 620, 90);
  reason.position.set(0, 0, 0);
  g.add(reason);

  return g;
}

function buildScene(mode: LanMode): THREE.Group {
  if (mode === "contraction")    return buildContraction(false);
  if (mode === "poor_shielding") return buildPoorShielding();
  if (mode === "zr_hf")          return buildZrHf();
  return buildComparison();
}

const LEGEND: LegendItem[] = [
  { color: "#818cf8", label: "Lanthanoid (4f)" },
  { color: "#f59e0b", label: "Actinoid (5f)" },
  { color: "#fbbf24", label: "Nucleus" },
  { color: "#60a5fa", label: "Outer s electron" },
  { color: "#38bdf8", label: "Zr" },
  { color: "#7dd3fc", label: "Hf" },
];

const FOOTER: Record<LanMode, React.ReactNode> = {
  contraction: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-indigo-300">Lanthanoid contraction:</strong> From La to Lu the ionic radius (M³⁺) decreases steadily from about 103 pm to 86 pm. Each new 4f electron screens the extra proton poorly, so Zeff rises and the outer electrons are pulled in.</p>
    </div>
  ),
  poor_shielding: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-indigo-300">Why do f-electrons screen poorly?</strong> The 4f lobes are distorted and do not cover all solid angles. They sit deep inside the atom, so they intercept very little of the nuclear attraction on the outer 6s electrons. Result: each added 4f electron barely compensates for the added proton.</p>
    </div>
  ),
  zr_hf: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">Zr and Hf have almost identical radii</strong> (~160 pm and ~159 pm) even though Hf is in the next period. The 14 lanthanoids between them cause a contraction that exactly cancels the expected size increase on going down the group.</p>
      <p>This makes Zr and Hf chemically almost identical, making their separation in ores extremely difficult.</p>
    </div>
  ),
  comparison: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Actinoid contraction is greater</strong> than lanthanoid contraction because 5f electrons sit further out than 4f and have an even more distorted shape, so they shield the nucleus even less effectively.</p>
    </div>
  ),
};

export default function LanthanoidActinoidContraction({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<LanMode>("contraction");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 1, 14),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Lanthanoid and Actinoid Contraction"
      formula="4f / 5f poor shielding"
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