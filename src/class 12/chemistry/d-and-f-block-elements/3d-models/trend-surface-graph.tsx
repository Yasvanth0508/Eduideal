"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  V3, makeLabel, disposeMolecule,
  ModelShell, useModel3D, LegendItem,
} from "./model-ui";

type TrendMode = "mp" | "atomisation" | "radius" | "density";
const MODES: { key: TrendMode; label: string }[] = [
  { key: "mp",          label: "Melting Point" },
  { key: "atomisation", label: "Atomisation ΔH" },
  { key: "radius",      label: "Atomic Radius" },
  { key: "density",     label: "Density" },
];

type SeriesKey = "3d" | "4d" | "5d";

const SYMS_3D = ["Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn"];
const SYMS_4D = ["Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd"];
const SYMS_5D = ["La","Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg"];

const DATA: Record<TrendMode, Record<SeriesKey, number[]>> = {
  mp: {
    "3d": [1814,1941,2183,2180,1519,1811,1768,1728,1358,693],
    "4d": [1795,2128,2750,2896,2430,2607,2237,1828,1235,594],
    "5d": [1193,2506,3290,3695,3459,3306,2719,2041,1337,234],
  },
  atomisation: {
    "3d": [376,469,515,398,279,418,427,431,339,130],
    "4d": [422,609,719,658,660,660,556,377,284,112],
    "5d": [402,619,782,849,774,787,669,565,368,61],
  },
  radius: {
    "3d": [162,147,134,128,127,126,125,124,128,134],
    "4d": [180,160,146,139,136,134,134,137,144,151],
    "5d": [187,159,146,139,137,135,136,139,144,151],
  },
  density: {
    "3d": [2.99,4.51,6.11,7.19,7.44,7.87,8.90,8.91,8.92,7.13],
    "4d": [4.47,6.52,8.57,10.22,11.5,12.37,12.41,12.02,10.49,8.65],
    "5d": [6.15,13.31,16.65,19.25,21.02,22.59,22.56,21.45,19.32,13.53],
  },
};

const SERIES_COLORS: Record<SeriesKey, number> = {
  "3d": 0x60a5fa,
  "4d": 0x34d399,
  "5d": 0xfbbf24,
};

const UNITS: Record<TrendMode, string> = {
  mp: "K",
  atomisation: "kJ/mol",
  radius: "pm",
  density: "g/cm³",
};

function buildSurface(mode: TrendMode): THREE.Group {
  const g = new THREE.Group();
  const seriesKeys: SeriesKey[] = ["3d", "4d", "5d"];
  const allVals = seriesKeys.flatMap((s) => DATA[mode][s]);
  const minV = Math.min(...allVals);
  const maxV = Math.max(...allVals);
  const norm = (v: number) => ((v - minV) / (maxV - minV)) * 4.0;
  const nx = 10; const nz = 3;
  const xSp = 1.1; const zSp = 1.6;
  const xOff = -(nx - 1) * xSp / 2;
  const zOff = -(nz - 1) * zSp / 2;

  seriesKeys.forEach((sk, si) => {
    const vals = DATA[mode][sk];
    const syms = sk === "3d" ? SYMS_3D : sk === "4d" ? SYMS_4D : SYMS_5D;
    const col = SERIES_COLORS[sk];

    vals.forEach((v, xi) => {
      const x = xOff + xi * xSp;
      const z = zOff + si * zSp;
      const y = norm(v) - 2.0;
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, norm(v), 10),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 }),
      );
      pole.position.set(x, y - norm(v) / 2 + norm(v) / 2 - 2.0, z);
      g.add(pole);
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 12, 10),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.2 }),
      );
      ball.position.set(x, y, z);
      g.add(ball);
      if (si === 0) {
        const lbl = makeLabel(syms[xi], "#94a3b8", 28, 180, 70);
        lbl.position.set(x, -2.4, z);
        g.add(lbl);
      }
    });

    // connect points with lines
    for (let xi = 0; xi < nx - 1; xi++) {
      const x1 = xOff + xi * xSp;
      const x2 = xOff + (xi + 1) * xSp;
      const z  = zOff + si * zSp;
      const y1 = norm(vals[xi]) - 2.0;
      const y2 = norm(vals[xi + 1]) - 2.0;
      const lineMat = new THREE.LineBasicMaterial({ color: col });
      const lineGeo = new THREE.BufferGeometry().setFromPoints([V3(x1, y1, z), V3(x2, y2, z)]);
      g.add(new THREE.Line(lineGeo, lineMat));
    }

    const seriesLbl = makeLabel(`${sk} series`, "#e2e8f0", 36, 220, 90);
    seriesLbl.position.set(xOff - 1.0, -1.5, zOff + si * zSp);
    g.add(seriesLbl);
  });

  const title = makeLabel(`${mode === "mp" ? "Melting Point" : mode === "atomisation" ? "Enthalpy of Atomisation" : mode === "radius" ? "Atomic Radius" : "Density"} (${UNITS[mode]})`, "#e2e8f0", 42, 640, 100);
  title.position.set(0, 2.8, 0);
  g.add(title);

  return g;
}

const LEGEND: LegendItem[] = [
  { color: "#60a5fa", label: "3d series (Sc–Zn)" },
  { color: "#34d399", label: "4d series (Y–Cd)" },
  { color: "#fbbf24", label: "5d series (La,Hf–Hg)" },
];

const FOOTER: Record<TrendMode, React.ReactNode> = {
  mp: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p>Melting point rises towards the middle of each series (maximum unpaired electrons → strongest metallic bonding), then falls. <strong className="text-amber-300">Mn, Tc and Re show sudden dips</strong> because their d⁵ half-filled configuration makes those electrons less available for bonding. W (3695 K) is the highest m.p. of any metal.</p>
    </div>
  ),
  atomisation: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p>Enthalpy of atomisation tracks the same middle-peak trend as m.p. <strong className="text-green-300">Zn (3d), Cd (4d) and Hg (5d) are always the lowest</strong> in their series (d¹⁰, no contribution to metallic bonding). The 5d series is the highest because larger d-orbitals give stronger metal-metal bonding.</p>
    </div>
  ),
  radius: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p>Radius falls initially (Zeff increases, d-screening is weak), becomes nearly constant in the middle (screening balances Zeff), then rises slightly at the end (d¹⁰ screening). <strong className="text-sky-300">The 4d and 5d radii are almost identical</strong> because lanthanoid contraction removes the expected size increase on descending.</p>
    </div>
  ),
  density: (
    <div className="space-y-1 leading-relaxed text-slate-300">
      <p>Density increases across the 3d series (Ti→Cu) because atomic mass rises while radius falls. The 5d series metals are the densest (Os, Ir, Pt are among the densest known substances). Hg is unusually low because of its liquid state and relativistic contraction.</p>
    </div>
  ),
};

export default function TrendSurfaceGraph({ preview = false }: { preview?: boolean } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef   = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<TrendMode>("mp");
  const [rotating, setRotating] = useState(true);

  const build = useCallback(() => buildSurface(mode), [mode]);
  const { rebuildMolecule, zoomIn, zoomOut, resetView } = useModel3D(mountRef, build, rotating, {
    cameraPosition: V3(0, 4, 14),
    showGrid: true,
  });

  useEffect(() => { rebuildMolecule(() => buildSurface(mode)); }, [mode, rebuildMolecule]);

  return (
    <ModelShell
      title="Property Trend Surface"
      formula="3d / 4d / 5d across all three series"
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