"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type FillMode = "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "d9" | "d10";
const MODES: { key: FillMode; label: string }[] = [
  { key: "d1",  label: "d¹" },
  { key: "d2",  label: "d²" },
  { key: "d3",  label: "d³" },
  { key: "d4",  label: "d⁴" },
  { key: "d5",  label: "d⁵ ★" },
  { key: "d6",  label: "d⁶" },
  { key: "d7",  label: "d⁷" },
  { key: "d8",  label: "d⁸" },
  { key: "d9",  label: "d⁹" },
  { key: "d10", label: "d¹⁰ ★" },
];

const ORBS = ["dxy", "dyz", "dxz", "dx²–y²", "dz²"];
const ORBS_ANGLE = Array.from({ length: 5 }, (_, i) => (Math.PI * 2 * i) / 5);
const ORB_RADIUS = 2.4;
const ELECTRON_COLORS = [0xf43f5e, 0x60a5fa];

function buildFillScene(dCount: number): THREE.Group {
  const g = new THREE.Group();
  const isSpecial = dCount === 5 || dCount === 10;

  // five orbital "boxes" arranged in a pentagon
  ORBS_ANGLE.forEach((angle, i) => {
    const x = Math.cos(angle) * ORB_RADIUS;
    const y = Math.sin(angle) * ORB_RADIUS;

    // orbital ring
    const ringGeo = new THREE.TorusGeometry(0.55, 0.045, 10, 48);
    const ringMat = new THREE.MeshStandardMaterial({
      color: isSpecial ? 0xfbbf24 : 0x475569,
      roughness: 0.3,
      metalness: 0.1,
      emissive: isSpecial ? 0x92400e : 0x000000,
      emissiveIntensity: isSpecial ? 0.4 : 0,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(x, y, 0);
    ring.lookAt(0, 0, 10);
    g.add(ring);

    // orbital label
    const lbl = makeLabel(ORBS[i], isSpecial ? "#fde68a" : "#94a3b8", 36, 240, 90);
    lbl.position.set(x * 1.52, y * 1.52, 0);
    g.add(lbl);

    // spin-up electron
    if (i < dCount) {
      const e = makeSphere(0.22, ELECTRON_COLORS[0]);
      e.position.set(x - 0.17, y, 0.3);
      g.add(e);
    }
    // spin-down electron
    if (dCount > 5 && i < dCount - 5) {
      const e = makeSphere(0.22, ELECTRON_COLORS[1]);
      e.position.set(x + 0.17, y, 0.3);
      g.add(e);
    }
  });

  // combined cloud sphere — large and transparent, full at d5/d10
  const cloudOpacity = dCount === 5 || dCount === 10 ? 0.18 : 0.06 + (dCount / 10) * 0.08;
  const cloud = makeSphere(2.0, isSpecial ? 0xfbbf24 : 0x7c3aed, true, cloudOpacity, 48);
  g.add(cloud);

  // nucleus
  const nuc = makeSphere(0.3, 0xfbbf24);
  g.add(nuc);

  // symmetry label
  const symTex = isSpecial
    ? (dCount === 5 ? "Spherical Symmetry  d⁵ (half-filled)" : "Spherical Symmetry  d¹⁰ (fully filled)")
    : `d${dCount} — partial symmetry`;
  const symLbl = makeLabel(symTex, isSpecial ? "#fde68a" : "#94a3b8", 38, 580, 100);
  symLbl.position.set(0, -3.4, 0);
  g.add(symLbl);

  // unpaired count badge
  const unpaired = dCount <= 5 ? dCount : 10 - dCount;
  const muVal = Math.sqrt(unpaired * (unpaired + 2));
  const muTex = `μ = ${muVal.toFixed(2)} BM   (${unpaired} unpaired)`;
  const muLbl = makeLabel(muTex, "#a78bfa", 38, 500, 100);
  muLbl.position.set(0, 3.4, 0);
  g.add(muLbl);

  return g;
}

const LEGEND: LegendItem[] = [
  { color: "#f43f5e", label: "Spin-up electron (↑)" },
  { color: "#60a5fa", label: "Spin-down electron (↓)" },
  { color: "#fbbf24", label: "Nucleus" },
  { color: "#7c3aed", label: "Electron cloud" },
];

const dCount = (m: FillMode) => parseInt(m.replace("d", ""), 10);

const FOOTER: Partial<Record<FillMode, React.ReactNode>> & { _default: React.ReactNode } = {
  d5: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">d⁵ — half-filled shell ★:</strong> Every orbital has exactly one electron. The combined electron cloud is spherically symmetrical, which gives extra stability.</p>
      <p>This is why <strong>Mn²⁺ (d⁵)</strong> resists oxidation to +3, and why <strong>Fe³⁺ (d⁵)</strong> is more stable than Fe²⁺ in solution. It also explains the high IE₃ of Mn.</p>
      <p>Chromium achieves the same state: Cr prefers 3d⁵4s¹ instead of 3d⁴4s².</p>
    </div>
  ),
  d10: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">d¹⁰ — fully filled shell ★:</strong> Every orbital holds a pair. The cloud is again spherically symmetrical — no d–d transition is possible.</p>
      <p><strong>Zn²⁺, Cd²⁺, Hg²⁺</strong> are all d¹⁰ → white/colourless salts, diamagnetic (μ = 0), and not transition elements. <strong>Cu (3d¹⁰4s¹)</strong> achieves this in its ground state.</p>
    </div>
  ),
  _default: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p>Electrons fill each orbital singly first (Hund&apos;s rule, red), then pair up (blue). The combined electron cloud shown is not spherically symmetric for a partially filled set.</p>
      <p>Move to <strong>d⁵</strong> or <strong>d¹⁰</strong> (starred tabs) to see the spherical symmetry that gives special stability.</p>
    </div>
  ),
};

export default function HalfFilledFullFilledSymmetry({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<FillMode>("d5");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildFillScene(dCount(mode)), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 0, 11),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildFillScene(dCount(mode))); }, [mode, rebuildMolecule]);

  const footer = (FOOTER as Record<string, React.ReactNode>)[mode] ?? FOOTER._default;

  return (
    <ModelShell
      title="Half-Filled and Fully Filled d-Shell Stability"
      formula="d⁵ and d¹⁰ — spherical symmetry"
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