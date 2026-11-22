"use client";
import React, { useEffect, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function FirstOrderHalfLifePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [k, setK] = useState(0.03);
  const [n, setN] = useState(3);
  const sk = useSmooth(k); const sn = useSmooth(n);
  const tHalf = 0.693 / sk;
  const fractionLeft = Math.pow(0.5, sn);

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
        <Slider label={<>Rate constant <M tex="k" /></>} unit="s⁻¹" value={k} min={0.005} max={0.1} step={0.005} display={k.toFixed(3)} tone="#C0222E" onChange={setK} />
        <Slider label={<>Number of half-lives <M tex="n" /></>} value={n} min={1} max={8} step={1} tone="#D97706" onChange={v => setN(Math.round(v))} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>t½:</span><strong className="tabular-nums text-[#C0222E]">{fmt(tHalf,1)} s</strong></div>
        <div className="flex justify-between"><span>t after {Math.round(n)} half-lives:</span><strong className="tabular-nums">{fmt(tHalf*n,1)} s</strong></div>
        <div className="flex justify-between"><span>Fraction left:</span><strong className="tabular-nums">1/{Math.round(Math.pow(2,n))}</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`t½ = ${fmt(tHalf,1)}`} unit="s" accent="#C0222E" />}>
        <Block tex={String.raw`t_{1/2} = \frac{0.693}{k}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`t_{1/2} = \frac{0.693}{${fmt(sk,4)}} = \mathbf{${fmt(tHalf,1)}}\ \mathrm{s}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Fraction left after n half-lives</h2>
        <Block tex={String.raw`\frac{[R]}{[R]_0} = \left(\frac{1}{2}\right)^{n} = \left(\frac{1}{2}\right)^{${Math.round(sn)}} = \frac{1}{${Math.round(Math.pow(2,n))}} \approx ${fmt(fractionLeft,4)}`} />
        <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[300px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">n</th><th className="px-3 py-2">Fraction left</th><th className="px-3 py-2">% remaining</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {[1,2,3,4,5,6].map(i => (
                <tr key={i} className={Math.round(n) === i ? "bg-red-50 font-semibold" : ""}>
                  <td className="px-3 py-2">{i}</td>
                  <td className="px-3 py-2">1/{Math.pow(2,i)}</td>
                  <td className="px-3 py-2">{fmt(100/Math.pow(2,i),2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Change [R]₀ in your head: the half-life does not change. That proves it is independent of concentration.</>,
        <>After 7 half-lives, less than 1% remains.</>,
        <>0.693 = ln 2. The half-life comes directly from integrating the first-order rate law.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">Fraction remaining after each half-life</h2>
        <div ref={boxRef} className="w-full">
          {W > 0 && (() => {
            const H = 280; const ML = 60; const MR = 20; const MT = 16; const MB = 50;
            const PW = W - ML - MR; const PH = H - MT - MB;
            const nMax = 8;
            const X = (i: number) => ML + (i / nMax) * PW;
            const Y = (f: number) => MT + PH - f * PH;
            const pts = Array.from({length: nMax+1}, (_,i) => `${X(i)},${Y(Math.pow(0.5,i))}`).join(" ");
            return (
              <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
                {[0,0.25,0.5,0.75,1].map(f => <g key={f}><line x1={ML} x2={W-MR} y1={Y(f)} y2={Y(f)} stroke="#F0F0F0"/><text x={ML-6} y={Y(f)+4} textAnchor="end" fontSize={10} fill="#999">{(f*100).toFixed(0)}%</text></g>)}
                {Array.from({length:nMax+1},(_,i)=>i).map(i => <text key={i} x={X(i)} y={MT+PH+16} textAnchor="middle" fontSize={10} fill="#999">{i}</text>)}
                <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={12} fill="#404040">Number of half-lives (n)</text>
                <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={12} fill="#404040">Fraction left</text>
                <polyline points={pts} fill="none" stroke="#C0222E" strokeWidth="2.5" strokeLinejoin="round"/>
                {Array.from({length:nMax+1},(_,i)=>(
                  <circle key={i} cx={X(i)} cy={Y(Math.pow(0.5,i))} r={Math.round(sn)===i?8:5} fill="white" stroke={Math.round(sn)===i?"#C0222E":"#D97706"} strokeWidth={Math.round(sn)===i?3:2}/>
                ))}
                <circle cx={X(Math.round(sn))} cy={Y(fractionLeft)} r="8" fill="#C0222E" stroke="white" strokeWidth="2"/>
              </svg>
            );
          })()}
        </div>
      </section>
    </div>
  );

  return <PageShell title="First-Order Half-Life" subtitle="t½ = 0.693/k. Independent of initial concentration." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}