"use client";

import React from "react";
import { Formula, Section, Table } from "./topic-ui";

const NAMING_RULES: React.ReactNode[] = [
  "The positive part is named first, followed by the anionic part.",
  "Within the coordination entity, the ligands are named first in alphabetical order, followed by the central metal atom.",
  "The oxidation number of the CMA is written in Roman numerals in brackets after the metal name.",
  <>
    When more than one ligand of the same type is present, the prefixes{" "}
    <strong>di-, tri-, tetra-, penta-, hexa-</strong> are used before the ligand
    name. These prefixes are not counted in alphabetical ordering.
  </>,
  <>
    For complex ligands such as <strong>en</strong> and <strong>EDTA</strong>,
    the prefixes <strong>bis</strong> (two), <strong>tris</strong> (three),{" "}
    <strong>tetrakis</strong> (four) are used, followed by the ligand name in
    brackets.
  </>,
  <>
    Anionic ligands end in <strong>-o</strong>, but IUPAC requires{" "}
    <strong>-ido</strong> in names:{" "}
    <span className="font-medium text-neutral-900">
      chloro → chlorido, cyano → cyanido
    </span>
    .
  </>,
  <>
    Cationic ligands end in <strong>-ium</strong>. Neutral ligands are named as
    such.
  </>,
  <>
    In anionic coordination entities, the name of the metal ends in{" "}
    <strong>-ate</strong>. In cationic coordination entities, the metal is named
    as such.
  </>,
  "Counter ions are named normally. Their number is not mentioned.",
  'In ionic coordination compounds, the name ends after writing "ion".',
];

export default function IupacNomenclatureAndOxidationNumberCalculations() {
  return (
    <div className="space-y-6">
      <Section topic={6} n={1} title="Rules for naming">
        <div className="grid gap-3 sm:grid-cols-2">
          {NAMING_RULES.map((rule, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-md border border-neutral-200 bg-white px-4 py-3 text-[14.5px] leading-6 text-neutral-700"
            >
              <span className="mt-0.5 shrink-0 text-xs font-semibold tabular-nums text-[#C0222E]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <p>{rule}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section topic={6} n={2} title="Worked names from the notes">
        <Table
          head={["Formula", "Name"]}
          rows={[
            ["K₄[Fe(CN)₆]", "Potassium hexacyanoferrate(II)"],
            ["[Ni(NH₃)₆]Cl₂", "Hexaammine nickel(II) chloride"],
            ["Ni(CO)₄", "Tetracarbonyl nickel(0)"],
            ["[NiCl₂(PPh₃)₂]", "Dichloridobis(triphenylphosphine)nickel(II)"],
            ["[Mn(H₂O)₆]²⁺", "Hexaaquamanganese(II) ion"],
            [
              "K₂[Ni(EDTA)]",
              "Potassium ethylenediaminetetraacetatonickelate(II)",
            ],
            ["[Co(en)₃]₂(SO₄)₃", "Tris(ethylenediamine)cobalt(III) sulphate"],
            ["K₃[Al(C₂O₄)₃]", "Potassium trioxalatoaluminate(III)"],
            ["Cr(CO)₆", "Hexacarbonylchromium(0)"],
            ["[Co(NH₃)₅(CO₃)]Cl", "Pentaamminecarbonatocobalt(III) chloride"],
            [
              "Hg[Co(SCN)₄]",
              "Mercury tetrathiocyanatocobaltate(III) (as written; see note below)",
            ],
            ["[Pt(NH₃)₂Cl(NO₂)]", "Diamminechloridonitrito-N-platinum(II)"],
            ["[Pt(NH₃)₂Cl(ONO)]", "Diamminechloridonitrito-O-platinum(II)"],
            ["[Co(NH₃)₅Cl]Cl₂", "Pentaamminechloridocobalt(III) chloride"],
            ["K₂[PdCl₄]", "Potassium tetrachloridopalladate(II)"],
            ["[Cr(H₂O)₄Cl₂]⁺", "Tetraaquadichloridochromium(III) ion"],
            ["K₃[Fe(CN)₅NO]", "Potassium pentacyanidonitrosylferrate(II)"],
            ["[Co(NH₃)₆]Cl₃", "Hexaamminecobalt(III) chloride"],
            ["[Pt(NH₃)₆]Cl₄", "Hexaammineplatinum(IV) chloride"],
            [
              "[Pt(NH₃)₄][PtCl₄]",
              "Tetraammineplatinum(II) tetrachloroplatinate(II)",
            ],
            [
              "[Co(NH₃)₆][Cr(CN)₆]",
              "Hexaamminecobalt(III) hexacyanochromate(III)",
            ],
            [
              "[Cr(NH₃)₆][Co(CN)₆]",
              "Hexaamminechromium(III) hexacyanocobaltate(III)",
            ],
          ]}
        />
      </Section>

      <Section topic={6} n={3} title="Oxidation number calculations">
        <div className="max-w-3xl space-y-4">
          <div className="space-y-1.5">
            <p className="font-medium text-neutral-900">For K₄[Fe(CN)₆]:</p>
            <Formula expression="4(+1) + x + 6(−1) = 0,   so x = +2" />
          </div>
          <div className="space-y-1.5">
            <p className="font-medium text-neutral-900">For [Co(NH₃)₆]Cl₃:</p>
            <Formula expression="x + 6(0) + 3(−1) = 0,   so x = +3" />
          </div>
          <div className="space-y-1.5">
            <p className="font-medium text-neutral-900">
              For [Pt(NH₃)₄][PtCl₄]:
            </p>
            <p>
              For the cation, x + 4(0) = +2. For the anion, x + 4(−1) = −2, so{" "}
              <strong>x = +2</strong> in both.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-medium text-neutral-900">
              For [Co(NH₃)₆][Cr(CN)₆]:
            </p>
            <p>
              For the cation, x + 6(0) = +3, so <strong>Co is +3</strong>. For
              the anion, x + 6(−1) = −3, so <strong>Cr is +3</strong>.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-medium text-neutral-900">
              For [Co(CN)₆][Cr(NH₃)₆] (handwritten as [Co(CN)₆][Cr(NH₃)₆]):
            </p>
            <Formula expression="x + 6(−1) + x + 0 = 0,   so x = +3" />
          </div>
        </div>
      </Section>
    </div>
  );
}
