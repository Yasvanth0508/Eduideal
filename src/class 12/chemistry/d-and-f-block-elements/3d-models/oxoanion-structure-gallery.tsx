"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeSphere, makeBond, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type OxoMode = "mno4" | "cro4" | "cr2o7" | "cro5" | "ph_switch";
const MODES: { key: OxoMode; label: string }[] = [
  { key: "mno4",     label: "MnO₄⁻" },
  { key: "cro4",     label: "CrO₄²⁻" },
  { key: "cr2o7",    label: "Cr₂O₇²⁻" },
  { key: "cro5",     label: "CrO₅ (peroxo)" },
  { key: "ph_switch", label: "pH Switch" },
];

function tetrahedron(
  centerX: number, metalColor: number, ligColor: number,
  chargeLabel: string, nameLabel: string, OS: string,
  group: THREE.Group,
) {
  const C = V3(centerX, 0, 0);
  const scale = 1.3;
  const oPositions = [
    V3(centerX + scale,  scale,   0),
    V3(centerX + scale, -scale,   0),
    V3(centerX - scale,  0,       scale),
    V3(centerX - scale,  0,      -scale),
  ];
  const metal = makeSphere(0.42, metalColor);
  metal.position.copy(C);
  group.add(metal);
  oPositions.forEach((op) => {
    const o = makeSphere(0.33, ligColor);
    o.position.copy(op);
    group.add(o);
    group.add(makeBond(C, op, 0x475569, 0.075));
  });
  const nLbl = makeLabel(nameLabel, "#e2e8f0", 44, 320, 100);
  nLbl.position.set(centerX, 2.0, 0);
  group.add(nLbl);
  const osLbl = makeLabel(`${OS}`, "#fbbf24", 42, 160, 90);
  osLbl.position.set(centerX, 2.6, 0);
  group.add(osLbl);
  const chLbl = makeLabel(chargeLabel, "#f87171", 46, 160, 90);
  chLbl.position.set(centerX, -2.0, 0);
  group.add(chLbl);
}

function buildMnO4(): THREE.Group {
  const g = new THREE.Group();
  tetrahedron(0, 0xdb2777, 0xef4444, "−1  charge", "MnO₄⁻", "Mn: +7", g);
  const note = makeLabel("All 4 O equivalent (pπ–dπ)", "#a78bfa", 38, 460, 90);
  note.position.set(0, -2.9, 0);
  g.add(note);
  return g;
}

function buildCrO4(): THREE.Group {
  const g = new THREE.Group();
  tetrahedron(0, 0xd97706, 0xfcd34d, "−2  charge", "CrO₄²⁻", "Cr: +6", g);
  return g;
}

function buildCr2O7(): THREE.Group {
  const g = new THREE.Group();
  // two tetrahedra sharing a bridging O
  const scale = 1.1;
  const centers = [V3(-2.0, 0, 0), V3(2.0, 0, 0)];
  const bridgeO = V3(0, 0, 0);

  centers.forEach((C, ci) => {
    const metal = makeSphere(0.42, 0x2563eb);
    metal.position.copy(C);
    g.add(metal);

    const threeO = [
      V3(C.x + (ci === 0 ? -1 : 1) * scale, C.y + scale, 0),
      V3(C.x + (ci === 0 ? -1 : 1) * scale, C.y - scale, 0),
      V3(C.x,                                 C.y,          scale + 0.6),
    ];
    threeO.forEach((op) => {
      const o = makeSphere(0.3, 0xfcd34d);
      o.position.copy(op);
      g.add(o);
      g.add(makeBond(C, op, 0x475569, 0.07));
    });
    // bond to bridging O
    g.add(makeBond(C, bridgeO, 0x475569, 0.07));
  });

  const bridgeAtom = makeSphere(0.3, 0xfca5a5);
  bridgeAtom.position.copy(bridgeO);
  g.add(bridgeAtom);
  const bLbl = makeLabel("Bridge O", "#fca5a5", 36, 240, 90);
  bLbl.position.set(0, 0.7, 0);
  g.add(bLbl);

  const nLbl = makeLabel("Cr₂O₇²⁻", "#e2e8f0", 44, 300, 100);
  nLbl.position.set(0, 2.4, 0);
  g.add(nLbl);
  const osLbl = makeLabel("Cr: +6  |  charge: −2", "#fbbf24", 40, 420, 100);
  osLbl.position.set(0, -2.4, 0);
  g.add(osLbl);

  return g;
}

