"use client";
import React, { useState } from "react";
import {
  M, Block, PageShell, FormulaCard, LiveBadge, WhatToNotice, Panel, Note,
  ChipGroup, SelectBox, Controls, Readout, Stat, FieldLabel,
} from "./formula-ui";

const ACCENT = "#059669";

type Known = { sym: string; ox: number; count: number };
type Item = {
  id: string;
  label: string;
  tex: string;
  charge: number;
  known: Known[];
  metal: string;
  count: number;
  note?: string;
};

const ITEMS: Item[] = [
  { id: "kmno4", label: "KMnO₄", tex: "KMnO_4", charge: 0, known: [{ sym: "K", ox: 1, count: 1 }, { sym: "O", ox: -2, count: 4 }], metal: "Mn", count: 1 },
  { id: "k2mno4", label: "K₂MnO₄", tex: "K_2MnO_4", charge: 0, known: [{ sym: "K", ox: 1, count: 2 }, { sym: "O", ox: -2, count: 4 }], metal: "Mn", count: 1 },
  { id: "mno4", label: "MnO₄⁻", tex: "MnO_4^-", charge: -1, known: [{ sym: "O", ox: -2, count: 4 }], metal: "Mn", count: 1 },
  { id: "mno2", label: "MnO₂", tex: "MnO_2", charge: 0, known: [{ sym: "O", ox: -2, count: 2 }], metal: "Mn", count: 1 },
  { id: "mn2o7", label: "Mn₂O₇", tex: "Mn_2O_7", charge: 0, known: [{ sym: "O", ox: -2, count: 7 }], metal: "Mn", count: 2 },
  {
    id: "mn3o4",
    label: "Mn₃O₄",
    tex: "Mn_3O_4",
    charge: 0,
    known: [{ sym: "O", ox: -2, count: 4 }],
    metal: "Mn",
    count: 3,
    note: "The answer is an average. Mn₃O₄ behaves as MnO·Mn₂O₃, with one Mn(+2) and two Mn(+3): (2 + 3 + 3) ÷ 3 = 8/3.",
  },
  { id: "k2cr2o7", label: "K₂Cr₂O₇", tex: "K_2Cr_2O_7", charge: 0, known: [{ sym: "K", ox: 1, count: 2 }, { sym: "O", ox: -2, count: 7 }], metal: "Cr", count: 2 },
  { id: "cr2o7", label: "Cr₂O₇²⁻", tex: "Cr_2O_7^{2-}", charge: -2, known: [{ sym: "O", ox: -2, count: 7 }], metal: "Cr", count: 2 },
  { id: "cro4", label: "CrO₄²⁻", tex: "CrO_4^{2-}", charge: -2, known: [{ sym: "O", ox: -2, count: 4 }], metal: "Cr", count: 1 },
  { id: "cro3", label: "CrO₃", tex: "CrO_3", charge: 0, known: [{ sym: "O", ox: -2, count: 3 }], metal: "Cr", count: 1 },
  {
    id: "cro5",
    label: "CrO₅ (peroxo)",
    tex: "CrO_5",
    charge: 0,
    known: [{ sym: "O (peroxo)", ox: -1, count: 4 }, { sym: "O (oxo)", ox: -2, count: 1 }],
    metal: "Cr",
    count: 1,
    note: "CrO₅ has two O–O peroxo groups, so four of its oxygens are −1, not −2. Treating all five as −2 would give Cr = +10, which is impossible. The real value is +6.",
  },
  { id: "fecr2o4", label: "FeCr₂O₄ (chromite)", tex: "FeCr_2O_4", charge: 0, known: [{ sym: "Fe", ox: 2, count: 1 }, { sym: "O", ox: -2, count: 4 }], metal: "Cr", count: 2, note: "Fe is taken as +2 (FeO·Cr₂O₃), so each Cr is +3." },
  { id: "v2o5", label: "V₂O₅", tex: "V_2O_5", charge: 0, known: [{ sym: "O", ox: -2, count: 5 }], metal: "V", count: 2 },
  { id: "vo2", label: "VO₂⁺", tex: "VO_2^+", charge: 1, known: [{ sym: "O", ox: -2, count: 2 }], metal: "V", count: 1 },
  { id: "tio2", label: "TiO₂", tex: "TiO_2", charge: 0, known: [{ sym: "O", ox: -2, count: 2 }], metal: "Ti", count: 1 },
  { id: "cu2o", label: "Cu₂O", tex: "Cu_2O", charge: 0, known: [{ sym: "O", ox: -2, count: 1 }], metal: "Cu", count: 2 },
  { id: "fecn3", label: "[Fe(CN)₆]³⁻", tex: "[Fe(CN)_6]^{3-}", charge: -3, known: [{ sym: "CN", ox: -1, count: 6 }], metal: "Fe", count: 1 },
  { id: "fecn4", label: "[Fe(CN)₆]⁴⁻", tex: "[Fe(CN)_6]^{4-}", charge: -4, known: [{ sym: "CN", ox: -1, count: 6 }], metal: "Fe", count: 1 },
  { id: "conh3", label: "[Co(NH₃)₆]³⁺", tex: "[Co(NH_3)_6]^{3+}", charge: 3, known: [{ sym: "NH₃", ox: 0, count: 6 }], metal: "Co", count: 1, note: "NH₃ is a neutral ligand, so it contributes 0." },
  { id: "cunh3", label: "[Cu(NH₃)₄]²⁺", tex: "[Cu(NH_3)_4]^{2+}", charge: 2, known: [{ sym: "NH₃", ox: 0, count: 4 }], metal: "Cu", count: 1, note: "NH₃ is a neutral ligand, so it contributes 0." },
  { id: "uo2", label: "UO₂²⁺", tex: "UO_2^{2+}", charge: 2, known: [{ sym: "O", ox: -2, count: 2 }], metal: "U", count: 1 },
];

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);

