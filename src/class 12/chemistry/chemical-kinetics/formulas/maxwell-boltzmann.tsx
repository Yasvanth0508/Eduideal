"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const R = 8.314;

export default function MaxwellBoltzmannPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [T, setT] = useState(300);
  const [Ea, setEa] = useState(60000);
  const sT = useSmooth(T); const sEa = useSmooth(Ea);
  const fraction = Math.exp(-sEa / (R * sT));
  const fractionPlus10 = Math.exp(-sEa / (R * (sT + 10)));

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
  const H = small ? 280 : 380;
  const ML = 60; const MR = 20; const MT = 16; const MB = 50;
  const PW = W - ML - MR; const PH = H - MT - MB;
  const fs = small ? 10 : 12;

  const maxE = 200000;
  const X = (E: number) => ML + (E / maxE) * PW;
  const mb = (E: number, Tv: number) => {
    const kB = R;
    return Math.sqrt(2/Math.PI) * Math.sqrt(1/Math.pow(kB*Tv/1000, 3)) * E * Math.exp(-E/(kB*Tv/1000));
  };

  const scaledCurve = (Tv: number) => {
    let maxVal = 0;
    for (let i = 1; i <= 200; i++) { const v = mb(i * maxE/200, Tv); if (v > maxVal) maxVal = v; }
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const E = i * maxE/200;
      const v = mb(E, Tv) / maxVal;
      pts.push(`${X(E)},${MT + PH - v * PH * 0.9}`);
    }
    return pts.join(" ");
  };

  const curve1 = useMemo(() => scaledCurve(sT), [sT, PW, PH]);
  const curve2 = useMemo(() => scaledCurve(sT + 10), [sT, PW, PH]);

  const eaTick = X(sEa);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Temperature <M tex="T" /></>} unit="K" value={T} min={200} max={700} step={10} display={`${T} K`} tone="#C0222E" onChange={setT} />
        <Slider label={<>Activation energy <M tex="E_a" /></>} unit="kJ mol⁻¹" value={Ea/1000} min={20} max={150} step={5} display={(Ea/1000).toFixed(0)} tone="#D97706" onChange={v => setEa(v * 1000)} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Fraction at T:</span><strong className="tabular-nums text-[#C0222E]">{fraction.toExponential(3)}</strong></div>
        <div className="flex justify-between"><span>Fraction at T+10:</span><strong className="tabular-nums text-[#059669]">{fractionPlus10.toExponential(3)}</strong></div>
        <div className="flex justify-between"><span>Increase factor:</span><strong className="tabular-nums">{fmt(fractionPlus10/fraction,2)}×</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fraction.toExponential(3)}`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\frac{N_E}{N_T} = e^{-E_a/RT}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\frac{N_E}{N_T} = e^{-${fmt(sEa/1000,0)}\times10^3\,/\,(${R}\times${Math.round(sT)})} = \mathbf{${fraction.toExponential(3)}}`} />
      </FormulaCard>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">At T and T+10</h2>
          <div className="text-sm space-y-2 text-neutral-700">
            <div className="flex justify-between"><span>Fraction at {Math.round(T)} K:</span><span className="font-semibold tabular-nums text-[#C0222E]">{fraction.toExponential(3)}</span></div>
            <div className="flex justify-between"><span>Fraction at {Math.round(T)+10} K:</span><span className="font-semibold tabular-nums text-[#059669]">{fractionPlus10.toExponential(3)}</span></div>
            <div className="flex justify-between"><span>Ratio:</span><span className="font-semibold tabular-nums">{fmt(fractionPlus10/fraction,2)}×</span></div>
          </div>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Maxwell–Boltzmann curve</h2>
          <div className="text-sm text-neutral-700 space-y-1">
            <p>• The <strong>peak</strong> is the most probable kinetic energy.</p>
            <p>• At T + 10 °C the curve <strong>flattens and shifts right</strong>.</p>
            <p>• More molecules exceed <strong>Ea</strong>.</p>
            <p>• Total area under both curves is the same.</p>
          </div>
        </section>
      </div>
      <WhatToNotice items={[
        <>A small rise in T gives a large rise in the fraction above Ea. The exponential makes this amplification dramatic.</>,
        <>Increase Ea and watch the fraction drop sharply. High Ea means a slow reaction.</>,
        <>NE is the number of molecules with energy ≥ Ea. NT is the total number.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Maxwell–Boltzmann distribution</h2>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
            <defs>
              <clipPath id="mb-clip"><rect x={eaTick} y={MT} width={W-MR-eaTick} height={PH}/></clipPath>
            </defs>
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">Kinetic energy →</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">Fraction of molecules</text>
            <polyline points={curve1} fill="none" stroke="#C0222E" strokeWidth="2.5" strokeLinejoin="round"/>
            <polyline points={curve2} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="8 4"/>
            <line x1={eaTick} x2={eaTick} y1={MT} y2={MT+PH} stroke="#D97706" strokeWidth="2" strokeDasharray="6 3"/>
            <text x={eaTick+4} y={MT+20} fontSize={fs} fill="#D97706">Ea = {(Ea/1000).toFixed(0)} kJ</text>
            <polyline points={curve1} fill="#C0222E" fillOpacity="0.15" clipPath="url(#mb-clip)" stroke="none"/>
            <polyline points={curve2} fill="#059669" fillOpacity="0.15" clipPath="url(#mb-clip)" stroke="none"/>
          </svg>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#C0222E]"/>At T = {Math.round(T)} K</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#059669]"/>At T+10 = {Math.round(T)+10} K</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-amber-500"/>Ea threshold</span>
        </div>
        <p className="mt-2 text-xs text-neutral-400 px-1">Shaded areas show the fraction of molecules that can react (energy ≥ Ea).</p>
      </section>
    </div>
  );

  return <PageShell title="Maxwell–Boltzmann Distribution" subtitle="NE/NT = e^(−Ea/RT). The fraction of molecules with enough energy." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}