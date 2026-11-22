"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function ZeroOrderHalfLifePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [k, setK] = useState(0.015);
  const sk = useSmooth(k);

  const r0Values = [0.2, 0.5, 1.0, 1.5, 2.0];
  const halfLives = r0Values.map(r => r / (2 * sk));
  const maxHL = Math.max(...halfLives);

  const boxRef = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(500);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { const w = Math.floor(e.contentRect.width); if (w > 0) setW(w); });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tab]);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Rate constant <M tex="k" /></>} unit="M s⁻¹" value={k} min={0.005} max={0.05} step={0.001} display={k.toFixed(3)} tone="#7C3AED" onChange={setK} />
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#7C3AED" badge={<LiveBadge value={`k = ${fmt(sk,3)}`} unit="M s⁻¹" accent="#7C3AED" />}>
        <Block tex={String.raw`t_{1/2} = \frac{[R]_0}{2k}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{slope of } t_{1/2}\ \text{vs}\ [R]_0 = \frac{1}{2k} = \frac{1}{2 \times ${fmt(sk,3)}} = ${fmt(1/(2*sk),1)}\ \mathrm{s\,M^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Half-life at different [R]₀</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[300px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">[R]₀ (M)</th><th className="px-3 py-2">t½ (s)</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {r0Values.map((r, i) => <tr key={r}><td className="px-3 py-2">{r}</td><td className="px-3 py-2">{fmt(halfLives[i],1)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Zero-order half-life is proportional to [R]₀. Double the starting amount and the half-life doubles.</>,
        <>Compare with first order where the half-life is 0.693/k and does not depend on [R]₀.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">t½ vs [R]₀: a straight line through the origin</h2>
        <div ref={boxRef} className="w-full">
          {W > 0 && (() => {
            const H = 280; const ML = 60; const MR = 20; const MT = 16; const MB = 50;
            const PW = W - ML - MR; const PH = H - MT - MB;
            const X = (r: number) => ML + (r / 2.5) * PW;
            const Y = (hl: number) => MT + PH - (hl / (maxHL * 1.1)) * PH;
            const pts = r0Values.map((r, i) => `${X(r)},${Y(halfLives[i])}`).join(" ");
            return (
              <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
                {[0,0.25,0.5,0.75,1].map(f => {
                  const v = maxHL * 1.1 * f;
                  return <g key={f}><line x1={ML} x2={W-MR} y1={Y(v)} y2={Y(v)} stroke="#F0F0F0"/><text x={ML-6} y={Y(v)+4} textAnchor="end" fontSize={10} fill="#999">{v.toFixed(0)}</text></g>;
                })}
                {[0,0.5,1,1.5,2].map(v => <g key={v}><text x={X(v)} y={MT+PH+16} textAnchor="middle" fontSize={10} fill="#999">{v}</text></g>)}
                <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={12} fill="#404040">[R]₀ (M)</text>
                <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={12} fill="#404040">t½ (s)</text>
                <line x1={X(0)} y1={Y(0)} x2={X(2.2)} y2={Y(2.2/(2*sk))} stroke="#E5E5E5" strokeWidth="2" strokeDasharray="6 3"/>
                <polyline points={pts} fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round"/>
                {r0Values.map((r, i) => <circle key={r} cx={X(r)} cy={Y(halfLives[i])} r="6" fill="white" stroke="#7C3AED" strokeWidth="2.5"/>)}
              </svg>
            );
          })()}
        </div>
        <p className="mt-2 text-xs text-neutral-500 px-1">Slope = 1/(2k) = {fmt(1/(2*sk),1)} s M⁻¹</p>
      </section>
    </div>
  );

  return <PageShell title="Zero-Order Half-Life" subtitle="t½ = [R]₀/2k. Proportional to initial concentration." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}