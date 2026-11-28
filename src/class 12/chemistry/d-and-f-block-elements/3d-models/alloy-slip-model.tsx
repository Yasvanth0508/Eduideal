"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type AlloyMode = "pure_metal" | "alloy" | "comparison" | "examples";
const MODES: { key: AlloyMode; label: string }[] = [
  { key: "pure_metal",  label: "Pure Metal" },
  { key: "alloy",       label: "Alloy (blocked)" },
  { key: "comparison",  label: "Side-by-Side" },
  { key: "examples",    label: "Known Alloys" },
];

function buildPureLayer(shiftX: number, ox: number, oy: number): THREE.Group {
  const g = new THREE.Group();
  const nx = 6; const ny = 3; const sp = 1.3;
  for (let iy = 0; iy < ny; iy++) {
    const xshift = iy === 1 ? shiftX : 0;
    for (let ix = 0; ix < nx; ix++) {
      const a = makeSphere(0.42, 0xd97706);
      a.position.set(ox + (ix - (nx - 1) / 2) * sp + xshift, oy + iy * sp, 0);
      g.add(a);
    }
  }
  return g;
}

function buildAlloyLayer(shiftX: number, ox: number, oy: number, foreignColor: number): THREE.Group {
  const g = new THREE.Group();
  const nx = 6; const ny = 3; const sp = 1.3;
  const foreignIdx = [1, 3, 5, 7];
  for (let iy = 0; iy < ny; iy++) {
    const xshift = iy === 1 ? shiftX : 0;
    let count = 0;
    for (let ix = 0; ix < nx; ix++) {
      const isForeign =
        (iy === 1 && foreignIdx.includes((ix + iy * nx) % (nx * ny))) ||
        (iy === 0 && ix === 2);
      const a = makeSphere(isForeign ? 0.5 : 0.42, isForeign ? foreignColor : 0xd97706);
      a.position.set(ox + (ix - (nx - 1) / 2) * sp + xshift, oy + iy * sp, 0);
      g.add(a);
      count++;
    }
  }
  return g;
}

function buildPureMetal(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildPureLayer(0.3, 0, -1.0));
  const arrowHelper = new THREE.ArrowHelper(V3(1, 0, 0), V3(-3, 1.5, 0), 2.5, 0xef4444, 0.3, 0.16);
  g.add(arrowHelper);
  const lbl = makeLabel("Shear force", "#ef4444", 44, 320, 100);
  lbl.position.set(-1.5, 2.3, 0);
  g.add(lbl);
  const note = makeLabel("Layers slide easily — identical atoms, no pinning", "#94a3b8", 36, 580, 90);
  note.position.set(0, -2.8, 0);
  g.add(note);
  return g;
}

function buildAlloy(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildAlloyLayer(0, 0, -1.0, 0x2563eb));
  const arrowHelper = new THREE.ArrowHelper(V3(1, 0, 0), V3(-3, 1.5, 0), 2.5, 0xef4444, 0.3, 0.16);
  g.add(arrowHelper);
  // block symbol
  const blockGeo = new THREE.BoxGeometry(0.3, 0.6, 0.3);
  const blockMat = new THREE.MeshStandardMaterial({ color: 0xef4444 });
  const block = new THREE.Mesh(blockGeo, blockMat);
  block.position.set(-1.0, 1.0, 0);
  g.add(block);
  const lbl = makeLabel("Foreign atoms block dislocation slip", "#2563eb", 40, 540, 100);
  lbl.position.set(0, -2.4, 0);
  g.add(lbl);
  const note = makeLabel("Within 15% radius difference → solid solution forms", "#86efac", 36, 580, 90);
  note.position.set(0, -3.2, 0);
  g.add(note);
  return g;
}

