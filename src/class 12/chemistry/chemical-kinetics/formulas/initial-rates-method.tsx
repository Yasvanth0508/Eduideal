"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function InitialRatesMethodPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [k, setK] = useState(1.5);
  const [m, setM] = useState(1);
  const [n, setN] = useState(2);

  const sk = useSmooth(k); const sm = useSmooth(m); const sn = useSmooth(n);

  const experiments = [
    { cA: 0.1, cB: 0.1 },
    { cA: 0.1, cB: 0.2 },
    { cA: 0.2, cB: 0.1 },
    { cA: 0.2, cB: 0.2 },
  ];
  const rates = experiments.map(e => sk * Math.pow(e.cA, sm) * Math.pow(e.cB, sn));
  const r21 = rates[1] / rates[0];
  const r31 = rates[2] / rates[0];
  const derivedN = Math.log(r21) / Math.log(2);
  const derivedM = Math.log(r31) / Math.log(2);
  const derivedK = rates[0] / (Math.pow(experiments[0].cA, sm) * Math.pow(experiments[0].cB, sn));

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <p className="text-xs text-neutral-500 mt-1">Set the true values, then see how they are deduced.</p>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>True k</>} value={k} min={0.1} max={5} step={0.1} display={k.toFixed(1)} tone="#7C3AED" onChange={setK} />
        <Slider label={<>True order in A, <M tex="m" /></>} value={m} min={0} max={3} step={0.5} display={m.toFixed(1)} tone="#C0222E" onChange={setM} />
        <Slider label={<>True order in B, <M tex="n" /></>} value={n} min={0} max={3} step={0.5} display={n.toFixed(1)} tone="#D97706" onChange={setN} />
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#7C3AED" badge={<LiveBadge value={`m=${fmt(sm,1)}, n=${fmt(sn,1)}`} unit="" accent="#7C3AED" />}>
        <Block tex={String.raw`\frac{\text{Rate}_2}{\text{Rate}_1} = \left(\frac{[A]_2}{[A]_1}\right)^{m}\left(\frac{[B]_2}{[B]_1}\right)^{n}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Virtual experiment table</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[380px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Exp</th><th className="px-3 py-2">[A] M</th><th className="px-3 py-2">[B] M</th><th className="px-3 py-2">Rate M s⁻¹</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {experiments.map((e, i) => (
                <tr key={i}><td className="px-3 py-2">{i+1}</td><td className="px-3 py-2">{e.cA}</td><td className="px-3 py-2">{e.cB}</td><td className="px-3 py-2">{fmt(rates[i],5)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Deduction steps</h2>
        <div className="space-y-3 text-sm">
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
            <p className="font-medium">Step 1: Find n (order in B)</p>
            <p className="text-neutral-700 mt-1">Exp 2 / Exp 1: [A] same, [B] doubles.</p>
            <Block tex={String.raw`n = \frac{\ln(R_2/R_1)}{\ln 2} = \frac{\ln(${fmt(r21,3)})}{\ln 2} = ${fmt(derivedN,2)}`} />
          </div>
          <div className="rounded-lg bg-sky-50 border border-sky-200 p-3">
            <p className="font-medium">Step 2: Find m (order in A)</p>
            <p className="text-neutral-700 mt-1">Exp 3 / Exp 1: [B] same, [A] doubles.</p>
            <Block tex={String.raw`m = \frac{\ln(R_3/R_1)}{\ln 2} = \frac{\ln(${fmt(r31,3)})}{\ln 2} = ${fmt(derivedM,2)}`} />
          </div>
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
            <p className="font-medium">Step 3: Find k from Exp 1</p>
            <Block tex={String.raw`k = \frac{R_1}{[A]^m[B]^n} = \frac{${fmt(rates[0],5)}}{(0.1)^{${fmt(sm,1)}}(0.1)^{${fmt(sn,1)}}} = ${fmt(derivedK,3)}`} />
          </div>
        </div>
      </section>
      <WhatToNotice items={[
        <>Change only one concentration between two experiments so the other cancels.</>,
        <>Give k with its unit. The unit depends on the overall order.</>,
        <>Check the deduced k against a different experiment as a verification.</>,
      ]} />
    </div>
  );

  return <PageShell title="Method of Initial Rates" subtitle="Deduce m, n and k from a table of initial rates." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the deduction steps.</div>} />;
}