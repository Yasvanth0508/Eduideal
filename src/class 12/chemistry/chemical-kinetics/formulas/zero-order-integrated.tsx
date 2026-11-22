"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const T_MAX = 100;

export default function ZeroOrderIntegratedPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [r0, setR0] = useState(1.0);
  const [k, setK] = useState(0.015);
  const [t, setT] = useState(40);

  const sr0 = useSmooth(r0); const sk = useSmooth(k); const st = useSmooth(t);
  const tHalf = sr0 / (2 * sk);
  const Rt = Math.max(0, sr0 - sk * st);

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
  const Y = (c: number) => MT + PH - (c / (sr0 * 1.1)) * PH;
  const tMax = Math.min(T_MAX, sr0 / sk * 1.1);
  const xTicks = small ? [0, 50, 100] : [0, 20, 40, 60, 80, 100];

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const tv = (i / 100) * T_MAX;
      const c = Math.max(0, sr0 - sk * tv);
      pts.push(`${X(tv)},${Y(c)}`);
    }
    return pts.join(" ");
  }, [sr0, sk, PW, PH]);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Initial conc <M tex="[R]_0" /></>} unit="M" value={r0} min={0.2} max={2} step={0.1} display={r0.toFixed(1)} tone="#0EA5E9" onChange={setR0} />
        <Slider label={<>Rate constant <M tex="k" /></>} unit="M s⁻¹" value={k} min={0.005} max={0.05} step={0.001} display={k.toFixed(3)} tone="#7C3AED" onChange={setK} />
        <Slider label={<>Time <M tex="t" /></>} unit="s" value={t} min={0} max={T_MAX} step={1} tone="#C0222E" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>[R] at t:</span><strong className="tabular-nums text-[#C0222E]">{fmt(Rt)} M</strong></div>
        <div className="flex justify-between"><span>Half-life:</span><strong className="tabular-nums">{fmt(tHalf)} s</strong></div>
        <div className="flex justify-between"><span>t for [R] = 0:</span><strong className="tabular-nums">{fmt(sr0/sk)} s</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#0EA5E9" badge={<LiveBadge value={`[R] = ${fmt(Rt)} M`} unit="" accent="#0EA5E9" />}>
        <Block tex={String.raw`[R] = [R]_0 - kt`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`[R] = ${fmt(sr0,2)} - ${fmt(sk,3)} \times ${Math.round(st)} = \mathbf{${fmt(Rt)}}\ \mathrm{M}`} />
      </FormulaCard>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Half-life</h2>
          <Block tex={String.raw`t_{1/2} = \frac{[R]_0}{2k} = \frac{${fmt(sr0,2)}}{2 \times ${fmt(sk,3)}} = ${fmt(tHalf)}\ \mathrm{s}`} />
          <p className="mt-2 text-sm text-neutral-600">Half-life is <strong>proportional to [R]₀</strong>. A larger starting amount takes longer to halve.</p>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Graph type</h2>
          <p className="text-sm text-neutral-700">[R] vs t is a <strong>straight line</strong> with slope −k.</p>
          <Block tex={String.raw`\text{slope} = -k = -${fmt(sk,3)}\ \mathrm{M\,s^{-1}}`} />
        </section>
      </div>
      <WhatToNotice items={[
        <>The graph is a straight line falling to zero. The rate is constant at all concentrations.</>,
        <>Increase [R]₀ and the half-life grows proportionally. That is unique to zero order.</>,
        <>When the line hits zero, the reactant is completely consumed.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Zero-order: [R] vs time</h2>
          <span className="text-xs text-neutral-400">Straight line, slope = −k</span>
        </div>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block touch-none select-none">
            {[0,0.25,0.5,0.75,1].map(f => {
              const v = sr0 * 1.1 * f;
              return <g key={f}><line x1={ML} x2={W-MR} y1={Y(v)} y2={Y(v)} stroke="#F0F0F0"/><text x={ML-6} y={Y(v)+4} textAnchor="end" fontSize={fs-1} fill="#999">{v.toFixed(2)}</text></g>;
            })}
            {xTicks.map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={MT} y2={MT+PH} stroke="#F5F5F5"/><text x={X(v)} y={MT+PH+16} textAnchor="middle" fontSize={fs-1} fill="#999">{v}</text></g>)}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">Time, t (s)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">[R] (M)</text>
            <polyline points={curve} fill="none" stroke="#0EA5E9" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
            <line x1={X(st)} x2={X(st)} y1={Y(Rt)} y2={MT+PH} stroke="#A3A3A3" strokeDasharray="4 4" strokeWidth="1"/>
            <line x1={ML} x2={X(st)} y1={Y(Rt)} y2={Y(Rt)} stroke="#A3A3A3" strokeDasharray="4 4" strokeWidth="1"/>
            <circle cx={X(st)} cy={Y(Rt)} r="7" fill="white" stroke="#0EA5E9" strokeWidth="3"/>
            {tHalf <= T_MAX && <line x1={X(tHalf)} x2={X(tHalf)} y1={MT} y2={MT+PH} stroke="#D97706" strokeDasharray="6 3" strokeWidth="1.5"/>}
            {tHalf <= T_MAX && <text x={X(tHalf)+4} y={MT+16} fontSize={fs} fill="#D97706">t½</text>}
          </svg>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#0EA5E9]"/>Zero-order decay</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-amber-500"/>Half-life t½</span>
        </div>
      </section>
    </div>
  );

  return <PageShell title="Zero-Order Integrated Equation" subtitle="[R] = [R]₀ − kt. Rate is independent of concentration." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}