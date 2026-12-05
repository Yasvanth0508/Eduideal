import React from "react";
import { Section, M, Formula, Box, Note, Table } from "./topic-ui";

export default function CarboxylicAcidsPreparationTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 9.1 */}
      <Section topic={9} n={1} title="Definition and classification">
        <p>
          Carboxylic acids are organic compounds containing the{" "}
          <strong>carboxyl functional group (–COOH)</strong>.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General formula: <strong>R–COOH</strong>
          </li>
          <li>
            They may be <strong>aliphatic</strong> (R is an alkyl group) or{" "}
            <strong>aromatic</strong> (the –COOH group is attached to an
            aromatic ring).
          </li>
          <li>
            <strong>Fatty acids</strong> are higher aliphatic carboxylic acids (
            <M tex="\mathrm{C_{12}{-}C_{18}}" /> acids occurring in natural fats
            as esters of glycerol).
          </li>
        </ul>
      </Section>

      {/* 9.2 */}
      <Section topic={9} n={2} title="Nomenclature">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Common names:</strong> Often derived from the natural source
            from which the acid was first obtained; many end in{" "}
            <strong>“-ic acid”</strong>.
          </li>
          <li>
            <strong>IUPAC names:</strong> Replace the terminal{" "}
            <strong>“-e”</strong> of the parent alkane with{" "}
            <strong>“-oic acid”</strong>. The carboxyl carbon is included in the
            parent chain and is carbon 1. For compounds with more than one –COOH
            group, use <strong>“-dioic acid”</strong>,{" "}
            <strong>“-trioic acid”</strong>, etc.
          </li>
        </ul>
      </Section>

      {/* 9.3 */}
      <Section topic={9} n={3} title="Table of common and IUPAC names">
        <Table
          minWidth="min-w-[540px]"
          head={["Structure / Formula", "Common Name", "IUPAC Name"]}
          rows={[
            [<M key="c1" tex="\mathrm{HCOOH}" />, "Formic acid", "Methanoic acid"],
            [<M key="c2" tex="\mathrm{CH_3COOH}" />, "Acetic acid", "Ethanoic acid"],
            [<M key="c3" tex="\mathrm{CH_3CH_2COOH}" />, "Propionic acid", "Propanoic acid"],
            [<M key="c4" tex="\mathrm{CH_3CH_2CH_2COOH}" />, "Butyric acid", "Butanoic acid"],
            [<M key="c5" tex="\mathrm{(CH_3)_2CHCOOH}" />, "Isobutyric acid", "2-Methylpropanoic acid"],
            [<M key="c6" tex="\mathrm{HOOC{-}COOH}" />, "Oxalic acid", "Ethanedioic acid"],
            [<M key="c7" tex="\mathrm{HOOC{-}CH_2{-}COOH}" />, "Malonic acid", "Propanedioic acid"],
            [<M key="c8" tex="\mathrm{HOOC{-}(CH_2)_2{-}COOH}" />, "Succinic acid", "Butanedioic acid"],
            [<M key="c9" tex="\mathrm{HOOC{-}(CH_2)_3{-}COOH}" />, "Glutaric acid", "Pentanedioic acid"],
            [<M key="c10" tex="\mathrm{HOOC{-}(CH_2)_4{-}COOH}" />, "Adipic acid", "Hexanedioic acid"],
            [
              <M key="c11" tex="\mathrm{HOOC{-}CH_2{-}CH(COOH){-}CH_2{-}COOH}" />,
              "Tricarballylic acid",
              "Propane-1,2,3-tricarboxylic acid",
            ],
            [
              <M key="c12" tex="\mathrm{C_6H_5COOH}" />,
              "Benzoic acid",
              "Benzenecarboxylic acid / benzoic acid",
            ],
            [
              <M key="c13" tex="\mathrm{C_6H_5CH_2COOH}" />,
              "Phenylacetic acid",
              "2-Phenylethanoic acid",
            ],
            [
              <M key="c14" tex="\text{Benzene-1,2-}\mathrm{(COOH)_2}" />,
              "Phthalic acid",
              "Benzene-1,2-dicarboxylic acid",
            ],
          ]}
        />
      </Section>

      {/* 9.4 */}
      <Section topic={9} n={4} title="Structure of the carboxyl group">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The carboxyl carbon is{" "}
            <strong>
              <M tex="\mathrm{sp^2}" />-hybridised
            </strong>
            .
          </li>
          <li>
            The bonds around the carboxyl carbon lie in one plane and are
            separated by angles of approximately <strong>120°</strong>.
          </li>
          <li>
            The carboxyl group exhibits <strong>resonance</strong>. Electron
            delocalisation makes the carbonyl carbon{" "}
            <strong>less electrophilic</strong> than the carbonyl carbon in
            aldehydes and ketones.
          </li>
          <li>
            The two <M tex="\mathrm{C{-}O}" /> bonds in the carboxylate ion
            become equivalent due to resonance.
          </li>
        </ul>
      </Section>

      {/* 9.5 */}
      <Section topic={9} n={5} title="Preparation of carboxylic acids">
        <div className="space-y-3">
          <Box title="(a) Oxidation of primary alcohols and aldehydes" tone="muted">
            <p className="mb-2 text-neutral-700">
              Primary alcohols are oxidised to carboxylic acids using strong
              oxidising agents such as alkaline <M tex="\mathrm{KMnO_4}" /> or
              acidified dichromate / Jones reagent (<M tex="\mathrm{CrO_3/H_2SO_4}" />).
              Aldehydes are oxidised using mild oxidising agents.
            </p>
            <div className="space-y-2">
              <Formula expression="\mathrm{RCH_2OH \xrightarrow{\text{oxidation}} RCOOH}" />
              <Formula expression="\mathrm{CH_3(CH_2)_3CH_2OH \xrightarrow{CrO_3\,/\,H_2SO_4} CH_3(CH_2)_3COOH}" />
              <Formula expression="\mathrm{RCHO + [O] \longrightarrow RCOOH}" />
            </div>
          </Box>

          <Box title="(b) From alkylbenzenes" tone="muted">
            <p className="mb-2 text-neutral-700">
              Aromatic carboxylic acids are prepared by vigorous oxidation of
              alkylbenzenes. The entire side chain is oxidised to a carboxyl
              group, regardless of its length, provided a benzylic hydrogen is
              present.
            </p>
            <Formula expression="\mathrm{C_6H_5CH_3 \xrightarrow{KMnO_4\,/\,KOH,\;\text{heat; then }H_3O^+} C_6H_5COOH}" />
          </Box>

          <Box title="(c) From nitriles and amides" tone="muted">
            <p className="mb-2 text-neutral-700">
              Nitriles are hydrolysed to amides, which undergo further
              hydrolysis to carboxylic acids under acidic or basic conditions.
            </p>
            <div className="space-y-2">
              <Formula expression="\mathrm{RCN \xrightarrow{H_2O\,/\,H^+\text{ or }OH^-} RCONH_2 \xrightarrow{\text{further hydrolysis}} RCOOH}" />
              <Formula expression="\mathrm{CH_3CONH_2 \xrightarrow{H_3O^+,\;\text{heat}} CH_3COOH}" />
            </div>
          </Box>

          <Box title="(d) From Grignard reagents" tone="muted">
            <p className="mb-2 text-neutral-700">
              Grignard reagents react with carbon dioxide (dry ice) to form
              magnesium carboxylates. Acidic hydrolysis gives carboxylic acids
              containing one more carbon atom than the original Grignard alkyl
              group.
            </p>
            <Formula expression="\mathrm{RMgX + CO_2 \longrightarrow RCOOMgX \xrightarrow{H_3O^+} RCOOH}" />
          </Box>

          <Box title="(e) From acyl halides and anhydrides" tone="muted">
            <div className="space-y-2">
              <Formula expression="\mathrm{RCOCl + H_2O \longrightarrow RCOOH + HCl}" />
              <Formula expression="\mathrm{(RCO)_2O + H_2O \longrightarrow 2\,RCOOH}" />
              <Formula expression="\mathrm{(C_6H_5CO)_2O + H_2O \longrightarrow 2\,C_6H_5COOH}" />
              <Formula expression="\mathrm{C_6H_5CO{-}O{-}COCH_3 + H_2O \longrightarrow C_6H_5COOH + CH_3COOH}" />
            </div>
          </Box>

          <Box title="(f) From esters" tone="muted">
            <p className="mb-2 text-neutral-700">
              Esters are hydrolysed to carboxylic acids by acidic hydrolysis or
              to carboxylate salts by basic hydrolysis (saponification).
              Acidification of the salt gives the carboxylic acid.
            </p>
            <div className="space-y-2">
              <Formula expression="\mathrm{RCOOR' + H_2O \xrightarrow{H^+} RCOOH + R'OH}" />
              <Formula expression="\mathrm{RCOOR' + OH^- \longrightarrow RCOO^- + R'OH}" />
            </div>
            <Note>
              Examples: Ethyl benzoate → benzoic acid + ethanol (acidic
              hydrolysis); Ethyl butanoate → butanoate salt under alkaline
              hydrolysis, giving butanoic acid on acidification.
            </Note>
          </Box>
        </div>
      </Section>
    </div>
  );
}
