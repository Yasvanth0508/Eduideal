"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const R = 8.314;

export default function ArrheniusLogFormPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [logA, setLogA] = useState(13);
  const [Ea, setEa] = useState(60000);
  const slogA = useSmooth(logA); const sEa = useSmooth(Ea);
  const slope = -sEa / (2.303 * R);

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
  const ML = 70; const MR = 20; const MT = 16; const MB = 50;
  const PW = W - ML - MR; const PH = H - MT - MB;
  const fs = small ? 10 : 12;
  const invTMin = 1/800; const invTMax = 1/200;
  const logKMin = slogA + slope * invTMax;
  const logKMax = slogA + slope * invTMin;
  const X = (inv: number) => ML + ((inv - invTMin) / (invTMax - invTMin)) * PW;
  const Y = (lk: number) => MT + PH - ((lk - logKMin) / (logKMax - logKMin)) * PH;

  const line = useMemo(() => {
    return `${X(invTMin)},${Y(logKMin)} ${X(invTMax)},${Y(logKMax)}`;
  }, [slogA, sEa, PW, PH]);

  const samplePoints = [300, 400, 500].map(T => {
    const invT = 1/T;
    const logK = slogA + slope * invT;
    return { T, invT, logK };
  });

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>log₁₀ A</>} value={logA} min={8} max={15} step={0.1} display={logA.toFixed(1)} tone="#D97706" onChange={setLogA} />
        <Slider label={<>Activation energy <M tex="E_a" /></>} unit="kJ mol⁻¹" value={Ea/1000} min={20} max={150} step={1} display={(Ea/1000).toFixed(0)} tone="#C0222E" onChange={v => setEa(v * 1000)} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Slope:</span><strong className="tabular-nums text-[#C0222E]">{Math.round(slope)} K</strong></div>
        <div className="flex justify-between"><span>Ea from slope:</span><strong className="tabular-nums">{fmt(-slope * 2.303 * R / 1000, 1)} kJ mol⁻¹</strong></div>
        <div className="flex justify-between"><span>Intercept (log A):</span><strong className="tabular-nums">{fmt(slogA,1)}</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`slope = ${Math.round(slope)} K`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\log k = \log A - \frac{E_a}{2.303\,RT}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{Slope of }\log k\ \text{vs}\ \frac{1}{T} = -\frac{E_a}{2.303R} = -\frac{${fmt(sEa/1000,0)}\times10^3}{2.303\times${R}} = ${Math.round(slope)}\ \mathrm{K}`} />
        <Block tex={String.raw`E_a = -\text{slope}\times 2.303R = ${fmt(-slope * 2.303 * R / 1000, 1)}\ \mathrm{kJ\,mol^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Sample points on the Arrhenius plot</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">T (K)</th><th className="px-3 py-2">1/T (K⁻¹)</th><th className="px-3 py-2">log k</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {samplePoints.map(({T,invT,logK}) => <tr key={T}><td className="px-3 py-2">{T}</td><td className="px-3 py-2">{invT.toFixed(5)}</td><td className="px-3 py-2">{fmt(logK,3)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>The slope of the log k vs 1/T graph is −Ea/(2.303R). Read the slope and multiply by −2.303R to get Ea.</>,
        <>The intercept is log A. Raise 10 to that power to get A.</>,
        <>A steeper slope means a larger Ea and a greater sensitivity to temperature changes.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">log k vs 1/T (Arrhenius plot)</h2>
        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
            {[0,0.25,0.5,0.75,1].map(f => {
              const lk = logKMin + (logKMax - logKMin) * f;
              return <g key={f}><line x1={ML} x2={W-MR} y1={Y(lk)} y2={Y(lk)} stroke="#F0F0F0"/><text x={ML-6} y={Y(lk)+4} textAnchor="end" fontSize={fs-1} fill="#999">{lk.toFixed(1)}</text></g>;
            })}
            <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <line x1={ML} x2={W-MR} y1={MT+PH} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
            <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={fs} fill="#404040">1/T (K⁻¹)</text>
            <text transform={`translate(12 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={fs} fill="#404040">log k</text>
            <polyline points={line} fill="none" stroke="#C0222E" strokeWidth="2.5"/>
            {samplePoints.map(({invT,logK}) => <circle key={invT} cx={X(invT)} cy={Y(logK)} r="6" fill="white" stroke="#C0222E" strokeWidth="2.5"/>)}
            <text x={X((invTMin+invTMax)/2)+10} y={Y((logKMin+logKMax)/2)-10} fontSize={fs} fill="#C0222E">slope = {Math.round(slope)} K</text>
          </svg>
        </div>
      </section>
    </div>
  );

  return <PageShell title="Arrhenius Equation: Log Form" subtitle="log k = log A − Ea/(2.303RT). Straight line, slope = −Ea/2.303R." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}