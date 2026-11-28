"use client";
import React, { useState } from "react";
import {
  M, Block, PageShell, FormulaCard, LiveBadge, WhatToNotice, Panel, Note,
  ChipGroup, Controls, Readout, Stat, FieldLabel, BarChart,
} from "./formula-ui";

const ACCENT = "#7C3AED";

type SeriesKey = "3d" | "4d" | "5d";
type El = { sym: string; ns: number; nd: number; states: number[] };

const SERIES: Record<SeriesKey, El[]> = {
  "3d": [
    { sym: "Sc", ns: 2, nd: 1, states: [3] },
    { sym: "Ti", ns: 2, nd: 2, states: [2, 3, 4] },
    { sym: "V", ns: 2, nd: 3, states: [2, 3, 4, 5] },
    { sym: "Cr", ns: 1, nd: 5, states: [2, 3, 4, 5, 6] },
    { sym: "Mn", ns: 2, nd: 5, states: [2, 3, 4, 5, 6, 7] },
    { sym: "Fe", ns: 2, nd: 6, states: [2, 3, 4, 6] },
    { sym: "Co", ns: 2, nd: 7, states: [2, 3, 4] },
    { sym: "Ni", ns: 2, nd: 8, states: [2, 3, 4] },
    { sym: "Cu", ns: 1, nd: 10, states: [1, 2, 3] },
    { sym: "Zn", ns: 2, nd: 10, states: [2] },
  ],
  "4d": [
    { sym: "Y", ns: 2, nd: 1, states: [3] },
    { sym: "Zr", ns: 2, nd: 2, states: [3, 4] },
    { sym: "Nb", ns: 1, nd: 4, states: [3, 4, 5] },
    { sym: "Mo", ns: 1, nd: 5, states: [2, 3, 4, 5, 6] },
    { sym: "Tc", ns: 2, nd: 5, states: [4, 5, 6, 7] },
    { sym: "Ru", ns: 1, nd: 7, states: [2, 3, 4, 6, 7, 8] },
    { sym: "Rh", ns: 1, nd: 8, states: [1, 2, 3, 4, 6] },
    { sym: "Pd", ns: 0, nd: 10, states: [2, 4] },
    { sym: "Ag", ns: 1, nd: 10, states: [1, 2, 3] },
    { sym: "Cd", ns: 2, nd: 10, states: [2] },
  ],
  "5d": [
    { sym: "La", ns: 2, nd: 1, states: [3] },
    { sym: "Hf", ns: 2, nd: 2, states: [4] },
    { sym: "Ta", ns: 2, nd: 3, states: [3, 4, 5] },
    { sym: "W", ns: 2, nd: 4, states: [2, 3, 4, 5, 6] },
    { sym: "Re", ns: 2, nd: 5, states: [3, 4, 5, 6, 7] },
    { sym: "Os", ns: 2, nd: 6, states: [2, 3, 4, 6, 8] },
    { sym: "Ir", ns: 2, nd: 7, states: [3, 4, 6] },
    { sym: "Pt", ns: 1, nd: 9, states: [2, 4, 6] },
    { sym: "Au", ns: 1, nd: 10, states: [1, 3, 5] },
    { sym: "Hg", ns: 2, nd: 10, states: [1, 2] },
  ],
};

const maxState = (e: El) => Math.max(...e.states);
const predicted = (e: El): number | null => (e.nd <= 5 ? e.ns + e.nd : null);

export default function MaximumOxidationStateRulePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [series, setSeries] = useState<SeriesKey>("3d");
  const [idx, setIdx] = useState(4);

  const els = SERIES[series];
  const el = els[idx];
  const known = maxState(el);
  const pred = predicted(el);
  const unp = el.nd <= 5 ? el.nd : 10 - el.nd;
  const paired = el.nd - unp;

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Series</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={series}
            options={[
              { value: "3d", label: "3d" },
              { value: "4d", label: "4d" },
              { value: "5d", label: "5d" },
            ]}
            onChange={(v) => {
              setSeries(v as SeriesKey);
              setIdx(0);
            }}
          />
        </div>
        <div>
          <FieldLabel>Element</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={String(idx)}
            options={els.map((e, i) => ({ value: String(i), label: e.sym }))}
            onChange={(v) => setIdx(parseInt(v, 10))}
          />
        </div>
      </Controls>
      <Readout>
        <Stat label="ns electrons" value={el.ns} />
        <Stat label="(n−1)d electrons" value={el.nd} />
        <Stat label="Unpaired d electrons" value={unp} />
        <Stat label="Highest known state" value={`+${known}`} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={ACCENT} badge={<LiveBadge value={`+${known}`} unit="highest known" accent={ACCENT} />}>
        <Block tex={String.raw`\text{Max O.S.} = n_s + n_d\quad(\text{valid while } n_d \le 5)`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        {pred !== null ? (
          <Block tex={String.raw`\text{Max O.S. (${el.sym})} = ${el.ns} + ${el.nd} = \mathbf{+${pred}}`} />
        ) : (
          <Block tex={String.raw`n_s + n_d = ${el.ns} + ${el.nd} = ${el.ns + el.nd}\quad\text{(rule no longer valid: electrons have started to pair)}`} />
        )}
      </FormulaCard>

      <Panel title={`Valence electrons of ${el.sym}`}>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {Array.from({ length: el.ns }).map((_, i) => (
            <span key={`s${i}`} className="h-6 w-6 rounded-full bg-[#C0222E]" title="ns electron" />
          ))}
          {Array.from({ length: unp }).map((_, i) => (
            <span key={`u${i}`} className="h-6 w-6 rounded-full bg-[#7C3AED]" title="unpaired (n−1)d electron" />
          ))}
          {Array.from({ length: paired }).map((_, i) => (
            <span key={`p${i}`} className="h-6 w-6 rounded-full bg-neutral-300" title="paired (n−1)d electron" />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-neutral-600">
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#C0222E]" /> ns electrons</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#7C3AED]" /> unpaired d electrons</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-neutral-300" /> paired d electrons</span>
        </div>
      </Panel>

      <Panel title="Oxidation states known for this element">
        <div className="flex flex-wrap gap-2">
          {el.states.map((s) => (
            <span
              key={s}
              className={`rounded-full border px-3 py-1 text-sm font-semibold tabular-nums ${
                s === known ? "border-[#7C3AED] bg-[#7C3AED] text-white" : "border-neutral-300 bg-white text-neutral-800"
              }`}
            >
              +{s}
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm text-neutral-600">
          Common or well-documented states. The highest one is highlighted.
        </p>
      </Panel>

      <WhatToNotice
        items={[
          <>In the 3d series, the maximum state climbs from Sc (+3) to Mn (+7), where <M tex="4s^2\,3d^5" /> gives 7 electrons for bonding.</>,
          <>Mn has the most unpaired d electrons together with the ns pair, so it shows the most oxidation states (+2 to +7).</>,
          <>After Mn the d electrons start pairing, so the maximum falls: Fe +6, Co +4, Ni +4, Cu +3, Zn +2.</>,
          <>The 4d and 5d metals (Ru, Os) can reach +8, because their orbitals are more extended and more electrons take part in bonding.</>,
          <>Sc only shows +3, because Sc³⁺ has the stable argon configuration.</>,
        ]}
      />
    </div>
  );

  const bars = els.map((e, i) => ({
    label: e.sym,
    value: maxState(e),
    color: i === idx ? "#C0222E" : ACCENT,
    marker: predicted(e),
  }));

  const graphTab = (
    <div className="space-y-5">
      <Panel title={`Highest oxidation state across the ${series} series`}>
        <BarChart bars={bars} yMax={9} yTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]} yLabel="Highest oxidation state" />
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-neutral-600">
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-[#7C3AED]" /> highest known state</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-[#C0222E]" /> selected element</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border-2 border-neutral-900 bg-white" /> rule prediction (ns + nd)</span>
        </div>
      </Panel>
      <Note>
        The circle appears only where the rule is valid (<strong>nd ≤ 5</strong>). In those elements it lands exactly on the bar.
        Where there is no circle, the rule fails because the d electrons have started pairing.
      </Note>
    </div>
  );

  return (
    <PageShell
      title="Maximum Oxidation State Rule"
      subtitle="Max O.S. = ns + (n−1)d electrons, up to the middle of the series."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}