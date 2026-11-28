"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type MetalMode = "lattice" | "unpaired" | "hardness" | "soft";
const MODES: { key: MetalMode; label: string }[] = [
  { key: "lattice",   label: "Metal Lattice" },
  { key: "unpaired",  label: "Unpaired Electrons" },
  { key: "hardness",  label: "Cr / Mo / W (Hardest)" },
  { key: "soft",      label: "Zn / Cd / Hg (Softest)" },
];

type MetalKey = "Cr" | "Mn" | "Fe" | "Zn";
const METAL_DATA: Record<MetalKey, { d: number; unpaired: number; color: number; mp: number; label: string }> = {
  Cr: { d: 5, unpaired: 6, color: 0x2563eb, mp: 2180, label: "Cr (d⁵4s¹, 6 unpaired)" },
  Mn: { d: 5, unpaired: 5, color: 0xdb2777, mp: 1519, label: "Mn (d⁵4s², 5 unpaired)" },
  Fe: { d: 6, unpaired: 4, color: 0xb45309, mp: 1811, label: "Fe (d⁶4s², 4 unpaired)" },
  Zn: { d: 10, unpaired: 0, color: 0x64748b, mp: 693,  label: "Zn (d¹⁰4s², 0 unpaired)" },
};

function buildLattice(metalColor: number, nUnpaired: number): THREE.Group {
  const g = new THREE.Group();
  const nx = 3; const ny = 3; const nz = 2;
  const sp = 1.4;

  for (let ix = 0; ix < nx; ix++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let iz = 0; iz < nz; iz++) {
        const x = (ix - (nx - 1) / 2) * sp;
        const y = (iy - (ny - 1) / 2) * sp;
        const z = (iz - (nz - 1) / 2) * sp;
        const atom = makeSphere(0.42, metalColor);
        atom.position.set(x, y, z);
        g.add(atom);

        if (ix < nx - 1) g.add(makeBond(V3(x, y, z), V3(x + sp, y, z), 0x1e3a5f + nUnpaired * 0x030303, 0.06));
        if (iy < ny - 1) g.add(makeBond(V3(x, y, z), V3(x, y + sp, z), 0x1e3a5f + nUnpaired * 0x030303, 0.06));
      }
    }
  }

  // electron sea dots
  const seaCount = 20;
  for (let i = 0; i < seaCount; i++) {
    const e = makeSphere(0.08, 0x60a5fa, true, 0.7);
    e.position.set(
      (Math.random() - 0.5) * (nx - 1) * sp * 1.1,
      (Math.random() - 0.5) * (ny - 1) * sp * 1.1,
      (Math.random() - 0.5) * (nz - 1) * sp * 1.1,
    );
    g.add(e);
  }

  return g;
}

function buildUnpairedComparison(): THREE.Group {
  const g = new THREE.Group();
  const metals: MetalKey[] = ["Cr", "Mn", "Fe", "Zn"];
  const xs = [-4.5, -1.5, 1.5, 4.5];
  metals.forEach((m, i) => {
    const data = METAL_DATA[m];
    const atom = makeSphere(0.5, data.color);
    atom.position.set(xs[i], 0.5, 0);
    g.add(atom);

    // bond springs (more unpaired = thicker)
    const bondR = 0.04 + data.unpaired * 0.025;
    [-1, 1].forEach((s) => {
      g.add(makeBond(V3(xs[i], 0.5, 0), V3(xs[i] + s * 0.9, 0.5 + s * 0.5, 0), 0x1e3a5f, bondR));
    });

    const lbl = makeLabel(data.label, "#e2e8f0", 32, 380, 90);
    lbl.position.set(xs[i], -0.7, 0);
    g.add(lbl);

    const mpLbl = makeLabel(`m.p. ${data.mp} K`, data.unpaired > 0 ? "#fbbf24" : "#94a3b8", 36, 240, 90);
    mpLbl.position.set(xs[i], -1.5, 0);
    g.add(mpLbl);

    // unpaired indicators
    for (let u = 0; u < data.unpaired; u++) {
      const ue = makeSphere(0.1, 0xf43f5e);
      ue.position.set(xs[i] - 0.4 + u * 0.16, 1.4, 0.3);
      g.add(ue);
    }
  });
  const header = makeLabel("More unpaired e⁻  →  Stronger metallic bonding  →  Higher m.p.", "#a78bfa", 36, 800, 100);
  header.position.set(0, 2.5, 0);
  g.add(header);
  return g;
}

