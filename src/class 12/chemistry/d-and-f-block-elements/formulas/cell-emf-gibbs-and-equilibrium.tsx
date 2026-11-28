"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, PageShell, FormulaCard, LiveBadge, WhatToNotice, Panel, Note,
  ChipGroup, SelectBox, Controls, Readout, Stat, FieldLabel, DivergingBars,
} from "./formula-ui";

type Sp = { s: string; c: number };
type Couple = { id: string; label: string; E: number; n: number; ox: Sp[]; red: Sp[] };

const COUPLES: Couple[] = [
  { id: "cr3cr2", label: "Cr³⁺ / Cr²⁺", E: -0.41, n: 1, ox: [{ s: "Cr^{3+}", c: 1 }], red: [{ s: "Cr^{2+}", c: 1 }] },
  { id: "v3v2", label: "V³⁺ / V²⁺", E: -0.26, n: 1, ox: [{ s: "V^{3+}", c: 1 }], red: [{ s: "V^{2+}", c: 1 }] },
  { id: "fe3fe2", label: "Fe³⁺ / Fe²⁺", E: 0.77, n: 1, ox: [{ s: "Fe^{3+}", c: 1 }], red: [{ s: "Fe^{2+}", c: 1 }] },
  { id: "mn3mn2", label: "Mn³⁺ / Mn²⁺", E: 1.57, n: 1, ox: [{ s: "Mn^{3+}", c: 1 }], red: [{ s: "Mn^{2+}", c: 1 }] },
  { id: "co3co2", label: "Co³⁺ / Co²⁺", E: 1.97, n: 1, ox: [{ s: "Co^{3+}", c: 1 }], red: [{ s: "Co^{2+}", c: 1 }] },
  { id: "cu2cup", label: "Cu²⁺ / Cu⁺", E: 0.16, n: 1, ox: [{ s: "Cu^{2+}", c: 1 }], red: [{ s: "Cu^{+}", c: 1 }] },
  { id: "cupcu", label: "Cu⁺ / Cu", E: 0.52, n: 1, ox: [{ s: "Cu^{+}", c: 1 }], red: [{ s: "Cu", c: 1 }] },
  { id: "cu2cu", label: "Cu²⁺ / Cu", E: 0.34, n: 2, ox: [{ s: "Cu^{2+}", c: 1 }], red: [{ s: "Cu", c: 1 }] },
  { id: "hh2", label: "H⁺ / H₂", E: 0.0, n: 2, ox: [{ s: "H^{+}", c: 2 }], red: [{ s: "H_2", c: 1 }] },
  { id: "ni2ni", label: "Ni²⁺ / Ni", E: -0.25, n: 2, ox: [{ s: "Ni^{2+}", c: 1 }], red: [{ s: "Ni", c: 1 }] },
  { id: "co2co", label: "Co²⁺ / Co", E: -0.28, n: 2, ox: [{ s: "Co^{2+}", c: 1 }], red: [{ s: "Co", c: 1 }] },
  { id: "fe2fe", label: "Fe²⁺ / Fe", E: -0.44, n: 2, ox: [{ s: "Fe^{2+}", c: 1 }], red: [{ s: "Fe", c: 1 }] },
  { id: "zn2zn", label: "Zn²⁺ / Zn", E: -0.76, n: 2, ox: [{ s: "Zn^{2+}", c: 1 }], red: [{ s: "Zn", c: 1 }] },
  { id: "mn2mn", label: "Mn²⁺ / Mn", E: -1.18, n: 2, ox: [{ s: "Mn^{2+}", c: 1 }], red: [{ s: "Mn", c: 1 }] },
];

