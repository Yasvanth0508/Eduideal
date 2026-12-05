import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

export default function ReductionOxidationAndChemicalTestsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 7.1 */}
      <Section topic={7} n={1} title="Reduction to alcohols">
        <p>
          Aldehydes and ketones can be reduced to alcohols using catalytic
          hydrogenation or hydride reducing agents such as{" "}
          <M tex="\mathrm{NaBH_4}" /> and <M tex="\mathrm{LiAlH_4}" />.
        </p>
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Aldehyde → Primary alcohol" tone="muted">
            <Formula expression="\mathrm{RCHO \longrightarrow RCH_2OH}" />
          </Box>
          <Box title="Ketone → Secondary alcohol" tone="muted">
            <Formula expression="\mathrm{R_2C=O \longrightarrow R_2CHOH}" />
          </Box>
        </div>
      </Section>

      {/* 7.2 */}
      <Section topic={7} n={2} title="Reduction to hydrocarbons">
        <p>
          The carbonyl group can be reduced completely to a methylene group (or
          the corresponding hydrocarbon carbon).
        </p>

        <div className="space-y-3">
          <Box title="Clemmensen reduction" tone="muted">
            <p className="mb-2 text-neutral-700">
              Uses zinc amalgam, <M tex="\mathrm{Zn(Hg)}" />, and concentrated{" "}
              <M tex="\mathrm{HCl}" />.
            </p>
            <Formula expression="\mathrm{R_2C=O \xrightarrow{Zn(Hg)\,/\,\text{conc. }HCl} R_2CH_2}" />
          </Box>

          <Box title="Wolff–Kishner reduction" tone="muted">
            <p className="mb-2 text-neutral-700">
              Uses hydrazine (<M tex="\mathrm{NH_2NH_2}" />) and strong base (
              <M tex="\mathrm{KOH}" />), usually with heat in a high-boiling
              solvent such as ethylene glycol.
            </p>
            <Formula expression="\mathrm{R_2C=O \xrightarrow{NH_2NH_2} \text{hydrazone} \xrightarrow{KOH,\;\text{heat}} R_2CH_2 + N_2}" />
          </Box>
        </div>
      </Section>

      {/* 7.3 */}
      <Section topic={7} n={3} title="Oxidation of aldehydes and ketones">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Aldehydes are readily oxidised to carboxylic acids by mild oxidising
            agents.
          </li>
          <li>
            Ketones resist oxidation under mild conditions and require vigorous
            conditions; oxidation may cleave carbon–carbon bonds to form smaller
            carboxylic acids.
          </li>
        </ul>

        <div className="grid gap-3 lg:grid-cols-2">
          <Formula expression="\mathrm{RCHO + [O] \longrightarrow RCOOH}" />
          <Formula expression="\mathrm{R{-}CO{-}R' + [O] \xrightarrow{\text{vigorous}} \text{mixture of carboxylic acids}}" />
        </div>
      </Section>

      {/* 7.4 */}
      <Section topic={7} n={4} title="Tollens’ test">
        <p>
          Tollens’ reagent is ammoniacal silver nitrate, commonly represented as{" "}
          <M tex="\mathrm{[Ag(NH_3)_2]^+}" /> in alkaline solution.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Aldehydes reduce <M tex="\mathrm{Ag(I)}" /> to metallic silver,
            producing a <strong>silver mirror</strong>.
          </li>
          <li>Ketones generally do not give this test.</li>
        </ul>
        <Formula expression="\mathrm{RCHO + 2[Ag(NH_3)_2]^+ + 3OH^- \longrightarrow RCOO^- + 2Ag\downarrow + 4NH_3 + 2H_2O}" />
      </Section>

      {/* 7.5 */}
      <Section topic={7} n={5} title="Fehling’s test">
        <p>
          Fehling’s solution consists of <strong>Fehling’s solution A</strong>{" "}
          (aqueous <M tex="\mathrm{CuSO_4}" />) and{" "}
          <strong>Fehling’s solution B</strong> (alkaline sodium potassium
          tartrate / Rochelle salt).
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Aliphatic aldehydes reduce <M tex="\mathrm{Cu(II)}" /> to{" "}
            <strong>brick-red <M tex="\mathrm{Cu_2O}" /> precipitate</strong>{" "}
            while being oxidised to a carboxylate.
          </li>
          <li>Ketones generally do not give the test.</li>
          <li>
            Aromatic aldehydes generally do not give Fehling’s test under usual
            conditions.
          </li>
        </ul>
      </Section>

      {/* 7.6 */}
      <Section
        topic={7}
        n={6}
        title="Oxidation of methyl ketones: haloform reaction"
      >
        <p>
          Methyl ketones (compounds containing <M tex="\mathrm{RCOCH_3}" />)
          react with halogen in alkali to give a carboxylate salt and haloform.
          With iodine, the yellow precipitate is{" "}
          <strong>iodoform (<M tex="\mathrm{CHI_3}" />)</strong>.
        </p>
        <Formula expression="\mathrm{RCOCH_3 + 3I_2 + 4NaOH \longrightarrow RCOONa + CHI_3\downarrow + 3NaI + 3H_2O}" />
        <Note>
          This reaction is shown by methyl ketones and aldehydes/alcohols
          containing the required <M tex="\mathrm{CH_3CH(OH){-}}" />{" "}
          oxidisable relationship; the haloform test is used to identify the
          methyl ketone group.
        </Note>
      </Section>
    </div>
  );
}