function buildHard(): THREE.Group {
  const g = new THREE.Group();
  const metals = [
    { sym: "Cr", color: 0x2563eb, unpaired: 6, mp: 2180 },
    { sym: "Mo", color: 0x7c3aed, unpaired: 6, mp: 2896 },
    { sym: "W",  color: 0xc084fc, unpaired: 6, mp: 3695 },
  ];
  const xs = [-3.5, 0, 3.5];
  metals.forEach((m, i) => {
    const nLayers = 3;
    for (let ly = 0; ly < nLayers; ly++) {
      for (let lx = -1; lx <= 1; lx++) {
        const atom = makeSphere(0.44, m.color);
        atom.position.set(xs[i] + lx * 0.95, ly * 0.9 - 0.9, 0);
        g.add(atom);
        if (lx < 1) {
          g.add(makeBond(V3(xs[i] + lx * 0.95, ly * 0.9 - 0.9, 0), V3(xs[i] + (lx + 1) * 0.95, ly * 0.9 - 0.9, 0), 0x1e3a5f, 0.09));
        }
        if (ly < nLayers - 1) {
          g.add(makeBond(V3(xs[i] + lx * 0.95, ly * 0.9 - 0.9, 0), V3(xs[i] + lx * 0.95, (ly + 1) * 0.9 - 0.9, 0), 0x1e3a5f, 0.09));
        }
      }
    }
    const lbl = makeLabel(`${m.sym}  m.p. ${m.mp} K`, "#fbbf24", 42, 300, 100);
    lbl.position.set(xs[i], 2.0, 0);
    g.add(lbl);
    const unp = makeLabel(`${m.unpaired} unpaired`, "#f43f5e", 36, 240, 90);
    unp.position.set(xs[i], -1.8, 0);
    g.add(unp);
  });
  const title = makeLabel("Maximum unpaired e⁻ → Hardest metals in the d-block", "#a78bfa", 36, 760, 100);
  title.position.set(0, -2.8, 0);
  g.add(title);
  return g;
}

function buildSoft(): THREE.Group {
  const g = new THREE.Group();
  const metals = [
    { sym: "Zn", color: 0x64748b, mp: 693 },
    { sym: "Cd", color: 0x94a3b8, mp: 594 },
    { sym: "Hg", color: 0xe2e8f0, mp: 234, liquid: true },
  ];
  const xs = [-3.5, 0, 3.5];
  metals.forEach((m, i) => {
    const atom = makeSphere(0.52, m.color);
    atom.position.set(xs[i], 0, 0);
    g.add(atom);
    if (!m.liquid) {
      // only van der Waals / weak bonds
      g.add(makeBond(V3(xs[i], 0, 0), V3(xs[i] + 1.1, 0.4, 0), 0x1e293b, 0.03));
      g.add(makeBond(V3(xs[i], 0, 0), V3(xs[i] - 1.1, 0.4, 0), 0x1e293b, 0.03));
    } else {
      const pool = makeSphere(0.65, m.color, true, 0.5);
      pool.position.set(xs[i], -0.2, 0);
      g.add(pool);
    }
    const lbl = makeLabel(`${m.sym}  d¹⁰  m.p. ${m.mp} K`, "#94a3b8", 40, 320, 100);
    lbl.position.set(xs[i], -1.3, 0);
    g.add(lbl);
  });
  const title = makeLabel("d¹⁰: 0 unpaired e⁻ → No metallic bonding → Soft and low m.p.", "#64748b", 36, 760, 100);
  title.position.set(0, 1.6, 0);
  g.add(title);
  const note = makeLabel("Hg is liquid at room temperature", "#ef4444", 36, 480, 90);
  note.position.set(0, -2.4, 0);
  g.add(note);
  return g;
}

function buildScene(mode: MetalMode): THREE.Group {
  if (mode === "lattice")  return buildLattice(0xd97706, 4);
  if (mode === "unpaired") return buildUnpairedComparison();
  if (mode === "hardness") return buildHard();
  return buildSoft();
}

const LEGEND: LegendItem[] = [
  { color: "#2563eb", label: "Cr (6 unpaired)" },
  { color: "#db2777", label: "Mn (5 unpaired)" },
  { color: "#b45309", label: "Fe (4 unpaired)" },
  { color: "#64748b", label: "Zn/Cd/Hg (0 unpaired)" },
  { color: "#60a5fa", label: "Delocalised e⁻ sea" },
];

const FOOTER: Record<MetalMode, React.ReactNode> = {
  lattice: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">Metal lattice:</strong> Metal atoms give up ns and unpaired (n–1)d electrons to form a delocalised electron sea. The bond strength (and hence melting point and enthalpy of atomisation) depends on <strong>how many unpaired electrons</strong> each atom contributes.</p>
    </div>
  ),
  unpaired: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Cr (6 unpaired, m.p. 2180 K) → Mn (5 unpaired, m.p. 1519 K).</strong> Mn shows a sudden dip because its d⁵ configuration is stable, pulling electrons away from bonding.</p>
      <p>Zn (0 unpaired, m.p. 693 K) is the softest because d¹⁰ electrons play no role in metallic bonding.</p>
    </div>
  ),
  hardness: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-violet-300">Cr, Mo and W</strong> all have the maximum 6 unpaired valence electrons (nd⁵ns¹), giving the strongest metallic bonding and the highest melting points. Tungsten (3695 K) has the highest m.p. of any metal.</p>
    </div>
  ),
  soft: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-slate-300">Zn, Cd, Hg (d¹⁰):</strong> All d electrons are paired. No unpaired electrons → no d-orbital contribution to metallic bonding → weak bonds → low melting points, soft metals, and in Hg&apos;s case a liquid at room temperature.</p>
    </div>
  ),
};

export default function MetallicBondingLattice({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<MetalMode>("unpaired");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildScene(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 1, 12),
    showGrid: true,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Metallic Bonding and Unpaired Electrons"
      formula="d-electrons and m.p."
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