const PRESETS = [
  { id: "cu-disp", label: "Cu⁺ disproportionation", cat: "cupcu", an: "cu2cup" },
  { id: "cu-h", label: "Cu + H⁺", cat: "hh2", an: "cu2cu" },
  { id: "zn-h", label: "Zn + H⁺", cat: "hh2", an: "zn2zn" },
  { id: "mn-fe", label: "Mn³⁺ oxidises Fe²⁺", cat: "mn3mn2", an: "fe3fe2" },
  { id: "fe-cr", label: "Fe³⁺ + Cr²⁺", cat: "fe3fe2", an: "cr3cr2" },
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

function merge(list: Sp[]): Sp[] {
  const out: Sp[] = [];
  list.forEach((x) => {
    const f = out.find((o) => o.s === x.s);
    if (f) f.c += x.c;
    else out.push({ ...x });
  });
  return out;
}
function side(list: Sp[]): string {
  return merge(list)
    .map((x) => `${x.c > 1 ? x.c : ""}\\mathrm{${x.s}}`)
    .join(" + ");
}
function scale(list: Sp[], k: number): Sp[] {
  return list.map((x) => ({ s: x.s, c: x.c * k }));
}
function sci(logK: number): string {
  let exp = Math.floor(logK);
  let m = Math.pow(10, logK - exp);
  if (m >= 9.995) {
    m = 1;
    exp += 1;
  }
  return `${m.toFixed(2)}\\times10^{${exp}}`;
}

export default function CellEmfPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [catId, setCatId] = useState("cupcu");
  const [anId, setAnId] = useState("cu2cup");

  const cat = COUPLES.find((c) => c.id === catId)!;
  const an = COUPLES.find((c) => c.id === anId)!;
  const same = cat.id === an.id;

  const n = lcm(cat.n, an.n);
  const a = n / cat.n;
  const b = n / an.n;
  const E = same ? 0 : cat.E - an.E;
  const dG = (-n * 96485 * E) / 1000;
  const logK = (n * E) / 0.0592;

  const reactants = [...scale(cat.ox, a), ...scale(an.red, b)];
  const products = [...scale(cat.red, a), ...scale(an.ox, b)];
  const reaction = `${side(reactants)} \\rightarrow ${side(products)}`;

  const spont = E > 0;
  const accent = same ? "#737373" : spont ? "#059669" : "#C0222E";
  const activePreset = PRESETS.find((p) => p.cat === catId && p.an === anId)?.id ?? null;
  const options = COUPLES.map((c) => ({ value: c.id, label: `${c.label}   (${c.E > 0 ? "+" : ""}${c.E.toFixed(2)} V)` }));

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Quick scenarios</FieldLabel>
          <ChipGroup
            tone="#0EA5E9"
            value={activePreset}
            options={PRESETS.map((p) => ({ value: p.id, label: p.label }))}
            onChange={(v) => {
              const p = PRESETS.find((x) => x.id === v);
              if (p) {
                setCatId(p.cat);
                setAnId(p.an);
              }
            }}
          />
        </div>
        <SelectBox label="Cathode (reduction happens here)" value={catId} onChange={setCatId} options={options} />
        <SelectBox label="Anode (oxidation happens here)" value={anId} onChange={setAnId} options={options} />
      </Controls>
      <Readout>
        <Stat label="Electrons transferred, n" value={n} />
        <Stat label="Verdict" value={same ? "Pick two couples" : spont ? "Spontaneous" : "Not spontaneous"} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={accent} badge={<LiveBadge value={`${E > 0 ? "+" : ""}${fmt(E, 2)}`} unit="V" accent={accent} />}>
        <Block tex={String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}`} />
        <Block tex={String.raw`E^\circ_{\text{cell}} = ${fmt(cat.E, 2)} - (${fmt(an.E, 2)}) = \mathbf{${fmt(E, 2)}}\ \mathrm{V}`} />
      </FormulaCard>

      <Panel title="Net reaction">
        {same ? (
          <p className="text-center text-sm text-neutral-600">Choose two different couples to see a reaction.</p>
        ) : (
          <Block tex={reaction} />
        )}
      </Panel>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Gibbs energy">
          <Block tex={String.raw`\Delta G^\circ = -nFE^\circ`} />
          <Block tex={String.raw`= -(${n})(96485)(${fmt(E, 2)}) = \mathbf{${fmt(dG, 1)}}\ \mathrm{kJ\,mol^{-1}}`} />
        </Panel>
        <Panel title="Equilibrium constant (298 K)">
          <Block tex={String.raw`\log K = \dfrac{nE^\circ}{0.0592}`} />
          <Block tex={String.raw`\log K = \dfrac{${n}\times${fmt(E, 2)}}{0.0592} = ${fmt(logK, 2)}`} />
          <Block tex={String.raw`K = \mathbf{${sci(logK)}}`} />
        </Panel>
      </div>

      <WhatToNotice
        items={[
          <>A reaction is spontaneous when <M tex="E^\circ_{\text{cell}} > 0" />. Then <M tex="\Delta G^\circ < 0" /> and <M tex="K > 1" />.</>,
          <>Cu⁺ disproportionation: <M tex="0.52 - 0.16 = +0.36\ \mathrm{V}" />. This is why Cu⁺ is unstable in water.</>,
          <>Cu has <M tex="E^\circ = +0.34\ \mathrm{V}" />, which is above H⁺/H₂. So Cu cannot liberate H₂ from dilute acid, but Zn can.</>,
          <>Mn³⁺/Mn²⁺ (+1.57 V) is far above Cr³⁺/Cr²⁺ (−0.41 V). Mn³⁺ is a strong oxidising agent and Cr²⁺ is a strong reducing agent.</>,
          <>When the two couples have different <M tex="n" />, the equation is multiplied so the electrons cancel. Then n is the lowest common multiple.</>,
        ]}
      />
    </div>
  );

  const rows = [...COUPLES]
    .sort((x, y) => y.E - x.E)
    .map((c) => ({
      key: c.id,
      label: c.label,
      value: c.E,
      color: c.id === catId ? "#059669" : c.id === anId ? "#C0222E" : "#A3A3A3",
      bold: c.id === catId || c.id === anId,
    }));

  const graphTab = (
    <div className="space-y-5">
      <Panel title="E° ladder (standard reduction potentials, volts)">
        <DivergingBars rows={rows} min={-1.5} max={2.2} unit="V" />
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-neutral-600">
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-[#059669]" /> cathode (reduced)</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-[#C0222E]" /> anode (oxidised)</span>
        </div>
      </Panel>
      <Note tone="blue">
        Rule of thumb: the couple <strong>higher</strong> on the ladder takes the electrons (its oxidised form is the stronger oxidising agent).
        The couple <strong>lower</strong> on the ladder gives them (its reduced form is the stronger reducing agent).
      </Note>
    </div>
  );

  return (
    <PageShell
      title="Cell EMF, ΔG° and Equilibrium Constant"
      subtitle="E°cell = E°cathode − E°anode. Test any pair of redox couples from the chapter."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}