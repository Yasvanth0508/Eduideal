"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function RadioactiveDecayPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [tHalf, setTHalf] = useState(5730);
  const [activity, setActivity] = useState(80);
  const sTH = useSmooth(tHalf); const sA = useSmooth(activity);
  const k = 0.693 / sTH;
  const age = (2.303 / k) * Math.log10(100 / sA);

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
  const H = small ? 260 : 340;
  const ML = 60; const MR = 20; const MT = 16; const MB = 50;
  const PW = W - ML - MR; const PH = H - MT - MB;
  const fs = small ? 10 : 12;
  const tMax = tHalf * 5;
  const X = (tv: number) => ML + (tv / tMax) * PW;
  const Y = (a: number) => MT + PH - (a / 110) * PH;

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const tv = (i / 120) * tMax;
      const a = 100 * Math.exp(-k * tv);
      pts.push(`${X(tv)},${Y(a)}`);
    }
    return pts.join(" ");
  }, [tHalf, k, PW, PH]);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Half-life of isotope</>} unit="yr" value={tHalf} min={100} max={15000} step={100} display={tHalf.toLocaleString()} tone="#7C3AED" onChange={setTHalf} />
        <Slider label={<>Remaining activity <M tex="A/A_0" /></>} unit="%" value={activity} min={5} max={99} step={1} display={`${activity}%`} tone="#C0222E" onChange={setActivity} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>k:</span><strong className="tabular-nums">{fmt(k,8)} yr⁻¹</strong></div>
        <div className="flex justify-between"><span>Age:</span><strong className="tabular-nums text-[#C0222E]">{Math.round(age).toLocaleString()} yr</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${Math.round(age).toLocaleString()} yr`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`k = \frac{0.693}{t_{1/2}}, \quad t = \frac{2.303}{k}\log\frac{A_0}{A}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`k = \frac{0.693}{${Math.round(sTH).toLocaleString()}} = ${fmt(k,8)}\ \mathrm{yr^{-1}}`} />
        <Block tex={String.raw`t = \frac{2.303}{${fmt(k,8)}}\log\frac{100}{${Math.round(sA)}} = \mathbf{${Math.round(age).toLocaleString()}}\ \mathrm{yr}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Common isotopes</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[300px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Isotope</th><th className="px-3 py-2">Half-life</th><th className="px-3 py-2">Used for</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              {[["¹⁴C","5730 yr","Archaeological dating"],["²²⁶Ra","1601 yr","Medical sources"],["²³⁸U","4.5 × 10⁹ yr","Geological dating"]].map(([iso,hl,use]) => <tr key={iso}><td className="px-3 py-2">{iso}</td><td className="px-3 py-2">{hl}</td><td className="px-3 py-2 text-neutral-500">{use}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Living trees are taken as 100% activity. Use the remaining percentage directly.</>,
        <>Use 80 (not 20) for "80% activity remaining": A₀ = 100 and A = 80.</>,
        <>All radioactive decay is first order. The half-life is constant.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Activity vs time</h2>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
            {[0,25,50,75,100].map(v => <g key={v}><line x1={ML} x2={W-MR} y1={Y(v)} y2={Y(v)} stroke="#F0F0F0"/><text x={ML-6} y={Y(v)+4} textAnchor="end" fontSize={fs-1} fill="#999">{v}</text></g>)}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">Time (yr)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">Activity %</text>
            <polyline points={curve} fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round"/>
            <line x1={ML} x2={X(age)} y1={Y(sA)} y2={Y(sA)} stroke="#A3A3A3" strokeDasharray="4 4" strokeWidth="1"/>
            <line x1={X(age)} x2={X(age)} y1={Y(sA)} y2={MT+PH} stroke="#A3A3A3" strokeDasharray="4 4" strokeWidth="1"/>
            <circle cx={X(age)} cy={Y(sA)} r="7" fill="white" stroke="#C0222E" strokeWidth="3"/>
            <text x={X(age)+6} y={Y(sA)-8} fontSize={fs} fill="#C0222E">{Math.round(sA)}%</text>
          </svg>
        </div>
      </section>
    </div>
  );

  return <PageShell title="Radioactive Decay & Carbon Dating" subtitle="t = (2.303/k) log(A₀/A). Activity replaces concentration." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}