function buildComparison(): THREE.Group {
  const g = new THREE.Group();
  g.add(buildPureLayer(0.5, -4.5, -1.0));
  g.add(buildAlloyLayer(0, 4.5, -1.0, 0x2563eb));
  [-4.5, 4.5].forEach((x, i) => {
    g.add(new THREE.ArrowHelper(V3(1, 0, 0), V3(x - 2.5, 1.5, 0), 2.0, 0xef4444, 0.3, 0.16));
    const lbl = makeLabel(i === 0 ? "Pure metal\n(slides easily)" : "Alloy\n(resists shear)", i === 0 ? "#f87171" : "#86efac", 38, 320, 100);
    lbl.position.set(x, 2.4, 0);
    g.add(lbl);
  });
  const divLine = new THREE.BufferGeometry().setFromPoints([V3(0, -2.5, 0), V3(0, 2.8, 0)]);
  g.add(new THREE.Line(divLine, new THREE.LineBasicMaterial({ color: 0x334155 })));
  return g;
}

function buildExamples(): THREE.Group {
  const g = new THREE.Group();
  const examples = [
    { name: "Steel",   comp: "Fe + C (interstitial)",   color: 0xb45309, props: "Hard, strong, high m.p." },
    { name: "Brass",   comp: "Cu + Zn",                 color: 0xd97706, props: "Corrosion-resistant, shiny" },
    { name: "Bronze",  comp: "Cu + Sn",                 color: 0x92400e, props: "Hard, good castability" },
    { name: "Nichrome",comp: "Ni + Cr",                 color: 0x64748b, props: "High resistivity, heating wire" },
    { name: "Mischmetal", comp: "95% Ln (Ce) + 5% Fe", color: 0xfbbf24, props: "Lighter flints, bullets, jets" },
  ];
  const xs = [-4, -2, 0, 2, 4];
  examples.forEach((e, i) => {
    const a = makeSphere(0.5, e.color);
    a.position.set(xs[i], 0.5, 0);
    g.add(a);
    const nLbl = makeLabel(e.name, "#e2e8f0", 38, 240, 90);
    nLbl.position.set(xs[i], 1.5, 0);
    g.add(nLbl);
    const cLbl = makeLabel(e.comp, "#94a3b8", 28, 340, 80);
    cLbl.position.set(xs[i], -0.5, 0);
    g.add(cLbl);
    const pLbl = makeLabel(e.props, "#86efac", 26, 360, 76);
    pLbl.position.set(xs[i], -1.3, 0);
    g.add(pLbl);
  });
  const title = makeLabel("Common alloys and their composition", "#a78bfa", 44, 600, 110);
  title.position.set(0, 2.8, 0);
  g.add(title);
  return g;
}

function buildScene(mode: AlloyMode): THREE.Group {
  if (mode === "pure_metal")  return buildPureMetal();
  if (mode === "alloy")       return buildAlloy();
  if (mode === "comparison")  return buildComparison();
  return buildExamples();
}

const LEGEND: LegendItem[] = [
  { color: "#d97706", label: "Host metal atom" },
  { color: "#2563eb", label: "Foreign atom (alloy)" },
  { color: "#ef4444", label: "Shear force direction" },
  { color: "#fbbf24", label: "Lanthanoid (Mischmetal)" },
];

const FOOTER: Record<AlloyMode, React.ReactNode> = {
  pure_metal: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Pure metal:</strong> Identical atoms in layers. When shear force is applied, the layers slide over each other along slip planes (dislocations move easily). The metal is soft and ductile.</p>
    </div>
  ),
  alloy: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">Alloy:</strong> Foreign atoms (similar radius, within ~15%) substitute into the lattice. They pin dislocations, preventing slip. The alloy is harder, stronger and has a higher melting point than either pure component.</p>
    </div>
  ),
  comparison: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-green-300">Left — pure metal, right — alloy.</strong> The same shear force easily moves layers in the pure metal but is blocked in the alloy. This is why steel is so much harder than pure iron.</p>
    </div>
  ),
  examples: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-violet-300">Mischmetal</strong> (~95% lanthanoid metals, mainly Ce, with ~5% Fe) is used in Mg-based alloys for bullet and shell casings, and in lighter flints. Lanthanoid alloying is a key application of the f-block.</p>
    </div>
  ),
};

export default function AlloySlipModel({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<AlloyMode>("comparison");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 2, 13),
    showGrid: true,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Alloy Slip and Dislocation Blocking"
      formula="Alloy formation"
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