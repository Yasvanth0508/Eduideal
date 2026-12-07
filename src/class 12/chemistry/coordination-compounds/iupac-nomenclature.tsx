import React from "react";
import { Section, M, Formula, Table, Box } from "./topic-ui";

export default function IupacNomenclatureTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={7} n={1} title="Basic rules">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>The positive part is named first, followed by the anionic part.</li>
          <li>
            In the coordination entity, the ligands are named first in
            alphabetical order, followed by the name of the central metal atom.
          </li>
          <li>
            After the name of the central metal atom, its oxidation number is
            written in Roman numerals inside brackets.
          </li>
          <li>
            When more than one ligand of the same type is present, prefixes such
            as di-, tri-, tetra-, penta-, hexa- are used before the ligand name.
            These prefixes are not included in alphabetical ordering.
          </li>
          <li>
            For complex ligands such as en or EDTA, which already contain
            numerical prefixes, the prefixes bis-, tris-, tetrakis- are used,
            followed by the ligand name in brackets. These prefixes are not
            included in alphabetical ordering.
          </li>
          <li>
            Anionic ligands end with &ldquo;-o&rdquo; in common usage, but IUPAC
            requires &ldquo;-ido&rdquo;. Examples: chloro &rarr; chlorido; cyano
            &rarr; cyanido.
          </li>
          <li>
            Cationic ligands end with &ldquo;-ium&rdquo;. Neutral ligands are
            named as such.
          </li>
          <li>
            For anionic coordination entities, the name of the central metal
            atom ends with &ldquo;-ate&rdquo;. For cationic coordination
            entities, the central metal atom keeps its usual name.
          </li>
          <li>
            Counter ions are named normally. Their number is not mentioned.
          </li>
          <li>
            In ionic coordination compounds, the name ends with the word
            &ldquo;ion&rdquo;.
          </li>
        </ol>
      </Section>

      <Section topic={7} n={2} title="Naming examples">
        <Table
          minWidth="min-w-[520px]"
          head={["Formula", "IUPAC Name"]}
          rows={[
            [
              <M key="n1" tex="\mathrm{K_4[Fe(CN)_6]}" />,
              "Potassium hexacyanoferrate (II)",
            ],
            [
              <M key="n2" tex="[\mathrm{Ni(NH_3)_6}]\mathrm{Cl_2}" />,
              "Hexaammine nickel (II) chloride",
            ],
            [
              <M key="n3" tex="\mathrm{Ni(CO)_4}" />,
              "Tetracarbonyl nickel (0)",
            ],
            [
              <M key="n4" tex="[\mathrm{NiCl_2(PPh_3)_2}]" />,
              "Dichloridobis(triphenylphosphine)nickel (II)",
            ],
            [
              <M key="n5" tex="[\mathrm{Mn(H_2O)_6}]^{2+}" />,
              "Hexaaquamanganese (II) ion",
            ],
            [
              <M key="n6" tex="\mathrm{K_2[Ni(EDTA)]}" />,
              "Potassium ethylenediaminetetraacetatonickelate (II)",
            ],
            [
              <M key="n7" tex="[\mathrm{Co(en)_3}]_2(\mathrm{SO_4})_3" />,
              "Tris(ethylenediamine)cobalt (III) sulphate",
            ],
            [
              <M key="n8" tex="\mathrm{K_3[Al(C_2O_4)_3]}" />,
              "Potassium trioxalatoaluminate (III)",
            ],
            [
              <M key="n9" tex="\mathrm{Cr(CO)_6}" />,
              "Hexacarbonylchromium (0)",
            ],
            [
              <M key="n10" tex="[\mathrm{Co(NH_3)_5(CO_3)}]\mathrm{Cl}" />,
              "Pentaamminecarbonatocobalt (III) chloride",
            ],
            [
              <M key="n11" tex="\mathrm{Hg[Co(SCN)_4]}" />,
              "Mercury tetrathiocyanatocobaltate (II)",
            ],
            [
              <M key="n12" tex="[\mathrm{Pt(NH_3)_2Cl(NO_2)}]" />,
              "Diamminechloridonitrito-N-platinum (II)",
            ],
            [
              <M key="n13" tex="[\mathrm{Pt(NH_3)_2Cl(ONO)_2}]" />,
              "Diamminechloridonitrito-O-platinum (II)",
            ],
            [
              <M key="n14" tex="[\mathrm{Co(NH_3)_5Cl}]\mathrm{Cl_2}" />,
              "Pentaamminechloridocobalt (III) chloride",
            ],
            [
              <M key="n15" tex="\mathrm{K_2[PdCl_4]}" />,
              "Potassium tetrachloridopalladate (II)",
            ],
            [
              <M key="n16" tex="[\mathrm{Cr(H_2O)_4Cl_2}]^+" />,
              "Tetraaquadichloridochromium (III) ion",
            ],
            [
              <M key="n17" tex="\mathrm{K_3[Fe(CN)_5NO]}" />,
              "Potassium pentacyanidonitrosylferrate (II)",
            ],
            [
              <M key="n18" tex="[\mathrm{Co(NH_3)_6}]\mathrm{Cl_3}" />,
              "Hexaamminecobalt (III) chloride",
            ],
            [
              <M key="n19" tex="[\mathrm{Pt(NH_3)_6}]\mathrm{Cl_4}" />,
              "Hexaamminplatinum (IV) chloride",
            ],
          ]}
        />
      </Section>

      <Section
        topic={7}
        n={3}
        title="Naming complex ions with oxidation state calculations"
      >
        <div className="space-y-4">
          <Box>
            <p className="font-semibold text-neutral-900">
              <M tex="[\mathrm{Pt(NH_3)_4}][\mathrm{PtCl_4}]" /> &rarr;
              Tetraammineplatinum (II) tetrachloroplatinate (II)
            </p>
            <div className="mt-2.5 space-y-2.5">
              <Formula
                expression={String.raw`x + 4(0) + x + 4(-1) = 0 \to 2x - 4 = 0 \to x = +2`}
              />
              <ul className="list-disc space-y-1 pl-5 text-neutral-700">
                <li>
                  <M tex="[\mathrm{Pt(NH_3)_4}]" />: <M tex="+2 + 4(0) = +2" />,
                  cationic complex
                </li>
                <li>
                  <M tex="[\mathrm{PtCl_4}]" />: <M tex="+2 + 4(-1) = -2" />,
                  anionic complex
                </li>
              </ul>
            </div>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              <M tex="[\mathrm{Co(NH_3)_6}][\mathrm{Cr(CN)_6}]" /> &rarr;
              Hexaamminecobalt (III) hexacyanochromate (III)
            </p>
            <div className="mt-2.5 space-y-2.5">
              <Formula
                expression={String.raw`x + 6(0) + x + 6(-1) = 0 \to x = +3`}
              />
              <ul className="list-disc space-y-1 pl-5 text-neutral-700">
                <li>
                  <M tex="[\mathrm{Co(NH_3)_6}]" />: <M tex="+3" />, cationic
                  complex
                </li>
                <li>
                  <M tex="[\mathrm{Cr(CN)_6}]" />: <M tex="3 + 6(-1) = -3" />,
                  anionic complex
                </li>
              </ul>
            </div>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              <M tex="[\mathrm{Co(CN)_6}][\mathrm{Cr(NH_3)_6}]" /> &rarr;
              Hexaammine chromium (III) hexacyanocobaltate (III)
            </p>
            <div className="mt-2.5 space-y-2.5">
              <Formula
                expression={String.raw`x + 6(-1) + x + 6(0) = 0 \to x = +3`}
              />
              <ul className="list-disc space-y-1 pl-5 text-neutral-700">
                <li>
                  <M tex="[\mathrm{Co(CN)_6}]" />: <M tex="+3 + 6(-1) = -3" />,
                  anionic complex
                </li>
                <li>
                  <M tex="[\mathrm{Cr(NH_3)_6}]" />: <M tex="3 + 6(0) = +3" />,
                  cationic part
                </li>
              </ul>
            </div>
          </Box>
        </div>
      </Section>
    </div>
  );
}
