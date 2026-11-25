"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "dimer" | "monomer" | "in-water";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "dimer",    label: "Cyclic Dimer" },
  { key: "monomer",  label: "Monomer RCOOH" },
  { key: "in-water", label: "In Water (breaks)" },
];

function buildAcid(ox: number, oy: number, group: THREE.Group, flipH = false) {
  const C  = V(ox,       oy,       0);
  const O1 = V(ox + 0.9, oy + 0.7, 0);  // C=O
  const O2 = V(ox + 0.9, oy - 0.7, 0);  // C–OH
  const H  = V(ox + 1.65, oy - 1.0, 0); // OH hydrogen
  const R  = V(ox - 1.0,  oy,       0);  // methyl

  makeDoubleBond(C, O1, group, 0xef4444);
  group.add(makeBond(C, O2, 0x94a3b8, 0.07));
  group.add(makeBond(C, R,  0x94a3b8, 0.08));
  group.add(makeBond(O2, H, 0x94a3b8, flipH ? 0.07 : 0.055));

  const cA = makeSphere(CPK.C.radius, CPK.C.color);
  cA.position.copy(C);
  group.add(cA);
  [O1, O2].forEach((p) => {
    const o = makeSphere(CPK.O.radius, CPK.O.color);
    o.position.copy(p);
    group.add(o);
  });
  const hA = makeSphere(CPK.H.radius, CPK.H.color);
  hA.position.copy(H);
  group.add(hA);
  const rA = makeSphere(CPK.C.radius, CPK.C.color);
  rA.position.copy(R);
  group.add(rA);

  return { C, O1, O2, H, R };
}

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  if (mode === "monomer") {
    buildAcid(0, 0, group);
    const lName = makeLabel("CH₃COOH (monomer)", "#fbbf24", 42);
    lName.position.set(0, 2.0, 0);
    group.add(lName);
    const lBP = makeLabel("Lower effective molar mass", "#93c5fd", 36);
    lBP.position.set(0, -2.0, 0);
    group.add(lBP);
  }

  if (mode === "dimer") {
    // Top acid — normal orientation
    const top = buildAcid(-0.9, 1.0, group);
    // Bottom acid — flipped (mirror image, below)
    const bot = buildAcid(0.9, -1.0, group);

    // Two H-bonds: top O–H···O(bottom) and bottom O–H···O(top)
    // top O2 → bottom O1 (through H of top)
    const hb1from = V(top.H.x, top.H.y, 0);
    const hb1to   = V(bot.O1.x, bot.O1.y, 0);
    const hbGeo1  = new THREE.BufferGeometry().setFromPoints([hb1from, hb1to]);
    group.add(new THREE.Line(hbGeo1, new THREE.LineBasicMaterial({ color: 0x93c5fd, linewidth: 2 })));

    const hb2from = V(bot.H.x, bot.H.y, 0);
    const hb2to   = V(top.O1.x, top.O1.y, 0);
    const hbGeo2  = new THREE.BufferGeometry().setFromPoints([hb2from, hb2to]);
    group.add(new THREE.Line(hbGeo2, new THREE.LineBasicMaterial({ color: 0x93c5fd, linewidth: 2 })));

    // Dashed-style dots along H-bonds
    [[hb1from, hb1to], [hb2from, hb2to]].forEach(([from, to]) => {
      for (let t = 0.25; t < 0.9; t += 0.25) {
        const pt = from.clone().lerp(to, t);
        const dot = makeSphere(0.07, 0x93c5fd);
        dot.position.copy(pt);
        group.add(dot);
      }
    });

    const lHB = makeLabel("2 × O–H···O hydrogen bonds", "#93c5fd", 40);
    lHB.position.set(0, 2.8, 0);
    group.add(lHB);
    const lDimer = makeLabel("8-membered cyclic dimer", "#fbbf24", 38);
    lDimer.position.set(0, -2.8, 0);
    group.add(lDimer);
    const lBP = makeLabel("Higher BP than alcohols of similar mass", "#86efac", 34);
    lBP.position.set(0, -3.5, 0);
    group.add(lBP);
  }

  if (mode === "in-water") {
    // Monomer + water molecules H-bonding
    buildAcid(0, 0, group);

    // Water 1 (top left)
    const w1O = V(-1.8, 1.4, 0);
    const w1H1 = V(-2.5, 0.9, 0);
    const w1H2 = V(-1.8, 2.2, 0);
    group.add(makeBond(w1O, w1H1, 0x94a3b8, 0.055));
    group.add(makeBond(w1O, w1H2, 0x94a3b8, 0.055));
    const w1a = makeSphere(CPK.O.radius, 0x60a5fa);
    w1a.position.copy(w1O);
    group.add(w1a);
    [w1H1, w1H2].forEach((p) => {
      const h = makeSphere(CPK.H.radius, CPK.H.color);
      h.position.copy(p);
      group.add(h);
    });

    // H-bond: acid OH → water O
    const hbLine = new THREE.BufferGeometry().setFromPoints([V(1.65, -1.0, 0), w1O]);
    group.add(new THREE.Line(hbLine, new THREE.LineBasicMaterial({ color: 0x93c5fd })));
    for (let t = 0.2; t < 0.9; t += 0.2) {
      const pt = V(1.65, -1.0, 0).lerp(w1O, t);
      const d = makeSphere(0.07, 0x93c5fd);
      d.position.copy(pt);
      group.add(d);
    }

    const lBreak = makeLabel("Dimer breaks in water", "#fbbf24", 42);
    lBreak.position.set(0, 2.5, 0);
    group.add(lBreak);
    const lW = makeLabel("H-bonds with water molecules", "#93c5fd", 36);
    lW.position.set(0, -2.4, 0);
    group.add(lW);
    const lSolub = makeLabel("Lower acids (C₁–C₄) are water-miscible", "#86efac", 34);
    lSolub.position.set(0, -3.1, 0);
    group.add(lSolub);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#93c5fd", label: "H-bond", shape: "rect" },
  { color: "#60a5fa", label: "Water oxygen" },
];

