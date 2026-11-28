"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type VoidMode = "ccp" | "octahedral_void" | "tetrahedral_void" | "filled" | "properties";
const MODES: { key: VoidMode; label: string }[] = [
  { key: "ccp",              label: "CCP Lattice" },
  { key: "octahedral_void",  label: "Octahedral Holes" },
  { key: "tetrahedral_void", label: "Tetrahedral Holes" },
  { key: "filled",           label: "Interstitial Compound" },
  { key: "properties",       label: "Properties" },
];

type Atom = { key: string; label: string };
const INTERSTITIAL_ATOMS: Atom[] = [
  { key: "H", label: "H" },
  { key: "C", label: "C" },
  { key: "N", label: "N" },
  { key: "B", label: "B" },
];
const INTER_COLORS: Record<string, number> = {
  H: 0xf4f4f5, C: 0x3f3f46, N: 0x3b82f6, B: 0x22d3ee,
};
const INTER_RADII: Record<string, number> = {
  H: 0.16, C: 0.20, N: 0.18, B: 0.19,
};

const METAL_COLOR = 0x2563eb;

function ccpAtoms(): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const sp = 1.4;
  // face-centred cubic: corners + face centres
  for (let ix = 0; ix <= 1; ix++)
    for (let iy = 0; iy <= 1; iy++)
      for (let iz = 0; iz <= 1; iz++)
        pts.push(V3(ix * sp, iy * sp, iz * sp));
  [[0.5,0.5,0],[0.5,0,0.5],[0,0.5,0.5],[0.5,0.5,1],[0.5,1,0.5],[1,0.5,0.5]].forEach(([x,y,z]) =>
    pts.push(V3(x * sp, y * sp, z * sp))
  );
  return pts;
}

function buildCCP(): THREE.Group {
  const g = new THREE.Group();
  const atoms = ccpAtoms();
  atoms.forEach((p) => {
    const a = makeSphere(0.42, METAL_COLOR, true, 0.75);
    a.position.copy(p);
    g.add(a);
  });
  // unit cell box
  const sp = 1.4;
  const edges = [
    [V3(0,0,0),V3(sp,0,0)],[V3(0,sp,0),V3(sp,sp,0)],
    [V3(0,0,sp),V3(sp,0,sp)],[V3(0,sp,sp),V3(sp,sp,sp)],
    [V3(0,0,0),V3(0,sp,0)],[V3(sp,0,0),V3(sp,sp,0)],
    [V3(0,0,sp),V3(0,sp,sp)],[V3(sp,0,sp),V3(sp,sp,sp)],
    [V3(0,0,0),V3(0,0,sp)],[V3(sp,0,0),V3(sp,0,sp)],
    [V3(0,sp,0),V3(0,sp,sp)],[V3(sp,sp,0),V3(sp,sp,sp)],
  ];
  edges.forEach(([a, b]) => {
    const lineMat = new THREE.LineBasicMaterial({ color: 0x1e3a5f });
    const lineGeo = new THREE.BufferGeometry().setFromPoints([a, b]);
    g.add(new THREE.Line(lineGeo, lineMat));
  });
  const lbl = makeLabel("CCP (FCC) unit cell", "#a78bfa", 44, 400, 100);
  lbl.position.set(0.7, -0.6, 0);
  g.add(lbl);
  g.position.set(-0.7, -0.7, -0.7);
  return g;
}

function buildOctahedralVoid(): THREE.Group {
  const g = new THREE.Group();
  const r = 1.0;
  // six metal atoms in octahedral arrangement
  const mp = [
    V3( r, 0, 0), V3(-r, 0, 0),
    V3( 0, r, 0), V3( 0,-r, 0),
    V3( 0, 0, r), V3( 0, 0,-r),
  ];
  mp.forEach((p) => {
    const a = makeSphere(0.42, METAL_COLOR, true, 0.6);
    a.position.copy(p);
    g.add(a);
  });
  // void at centre
  const voidAtom = makeSphere(0.28, 0xfbbf24, true, 0.85);
  g.add(voidAtom);
  const voidLbl = makeLabel("Octahedral void", "#fbbf24", 44, 380, 100);
  voidLbl.position.set(0, -1.8, 0);
  g.add(voidLbl);
  const note = makeLabel("1 octahedral void per atom in CCP", "#94a3b8", 36, 480, 90);
  note.position.set(0, -2.6, 0);
  g.add(note);
  return g;
}

function buildTetrahedralVoid(): THREE.Group {
  const g = new THREE.Group();
  const s = 0.9;
  // four atoms at alternating corners of a cube
  const tp = [
    V3( s,  s,  s), V3( s, -s, -s),
    V3(-s,  s, -s), V3(-s, -s,  s),
  ];
  tp.forEach((p) => {
    const a = makeSphere(0.42, METAL_COLOR, true, 0.6);
    a.position.copy(p);
    g.add(a);
  });
  // void at centroid
  const centroid = tp.reduce((acc, v) => acc.clone().add(v), V3(0,0,0)).multiplyScalar(0.25);
  const voidAtom = makeSphere(0.20, 0xfbbf24, true, 0.85);
  voidAtom.position.copy(centroid);
  g.add(voidAtom);
  const voidLbl = makeLabel("Tetrahedral void", "#fbbf24", 44, 380, 100);
  voidLbl.position.set(0, -1.8, 0);
  g.add(voidLbl);
  const note = makeLabel("2 tetrahedral voids per atom in CCP", "#94a3b8", 36, 480, 90);
  note.position.set(0, -2.6, 0);
  g.add(note);
  return g;
}

