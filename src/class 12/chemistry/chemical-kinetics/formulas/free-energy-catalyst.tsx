"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function FreeEnergyCatalystPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [dH, setDH] = useState(-80);
  const [T, setT] = useState(298);
  const [dS, setDS] = useState(50);
  const [EaFwd, setEaFwd] = useState(80);
  const [catalystOn, setCatalystOn] = useState(false);
  const catReduction = 30;

  const sdH = useSmooth(dH); const sT = useSmooth(T);
  const sdS = useSmooth(dS); const sEaFwd = useSmooth(EaFwd);
  const sCat = useSmooth(catalystOn ? 1 : 0);
  const dG = sdH * 1000 - sT * sdS;
  const EaFwdEff = sEaFwd - sCat * catReduction;
  const EaRev = EaFwdEff - sdH;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>ΔH</>} unit="kJ mol⁻¹" value={dH} min={-150} max={150} step={5} display={`${dH > 0 ? "+" : ""}${dH}`} tone="#C0222E" onChange={setDH} />
        <Slider label={<>T</>} unit="K" value={T} min={200} max={800} step={10} display={`${T} K`} tone="#D97706" onChange={setT} />
        <Slider label={<>ΔS</>} unit="J mol⁻¹ K⁻¹" value={dS} min={-200} max={200} step={10} display={`${dS > 0 ? "+" : ""}${dS}`} tone="#0EA5E9" onChange={setDS} />
        <Slider label={<>Ea (forward)</>} unit="kJ mol⁻¹" value={EaFwd} min={20} max={150} step={5} tone="#7C3AED" onChange={setEaFwd} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex items-center justify-between gap-2 mt-2">
          <span>Catalyst</span>
          <button type="button" onClick={() => setCatalystOn(c => !c)} className={`w-12 h-6 rounded-full transition-colors duration-300 ${catalystOn ? "bg-[#C0222E]" : "bg-neutral-300"}`}>
            <span className={`block w-5 h-5 mx-0.5 rounded-full bg-white shadow transition-transform duration-300 ${catalystOn ? "translate-x-6" : "translate-x-0"}`}/>
          </button>
        </div>
        <div className={`text-xs mt-1 ${dG < 0 ? "text-emerald-600" : dG > 0 ? "text-red-600" : "text-neutral-500"}`}>
          ΔG = {fmt(dG/1000,2)} kJ mol⁻¹ → {dG < 0 ? "Spontaneous ✓" : dG > 0 ? "Non-spontaneous ✗" : "Equilibrium"}
        </div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={dG < 0 ? "#059669" : "#C0222E"} badge={<LiveBadge value={`${fmt(dG/1000,2)} kJ mol⁻¹`} unit="" accent={dG < 0 ? "#059669" : "#C0222E"} />}>
        <Block tex={String.raw`\Delta G = \Delta H - T\,\Delta S`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\Delta G = ${sdH > 0 ? "+" : ""}${fmt(sdH,0)} - ${Math.round(sT)} \times \frac{${fmt(sdS,0)}}{1000} = \mathbf{${fmt(dG/1000,2)}}\ \mathrm{kJ\,mol^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">What the catalyst changes</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Quantity</th><th className="px-3 py-2">Without catalyst</th><th className="px-3 py-2">With catalyst</th><th className="px-3 py-2">Changed?</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              <tr><td className="px-3 py-2">Ea (forward)</td><td className="px-3 py-2">{fmt(sEaFwd,0)} kJ</td><td className="px-3 py-2 text-[#C0222E]">{fmt(sEaFwd-catReduction,0)} kJ</td><td className="px-3 py-2 font-semibold text-[#C0222E]">Yes ↓</td></tr>
              <tr><td className="px-3 py-2">ΔG</td><td className="px-3 py-2">{fmt(dG/1000,2)} kJ</td><td className="px-3 py-2">{fmt(dG/1000,2)} kJ</td><td className="px-3 py-2 text-neutral-500">No</td></tr>
              <tr><td className="px-3 py-2">ΔH</td><td className="px-3 py-2">{fmt(sdH,0)} kJ</td><td className="px-3 py-2">{fmt(sdH,0)} kJ</td><td className="px-3 py-2 text-neutral-500">No</td></tr>
              <tr><td className="px-3 py-2">Rate</td><td className="px-3 py-2">Slower</td><td className="px-3 py-2 text-emerald-600">Faster</td><td className="px-3 py-2 font-semibold text-emerald-600">Yes ↑</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">ΔG and spontaneity</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[280px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">ΔG</th><th className="px-3 py-2">Meaning</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              <tr className="bg-emerald-50"><td className="px-3 py-2">ΔG &lt; 0</td><td className="px-3 py-2 text-emerald-700">Spontaneous</td></tr>
              <tr className="bg-red-50"><td className="px-3 py-2">ΔG &gt; 0</td><td className="px-3 py-2 text-red-700">Non-spontaneous</td></tr>
              <tr><td className="px-3 py-2">ΔG = 0</td><td className="px-3 py-2 text-neutral-600">Equilibrium</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>A catalyst cannot make a non-spontaneous reaction (ΔG &gt; 0) spontaneous. It only changes the rate.</>,
        <>ΔG depends on ΔH, T and ΔS. A catalyst changes none of these.</>,
        <>Toggle the catalyst on and off. ΔG stays exactly the same while Ea changes.</>,
        <>Raising T can make a non-spontaneous reaction spontaneous if ΔS &gt; 0 (TΔS term grows).</>,
      ]} />
    </div>
  );

  return <PageShell title="Free Energy and Catalyst" subtitle="ΔG = ΔH − TΔS. A catalyst changes Ea, not ΔG." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the full analysis.</div>} />;
}