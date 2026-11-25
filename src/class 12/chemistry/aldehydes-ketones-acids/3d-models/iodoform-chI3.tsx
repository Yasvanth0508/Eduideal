"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  CPK, V, makeSphere, makeBond, makeDoubleBond, makeLabel,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type ViewMode = "structure" | "reaction" | "comparison";

const MODES: { key: ViewMode; label: string }[] = [
  { key: "structure",   label: "CHI₃ Structure" },
  { key: "reaction",    label: "Haloform Reaction" },
  { key: "comparison",  label: "CHCl₃ vs CHI₃" },
];

function buildCHI3(cx: number, cy: number, cz: number, group: THREE.Group, color = CPK.I.color) {
  const C  = V(cx, cy, cz);
  const H  = V(cx,  cy + 0.9, cz + 0.6);
  // Three I atoms in trigonal pyramidal arrangement
  const I1 = V(cx - 1.4, cy - 0.65, cz - 0.5);
  const I2 = V(cx + 1.4, cy - 0.65, cz - 0.5);
  const I3 = V(cx,       cy - 0.65, cz + 1.5);

  group.add(makeBond(C, H,  0x94a3b8, 0.06));
  group.add(makeBond(C, I1, 0x64748b, 0.09));
  group.add(makeBond(C, I2, 0x64748b, 0.09));
  group.add(makeBond(C, I3, 0x64748b, 0.09));

  const cAtom = makeSphere(CPK.C.radius, CPK.C.color);
  cAtom.position.copy(C);
  group.add(cAtom);
  const hAtom = makeSphere(CPK.H.radius, CPK.H.color);
  hAtom.position.copy(H);
  group.add(hAtom);
  [I1, I2, I3].forEach((pos) => {
    const ia = makeSphere(CPK.I.radius, color);
    ia.position.copy(pos);
    group.add(ia);
  });
}

function buildMolecule(mode: ViewMode): THREE.Group {
  const group = new THREE.Group();

  if (mode === "structure") {
    buildCHI3(0, 0, 0, group);

    const lI = makeLabel("I", "#a78bfa", 44);
    lI.position.set(-2.0, -0.9, -0.3);
    group.add(lI);
    const lI2 = makeLabel("I", "#a78bfa", 44);
    lI2.position.set(2.0, -0.9, -0.3);
    group.add(lI2);
    const lI3 = makeLabel("I", "#a78bfa", 44);
    lI3.position.set(0, -0.9, 2.0);
    group.add(lI3);

    const lH = makeLabel("H", "#f4f4f5", 44);
    lH.position.set(0.4, 1.4, 0.8);
    group.add(lH);

    const lShape = makeLabel("Trigonal pyramidal", "#fbbf24", 40);
    lShape.position.set(0, 2.2, 0);
    group.add(lShape);

    const lYellow = makeLabel("Yellow crystalline solid", "#fde68a", 36);
    lYellow.position.set(0, -2.4, 0);
    group.add(lYellow);
  }

  if (mode === "reaction") {
    // Methyl ketone R-CO-CH₃ on the left
    const C1 = V(-2.5,  0.4, 0);
    const C2 = V(-1.2,  0.4, 0);
    const O  = V(-1.2,  1.5, 0);
    const C3 = V( 0.0,  0.4, 0);  // CH₃ that becomes CHI₃
    const R  = V(-3.5,  0.4, 0);

    group.add(makeBond(C1, R, 0x94a3b8, 0.07));
    makeDoubleBond(C2, O, group, 0xef4444);
    group.add(makeBond(C1, C2, 0x94a3b8, 0.08));
    group.add(makeBond(C2, C3, 0x94a3b8, 0.08));
    [C1, C2, C3].forEach((p) => {
      const c = makeSphere(CPK.C.radius, CPK.C.color);
      c.position.copy(p);
      group.add(c);
    });
    const oAtom = makeSphere(CPK.O.radius, CPK.O.color);
    oAtom.position.copy(O);
    group.add(oAtom);
    const rAtom = makeSphere(CPK.R.radius, CPK.R.color);
    rAtom.position.copy(R);
    group.add(rAtom);

    const lReact = makeLabel("R-CO-CH₃", "#fca5a5", 42);
    lReact.position.set(-2.0, -1.0, 0);
    group.add(lReact);

    const arrGeo = new THREE.BufferGeometry().setFromPoints([V(1.2, 0.4, 0), V(2.4, 0.4, 0)]);
    group.add(new THREE.Line(arrGeo, new THREE.LineBasicMaterial({ color: 0xfbbf24 })));
    const lCond = makeLabel("I₂ + NaOH", "#fbbf24", 38);
    lCond.position.set(1.8, 1.0, 0);
    group.add(lCond);

    // CHI₃ product on the right
    buildCHI3(3.5, 0, 0, group);
    const lProd = makeLabel("CHI₃ ↓ yellow", "#fde68a", 40);
    lProd.position.set(3.5, -2.3, 0);
    group.add(lProd);

    const lPlus = makeLabel("+ RCOONa", "#86efac", 38);
    lPlus.position.set(3.5, 2.3, 0);
    group.add(lPlus);
  }

  if (mode === "comparison") {
    // CHCl₃ on the left
    const lGrp = new THREE.Group();
    const CC  = V(0, 0, 0);
    const HH  = V(0, 0.9, 0.6);
    const Cl1 = V(-1.1, -0.65, -0.4);
    const Cl2 = V( 1.1, -0.65, -0.4);
    const Cl3 = V( 0,   -0.65,  1.2);
    lGrp.add(makeBond(CC, HH,  0x94a3b8, 0.06));
    [Cl1, Cl2, Cl3].forEach((p) => { lGrp.add(makeBond(CC, p, 0x64748b, 0.08)); });
    const ccAtom = makeSphere(CPK.C.radius, CPK.C.color);
    ccAtom.position.copy(CC);
    lGrp.add(ccAtom);
    const hhAtom = makeSphere(CPK.H.radius, CPK.H.color);
    hhAtom.position.copy(HH);
    lGrp.add(hhAtom);
    [Cl1, Cl2, Cl3].forEach((p) => {
      const cl = makeSphere(CPK.Cl.radius, CPK.Cl.color);
      cl.position.copy(p);
      lGrp.add(cl);
    });
    lGrp.position.x = -2.8;
    group.add(lGrp);
    const lCl = makeLabel("CHCl₃ (chloroform)", "#86efac", 38);
    lCl.position.set(-2.8, -2.3, 0);
    group.add(lCl);

    // CHI₃ on the right
    const rGrp = new THREE.Group();
    buildCHI3(0, 0, 0, rGrp);
    rGrp.position.x = 2.8;
    group.add(rGrp);
    const lI = makeLabel("CHI₃ (iodoform)", "#c4b5fd", 38);
    lI.position.set(2.8, -2.3, 0);
    group.add(lI);

    const line = new THREE.BufferGeometry().setFromPoints([V(0, -2.2, 0), V(0, 2.2, 0)]);
    group.add(new THREE.Line(line, new THREE.LineBasicMaterial({ color: 0x334155 })));

    const lSize = makeLabel("I is much larger than Cl", "#fbbf24", 36);
    lSize.position.set(0, 2.5, 0);
    group.add(lSize);
  }

  return group;
}