export default function EthanoicAcidDimer({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("dimer");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 0.5, 8),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "dimer": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Cyclic dimer: </strong>In the vapour phase and in non-polar solvents, two carboxylic acid molecules pair up via two O–H···O hydrogen bonds, forming a symmetric 8-membered ring.</p>
        <p><strong className="text-blue-300">Two H-bonds (blue dashes): </strong>Each molecule donates one O–H and accepts one O···H. This creates an unusually stable cyclic structure.</p>
        <p><strong className="text-white">Why high BP? </strong>The dimer effectively doubles the molar mass. Breaking the dimer requires energy, so carboxylic acids boil much higher than alcohols of similar actual mass.</p>
      </div>
    ),
    "monomer": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Monomer form: </strong>In dilute aqueous solution, the dimer breaks apart. Each molecule acts as an independent acid that can ionise to give H⁺ and RCOO⁻.</p>
        <p><strong className="text-white">Acidity: </strong>RCOOH ⇌ RCOO⁻ + H⁺. The carboxylate anion formed is resonance-stabilised, making carboxylic acids stronger acids than alcohols or phenols.</p>
      </div>
    ),
    "in-water": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-blue-300">In water: </strong>Water molecules out-compete the second acid molecule for H-bonding. The cyclic dimer breaks open and the acid mixes freely with water.</p>
        <p><strong className="text-white">Solubility trend: </strong>Simple aliphatic acids up to C4 are miscible with water. As the alkyl chain grows, the hydrophobic tail dominates and solubility falls.</p>
        <p><strong className="text-white">Benzoic acid: </strong>Sparingly soluble in cold water because the large non-polar ring outweighs the –COOH. Dissolves readily in hot water.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Ethanoic Acid Cyclic Dimer"
      formula="(CH₃COOH)₂"
      modes={MODES} mode={mode} onModeChange={setMode}
      rotating={rotating} onRotatingChange={setRotating}
      mountRef={mountRef} wrapperRef={wrapperRef}
      onZoomIn={zoomIn} onZoomOut={zoomOut} onResetView={resetView}
      legend={LEGEND} preview={preview}
    >
      {footerContent[mode]}
    </ModelShell>
  );
}