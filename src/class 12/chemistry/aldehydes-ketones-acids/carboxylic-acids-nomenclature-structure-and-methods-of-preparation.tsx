// carboxylic-acids-nomenclature-structure-and-methods-of-preparation.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme,
} from "./topic-ui";

const nameTable = [
  { f: String.raw`\mathrm{HCOOH}`, common: "Formic acid", iupac: "Methanoic acid" },
  { f: String.raw`\mathrm{CH_3COOH}`, common: "Acetic acid", iupac: "Ethanoic acid" },
  { f: String.raw`\mathrm{CH_3CH_2COOH}`, common: "Propionic acid", iupac: "Propanoic acid" },
  { f: String.raw`\mathrm{CH_3(CH_2)_2COOH}`, common: "Butyric acid", iupac: "Butanoic acid" },
  { f: String.raw`\mathrm{(CH_3)_2CHCOOH}`, common: "Isobutyric acid", iupac: "2-Methylpropanoic acid" },
  { f: String.raw`\mathrm{HOOC{-}COOH}`, common: "Oxalic acid", iupac: "Ethanedioic acid" },
  { f: String.raw`\mathrm{HOOCCH_2COOH}`, common: "Malonic acid", iupac: "Propanedioic acid" },
  { f: String.raw`\mathrm{HOOC(CH_2)_2COOH}`, common: "Succinic acid", iupac: "Butanedioic acid" },
  { f: String.raw`\mathrm{HOOC(CH_2)_3COOH}`, common: "Glutaric acid", iupac: "Pentanedioic acid" },
  { f: String.raw`\mathrm{HOOC(CH_2)_4COOH}`, common: "Adipic acid", iupac: "Hexanedioic acid" },
  { f: String.raw`\mathrm{C_6H_5COOH}`, common: "Benzoic acid", iupac: "Benzenecarboxylic acid" },
  { f: String.raw`\mathrm{C_6H_5CH_2COOH}`, common: "Phenylacetic acid", iupac: "2-Phenylethanoic acid" },
];

export default function CarboxylicAcidsNomenclatureTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 7.1 */}
      <Section topic={7} n={1} title="Introduction and definition">
        <p>
          Carboxylic acids are organic compounds containing the{" "}
          <strong>carboxyl group (–COOH)</strong>, which is a combination of a carbonyl
          group (C=O) and a hydroxyl group (–OH) on the same carbon. They can be
          aliphatic (R–COOH) or aromatic (Ar–COOH).
        </p>
        <Box title="Fatty acids" tone="muted">
          <p className="text-neutral-700">
            Higher aliphatic carboxylic acids (C₁₂ to C₁₈) are called{" "}
            <strong>fatty acids</strong>. They occur naturally in fats and oils as
            glycerol esters (triesters of glycerol). Examples: stearic acid
            (C₁₇H₃₅COOH), palmitic acid (C₁₅H₃₁COOH), oleic acid (C₁₇H₃₃COOH).
          </p>
        </Box>
      </Section>

      {/* 7.2 */}
      <Section topic={7} n={2} title="Nomenclature">
        <Box title="IUPAC rules">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>Replace the terminal –e of the alkane with <strong>–oic acid</strong>. The carboxyl carbon is always <strong>C-1</strong>.</li>
            <li>For dicarboxylic acids use the prefix <strong>di</strong> before carboxylic acid or use the dioic acid ending.</li>
            <li>For acids where –COOH is attached to a ring, add the suffix <strong>carboxylic acid</strong> after the ring name.</li>
          </ul>
        </Box>
        <Box title="Common names" tone="muted">
          <p className="text-neutral-700">
            Common names are derived from Latin or Greek names of natural sources.
            They end in <strong>–ic acid</strong>. Example: formic acid (Latin
            <em>formica</em> = ant), acetic acid (Latin <em>acetum</em> = vinegar).
          </p>
        </Box>
        <Table
          minWidth="min-w-[520px]"
          head={["Structure", "Common name", "IUPAC name"]}
          rows={nameTable.map((r) => [
            <M key="f" tex={r.f} />, r.common, r.iupac,
          ])}
        />
      </Section>

      {/* 7.3 */}
      <Section topic={7} n={3} title="Structure of the carboxyl group">
        <p>
          The carboxyl carbon is <strong>sp² hybridised</strong>. The three bonds
          around it lie in one plane at about 120°. The C=O and C–OH bonds are not
          equivalent — the carboxyl group is resonance-stabilised.
        </p>
        <Box title="Resonance of the carboxyl group">
          <Formula expression={String.raw`\mathrm{R{-}C\!\begin{pmatrix}=O\\{-}OH\end{pmatrix}} \longleftrightarrow \mathrm{R{-}C\!\begin{pmatrix}^-O\\\!\!=OH\end{pmatrix}}`} />
          <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-700">
            <li>Resonance delocalises the lone pair of –OH into the C=O, reducing the electrophilicity of the carbonyl carbon.</li>
            <li>Therefore carboxylic acids do <strong>not</strong> undergo the nucleophilic addition reactions typical of aldehydes and ketones.</li>
          </ul>
        </Box>
      </Section>

      {/* 7.4 */}
      <Section topic={7} n={4} title="Methods of preparation">

        <Box title="1. Oxidation of primary alcohols and aldehydes">
          <ReactionScheme
            label="Primary alcohol → carboxylic acid"
            steps={[
              { node: <M tex="\mathrm{RCH_2OH}" />,
                arrow: { above: "KMnO₄, KOH, Δ; then H₃O⁺", width: 200 } },
              { node: <M tex="\mathrm{RCOOH}" /> },
            ]}
          />
          <ReactionScheme
            label="Aldehyde → carboxylic acid"
            steps={[
              { node: <M tex="\mathrm{RCHO}" />,
                arrow: { above: "mild [O] e.g. Tollens', KMnO₄", width: 195 } },
              { node: <M tex="\mathrm{RCOOH}" /> },
            ]}
          />
          <Example
            title="Example: 1-decanol to decanoic acid"
            problem="Write the equation for converting 1-decanol to decanoic acid."
            solution={String.raw`\mathrm{CH_3(CH_2)_8CH_2OH}
  \xrightarrow{\ \mathrm{CrO_3\text{–}H_2SO_4}\ }
  \mathrm{CH_3(CH_2)_8COOH}`}
          />
        </Box>

        <Box title="2. From alkylbenzenes (vigorous oxidation)">
          <p className="text-neutral-700">
            Vigorous oxidation of alkylbenzenes with KMnO₄–KOH at high temperature
            then acidification converts the entire side chain (however long) to a
            –COOH group. Only primary and secondary alkyl groups are oxidised this
            way.
          </p>
          <ReactionScheme
            label="Toluene → benzoic acid"
            steps={[
              { node: <M tex="\mathrm{C_6H_5CH_3}" />,
                arrow: { above: "KMnO₄–KOH, Δ", width: 155 } },
              { node: <M tex="\mathrm{C_6H_5COOK}" />,
                arrow: { above: "H₃O⁺", width: 85 } },
              { node: <M tex="\mathrm{C_6H_5COOH}" /> },
            ]}
          />
          <ReactionScheme
            label="n-Propylbenzene → benzoic acid (whole chain oxidised)"
            steps={[
              { node: <M tex="\mathrm{C_6H_5CH_2CH_2CH_3}" />,
                arrow: { above: "KMnO₄–KOH, Δ; H₃O⁺", width: 200 } },
              { node: <M tex="\mathrm{C_6H_5COOH}" /> },
            ]}
          />
        </Box>

        <Box title="3. From nitriles and amides (hydrolysis)">
          <ReactionScheme
            label="Nitrile → amide → carboxylic acid"
            steps={[
              { node: <M tex="\mathrm{RCN}" />,
                arrow: { above: "H⁺ or OH⁻, H₂O", width: 140 } },
              { node: <M tex="\mathrm{RCONH_2}" />,
                arrow: { above: "H⁺ or OH⁻, Δ", width: 130 } },
              { node: <M tex="\mathrm{RCOOH}" /> },
            ]}
          />
          <ReactionScheme
            label="Specific example: ethanamide → ethanoic acid"
            steps={[
              { node: <M tex="\mathrm{CH_3CONH_2}" />,
                arrow: { above: "H₃O⁺, Δ", width: 100 } },
              { node: <M tex="\mathrm{CH_3COOH + NH_3}" /> },
            ]}
          />
        </Box>

        <Box title="4. From Grignard reagents (carbonation)">
          <p className="text-neutral-700">
            Grignard reagents react with <strong>dry ice (solid CO₂)</strong> to give
            a magnesium salt of the carboxylic acid. Hydrolysis with dilute acid gives
            the acid itself. This is a chain-extension reaction: one carbon is added.
          </p>
          <ReactionScheme
            label="Grignard + dry ice → carboxylic acid"
            steps={[
              { node: <M tex="\mathrm{RMgX + CO_2}" />,
                arrow: { above: "dry ether", width: 100 } },
              { node: <M tex="\mathrm{RCOOMgX}" />,
                arrow: { above: "H⁺ / H₂O", width: 95 } },
              { node: <M tex="\mathrm{RCOOH + Mg(OH)X}" /> },
            ]}
          />
          <Example
            title="Example: bromobenzene → benzoic acid"
            problem="How would you convert bromobenzene to benzoic acid?"
            solution={String.raw`\begin{aligned}
\mathrm{C_6H_5Br} &\xrightarrow{\ \mathrm{Mg,\;dry\;ether}\ } \mathrm{C_6H_5MgBr}\\[6pt]
\mathrm{C_6H_5MgBr} &\xrightarrow{\ \text{dry ice (CO}_2\text{)}\ } \mathrm{C_6H_5COOMgBr}\\[6pt]
&\xrightarrow{\ \mathrm{H_3O^+}\ } \mathrm{C_6H_5COOH}
\end{aligned}`}
          />
        </Box>

        <Box title="5. From acyl halides and anhydrides (hydrolysis)">
          <ReactionScheme
            label="Acyl chloride + water"
            steps={[
              { node: <M tex="\mathrm{RCOCl + H_2O}" />,
                arrow: { above: "", width: 60 } },
              { node: <M tex="\mathrm{RCOOH + HCl}" /> },
            ]}
          />
          <ReactionScheme
            label="Acid anhydride + water"
            steps={[
              { node: <M tex="\mathrm{(RCO)_2O + H_2O}" />,
                arrow: { above: "", width: 60 } },
              { node: <M tex="2\,\mathrm{RCOOH}" /> },
            ]}
          />
        </Box>

        <Box title="6. From esters (hydrolysis)" tone="muted">
          <ReactionScheme
            label="Acidic hydrolysis"
            steps={[
              { node: <M tex="\mathrm{RCOOR' + H_2O}" />,
                arrow: { above: "H⁺, Δ", eq: true, width: 90 } },
              { node: <M tex="\mathrm{RCOOH + R'OH}" /> },
            ]}
          />
          <ReactionScheme
            label="Basic hydrolysis (saponification)"
            steps={[
              { node: <M tex="\mathrm{RCOOR' + NaOH}" />,
                arrow: { above: "Δ", width: 70 } },
              { node: <M tex="\mathrm{RCOONa + R'OH}" />,
                arrow: { above: "H₃O⁺", width: 80 } },
              { node: <M tex="\mathrm{RCOOH}" /> },
            ]}
          />
        </Box>
      </Section>
    </div>
  );
}