export default function OxidationNumberCalculatorPage() {
  const [id, setId] = useState("kmno4");
  const [guess, setGuess] = useState<string | null>(null);

  const item = ITEMS.find((i) => i.id === id)!;
  const sumKnown = item.known.reduce((acc, k) => acc + k.ox * k.count, 0);
  const num = item.charge - sumKnown;
  const isInt = num % item.count === 0;
  const value = num / item.count;
  const gg = gcd(num, item.count);
  const fracN = num / gg;
  const fracD = item.count / gg;

  const lhs =
    item.known
      .map((k) => (k.count > 1 ? `${k.count}(${signed(k.ox)})` : `(${signed(k.ox)})`))
      .join(" + ") + ` + ${item.count > 1 ? item.count : ""}x`;
  const rhs = item.charge === 0 ? "0" : signed(item.charge);

  const answerTex = isInt
    ? `${signed(value)}`
    : `+\\dfrac{${fracN}}{${fracD}}\\ (\\approx ${signed(Math.round(value * 100) / 100)})`;

  const correct = guess !== null && isInt && parseInt(guess, 10) === value;

  const controls = (
    <div>
      <Controls>
        <SelectBox
          label="Compound or ion"
          value={id}
          onChange={(v) => {
            setId(v);
            setGuess(null);
          }}
          options={ITEMS.map((i) => ({ value: i.id, label: i.label }))}
        />
      </Controls>
      <Readout>
        <Stat label="Overall charge" value={item.charge === 0 ? "0" : signed(item.charge)} />
        <Stat label={`Atoms of ${item.metal}`} value={item.count} />
        <Stat label={`Oxidation number of ${item.metal}`} value={isInt ? signed(value) : `+${fracN}/${fracD}`} />
      </Readout>
    </div>
  );

  const content = (
    <div className="space-y-5">
      <FormulaCard accent={ACCENT} badge={<LiveBadge value={isInt ? signed(value) : `+${fracN}/${fracD}`} unit={item.metal} accent={ACCENT} />}>
        <Block tex={String.raw`\sum(\text{oxidation numbers}) = \text{overall charge}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\mathbf{${item.tex}}`} />
        <Block tex={String.raw`${item.metal}\ =\ \mathbf{${answerTex}}`} />
      </FormulaCard>

      <Panel title="Step by step">
        <ol className="space-y-3 text-sm text-neutral-700">
          <li>
            <div className="mb-1 font-semibold text-neutral-900">1. Let the unknown be x</div>
            Let each {item.metal} atom have oxidation number <M tex="x" />. There {item.count > 1 ? `are ${item.count} such atoms` : "is 1 such atom"}.
          </li>
          <li>
            <div className="mb-1 font-semibold text-neutral-900">2. Write the sum</div>
            <Block tex={String.raw`${lhs} = ${rhs}`} />
          </li>
          <li>
            <div className="mb-1 font-semibold text-neutral-900">3. Solve</div>
            <Block tex={String.raw`x = \dfrac{${item.charge} - (${sumKnown})}{${item.count}} = \dfrac{${num}}{${item.count}} = \mathbf{${answerTex}}`} />
          </li>
        </ol>
      </Panel>

      <Panel title="Atoms and their oxidation numbers">
        <div className="flex flex-wrap gap-2">
          {item.known.map((k) => (
            <span key={k.sym} className="rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-sm">
              <strong>{k.sym}</strong> {signed(k.ox)} <span className="text-neutral-500">× {k.count}</span>
            </span>
          ))}
          <span className="rounded-xl border-2 border-dashed border-emerald-500 bg-emerald-50 px-3 py-1.5 text-sm">
            <strong>{item.metal}</strong> {isInt ? signed(value) : `+${fracN}/${fracD}`} <span className="text-neutral-500">× {item.count}</span>
          </span>
        </div>
      </Panel>

      {isInt && (
        <Panel title={`Try first: what is the oxidation number of ${item.metal}?`}>
          <FieldLabel>Your guess</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={guess}
            options={[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ value: String(n), label: `+${n}` }))}
            onChange={setGuess}
          />
          {guess !== null && (
            <p className={`mt-3 text-sm font-semibold ${correct ? "text-emerald-600" : "text-[#C0222E]"}`}>
              {correct ? "Correct." : `Not quite. Follow the steps above to see why it is ${signed(value)}.`}
            </p>
          )}
        </Panel>
      )}

      {item.note && <Note>{item.note}</Note>}

      <WhatToNotice
        items={[
          <>Oxygen is <M tex="-2" /> (except in peroxides, where it is <M tex="-1" />), and K is <M tex="+1" />. Neutral ligands such as NH₃ count as 0.</>,
          <>The oxidation numbers always add up to the charge on the species, which is 0 for a neutral compound.</>,
          <>For a formula with several identical metal atoms (Cr₂O₇²⁻), solve for one atom and divide by the count.</>,
          <>The highest oxidation state of Mn is +7 (KMnO₄), and for Cr it is +6 (K₂Cr₂O₇, CrO₅). These equal their group numbers.</>,
        ]}
      />
    </div>
  );

  return (
    <PageShell
      title="Oxidation Number Calculator"
      subtitle="Sum of oxidation numbers = overall charge. Solve for the metal."
      controls={controls}
      content={content}
    />
  );
}