"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "both" | "carboxylate" | "phenoxide";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "both",        label: "Side-by-Side" },
  { key: "carboxylate", label: "Carboxylate (CH₃COO⁻)" },
  { key: "phenoxide",   label: "Phenoxide (C₆H₅O⁻)" },
];

function hexagonRing(cx: number, cy: number, cz: number, r: number, group: THREE.Group) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    pts.push(V(cx + r * Math.cos(a), cy + r * Math.sin(a), cz));
  }
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % 6];
    // alternating single/double
    if (i % 2 === 0) makeDoubleBond(p, q, group, 0x64748b, 0.04);
    else group.add(makeBond(p, q, 0x64748b, 0.07));
  });
  pts.forEach((p) => {
    const a = makeSphere(CPK.C.radius * 0.85, CPK.C.color);
    a.position.copy(p);
    group.add(a);
  });
  return pts;
}

function buildCarboxylate(ox: number): THREE.Group {
  const g = new THREE.Group();
  const C  = V(ox, 0, 0);
  const O1 = V(ox + 1.1,  0.85, 0);
  const O2 = V(ox + 1.1, -0.85, 0);
  const C2 = V(ox - 1.2, 0, 0);
  // methyl H atoms
  const H1 = V(ox - 1.65,  0.9,  0.3);
  const H2 = V(ox - 1.65, -0.9,  0.3);
  const H3 = V(ox - 1.65,  0.0, -0.6);

  makeDoubleBond(C, O1, g, 0xa78bfa, 0.04);
  makeDoubleBond(C, O2, g, 0xa78bfa, 0.04);
  g.add(makeBond(C, C2, 0x94a3b8, 0.08));
  [H1, H2, H3].forEach((h) => g.add(makeBond(C2, h, 0x94a3b8, 0.055)));

  const cAtom = makeSphere(CPK.C.radius, CPK.C.color);
  cAtom.position.copy(C);
  g.add(cAtom);
  [O1, O2].forEach((p) => {
    const o = makeSphere(CPK.O.radius, 0xc4b5fd);
    o.position.copy(p);
    g.add(o);
  });
  const c2 = makeSphere(CPK.C.radius, CPK.C.color);
  c2.position.copy(C2);
  g.add(c2);
  [H1, H2, H3].forEach((p) => {
    const h = makeSphere(CPK.H.radius, CPK.H.color);
    h.position.copy(p);
    g.add(h);
  });

  // equal charge label
  const l1 = makeLabel("−½", "#c4b5fd", 42);
  l1.position.copy(O1.clone().add(V(0.5, 0.4, 0.2)));
  g.add(l1);
  const l2 = makeLabel("−½", "#c4b5fd", 42);
  l2.position.copy(O2.clone().add(V(0.5, -0.4, 0.2)));
  g.add(l2);

  return g;
}

function buildPhenoxide(ox: number): THREE.Group {
  const g = new THREE.Group();
  const ringPts = hexagonRing(ox, 0, 0, 0.9, g);
  // O at vertex 0
  const oPos = ringPts[0].clone().add(V(0.9, 0, 0));
  g.add(makeBond(ringPts[0], oPos, 0x94a3b8, 0.07));
  const oAtom = makeSphere(CPK.O.radius, 0xf87171);
  oAtom.position.copy(oPos);
  g.add(oAtom);

  // charge delocalized into ring (small dots at ortho and para positions)
  [1, 3, 5].forEach((idx) => {
    const dot = makeSphere(0.14, 0xfca5a5, true, 0.6);
    dot.position.copy(ringPts[idx]);
    g.add(dot);
    const lbl = makeLabel("δ−", "#fca5a5", 36);
    lbl.position.copy(ringPts[idx].clone().add(V(0, 0.5, 0.1)));
    g.add(lbl);
  });

  const minusLabel = makeLabel("O⁻", "#f87171", 46);
  minusLabel.position.copy(oPos.clone().add(V(0.6, 0, 0.2)));
  g.add(minusLabel);

  return g;
}

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  if (mode === "both") {
    const ca = buildCarboxylate(-2.8);
    group.add(ca);
    const ph = buildPhenoxide(2.4);
    group.add(ph);

    const lCa = makeLabel("CH₃COO⁻", "#c4b5fd", 40);
    lCa.position.set(-2.8, -2.0, 0);
    group.add(lCa);
    const lPh = makeLabel("C₆H₅O⁻", "#f87171", 40);
    lPh.position.set(2.4, -2.0, 0);
    group.add(lPh);

    const winner = makeLabel("More stable →", "#86efac", 38);
    winner.position.set(-2.8, 2.0, 0);
    group.add(winner);

    const line = new THREE.BufferGeometry().setFromPoints([V(0, -2.2, 0), V(0, 2.2, 0)]);
    group.add(new THREE.Line(line, new THREE.LineBasicMaterial({ color: 0x334155 })));
  }

  if (mode === "carboxylate") {
    group.add(buildCarboxylate(0));
    const info = makeLabel("Charge on 2 electronegative O atoms", "#c4b5fd", 36);
    info.position.set(0.3, -1.9, 0);
    group.add(info);
  }

  if (mode === "phenoxide") {
    group.add(buildPhenoxide(0));
    const info = makeLabel("Charge on O + 3 ring carbons", "#f87171", 36);
    info.position.set(0.5, -1.9, 0);
    group.add(info);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#ef4444", label: "Oxygen (O)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#c4b5fd", label: "Carboxylate O (equal)" },
  { color: "#fca5a5", label: "Phenoxide δ− (ring)" },
];

export default function AceticAcidVsPhenolAcidity({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("both");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1, 9),
    cameraTarget:   V(0, 0, 0),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "both": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">Carboxylate (left): </strong>The −1 charge is shared equally between two electronegative oxygen atoms. Both structures are equivalent (50% each) and the charge is always on O.</p>
        <p><strong className="text-red-300">Phenoxide (right): </strong>Has 5 resonance structures, but in three of them the charge is on a carbon atom (less electronegative). These are weaker contributors.</p>
        <p><strong className="text-green-300">Carboxylate is more stable</strong>, so carboxylic acid loses H⁺ more readily than phenol: CH₃COOH (pKₐ 4.8) is much stronger than C₆H₅OH (pKₐ 10.0).</p>
      </div>
    ),
    "carboxylate": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">Equal C–O bonds: </strong>Both bonds are ~127 pm. The purple overlay shows partial double-bond character on both.</p>
        <p><strong className="text-white">Each O carries −½: </strong>The charge is fully delocalized over two electronegative atoms. This is the most stable arrangement possible for a −1 charge in an organic anion.</p>
      </div>
    ),
    "phenoxide": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-red-300">Charge on ring carbons: </strong>The small red-pink dots at alternating ring positions show where the negative charge partially resides in the weaker resonance structures.</p>
        <p><strong className="text-white">Why less stable: </strong>Carbon is less electronegative than oxygen. Placing negative charge on carbon is energetically unfavourable, making those resonance structures poor contributors.</p>
        <p><strong className="text-white">Despite 5 structures, </strong>phenoxide is less stable than carboxylate because quality of charge delocalization matters more than quantity of resonance forms.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Carboxylate vs Phenoxide Stability"
      formula="CH₃COO⁻ vs C₆H₅O⁻"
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