function buildFilled(atomKey: string): THREE.Group {
  const g = new THREE.Group();
  const r = 1.0;
  const mp = [
    V3( r, 0, 0), V3(-r, 0, 0),
    V3( 0, r, 0), V3( 0,-r, 0),
    V3( 0, 0, r), V3( 0, 0,-r),
  ];
  mp.forEach((p) => {
    const a = makeSphere(0.42, METAL_COLOR, true, 0.55);
    a.position.copy(p);
    g.add(a);
    g.add(makeBond(V3(0,0,0), p, 0x1e3a5f, 0.065));
  });
  const intAtom = makeSphere(INTER_RADII[atomKey] * 1.6, INTER_COLORS[atomKey]);
  g.add(intAtom);

  const lbl = makeLabel(`${atomKey} in octahedral void`, INTER_COLORS[atomKey] === 0xf4f4f5 ? "#e2e8f0" : `#${INTER_COLORS[atomKey].toString(16).padStart(6, "0")}`, 44, 400, 100);
  lbl.position.set(0, 1.8, 0);
  g.add(lbl);
  const ex = makeLabel(atomKey === "H" ? "TiH₁.₇  —  non-stoichiometric" :
    atomKey === "C" ? "TiC, Fe₃C  —  very hard" :
    atomKey === "N" ? "TiN, Fe₄N  —  hard + gold colour" :
    "TiB₂, CrB  —  wear resistant", "#94a3b8", 36, 540, 90);
  ex.position.set(0, -2.4, 0);
  g.add(ex);
  return g;
}

function buildProperties(): THREE.Group {
  const g = new THREE.Group();
  const rows = [
    { label: "Hard (rigid lattice)", color: "#fbbf24" },
    { label: "M.p. higher than pure metal", color: "#f97316" },
    { label: "Metallic conductivity retained", color: "#22d3ee" },
    { label: "Chemically inert", color: "#86efac" },
    { label: "Non-stoichiometric (e.g. TiH₁.₇)", color: "#a78bfa" },
    { label: "Neither ionic nor covalent", color: "#f43f5e" },
  ];
  rows.forEach((r, i) => {
    const lbl = makeLabel(`• ${r.label}`, r.color, 38, 580, 90);
    lbl.position.set(0, 2.0 - i * 0.9, 0);
    g.add(lbl);
  });
  const title = makeLabel("Properties of Interstitial Compounds", "#e2e8f0", 44, 640, 110);
  title.position.set(0, 3.2, 0);
  g.add(title);
  return g;
}

function buildScene(mode: VoidMode, atomKey: string): THREE.Group {
  if (mode === "ccp")              return buildCCP();
  if (mode === "octahedral_void")  return buildOctahedralVoid();
  if (mode === "tetrahedral_void") return buildTetrahedralVoid();
  if (mode === "filled")           return buildFilled(atomKey);
  return buildProperties();
}

const LEGEND: LegendItem[] = [
  { color: "#2563eb",  label: "Metal atom" },
  { color: "#fbbf24",  label: "Interstitial void" },
  { color: "#3f3f46",  label: "Carbon (C)" },
  { color: "#3b82f6",  label: "Nitrogen (N)" },
  { color: "#22d3ee",  label: "Boron (B)" },
  { color: "#f4f4f5",  label: "Hydrogen (H)" },
];

const FOOTER: Record<VoidMode, React.ReactNode> = {
  ccp: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">CCP (cubic close-packed) lattice:</strong> Metal atoms stack in ABCABC layers. The structure creates two types of holes (voids) between the atoms — one octahedral and two tetrahedral per metal atom. Transition metals such as Ti, Fe, and Ni adopt this structure.</p>
    </div>
  ),
  octahedral_void: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Octahedral void:</strong> Six metal atoms surround a central hole in an octahedral arrangement. The yellow sphere shows this space. In CCP there is exactly one octahedral hole per metal atom. Its radius is about 0.414 × the metal atom radius.</p>
    </div>
  ),
  tetrahedral_void: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">Tetrahedral void:</strong> Four metal atoms surround the hole in a tetrahedral arrangement. CCP gives two tetrahedral holes per metal atom. These are smaller (radius ≈ 0.225 × metal radius), so only the smallest atoms (H) fit here.</p>
    </div>
  ),
  filled: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">Interstitial compound:</strong> Small atoms (H, C, N, B) are trapped inside the voids. The host metal lattice expands slightly but retains its structure. Use the atom buttons below to change the trapped element and see real examples.</p>
    </div>
  ),
  properties: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-green-300">Why are these properties unique?</strong> Interstitial atoms rigidify the lattice (hardness ↑, m.p. ↑) and block dislocation movement. Metal-metal bonding is preserved (conductivity). The ratio of host to guest is variable, making them non-stoichiometric.</p>
    </div>
  ),
};

export default function InterstitialVoidExplorer({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<VoidMode>("ccp");
  const [rotating, setRotating] = useState(true);
  const [atomKey, setAtomKey] = useState("C");

  const build = useCallback(() => buildScene(mode, atomKey), [mode, atomKey]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 1, 11),
    showGrid: true,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode, atomKey)); }, [mode, atomKey, rebuildMolecule]);

  const footer = (
    <div className="space-y-2">
      {mode === "filled" && (
        <div className="flex gap-2 mb-2">
          {INTERSTITIAL_ATOMS.map(({ key, label }) => (
            <button key={key} type="button" onClick={() => setAtomKey(key)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                atomKey === key ? "bg-cyan-700 text-white" : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}>{label}</button>
          ))}
        </div>
      )}
      {FOOTER[mode]}
    </div>
  );

  return (
    <ModelShell
      title="Interstitial Void Explorer"
      formula="H, C, N, B in metal lattice"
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