"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const T_MAX = 150;

export default function FirstOrderIntegratedPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [r0, setR0] = useState(1.0);
  const [k, setK] = useState(0.03);
  const [t, setT] = useState(40);

  const sr0 = useSmooth(r0); const sk = useSmooth(k); const st = useSmooth(t);
  const Rt = sr0 * Math.exp(-sk * st);
  const lnRt = Math.log(Rt);
  const lnR0 = Math.log(sr0);
  const tHalf = Math.log(2) / sk;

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
  const X = (tv: number) => ML + (tv / T_MAX) * PW;
  const xTicks = small ? [0, 75, 150] : [0, 30, 60, 90, 120, 150];

  const concCurve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const tv = (i / 120) * T_MAX;
      const c = sr0 * Math.exp(-sk * tv);
      pts.push(`${X(tv)},${MT + PH - (c / (sr0 * 1.1)) * PH}`);
    }
    return pts.join(" ");
  }, [sr0, sk, PW, PH]);

  const lnMin = Math.log(sr0 * Math.exp(-sk * T_MAX));
  const lnMax = Math.log(sr0 * 1.1);
  const lnRange = lnMax - lnMin;
  const Yln = (ln: number) => MT + PH - ((ln - lnMin) / lnRange) * PH;

  const lnCurve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const tv = (i / 120) * T_MAX;
      const ln = Math.log(sr0 * Math.exp(-sk * tv));
      pts.push(`${X(tv)},${Yln(ln)}`);
    }
    return pts.join(" ");
  }, [sr0, sk, PW, PH]);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Initial conc <M tex="[R]_0" /></>} unit="M" value={r0} min={0.2} max={2} step={0.1} display={r0.toFixed(1)} tone="#0EA5E9" onChange={setR0} />
        <Slider label={<>Rate constant <M tex="k" /></>} unit="s⁻¹" value={k} min={0.005} max={0.1} step={0.005} display={k.toFixed(3)} tone="#7C3AED" onChange={setK} />
        <Slider label={<>Time <M tex="t" /></>} unit="s" value={t} min={0} max={T_MAX} step={1} tone="#C0222E" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>[R] at t:</span><strong className="tabular-nums text-[#C0222E]">{fmt(Rt)} M</strong></div>
        <div className="flex justify-between"><span>ln[R]:</span><strong className="tabular-nums">{fmt(lnRt)}</strong></div>
        <div className="flex justify-between"><span>Half-life:</span><strong className="tabular-nums">{fmt(tHalf,1)} s</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`[R] = ${fmt(Rt)} M`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\ln[R] = \ln[R]_0 - kt`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\ln[R] = ${fmt(lnR0,3)} - ${fmt(sk,4)} \times ${Math.round(st)} = \mathbf{${fmt(lnRt,3)}}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200 mt-1" />
        <Block tex={String.raw`k = \frac{2.303}{t}\log\frac{[R]_0}{[R]} = \frac{2.303}{${Math.round(st)}}\log\frac{${fmt(sr0,2)}}{${fmt(Rt,4)}} = ${fmt(sk,4)}\ \mathrm{s^{-1}}`} />
      </FormulaCard>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Half-life</h2>
          <Block tex={String.raw`t_{1/2} = \frac{0.693}{k} = \frac{0.693}{${fmt(sk,4)}} = ${fmt(tHalf,1)}\ \mathrm{s}`} />
          <p className="mt-2 text-sm text-neutral-600"><strong>Independent</strong> of [R]₀. Change [R]₀ above and watch this value stay the same.</p>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Graph types</h2>
          <div className="text-sm space-y-1 text-neutral-700">
            <p><strong>[R] vs t:</strong> exponential decay curve</p>
            <p><strong>ln[R] vs t:</strong> straight line, slope = −k</p>
            <p><strong>log([R]₀/[R]) vs t:</strong> straight line, slope = k/2.303</p>
          </div>
        </section>
      </div>
      <WhatToNotice items={[
        <>Change [R]₀ and watch the half-life stay constant. That is unique to first order.</>,
        <>The ln[R] vs t plot is a straight line. If your data is first order, that plot will be straight.</>,
        <>The rate falls exponentially: each equal time interval removes the same fraction, not the same amount.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Both plots side by side</h2>
        </div>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H * 2 + 20} viewBox={`0 0 ${W} ${H * 2 + 20}`} className="block touch-none select-none">
            {/* [R] vs t */}
            {[0,0.25,0.5,0.75,1].map(f => {
              const v = sr0 * 1.1 * f;
              const y = MT + PH - (v / (sr0 * 1.1)) * PH;
              return <g key={f}><line x1={ML} x2={W-MR} y1={y} y2={y} stroke="#F0F0F0"/><text x={ML-6} y={y+4} textAnchor="end" fontSize={fs-1} fill="#999">{v.toFixed(2)}</text></g>;
            })}
            {xTicks.map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={MT} y2={MT+PH} stroke="#F5F5F5"/><text x={X(v)} y={MT+PH+16} textAnchor="middle" fontSize={fs-1} fill="#999">{v}</text></g>)}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={MT+PH+34} textAnchor="middle" fontSize={fs} fill="#404040">t (s)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">[R] (M)</text>
            <polyline points={concCurve} fill="none" stroke="#C0222E" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
            <line x1={X(st)} x2={X(st)} y1={MT + PH - (Rt/(sr0*1.1))*PH} y2={MT+PH} stroke="#A3A3A3" strokeDasharray="4 4" strokeWidth="1"/>
            <circle cx={X(st)} cy={MT + PH - (Rt/(sr0*1.1))*PH} r="6" fill="white" stroke="#C0222E" strokeWidth="3"/>
            {/* ln[R] vs t */}
            {(() => {
              const off = H + 20;
              return <>
                {[0,0.25,0.5,0.75,1].map(f => {
                  const v = lnMin + lnRange * f;
                  return <g key={f}><line x1={ML} x2={W-MR} y1={off + MT + PH - f*PH} y2={off + MT + PH - f*PH} stroke="#F0F0F0"/><text x={ML-6} y={off+MT+PH-f*PH+4} textAnchor="end" fontSize={fs-1} fill="#999">{v.toFixed(1)}</text></g>;
                })}
                {xTicks.map(v => <g key={v}><text x={X(v)} y={off+MT+PH+16} textAnchor="middle" fontSize={fs-1} fill="#999">{v}</text></g>)}
                <line x1={ML} x2={ML} y1={off+MT} y2={off+MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <line x1={ML} x2={W-MR} y1={off+MT+PH} y2={off+MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <text x={ML+PW/2} y={off+MT+PH+34} textAnchor="middle" fontSize={fs} fill="#404040">t (s)</text>
                <text transform={`translate(12 ${off+MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#7C3AED">ln[R]</text>
                <polyline points={lnCurve.split(" ").map(pt => { const [px,py] = pt.split(","); return `${px},${off+parseFloat(py)}`; }).join(" ")} fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round"/>
                <circle cx={X(st)} cy={off + Yln(lnRt)} r="6" fill="white" stroke="#7C3AED" strokeWidth="3"/>
                <text x={X(T_MAX)} y={off + Yln(lnRt) - 8} textAnchor="end" fontSize={fs} fill="#7C3AED">slope = −k</text>
              </>;
            })()}
          </svg>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#C0222E]"/>[R] vs t (curved)</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-[#7C3AED]"/>ln[R] vs t (straight)</span>
        </div>
      </section>
    </div>
  );

  return <PageShell title="First-Order Integrated Equation" subtitle="ln[R] = ln[R]₀ − kt. The ln plot is a straight line." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}