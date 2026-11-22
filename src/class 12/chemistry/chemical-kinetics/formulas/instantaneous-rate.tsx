"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const T_MAX = 100;

export default function InstantaneousRatePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [r0, setR0] = useState(1.0);
  const [k, setK] = useState(0.03);
  const [t0, setT0] = useState(30);
  const [dt, setDt] = useState(20);

  const sr0 = useSmooth(r0);
  const sk = useSmooth(k);
  const st0 = useSmooth(t0);
  const sdt = useSmooth(dt);

  const conc = (t: number) => sr0 * Math.exp(-sk * t);
  const instRate = sk * conc(st0);
  const t1 = Math.max(0, st0 - sdt / 2);
  const t2 = Math.min(T_MAX, st0 + sdt / 2);
  const avgRate = (conc(t1) - conc(t2)) / (t2 - t1);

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
  const H = small ? 300 : 380;
  const ML = 56; const MR = 20; const MT = 16; const MB = 50;
  const PW = W - ML - MR; const PH = H - MT - MB;
  const fs = small ? 10 : 12;
  const X = (t: number) => ML + (t / T_MAX) * PW;
  const Y = (c: number) => MT + PH - (c / (sr0 * 1.08)) * PH;

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * T_MAX;
      pts.push(`${ML + (t / T_MAX) * PW},${MT + PH - (sr0 * Math.exp(-sk * t) / (sr0 * 1.08)) * PH}`);
    }
    return pts.join(" ");
  }, [sr0, sk, PW, PH]);

  const c0 = conc(st0);
  const slope = -sk * c0;
  const tangentLen = PW * 0.25;
  const tx1 = X(st0) - tangentLen / 2;
  const ty1 = Y(c0) + (tangentLen / 2) * (-slope / (sr0 * 1.08)) * PH / (T_MAX / PW);
  const tx2 = X(st0) + tangentLen / 2;
  const ty2 = Y(c0) - (tangentLen / 2) * (-slope / (sr0 * 1.08)) * PH / (T_MAX / PW);

  const xTicks = small ? [0, 50, 100] : [0, 20, 40, 60, 80, 100];

  const controls = (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      </div>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Time <M tex="t_0" /></>} unit="s" value={t0} min={5} max={90} step={1} tone="#C0222E" onChange={setT0} />
        <Slider label={<>Chord interval <M tex="\Delta t" /></>} unit="s" value={dt} min={2} max={40} step={1} tone="#D97706" onChange={setDt} />
        <Slider label={<>Initial conc <M tex="[R]_0" /></>} unit="M" value={r0} min={0.2} max={2} step={0.1} display={r0.toFixed(1)} tone="#0EA5E9" onChange={setR0} />
        <Slider label={<>Rate constant <M tex="k" /></>} unit="s⁻¹" value={k} min={0.01} max={0.1} step={0.005} display={k.toFixed(3)} tone="#7C3AED" onChange={setK} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 space-y-1 text-sm text-neutral-600">
        <div className="flex justify-between"><span>Average rate (chord):</span><span className="font-semibold tabular-nums">{fmt(avgRate, 5)} M s⁻¹</span></div>
        <div className="flex justify-between"><span>Instantaneous rate:</span><span className="font-semibold tabular-nums text-[#C0222E]">{fmt(instRate, 5)} M s⁻¹</span></div>
        <div className="flex justify-between"><span>Difference:</span><span className="font-semibold tabular-nums">{fmt(Math.abs(instRate - avgRate), 5)}</span></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={fmt(instRate, 5)} unit="M s⁻¹" accent="#C0222E" />}>
        <Block tex={String.raw`r_{\text{inst}} = \lim_{\Delta t \to 0}\left(-\frac{\Delta[R]}{\Delta t}\right) = -\frac{d[R]}{dt}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`r_{\text{inst}} = k[R] = k \cdot [R]_0 e^{-kt} = ${fmt(sk,4)} \times ${fmt(c0,4)} = \mathbf{${fmt(instRate,5)}}\ \mathrm{M\,s^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Average vs Instantaneous</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2 font-medium">Quantity</th><th className="px-3 py-2 font-medium">Formula</th><th className="px-3 py-2 font-medium">Value (M s⁻¹)</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              <tr><td className="px-3 py-2">Average rate</td><td className="px-3 py-2">−Δ[R]/Δt</td><td className="px-3 py-2">{fmt(avgRate,5)}</td></tr>
              <tr><td className="px-3 py-2 text-[#C0222E] font-semibold">Instantaneous rate</td><td className="px-3 py-2">−d[R]/dt</td><td className="px-3 py-2 font-semibold text-[#C0222E]">{fmt(instRate,5)}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Shrink <M tex="\Delta t" /> to nearly zero. The average rate approaches the instantaneous rate and the two values converge.</>,
        <>The instantaneous rate equals <M tex="k[R]" /> at that moment. As the reaction proceeds, <M tex="[R]" /> falls, so the rate falls.</>,
        <>On the graph the instantaneous rate is the <strong>slope of the tangent</strong>. Drag <M tex="t_0" /> to see the tangent shift.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Concentration–time graph</h2>
          <span className="text-xs text-neutral-400">Tangent (red) vs chord (grey)</span>
        </div>
        <div ref={boxRef} className="mt-2 w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block touch-none select-none">
            {[0,0.25,0.5,0.75,1].map(f => {
              const v = sr0 * 1.08 * f;
              return <g key={f}><line x1={ML} x2={W-MR} y1={Y(v)} y2={Y(v)} stroke="#F0F0F0"/><text x={ML-6} y={Y(v)+4} textAnchor="end" fontSize={fs-1} fill="#999">{v.toFixed(2)}</text></g>;
            })}
            {xTicks.map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={MT} y2={MT+PH} stroke="#F5F5F5"/><text x={X(v)} y={MT+PH+16} textAnchor="middle" fontSize={fs-1} fill="#999">{v}</text></g>)}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">Time, t (s)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">[R] (M)</text>
            <polyline points={curve} fill="none" stroke="#C0222E" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
            {/* chord */}
            <line x1={X(t1)} y1={Y(conc(t1))} x2={X(t2)} y2={Y(conc(t2))} stroke="#A3A3A3" strokeWidth="2" strokeDasharray="6 3"/>
            {/* tangent */}
            <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="#C0222E" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx={X(st0)} cy={Y(c0)} r="7" fill="white" stroke="#C0222E" strokeWidth="3"/>
            <text x={X(st0)} y={MT+PH+34} textAnchor="middle" fontSize={fs} fontWeight="700" fill="#C0222E">t₀</text>
          </svg>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#C0222E]"/>Curve + tangent (instantaneous)</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-neutral-400 opacity-70"/>Chord (average over Δt)</span>
        </div>
      </section>
    </div>
  );

  return <PageShell title="Instantaneous Rate" subtitle="Rate at a single moment in time, as Δt → 0." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}