function buildCrO5(): THREE.Group {
  const g = new THREE.Group();
  // butterfly structure: Cr with 1 oxo O and 2 peroxo O-O pairs
  const C = V3(0, 0, 0);
  const cr = makeSphere(0.42, 0x2563eb);
  g.add(cr);

  // oxo oxygen
  const oxoO = V3(0, 1.5, 0);
  const oxo = makeSphere(0.3, 0xef4444);
  oxo.position.copy(oxoO);
  g.add(oxo);
  g.add(makeBond(C, oxoO, 0x475569, 0.07));

  // 2 peroxo O-O pairs (−1 each)
  const peroxoPos: [THREE.Vector3, THREE.Vector3][] = [
    [V3(-1.3, -0.5,  0.6), V3(-1.9, -1.1,  0.6)],
    [V3( 1.3, -0.5,  0.6), V3( 1.9, -1.1,  0.6)],
  ];
  peroxoPos.forEach(([o1p, o2p]) => {
    const o1 = makeSphere(0.28, 0xfca5a5);
    o1.position.copy(o1p);
    const o2 = makeSphere(0.28, 0xfca5a5);
    o2.position.copy(o2p);
    g.add(o1); g.add(o2);
    g.add(makeBond(C, o1p, 0x475569, 0.065));
    g.add(makeBond(o1p, o2p, 0xfca5a5, 0.065));
  });

  const nLbl = makeLabel("CrO₅ (chromium pentoxide)", "#e2e8f0", 44, 540, 110);
  nLbl.position.set(0, 2.4, 0);
  g.add(nLbl);
  const os = makeLabel("Cr: +6  |  peroxo O: −1  |  deep blue", "#60a5fa", 38, 540, 100);
  os.position.set(0, -2.2, 0);
  g.add(os);
  const note = makeLabel("Stable only in ether/pyridine", "#94a3b8", 36, 400, 90);
  note.position.set(0, -3.0, 0);
  g.add(note);

  return g;
}

function buildPHSwitch(pH: "acid" | "base"): THREE.Group {
  const g = new THREE.Group();
  if (pH === "acid") {
    // show CrO4 on left transforming to Cr2O7 on right
    const left = buildCrO4();
    left.scale.setScalar(0.5);
    left.position.set(-3.5, 0, 0);
    g.add(left);
    const right = buildCr2O7();
    right.scale.setScalar(0.5);
    right.position.set(3.5, 0, 0);
    g.add(right);

    const arrowDir = V3(1, 0, 0);
    g.add(new THREE.ArrowHelper(arrowDir, V3(-0.8, 0, 0), 1.6, 0xef4444, 0.3, 0.16));
    const aLabel = makeLabel("H⁺  (lower pH)", "#ef4444", 42, 320, 100);
    aLabel.position.set(0, 0.8, 0);
    g.add(aLabel);
    const eq = makeLabel("2CrO₄²⁻ + 2H⁺  ⇌  Cr₂O₇²⁻ + H₂O", "#e2e8f0", 36, 680, 100);
    eq.position.set(0, -2.5, 0);
    g.add(eq);
    const col = makeLabel("Yellow  →  Orange", "#fbbf24", 42, 400, 100);
    col.position.set(0, -3.4, 0);
    g.add(col);
  } else {
    const left = buildCr2O7();
    left.scale.setScalar(0.5);
    left.position.set(-3.5, 0, 0);
    g.add(left);
    const right = buildCrO4();
    right.scale.setScalar(0.5);
    right.position.set(3.5, 0, 0);
    g.add(right);

    const arrowDir = V3(1, 0, 0);
    g.add(new THREE.ArrowHelper(arrowDir, V3(-0.8, 0, 0), 1.6, 0x60a5fa, 0.3, 0.16));
    const aLabel = makeLabel("OH⁻  (raise pH)", "#60a5fa", 42, 320, 100);
    aLabel.position.set(0, 0.8, 0);
    g.add(aLabel);
    const eq = makeLabel("Cr₂O₇²⁻ + 2OH⁻  ⇌  2CrO₄²⁻ + H₂O", "#e2e8f0", 36, 700, 100);
    eq.position.set(0, -2.5, 0);
    g.add(eq);
    const col = makeLabel("Orange  →  Yellow", "#fbbf24", 42, 400, 100);
    col.position.set(0, -3.4, 0);
    g.add(col);
  }
  return g;
}

