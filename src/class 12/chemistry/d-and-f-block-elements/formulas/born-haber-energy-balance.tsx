"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice,
  Panel, Note, ChipGroup, Controls, Readout, Stat, FieldLabel, DivergingBars, SvgChart,
} from "./formula-ui";

const ACCENT = "#0EA5E9";
const F2 = 192.97; // 2F in kJ per volt per mole of M²⁺
const SHE = 4.44; // absolute potential of the standard hydrogen electrode (V)

type Row = { sym: string; aH: number; ie1: number; ie2: number; hyd: number; obs: number };
const DATA: Row[] = [
  { sym: "Ti", aH: 469, ie1: 656, ie2: 1309, hyd: -1866, obs: -1.63 },
  { sym: "V", aH: 515, ie1: 650, ie2: 1414, hyd: -1895, obs: -1.18 },
  { sym: "Cr", aH: 398, ie1: 653, ie2: 1590, hyd: -1925, obs: -0.9 },
  { sym: "Mn", aH: 279, ie1: 717, ie2: 1509, hyd: -1862, obs: -1.18 },
  { sym: "Fe", aH: 418, ie1: 762, ie2: 1561, hyd: -1998, obs: -0.44 },
  { sym: "Co", aH: 427, ie1: 758, ie2: 1644, hyd: -2079, obs: -0.28 },
  { sym: "Ni", aH: 431, ie1: 736, ie2: 1752, hyd: -2121, obs: -0.25 },
  { sym: "Cu", aH: 339, ie1: 745, ie2: 1958, hyd: -2121, obs: 0.34 },
  { sym: "Zn", aH: 130, ie1: 906, ie2: 1734, hyd: -2059, obs: -0.76 },
];

const calcE = (r: { aH: number; ie1: number; ie2: number; hyd: number }) =>
  (r.aH + r.ie1 + r.ie2 + r.hyd) / F2 - SHE;

export default function BornHaberEnergyBalancePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [idx, setIdx] = useState(7);
  const [vals, setVals] = useState({ aH: DATA[7].aH, ie1: DATA[7].ie1, ie2: DATA[7].ie2, hyd: DATA[7].hyd });

  const row = DATA[idx];
  const sum = vals.aH + vals.ie1 + vals.ie2 + vals.hyd;
  const E = sum / F2 - SHE;
  const sE = useSmooth(E);
  const modified =
    vals.aH !== row.aH || vals.ie1 !== row.ie1 || vals.ie2 !== row.ie2 || vals.hyd !== row.hyd;

  const pick = (i: number) => {
    setIdx(i);
    setVals({ aH: DATA[i].aH, ie1: DATA[i].ie1, ie2: DATA[i].ie2, hyd: DATA[i].hyd });
  };

  const set = (k: "aH" | "ie1" | "ie2" | "hyd") => (v: number) => setVals((p) => ({ ...p, [k]: Math.round(v) }));

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Element (3d series)</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={String(idx)}
            options={DATA.map((r, i) => ({ value: String(i), label: r.sym }))}
            onChange={(v) => pick(parseInt(v, 10))}
          />
        </div>
        <Slider label={<><M tex="\Delta_aH" /> (atomisation)</>} unit="kJ/mol" value={vals.aH} min={100} max={550} step={1} display={String(vals.aH)} tone="#7C3AED" onChange={set("aH")} />
        <Slider label={<><M tex="IE_1" /></>} unit="kJ/mol" value={vals.ie1} min={600} max={950} step={1} display={String(vals.ie1)} tone="#C0222E" onChange={set("ie1")} />
        <Slider label={<><M tex="IE_2" /></>} unit="kJ/mol" value={vals.ie2} min={1250} max={2000} step={1} display={String(vals.ie2)} tone="#D97706" onChange={set("ie2")} />
        <Slider label={<><M tex="\Delta_{hyd}H" /> of M²⁺</>} unit="kJ/mol" value={vals.hyd} min={-2250} max={-1750} step={1} display={String(vals.hyd)} tone="#059669" onChange={set("hyd")} />
        <button
          type="button"
          onClick={() => pick(idx)}
          disabled={!modified}
          className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reset to textbook values
        </button>
      </Controls>
      <Readout>
        <Stat label="Net energy, ΔH" value={`${sum} kJ/mol`} />
        <Stat label="Calculated E°" value={`${fmt(E, 2)} V`} />
        <Stat label="Observed E° (textbook)" value={`${row.obs > 0 ? "+" : ""}${row.obs.toFixed(2)} V`} />
      </Readout>
    </div>
  );

  const bars = [
    { key: "aH", label: "ΔaH (+)", value: vals.aH, color: "#7C3AED" },
    { key: "ie1", label: "IE₁ (+)", value: vals.ie1, color: "#C0222E" },
    { key: "ie2", label: "IE₂ (+)", value: vals.ie2, color: "#D97706" },
    { key: "hyd", label: "ΔhydH (−)", value: vals.hyd, color: "#059669" },
    { key: "net", label: "Net ΔH", value: sum, color: "#171717", bold: true },
  ];

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={ACCENT} badge={<LiveBadge value={`${sE > 0 ? "+" : ""}${fmt(sE, 2)}`} unit="V (calc.)" accent={ACCENT} />}>
        <Block tex={String.raw`\mathrm{M(s)}\rightarrow \mathrm{M^{2+}(aq)}+2e^-:\quad \Delta H = \Delta_aH + IE_1 + IE_2 + \Delta_{hyd}H`} />
        <Block tex={String.raw`\Delta H = ${vals.aH} + ${vals.ie1} + ${vals.ie2} + (${vals.hyd}) = \mathbf{${sum}}\ \mathrm{kJ\,mol^{-1}}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`E^\circ_{\mathrm{M^{2+}/M}} \approx \dfrac{\Delta H}{2F} - 4.44 = \dfrac{${sum}}{192.97} - 4.44 = \mathbf{${fmt(E, 2)}}\ \mathrm{V}`} />
      </FormulaCard>

      <Panel title={`Energy terms for ${row.sym}${modified ? " (modified)" : ""}`}>
        <DivergingBars rows={bars} min={-2300} max={2400} unit="kJ" decimals={0} />
        <p className="mt-3 text-sm text-neutral-600">
          Costs (atomisation and ionisation) go right. The gain from hydration goes left. The black bar is what is left over.
        </p>
      </Panel>

      <Note>
        <strong>How to read this.</strong> ΔH is the energy needed to turn the metal into M²⁺(aq). The <strong>larger</strong> it is,
        the harder the metal is to oxidise, so E° is <strong>more positive</strong>. The constant 4.44 V is the absolute potential of the
        standard hydrogen electrode. Entropy is ignored, so calculated values match observed ones only to within about 0.3 V.
      </Note>

      <WhatToNotice
        items={[
          <>Cu has the largest net ΔH. Its very high <M tex="IE_2" /> (1958) is not fully repaid by hydration, so E° is positive (+0.34 V).</>,
          <>Zn has a tiny <M tex="\Delta_aH" /> (130), but its high <M tex="IE_1" /> and <M tex="IE_2" /> keep E° moderate.</>,
          <>Mn and V have low <M tex="\Delta_aH" />, which helps give them very negative E° values.</>,
          <>Move any slider and watch E° follow. There is no smooth trend because all four terms vary irregularly.</>,
        ]}
      />
    </div>
  );

  const calcSeries = DATA.map((r, i) => ({ x: i, y: calcE(r) }));
  const obsSeries = DATA.map((r, i) => ({ x: i, y: r.obs }));

  const graphTab = (
    <div className="space-y-5">
      <Panel title="Observed and calculated E°(M²⁺/M), Ti to Zn">
        <SvgChart
          series={[
            { name: "Observed", color: ACCENT, points: obsSeries, markers: true },
            { name: "Calculated from the energy terms", color: "#C0222E", points: calcSeries, markers: true, dashed: true },
          ]}
          dots={[{ x: idx, y: E, color: "#171717", label: modified ? "your values" : row.sym }]}
          xDomain={[-0.4, 8.4]}
          yDomain={[-2, 0.8]}
          xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
          yTicks={[-2, -1.5, -1, -0.5, 0, 0.5]}
          xTickFormat={(v) => DATA[Math.round(v)]?.sym ?? ""}
          yTickFormat={(v) => v.toFixed(1)}
          xLabel="Element"
          yLabel="E° (V)"
          height={330}
        />
      </Panel>
      <Note tone="blue">
        Both curves rise unevenly from Ti to Cu and then fall at Zn. Cu is the only 3d metal above 0 V, so it cannot displace H₂ from dilute acids.
      </Note>
    </div>
  );

  return (
    <PageShell
      title="Born–Haber Energy Balance for E°(M²⁺/M)"
      subtitle="Atomisation + ionisation + hydration decide the electrode potential."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}