"use client";
import React, { useEffect, useRef, useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function ThresholdActivationEnergyPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [Ea, setEa] = useState(60);
  const [Eavg, setEavg] = useState(20);
  const sEa = useSmooth(Ea); const sEavg = useSmooth(Eavg);
  const Ethresh = sEa + sEavg;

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
        <Slider label={<>Activation energy <M tex="E_a" /></>} unit="kJ mol⁻¹" value={Ea} min={10} max={120} step={5} tone="#C0222E" onChange={setEa} />
        <Slider label={<>Average energy of reactants</>} unit="kJ mol⁻¹" value={Eavg} min={5} max={50} step={5} tone="#0EA5E9" onChange={setEavg} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Threshold energy:</span><strong className="tabular-nums text-[#C0222E]">{fmt(Ethresh,0)} kJ mol⁻¹</strong></div>
        <div className="flex justify-between"><span>Ea:</span><strong className="tabular-nums">{fmt(sEa,0)} kJ mol⁻¹</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fmt(Ethresh,0)} kJ mol⁻¹`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`E_{\text{threshold}} = E_a + E_{\text{avg, reactants}}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`E_{\text{threshold}} = ${fmt(sEa,0)} + ${fmt(sEavg,0)} = \mathbf{${fmt(Ethresh,0)}}\ \mathrm{kJ\,mol^{-1}}`} />
        <Block tex={String.raw`E_a = E_{\text{threshold}} - E_{\text{avg, reactants}} = ${fmt(Ethresh,0)} - ${fmt(sEavg,0)} = ${fmt(sEa,0)}\ \mathrm{kJ\,mol^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Definitions</h2>
        <div className="space-y-3 text-sm text-neutral-700">
          <div className="rounded-lg bg-red-50 border border-red-200 p-3"><strong>Activation energy (Ea):</strong> The extra energy the reactants must gain to reach the threshold. It equals the height of the energy hill above the reactant energy level.</div>
          <div className="rounded-lg bg-sky-50 border border-sky-200 p-3"><strong>Threshold energy:</strong> The minimum total energy that the colliding molecules must have for a collision to be effective and to form the activated complex.</div>
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3"><strong>Average energy:</strong> The energy that the reactant molecules already possess on average. They need an additional Ea to reach the threshold.</div>
        </div>
      </section>
      <WhatToNotice items={[
        <>Ea is the difference between the top of the energy hill and the reactant energy level. It is what the molecules must gain.</>,
        <>The threshold energy is not the same as Ea. The reactants already have some energy.</>,
        <>A catalyst lowers Ea (and hence the threshold), but does not change the reactant or product energy levels.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">Energy profile diagram</h2>
        <div ref={boxRef} className="w-full">
          {W > 0 && (() => {
            const H = 300; const ML = 50; const MR = 50; const MT = 30; const MB = 40;
            const PW = W - ML - MR; const PH = H - MT - MB;
            const eMax = Ethresh + 20;
            const Y = (e: number) => MT + PH - (e / eMax) * PH;
            const reactantE = Eavg;
            const productE = 10;
            const path = [
              [0, reactantE], [0.3, reactantE], [0.5, Ethresh],
              [0.7, productE], [1, productE]
            ];
            const svgPts = path.map(([x,e]) => `${ML + x*PW},${Y(e)}`).join(" ");
            return (
              <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
                <line x1={ML} x2={W-MR} y1={Y(0)} y2={Y(0)} stroke="#E5E5E5"/>
                <line x1={ML} x2={ML} y1={MT} y2={MT+PH} stroke="#404040" strokeWidth="1.5"/>
                <text transform={`translate(14 ${MT+PH/2}) rotate(-90)`} textAnchor="middle" fontSize={11} fill="#404040">Potential energy →</text>
                <text x={ML+PW/2} y={H-6} textAnchor="middle" fontSize={11} fill="#404040">Reaction coordinate →</text>
                <polyline points={svgPts} fill="none" stroke="#C0222E" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
                <line x1={ML} x2={ML+PW*0.5} y1={Y(Ethresh)} y2={Y(Ethresh)} stroke="#D97706" strokeDasharray="4 3" strokeWidth="1.5"/>
                <line x1={ML} x2={ML+PW*0.3} y1={Y(reactantE)} y2={Y(reactantE)} stroke="#0EA5E9" strokeDasharray="4 3" strokeWidth="1.5"/>
                <line x1={ML} x2={ML+PW} y1={Y(productE)} y2={Y(productE)} stroke="#A3A3A3" strokeDasharray="4 3" strokeWidth="1.5"/>
                <line x1={ML+8} x2={ML+8} y1={Y(reactantE)} y2={Y(Ethresh)} stroke="#D97706" strokeWidth="2" markerStart="url(#arr)"/>
                <text x={ML+14} y={(Y(reactantE)+Y(Ethresh))/2+4} fontSize={11} fill="#D97706">Ea = {fmt(sEa,0)}</text>
                <line x1={ML+20} x2={ML+20} y1={Y(0)} y2={Y(reactantE)} stroke="#0EA5E9" strokeWidth="1.5"/>
                <text x={ML+26} y={(Y(0)+Y(reactantE))/2+4} fontSize={11} fill="#0EA5E9">Eavg = {fmt(sEavg,0)}</text>
                <text x={ML+PW*0.5+4} y={Y(Ethresh)-6} fontSize={11} fontWeight="600" fill="#D97706">Threshold = {fmt(Ethresh,0)}</text>
                <text x={ML+PW*0.15} y={Y(reactantE)-8} fontSize={11} fill="#0EA5E9">Reactants</text>
                <text x={ML+PW*0.75} y={Y(productE)-8} fontSize={11} fill="#A3A3A3">Products</text>
              </svg>
            );
          })()}
        </div>
      </section>
    </div>
  );

  return <PageShell title="Threshold and Activation Energy" subtitle="E_threshold = Ea + E_avg(reactants)." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}