function buildScene(mode: OxoMode, ph: "acid" | "base"): THREE.Group {
  if (mode === "mno4")     return buildMnO4();
  if (mode === "cro4")     return buildCrO4();
  if (mode === "cr2o7")    return buildCr2O7();
  if (mode === "cro5")     return buildCrO5();
  return buildPHSwitch(ph);
}

const LEGEND: LegendItem[] = [
  { color: "#db2777", label: "Mn (+7) in MnO₄⁻" },
  { color: "#2563eb", label: "Cr (+6) in chromates" },
  { color: "#ef4444", label: "Oxo oxygen (−2)" },
  { color: "#fca5a5", label: "Peroxo oxygen (−1)" },
  { color: "#fca5a5", label: "Bridge oxygen (Cr₂O₇²⁻)" },
];

const FOOTER: Record<OxoMode, React.ReactNode> = {
  mno4: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-pink-300">MnO₄⁻ (permanganate):</strong> Tetrahedral, Mn in +7 state. The charge is delocalised over all four equivalent O atoms by pπ–dπ bonding, which stabilises the high oxidation state. Dark purple colour is due to charge-transfer transitions, not d–d transitions (d⁰ ion).</p>
    </div>
  ),
  cro4: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">CrO₄²⁻ (chromate):</strong> Tetrahedral, Cr in +6. Yellow in solution. All four Cr–O bonds are equivalent (127 pm each), with partial double-bond character through pπ–dπ overlap.</p>
    </div>
  ),
  cr2o7: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">Cr₂O₇²⁻ (dichromate):</strong> Two CrO₄ tetrahedra joined at a bridging O. Cr still in +6. Orange in solution. Formed by acidifying chromate. The Cr–O–Cr bridge angle is about 126°.</p>
    </div>
  ),
  cro5: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-sky-300">CrO₅ (chromium pentoxide):</strong> Blue peroxy compound formed in the blue-peroxide test. Contains Cr in +6, one oxo oxygen (−2) and two peroxo O–O groups (each O is −1). Decomposes rapidly unless kept in ether or pyridine.</p>
      <p>This is the reason the peroxo oxygen is not given −2: treating all 5 as −2 would force Cr to +10, which is impossible.</p>
    </div>
  ),
  ph_switch: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p><strong className="text-amber-300">pH-driven equilibrium:</strong> Adding acid (H⁺) shifts the balance from yellow CrO₄²⁻ to orange Cr₂O₇²⁻. Adding base (OH⁻) reverses it. Use the buttons below to toggle.</p>
    </div>
  ),
};

export default function OxoanionStructureGallery({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<OxoMode>("mno4");
  const [rotating, setRotating] = useState(true);
  const [ph, setPH] = useState<"acid" | "base">("acid");

  const build = useCallback(() => buildScene(mode, ph), [mode, ph]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 1, 11),
    showGrid: false,
  });

  useEffect(() => { rebuildMolecule(() => buildScene(mode, ph)); }, [mode, ph, rebuildMolecule]);

  const footer = (
    <div className="space-y-2">
      {mode === "ph_switch" && (
        <div className="flex gap-2 mb-2">
          <button onClick={() => setPH("acid")} type="button"
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${ph === "acid" ? "bg-red-700 text-white" : "border border-slate-700 bg-slate-800 text-slate-300"}`}>
            Add H⁺ (acid)
          </button>
          <button onClick={() => setPH("base")} type="button"
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${ph === "base" ? "bg-blue-700 text-white" : "border border-slate-700 bg-slate-800 text-slate-300"}`}>
            Add OH⁻ (base)
          </button>
        </div>
      )}
      {FOOTER[mode]}
    </div>
  );

  return (
    <ModelShell
      title="Oxoanion Structure Gallery"
      formula="MnO₄⁻, CrO₄²⁻, Cr₂O₇²⁻, CrO₅"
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