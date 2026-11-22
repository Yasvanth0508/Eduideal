"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const R = 8.314;

export default function ArrheniusEquationPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [logA, setLogA] = useState(13);
  const [Ea, setEa] = useState(60000);
  const [T, setT] = useState(300);

  const slogA = useSmooth(logA); const sEa = useSmooth(Ea); const sT = useSmooth(T);
  const A = Math.pow(10, slogA);
  const k = A * Math.exp(-sEa / (R * sT));
  const fraction = Math.exp(-sEa / (R * sT));

  const boxRef = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(640);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { const w = Math.floor(e.contentRect.width); if (w > 0) setW(w); });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tab]);

  const small = W < 480;
  const H = small ? 280 : 360;
  const ML = 60; const MR = 20; const MT = 16; const MB = 50;
  const PW = W - ML - MR; const PH = H - MT - MB;
  const fs = small ? 10 : 12;
  const TMax = 800; const TMin = 200;
  const X = (tv: number) => ML + ((tv - TMin) / (TMax - TMin)) * PW;

  const kAtT = (Tv: number) => A * Math.exp(-Ea / (R * Tv));
  const kRef = kAtT(600);
  const Y = (kv: number) => MT + PH - Math.min(1, kv / kRef) * PH;

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const Tv = TMin + (i / 120) * (TMax - TMin);
      const kv = kAtT(Tv);
      pts.push(`${X(Tv)},${Y(kv)}`);
    }
    return pts.join(" ");
  }, [logA, Ea, PW, PH]);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>log₁₀ A (frequency factor)</>} value={logA} min={8} max={15} step={0.1} display={logA.toFixed(1)} tone="#D97706" onChange={setLogA} />
        <Slider label={<>Activation energy <M tex="E_a" /></>} unit="kJ mol⁻¹" value={Ea/1000} min={20} max={150} step={1} display={(Ea/1000).toFixed(0)} tone="#C0222E" onChange={v => setEa(v * 1000)} />
        <Slider label={<>Temperature <M tex="T" /></>} unit="K" value={T} min={200} max={800} step={5} display={`${T} K`} tone="#7C3AED" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>k:</span><strong className="tabular-nums text-[#C0222E]">{k.toExponential(3)}</strong></div>
        <div className="flex justify-between"><span>e^(−Ea/RT):</span><strong className="tabular-nums">{fraction.toExponential(3)}</strong></div>
        <div className="flex justify-between"><span>Ea/RT:</span><strong className="tabular-nums">{fmt(Ea/(R*T),2)}</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={k.toExponential(3)} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`k = A\,e^{-E_a/RT}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`k = 10^{${fmt(slogA,1)}} \times e^{-${fmt(sEa/1000,0)}\times10^3\,/\,(${R}\times${Math.round(sT)})} = \mathbf{${k.toExponential(3)}}`} />
      </FormulaCard>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Arrhenius parameters</h2>
          <div className="text-sm space-y-2 text-neutral-700">
            <p><strong>A</strong> (frequency/pre-exponential factor): related to the frequency of collisions. A = 10^{fmt(slogA,1)} = {A.toExponential(2)}</p>
            <p><strong>Ea</strong> (activation energy): minimum energy for reaction. Ea = {fmt(sEa/1000,0)} kJ mol⁻¹</p>
            <p><strong>e^(−Ea/RT)</strong>: fraction of molecules with energy ≥ Ea = {fraction.toExponential(3)}</p>
          </div>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Effect of temperature</h2>
          <div className="space-y-2 text-sm text-neutral-700">
            {[300,400,500,600].map(Tv => (
              <div key={Tv} className="flex justify-between">
                <span>{Tv} K</span>
                <span className="tabular-nums font-medium">{(A * Math.exp(-Ea/(R*Tv))).toExponential(2)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <WhatToNotice items={[
        <>Higher T → smaller Ea/RT → larger e^(−Ea/RT) → larger k.</>,
        <>Higher Ea → smaller fraction → smaller k at the same temperature.</>,
        <>A and Ea are the two Arrhenius parameters. They are found by plotting log k against 1/T.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">k vs Temperature</h2>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block touch-none select-none">
            {[0,0.25,0.5,0.75,1].map(f => {
              const kv = kRef * f;
              return <g key={f}><line x1={ML} x2={W-MR} y1={Y(kv)} y2={Y(kv)} stroke="#F0F0F0"/><text x={ML-6} y={Y(kv)+4} textAnchor="end" fontSize={fs-1} fill="#999">{(kv).toExponential(1)}</text></g>;
            })}
            {[200,300,400,500,600,700,800].map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={MT} y2={MT+PH} stroke="#F5F5F5"/><text x={X(v)} y={MT+PH+16} textAnchor="middle" fontSize={fs-1} fill="#999">{v}</text></g>)}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">Temperature (K)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">k</text>
            <polyline points={curve} fill="none" stroke="#C0222E" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx={X(sT)} cy={Y(k)} r="7" fill="white" stroke="#C0222E" strokeWidth="3"/>
          </svg>
        </div>
      </section>
    </div>
  );

  return <PageShell title="Arrhenius Equation" subtitle="k = A·e^(−Ea/RT). Adjust Ea and T to see how k changes." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}