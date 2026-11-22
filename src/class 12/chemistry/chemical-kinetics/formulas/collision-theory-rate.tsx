"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const R = 8.314;

export default function CollisionTheoryRatePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [logZ, setLogZ] = useState(26);
  const [P, setP] = useState(0.5);
  const [Ea, setEa] = useState(60000);
  const [T, setT] = useState(300);

  const slogZ = useSmooth(logZ); const sP = useSmooth(P);
  const sEa = useSmooth(Ea); const sT = useSmooth(T);
  const Z = Math.pow(10, slogZ);
  const energyFactor = Math.exp(-sEa / (R * sT));
  const rate = sP * Z * energyFactor;
  const rateNoP = Z * energyFactor;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>log₁₀ Z (collision frequency)</>} value={logZ} min={23} max={30} step={0.5} display={`10^${logZ.toFixed(1)}`} tone="#D97706" onChange={setLogZ} />
        <Slider label={<>Steric factor <M tex="P" /></>} value={P} min={0.001} max={1} step={0.001} display={P.toFixed(3)} tone="#059669" onChange={setP} />
        <Slider label={<>Activation energy <M tex="E_a" /></>} unit="kJ mol⁻¹" value={Ea/1000} min={20} max={150} step={5} display={(Ea/1000).toFixed(0)} tone="#C0222E" onChange={v => setEa(v * 1000)} />
        <Slider label={<>Temperature <M tex="T" /></>} unit="K" value={T} min={200} max={700} step={10} display={`${T} K`} tone="#7C3AED" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>e^(−Ea/RT):</span><strong className="tabular-nums">{energyFactor.toExponential(3)}</strong></div>
        <div className="flex justify-between"><span>Rate without P:</span><strong className="tabular-nums">{rateNoP.toExponential(3)}</strong></div>
        <div className="flex justify-between"><span>Rate with P:</span><strong className="tabular-nums text-[#C0222E]">{rate.toExponential(3)}</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={rate.toExponential(3)} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\text{Rate} = P \cdot Z_{AB} \cdot e^{-E_a/RT}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{Rate} = ${fmt(sP,3)} \times 10^{${fmt(slogZ,1)}} \times ${energyFactor.toExponential(3)} = \mathbf{${rate.toExponential(3)}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">What each factor does</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[340px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Factor</th><th className="px-3 py-2">Name</th><th className="px-3 py-2">Value</th><th className="px-3 py-2">Controls</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              <tr><td className="px-3 py-2 font-mono">Z</td><td className="px-3 py-2">Collision frequency</td><td className="px-3 py-2 tabular-nums">{Z.toExponential(2)}</td><td className="px-3 py-2">How often molecules meet</td></tr>
              <tr><td className="px-3 py-2 font-mono">e^(−Ea/RT)</td><td className="px-3 py-2">Energy factor</td><td className="px-3 py-2 tabular-nums">{energyFactor.toExponential(3)}</td><td className="px-3 py-2">Fraction with enough energy</td></tr>
              <tr><td className="px-3 py-2 font-mono">P</td><td className="px-3 py-2">Steric factor</td><td className="px-3 py-2 tabular-nums">{fmt(sP,3)}</td><td className="px-3 py-2">Fraction with correct orientation</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Even when Z is high and e^(−Ea/RT) is not tiny, a small P can make the reaction slow. This explains reactions with large collision frequencies but low rates.</>,
        <>P is the steric factor (probability factor). It is always between 0 and 1.</>,
        <>The rate equation without P underestimates the effect of orientation. With P, it matches experiment better.</>,
      ]} />
    </div>
  );

  return <PageShell title="Collision Theory Rate" subtitle="Rate = P·Z_AB·e^(−Ea/RT). Energy and orientation both required." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the breakdown.</div>} />;
}