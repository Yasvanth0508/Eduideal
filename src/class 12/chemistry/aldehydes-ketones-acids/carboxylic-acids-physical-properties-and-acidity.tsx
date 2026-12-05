import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

export default function CarboxylicAcidsPhysicalPropertiesAndAcidityTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 10.1 */}
      <Section topic={10} n={1} title="Physical properties of carboxylic acids">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Boiling points" tone="muted">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                Carboxylic acids have <strong>higher boiling points</strong>{" "}
                than aldehydes, ketones and even alcohols of comparable
                molecular mass.
              </li>
              <li>
                This is due to extensive{" "}
                <strong>intermolecular hydrogen bonding</strong>. Two carboxylic
                acid molecules associate as a cyclic <strong>dimer</strong>{" "}
                through two hydrogen bonds, particularly in the vapour state and
                in non-polar solvents.
              </li>
            </ul>
          </Box>

          <Box title="Solubility" tone="muted">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                Simple aliphatic carboxylic acids containing up to{" "}
                <strong>four carbon atoms</strong> are miscible with water
                because they can form hydrogen bonds with water molecules.
              </li>
              <li>
                Solubility decreases as the alkyl group becomes larger because
                the hydrophobic hydrocarbon part becomes more significant.
              </li>
              <li>
                Aromatic acids such as benzoic acid are only slightly
                soluble / relatively insoluble in cold water.
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      {/* 10.2 */}
      <Section
        topic={10}
        n={2}
        title="Chemical reactions: cleavage of the O–H bond (acidity)"
      >
        <p>
          Carboxylic acids are acidic. They react with active metals such as
          sodium to liberate hydrogen gas and form salts. They also react with
          bases such as <M tex="\mathrm{NaOH}" /> and{" "}
          <M tex="\mathrm{Na_2CO_3 / NaHCO_3}" /> to form salts.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Litmus test" tone="muted">
            <p className="text-neutral-700">
              Carboxylic acids turn <strong>blue litmus red</strong>.
            </p>
          </Box>
          <Box title="Sodium bicarbonate test" tone="muted">
            <p className="text-neutral-700">
              Carboxylic acids produce brisk <M tex="\mathrm{CO_2}" />{" "}
              effervescence with sodium bicarbonate. This test distinguishes
              carboxylic acids from phenols.
            </p>
          </Box>
        </div>

        <Formula expression="\mathrm{RCOOH + NaHCO_3 \longrightarrow RCOONa + H_2O + CO_2\uparrow}" />

        <Note>
          Carboxylic acids are <strong>stronger acids</strong> than alcohols and
          phenols.
        </Note>

        <Box title="Reason for acidity" tone="muted">
          <p className="mb-2 text-neutral-700">
            In water, a carboxylic acid releases a proton to form a{" "}
            <strong>resonance-stabilised carboxylate ion</strong> and a
            hydronium ion. The negative charge in <M tex="\mathrm{RCOO^-}" /> is
            delocalised over the two oxygen atoms by resonance.
          </p>
          <Formula expression="\mathrm{RCOOH + H_2O \rightleftharpoons RCOO^- + H_3O^+}" />
        </Box>
      </Section>

      {/* 10.3 */}
      <Section topic={10} n={3} title="Effect of substituents on acidity">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Electron-withdrawing groups (EWGs)</strong> such as{" "}
            <M tex="\mathrm{-NO_2}" />, <M tex="\mathrm{-CN}" /> and halogens{" "}
            <strong>increase acidity</strong> by stabilising the carboxylate
            anion.
          </li>
          <li>
            <strong>Electron-donating groups (EDGs)</strong> such as{" "}
            <M tex="\mathrm{-CH_3}" />, <M tex="\mathrm{-OCH_3}" /> and{" "}
            <M tex="\mathrm{-NH_2}" /> <strong>decrease acidity</strong> by
            destabilising the carboxylate anion.
          </li>
        </ul>

        <Formula expression="\mathrm{CH_3COOH < HCOOH < ClCH_2COOH < FCH_2COOH < CF_3COOH}" />
      </Section>
    </div>
  );
}
