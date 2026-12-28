"use client";

import React from "react";
import { Formula, Section, Table } from "./topic-ui";

export default function EffectiveAtomicNumberAndCoordinationNumbers() {
  return (
    <div className="space-y-6">
      <Section topic={5} n={1} title="Effective atomic number (EAN)">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Sidgwick proposed the effective atomic number. It is the total
            number of electrons the metal atom or ion has after gaining
            electrons from the donor atoms of the ligands.
          </li>
          <li>
            In some cases the EAN equals the atomic number of the next inert
            gas.
          </li>
          <li>
            <p>Formula:</p>
            <div className="mt-2">
              <Formula
                expression={String.raw`\mathrm{EAN} = Z - \text{oxidation state} + 2(\mathrm{CN})`}
                formulaSlug="oxidation-state-coordination-number-ean"
              />
            </div>
          </li>
        </ul>
      </Section>

      <Section topic={5} n={2} title="EAN values in the notes">
        <Table
          head={[
            "Complex",
            "Metal oxidation state",
            "Atomic number of metal",
            "Coordination number",
            "EAN",
          ]}
          rows={[
            ["K₄[Fe(CN)₆]", "+2", "26", "6", "(26 − 2) + 12 = 36"],
            ["[Cu(NH₃)₄]SO₄", "+2", "29", "4", "(29 − 2) + 8 = 35"],
            ["[Co(NH₃)₆]Cl₃", "+3", "27", "6", "(27 − 3) + 12 = 36"],
            ["Ni(CO)₄", "0", "28", "4", "(28 − 0) + 8 = 36"],
            ["K₂[Ni(CN)₄]", "+2", "28", "4", "(28 − 2) + 8 = 34"],
          ]}
        />
      </Section>

      <Section
        topic={5}
        n={3}
        title="Familiar coordination numbers of common metal ions"
      >
        <Table
          head={["Univalent", "CN", "Divalent", "CN"]}
          rows={[
            ["Ag⁺", "2", "V²⁺", "6"],
            ["Au⁺", "2, 4", "Fe²⁺", "6"],
            ["Ti⁺", "2", "Co²⁺", "4, 6"],
            ["Cu⁺", "2, 4", "Ni²⁺", "4, 6"],
            ["", "", "Cu²⁺", "4, 6"],
            ["", "", "Zn²⁺", "4"],
            ["", "", "Pd²⁺", "4"],
            ["", "", "Pt²⁺", "4"],
            ["", "", "Ag²⁺", "4"],
          ]}
        />
        <Table
          head={["Trivalent", "CN", "Tetravalent", "CN"]}
          rows={[
            ["Sc³⁺", "6", "Pt⁴⁺", "6"],
            ["Cr³⁺", "6", "Pd⁴⁺", "6"],
            ["Fe³⁺", "6", "", ""],
            ["Co³⁺", "6", "", ""],
            ["Os³⁺", "6", "", ""],
            ["Ir³⁺", "6", "", ""],
            ["Au³⁺", "4", "", ""],
          ]}
        />
      </Section>
    </div>
  );
}