const LEGEND: LegendItem[] = [
  { color: "#3f3f46", label: "Carbon (C)" },
  { color: "#f4f4f5", label: "Hydrogen (H)" },
  { color: "#7c3aed", label: "Iodine (I)" },
  { color: "#22c55e", label: "Chlorine (Cl)" },
];

export default function IodoformCHI3({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ViewMode>("structure");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildMolecule(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V(0, 1.5, 9),
  });

  useEffect(() => { rebuildMolecule(() => buildMolecule(mode)); }, [mode, rebuildMolecule]);

  const footerContent: Record<ViewMode, React.ReactNode> = {
    "structure": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-purple-300">CHI₃ (iodoform): </strong>Trigonal pyramidal molecule. The central carbon has one H and three large iodine atoms. This distinctive shape and the yellow colour make it easy to identify.</p>
        <p><strong className="text-amber-300">Yellow solid: </strong>The yellow colour and antiseptic smell of CHI₃ are the visible signals of a positive iodoform test. Used to detect CH₃CO– or CH₃CH(OH)– groups.</p>
      </div>
    ),
    "reaction": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-white">Haloform reaction: </strong>A methyl ketone (R–CO–CH₃) reacts with I₂ in NaOH. The three α-hydrogens of the CH₃ group are replaced one by one by I. Then the C–CI₃ bond is cleaved by OH⁻.</p>
        <p><strong className="text-white">Products: </strong>CHI₃ precipitates as a yellow solid + sodium carboxylate RCOONa.</p>
        <p><strong className="text-white">Only for: </strong>CH₃CO– group (methyl ketones + ethanal) and CH₃CH(OH)– secondary alcohols (oxidised in situ to methyl ketones).</p>
      </div>
    ),
    "comparison": (
      <div className="space-y-1 leading-relaxed text-slate-300">
        <p><strong className="text-green-300">CHCl₃ (chloroform): </strong>Colourless liquid. Similar shape but Cl is much smaller than I. Used as a solvent historically.</p>
        <p><strong className="text-purple-300">CHI₃ (iodoform): </strong>Yellow solid. The large iodine atoms make the molecule heavier and more crystalline. Iodine's high polarisability contributes to the yellow colour.</p>
        <p><strong className="text-white">Why use I₂? </strong>CHI₃ is a solid — easily seen as a precipitate. CHCl₃ and CHBr₃ are liquids, making visual confirmation harder.</p>
      </div>
    ),
  };

  return (
    <ModelShell
      title="Iodoform (CHI₃) Structure"
      formula="CHI₃"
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