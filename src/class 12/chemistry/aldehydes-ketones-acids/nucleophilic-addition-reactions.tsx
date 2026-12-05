import React from "react";
import { Section, M, Formula, Box, Note, Table } from "./topic-ui";

export default function NucleophilicAdditionReactionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 6.3 */}
      <Section topic={6} n={3} title="Addition of hydrogen cyanide (HCN)">
        <p>
          HCN adds to aldehydes and ketones to form{" "}
          <strong>cyanohydrins</strong>.
        </p>
        <Formula expression="\mathrm{R_2C=O + HCN \rightleftharpoons R_2C(OH)CN}" />
        <p>
          The cyanide ion attacks the carbonyl carbon, and the resulting
          alkoxide is protonated.
        </p>
      </Section>

      {/* 6.4 */}
      <Section
        topic={6}
        n={4}
        title="Addition of sodium hydrogen sulphite (NaHSO₃)"
      >
        <p>
          Aldehydes and many ketones react with sodium hydrogen sulphite to form
          crystalline <strong>bisulphite addition compounds</strong>.
        </p>
        <Formula expression="\mathrm{R_2C=O + NaHSO_3 \rightleftharpoons R_2C(OH)SO_3Na}" />
        <Note>
          The equilibrium generally favours the product for aldehydes; for
          ketones it may lie more towards the reactants because of steric
          hindrance.
        </Note>
      </Section>

      {/* 6.5 */}
      <Section topic={6} n={5} title="Addition of Grignard reagents">
        <p>
          Grignard reagents (<M tex="\mathrm{R'MgX}" />) add to the carbonyl
          group. Hydrolysis of the magnesium alkoxide gives an alcohol.
        </p>
        <Formula expression="\mathrm{R_2C=O + R'MgX \longrightarrow R_2C(OMgX)R' \xrightarrow{H_2O\,/\,H^+} R_2C(OH)R'}" />
        <Box title="Product depends on the carbonyl compound" tone="muted">
          <ul className="list-disc space-y-1 pl-5 text-neutral-700">
            <li>
              <strong>Formaldehyde</strong> gives a <strong>primary alcohol</strong>.
            </li>
            <li>
              <strong>Other aldehydes</strong> give{" "}
              <strong>secondary alcohols</strong>.
            </li>
            <li>
              <strong>Ketones</strong> give <strong>tertiary alcohols</strong>.
            </li>
          </ul>
        </Box>
      </Section>

      {/* 6.6 */}
      <Section
        topic={6}
        n={6}
        title="Addition of alcohols: hemiacetals, acetals and ketals"
      >
        <p>
          In the presence of acid, one molecule of alcohol adds to an
          aldehyde/ketone to form a <strong>hemiacetal / hemiketal</strong>.
          Further reaction with alcohol gives an <strong>acetal / ketal</strong>{" "}
          with elimination of water.
        </p>
        <div className="space-y-3">
          <Formula expression="\mathrm{RCHO + ROH \xrightleftharpoons{H^+} RCH(OH)(OR) \quad (\text{hemiacetal})}" />
          <Formula expression="\mathrm{RCH(OH)(OR) + ROH \xrightleftharpoons{H^+} RCH(OR)_2 + H_2O \quad (\text{acetal})}" />
        </div>
        <Note>
          Ethylene glycol reacts with a carbonyl compound to form a cyclic
          acetal/ketal. This is used as a <strong>carbonyl protecting group</strong>.
        </Note>
      </Section>

      {/* 6.7 */}
      <Section topic={6} n={7} title="Addition of ammonia and its derivatives">
        <p>
          Aldehydes and ketones react with ammonia and ammonia derivatives to
          form compounds containing a <M tex="\mathrm{C=N}" /> bond, with loss
          of water.
        </p>

        <Formula expression="\mathrm{R_2C=O + H_2N{-}Z \longrightarrow R_2C=N{-}Z + H_2O}" />

        <Table
          minWidth="min-w-[520px]"
          head={["Z Group", "Reagent", "Product (R₂C=N–Z)"]}
          rows={[
            [<M key="z1" tex="\mathrm{-H}" />, "Ammonia (NH₃)", "Imine"],
            [<M key="z2" tex="\mathrm{-OH}" />, "Hydroxylamine (NH₂OH)", "Oxime"],
            [<M key="z3" tex="\mathrm{-NH_2}" />, "Hydrazine (NH₂NH₂)", "Hydrazone"],
            [
              <M key="z4" tex="\mathrm{-NH{-}C_6H_5}" />,
              "Phenylhydrazine",
              "Phenylhydrazone",
            ],
            [
              <M key="z5" tex="\mathrm{-NH{-}CONH_2}" />,
              "Semicarbazide",
              "Semicarbazone",
            ],
            [
              <M key="z6" tex="\mathrm{-NH{-}NH{-}C_6H_3(NO_2)_2}" />,
              "2,4-Dinitrophenylhydrazine (2,4-DNPH)",
              "2,4-Dinitrophenylhydrazone",
            ],
          ]}
        />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Schiff base" tone="muted">
            <p className="text-neutral-700">
              Primary-amine derivatives react with aldehydes/ketones to form a{" "}
              <strong>Schiff base</strong> (substituted imine).
            </p>
          </Box>
          <Box title="2,4-DNP test" tone="muted">
            <p className="text-neutral-700">
              2,4-Dinitrophenylhydrazine gives{" "}
              <strong>yellow, orange or red solid derivatives</strong>{" "}
              (2,4-DNP hydrazones), useful for characterising aldehydes and
              ketones.
            </p>
          </Box>
        </div>
      </Section>

      {/* 6.8 */}
      <Section topic={6} n={8} title="Hydration (gem-diol formation)">
        <p>
          Water adds to a carbonyl group under acid catalysis to form a hydrate
          (<strong>gem-diol</strong>):
        </p>
        <Formula expression="\mathrm{R_2C=O + H_2O \xrightleftharpoons{H^+} R_2C(OH)_2}" />
      </Section>
    </div>
  );
}
