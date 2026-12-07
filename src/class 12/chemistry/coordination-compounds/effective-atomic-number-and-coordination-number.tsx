import React from "react";
import { Section, M, Formula, Table } from "./topic-ui";

export default function EffectiveAtomicNumberAndCoordinationNumberTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={6} n={1} title="Effective atomic number (EAN)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Sidgwick proposed the effective atomic number (EAN), defined as the
            number of electrons gained by the metal atom or ion after accepting
            electrons from the donor atoms of the ligands.
          </li>
          <li>
            In some cases, the EAN coincides with the atomic number of the next
            inert gas.
          </li>
          <li>Formula:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{EAN} = \text{Atomic number of the metal} - \text{number of electrons lost in ion formation} + \text{number of electrons gained from the donor atoms of the ligands}\ (2 \times \mathrm{CN})`}
        />
      </Section>

      <Section topic={6} n={2} title="EAN values of complexes">
        <Table
          minWidth="min-w-[600px]"
          head={[
            "Complex",
            "Metal oxidation state",
            "Atomic number of metal",
            "Coordination number",
            "EAN calculation",
          ]}
          rows={[
            [
              <M key="k4" tex="\mathrm{K_4[Fe(CN)_6]}" />,
              <M key="ox1" tex="+2" />,
              <M key="z1" tex="26" />,
              <M key="cn1" tex="6" />,
              <M key="e1" tex="(26 - 2) + (6 \times 2) = 36" />,
            ],
            [
              <M key="cu" tex="[\mathrm{Cu(NH_3)_4}]\mathrm{SO_4}" />,
              <M key="ox2" tex="+2" />,
              <M key="z2" tex="29" />,
              <M key="cn2" tex="4" />,
              <M key="e2" tex="(29 - 2) + (4 \times 2) = 35" />,
            ],
            [
              <M key="co" tex="[\mathrm{Co(NH_3)_6}]\mathrm{Cl_3}" />,
              <M key="ox3" tex="+3" />,
              <M key="z3" tex="27" />,
              <M key="cn3" tex="6" />,
              <M key="e3" tex="(27 - 3) + (6 \times 2) = 36" />,
            ],
            [
              <M key="ni" tex="\mathrm{Ni(CO)_4}" />,
              <M key="ox4" tex="0" />,
              <M key="z4" tex="28" />,
              <M key="cn4" tex="4" />,
              <M key="e4" tex="(28 - 0) + (4 \times 2) = 36" />,
            ],
            [
              <M key="k2" tex="\mathrm{K_2[Ni(CN)_4]}" />,
              <M key="ox5" tex="+2" />,
              <M key="z5" tex="28" />,
              <M key="cn5" tex="4" />,
              <M key="e5" tex="(28 - 2) + (4 \times 2) = 34" />,
            ],
          ]}
        />
      </Section>

      <Section
        topic={6}
        n={3}
        title="Familiar coordination numbers of common metal ions"
      >
        <Table
          minWidth="min-w-[600px]"
          head={[
            "Univalent",
            "C.N.",
            "Divalent",
            "C.N.",
            "Trivalent",
            "C.N.",
            "Tetravalent",
            "C.N.",
          ]}
          rows={[
            [
              <M key="u1" tex="\mathrm{Ag^+}" />,
              "2",
              <M key="d1" tex="\mathrm{V^{2+}}" />,
              "6",
              <M key="t1" tex="\mathrm{Sc^{3+}}" />,
              "6",
              <M key="q1" tex="\mathrm{Pt^{4+}}" />,
              "6",
            ],
            [
              <M key="u2" tex="\mathrm{Au^+}" />,
              "2, 4",
              <M key="d2" tex="\mathrm{Fe^{2+}}" />,
              "6",
              <M key="t2" tex="\mathrm{Cr^{3+}}" />,
              "6",
              <M key="q2" tex="\mathrm{Pd^{4+}}" />,
              "6",
            ],
            [
              <M key="u3" tex="\mathrm{Ti^+}" />,
              "2",
              <M key="d3" tex="\mathrm{Co^{2+}}" />,
              "4, 6",
              <M key="t3" tex="\mathrm{Fe^{3+}}" />,
              "6",
              "",
              "",
            ],
            [
              <M key="u4" tex="\mathrm{Cu^+}" />,
              "2, 4",
              <M key="d4" tex="\mathrm{Ni^{2+}}" />,
              "4, 6",
              <M key="t4" tex="\mathrm{Co^{3+}}" />,
              "6",
              "",
              "",
            ],
            [
              "",
              "",
              <M key="d5" tex="\mathrm{Cu^{2+}}" />,
              "4, 6",
              <M key="t5" tex="\mathrm{Os^{3+}}" />,
              "6",
              "",
              "",
            ],
            [
              "",
              "",
              <M key="d6" tex="\mathrm{Zn^{2+}}" />,
              "4",
              <M key="t6" tex="\mathrm{Ir^{3+}}" />,
              "6",
              "",
              "",
            ],
            [
              "",
              "",
              <M key="d7" tex="\mathrm{Pd^{2+}}" />,
              "4",
              <M key="t7" tex="\mathrm{Au^{3+}}" />,
              "4",
              "",
              "",
            ],
            [
              "",
              "",
              <M key="d8" tex="\mathrm{Pt^{2+}}" />,
              "4",
              "",
              "",
              "",
              "",
            ],
            [
              "",
              "",
              <M key="d9" tex="\mathrm{Ag^{2+}}" />,
              "4",
              "",
              "",
              "",
              "",
            ],
          ]}
        />
      </Section>
    </div>
  );
}
