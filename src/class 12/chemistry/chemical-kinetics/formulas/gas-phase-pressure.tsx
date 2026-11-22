"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const T_MAX = 300;

export default function GasPhasePressurePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [p0, setP0] = useState(0.5);
  const [k, setK] = useState(0.015);
  const [t, setT] = useState(100);

  const sp0 = useSmooth(p0); const sk = useSmooth(k); const st = useSmooth(t);
  const pA = sp0 * Math.exp(-sk * st);
  const pT = sp0 + (sp0 - pA);
  const kCalc = (2.303 / st) * Math.log10(sp0 / pA);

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
  const ML = 56; const MR = 20; const MT = 16; const MB = 50;
  const PW = W - ML - MR; const PH = H - MT - MB;
  const fs = small ? 10 : 12;
  const X = (tv: number) => ML + (tv / T_MAX) * PW;
  const Y = (p: number) => MT + PH - (p / (sp0 * 2.1)) * PH;
  const xTicks = small ? [0, 150, 300] : [0, 60, 120, 180, 240, 300];

  const pACurve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const tv = (i / 120) * T_MAX;
      const p = sp0 * Math.exp(-sk * tv);
      pts.push(`${X(tv)},${Y(p)}`);
    }
    return pts.join(" ");
  }, [sp0, sk, PW, PH]);

  const pTCurve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const tv = (i / 120) * T_MAX;
      const p = sp0 * Math.exp(-sk * tv);
      const ptv = sp0 + (sp0 - p);
      pts.push(`${X(tv)},${Y(ptv)}`);
    }
    return pts.join(" ");
  }, [sp0, sk, PW, PH]);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Initial pressure <M tex="P_0" /></>} unit="atm" value={p0} min={0.1} max={1.5} step={0.05} display={p0.toFixed(2)} tone="#0EA5E9" onChange={setP0} />
        <Slider label={<>Rate constant <M tex="k" /></>} unit="s⁻¹" value={k} min={0.005} max={0.05} step={0.005} display={k.toFixed(3)} tone="#7C3AED" onChange={setK} />
        <Slider label={<>Time <M tex="t" /></>} unit="s" value={t} min={1} max={T_MAX} step={1} tone="#C0222E" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>pA at t:</span><strong className="tabular-nums text-[#C0222E]">{fmt(pA,4)} atm</strong></div>
        <div className="flex justify-between"><span>Pₜ at t:</span><strong className="tabular-nums">{fmt(pT,4)} atm</strong></div>
        <div className="flex justify-between"><span>k (derived):</span><strong className="tabular-nums">{fmt(kCalc,5)} s⁻¹</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#0EA5E9" badge={<LiveBadge value={`pA = ${fmt(pA,4)}`} unit="atm" accent="#0EA5E9" />}>
        <Block tex={String.raw`p_A = 2P_0 - P_t`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`k = \frac{2.303}{t}\log\frac{P_0}{2P_0 - P_t} = \frac{2.303}{t}\log\frac{P_0}{p_A}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200 mt-1" />
        <Block tex={String.raw`k = \frac{2.303}{${Math.round(st)}}\log\frac{${fmt(sp0,3)}}{${fmt(pA,4)}} = \mathbf{${fmt(kCalc,5)}}\ \mathrm{s^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Derivation: A(g) → B(g) + C(g)</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2"></th><th className="px-3 py-2">A</th><th className="px-3 py-2">B</th><th className="px-3 py-2">C</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              <tr><td className="px-3 py-2 font-medium">t = 0</td><td className="px-3 py-2">P₀</td><td className="px-3 py-2">0</td><td className="px-3 py-2">0</td></tr>
              <tr><td className="px-3 py-2 font-medium">t</td><td className="px-3 py-2">P₀ − x</td><td className="px-3 py-2">x</td><td className="px-3 py-2">x</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-neutral-700">Pₜ = (P₀ − x) + x + x = P₀ + x, so x = Pₜ − P₀ and pA = P₀ − x = 2P₀ − Pₜ.</p>
      </section>
      <WhatToNotice items={[
        <>Never put Pₜ directly in the log. Always find pA = 2P₀ − Pₜ first.</>,
        <>This derivation assumes only A is present at the start and A → B + C (one molecule becomes two).</>,
        <>For other stoichiometries, redo the ICE table before writing pA.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">pA and Pₜ vs time</h2>
        </div>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block touch-none select-none">
            {[0,0.25,0.5,0.75,1].map(fi => {
              const v = sp0 * 2.1 * fi;
              return <g key={fi}><line x1={ML} x2={W-MR} y1={Y(v)} y2={Y(v)} stroke="#F0F0F0"/><text x={ML-6} y={Y(v)+4} textAnchor="end" fontSize={fs-1} fill="#999">{v.toFixed(2)}</text></g>;
            })}
            {xTicks.map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={MT} y2={MT+PH} stroke="#F5F5F5"/><text x={X(v)} y={MT+PH+16} textAnchor="middle" fontSize={fs-1} fill="#999">{v}</text></g>)}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">Time, t (s)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">Pressure (atm)</text>
            <polyline points={pACurve} fill="none" stroke="#C0222E" strokeWidth="2.5" strokeLinejoin="round"/>
            <polyline points={pTCurve} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx={X(st)} cy={Y(pA)} r="6" fill="white" stroke="#C0222E" strokeWidth="3"/>
            <circle cx={X(st)} cy={Y(pT)} r="6" fill="white" stroke="#059669" strokeWidth="3"/>
          </svg>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#C0222E]"/>pA (falls)</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#059669]"/>Pₜ (rises)</span>
        </div>
      </section>
    </div>
  );

  return <PageShell title="Gas-Phase Reactions from Pressure" subtitle="pA = 2P₀ − Pₜ. Use pressure in place of concentration." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}