import React from "react";
import { Section, M, Formula, Note, Box, Table } from "./topic-ui";

export default function IntroductionNomenclatureAndStructureTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 1. Introduction, General Structures and Importance */}
      <Section topic={1} n={1} title="Aldehydes">
        <p>
          Aldehydes are organic compounds containing the <strong>–CHO</strong>{" "}
          (formyl) functional group.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General structure: <strong>R–CHO</strong>
          </li>
          <li>
            In an aldehyde, the carbonyl carbon is bonded to at least one
            hydrogen atom. The other group, R, may be hydrogen, an alkyl group
            or an aryl group.
          </li>
          <li>
            Examples: methanal (<M tex="\mathrm{HCHO}" />), ethanal (
            <M tex="\mathrm{CH_3CHO}" />).
          </li>
        </ul>
      </Section>

      <Section topic={1} n={2} title="Ketones">
        <p>
          Ketones are organic compounds containing a carbonyl group (
          <M tex="\mathrm{>C=O}" />) bonded to two carbon-containing groups.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General structure: <strong>R–CO–R′</strong>
          </li>
          <li>
            R and R′ may be the same or different alkyl or aryl groups.
          </li>
          <li>
            Example: propanone (<M tex="\mathrm{CH_3COCH_3}" />).
          </li>
        </ul>
      </Section>

      <Section topic={1} n={3} title="Carboxylic acids">
        <p>
          Carboxylic acids contain the <strong>carboxyl group (–COOH)</strong>.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General structure: <strong>R–COOH</strong>
          </li>
          <li>R may be hydrogen, an alkyl group or an aryl group.</li>
          <li>
            The carboxyl group contains a carbonyl group (<M tex="\mathrm{C=O}" />)
            and a hydroxyl group (<M tex="\mathrm{O{-}H}" />) attached to the same
            carbon atom.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={4} title="Related functional groups">
        <Table
          minWidth="min-w-[420px]"
          head={["Functional Group", "General Structure"]}
          rows={[
            ["Acid halide", <M key="ah" tex="\mathrm{R{-}CO{-}X}" />],
            ["Amide", <M key="am" tex="\mathrm{R{-}CONH_2}" />],
            ["Ester", <M key="es" tex="\mathrm{R{-}COOR'}" />],
            [
              "Acid anhydride",
              <M key="an" tex="\mathrm{R{-}CO{-}O{-}CO{-}R'}" />,
            ],
          ]}
        />
      </Section>

      <Section topic={1} n={5} title="Importance and applications">
        <p>
          Aldehydes, ketones and carboxylic acids have important roles in
          biological and industrial processes:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Important in biochemical processes.</li>
          <li>Responsible for flavours and fragrances in nature.</li>
          <li>
            Used in food products and pharmaceutical formulations for
            flavouring.
          </li>
          <li>Used as solvents; for example, acetone.</li>
          <li>
            Used as starting materials or raw materials in the manufacture of
            adhesives, paints, resins, perfumes, plastics and fabrics.
          </li>
        </ul>
      </Section>

      {/* 2. Nomenclature of Aldehydes and Ketones */}
      <Section topic={2} n={1} title="Common names of aldehydes">
        <p>
          The common names of many aldehydes are derived from the common names
          of the corresponding carboxylic acids by replacing the ending{" "}
          <strong>“-ic acid”</strong> with <strong>“-aldehyde”</strong>.
        </p>
        <Table
          minWidth="min-w-[480px]"
          head={["Formula", "Common Name", "IUPAC / Note"]}
          rows={[
            [<M key="f1" tex="\mathrm{HCHO}" />, "Formaldehyde", "Methanal"],
            [<M key="f2" tex="\mathrm{CH_3CHO}" />, "Acetaldehyde", "Ethanal"],
            [<M key="f3" tex="\mathrm{C_6H_5CHO}" />, "Benzaldehyde", "Benzenecarbaldehyde"],
            [<M key="f4" tex="\mathrm{CH_3CH_2CH_2CHO}" />, "Butyraldehyde", "Butanal"],
            [
              <M key="f5" tex="\mathrm{BrCH_2CH_2CH_2CHO}" />,
              "β-bromobutyraldehyde",
              "Greek-letter position counted from the –CHO carbon",
            ],
          ]}
        />
        <Note>
          The simplest dimethyl ketone is called <strong>acetone</strong>.
        </Note>
      </Section>

      <Section topic={2} n={2} title="Common names of ketones and aromatic aldehydes">
        <p>
          Alkyl phenyl ketones are named by adding the name of the acyl group as
          a prefix to <strong>phenone</strong>.
        </p>
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Alkyl / Aryl Phenone Ketones" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Acetophenone:</strong> <M tex="\mathrm{C_6H_5COCH_3}" />
              </li>
              <li>
                <strong>Propiophenone:</strong>{" "}
                <M tex="\mathrm{C_6H_5COCH_2CH_3}" />
              </li>
              <li>
                <strong>Benzophenone:</strong>{" "}
                <M tex="\mathrm{C_6H_5COC_6H_5}" />
              </li>
            </ul>
          </Box>
          <Box title="Other Aromatic Aldehydes" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Salicylaldehyde:</strong> 2-hydroxybenzaldehyde
              </li>
              <li>
                <strong>Vanillin:</strong> 4-hydroxy-3-methoxybenzaldehyde
              </li>
              <li>
                <strong>Cinnamaldehyde:</strong>{" "}
                <M tex="\mathrm{C_6H_5CH=CHCHO}" />
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      <Section topic={2} n={3} title="IUPAC names of aldehydes and ketones">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            The longest carbon chain containing the carbonyl carbon is selected
            as the parent chain.
          </li>
          <li>
            In aldehydes, the suffix <strong>-e</strong> of the corresponding
            alkane is replaced by <strong>-al</strong>. The aldehyde carbon is
            carbon 1; numbering therefore starts from the –CHO end.
          </li>
          <li>
            In ketones, the suffix <strong>-e</strong> is replaced by{" "}
            <strong>-one</strong>. Number the chain from the end nearer the
            carbonyl group and state the carbonyl position.
          </li>
          <li>
            Greek letters such as α, β, γ, etc. may be used in common-name
            systems to indicate the position of a substituent relative to the
            aldehyde group.
          </li>
          <li>
            When a –CHO group is attached directly to a ring, the suffix{" "}
            <strong>carbaldehyde</strong> is added to the ring name.
          </li>
        </ol>

        <Table
          minWidth="min-w-[500px]"
          head={["Structure / Compound", "IUPAC Name"]}
          rows={[
            [<M key="i1" tex="\mathrm{CH_3CHO}" />, "Ethanal"],
            [
              <M key="i2" tex="\mathrm{C_6H_5CHO}" />,
              "Benzaldehyde / Benzenecarbaldehyde",
            ],
            [<M key="i3" tex="\mathrm{CH_3COCH_3}" />, "Propanone"],
            ["4-bromo-3-methylheptanal", "4-bromo-3-methylheptanal"],
            ["3-methylcyclopentanone", "3-methylcyclopentanone"],
            [
              <M key="i6" tex="\mathrm{OHC{-}CH_2{-}CH_2{-}CH_2{-}CHO}" />,
              "Pentane-1,5-dial (two terminal –CHO groups)",
            ],
            [
              "4-nitrobenzaldehyde",
              "4-nitrobenzaldehyde / 4-nitrobenzenecarbaldehyde",
            ],
          ]}
        />
      </Section>

      {/* 3. Structure of the Carbonyl Group */}
      <Section topic={3} n={1} title="Hybridisation and geometry">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In the carbonyl group, the carbon atom is{" "}
            <strong>
              <M tex="\mathrm{sp^2}" />-hybridised
            </strong>
            .
          </li>
          <li>
            The oxygen atom is also{" "}
            <strong>
              <M tex="\mathrm{sp^2}" />-hybridised
            </strong>
            .
          </li>
          <li>
            The carbonyl carbon has a <strong>trigonal planar</strong>{" "}
            arrangement, with bond angles of approximately <strong>120°</strong>.
          </li>
          <li>
            The <M tex="\mathrm{C=O}" /> double bond consists of one{" "}
            <M tex="\sigma" /> bond formed by head-on overlap and one{" "}
            <M tex="\pi" /> bond formed by sideways overlap of unhybridised{" "}
            <M tex="p" /> orbitals.
          </li>
          <li>
            The carbonyl group and the atoms directly attached to the carbonyl
            carbon lie approximately in one plane.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={2} title="Polarity of the carbonyl group">
        <p>Oxygen is more electronegative than carbon. Therefore:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Oxygen carries a partial negative charge (<M tex="\delta^-" />).
          </li>
          <li>
            Carbon carries a partial positive charge (<M tex="\delta^+" />).
          </li>
          <li>
            The <M tex="\mathrm{C=O}" /> bond is strongly polar.
          </li>
          <li>
            The carbonyl carbon is electron-deficient and behaves as an{" "}
            <strong>electrophile (Lewis acid)</strong>.
          </li>
          <li>
            The oxygen atom has lone pairs and behaves as a{" "}
            <strong>nucleophilic/basic (Lewis-base) site</strong>.
          </li>
        </ul>

        <Formula expression="\mathrm{R_2C=O \;\longleftrightarrow\; R_2\overset{+}{C}{-}O^-}" />

        <Note>
          This polarity explains why nucleophiles attack the carbonyl carbon in
          aldehydes and ketones.
        </Note>
      </Section>
    </div>
  );
}
