import React from "react";
import { Section, M, Formula, Note, Box } from "./topic-ui";

export default function PhysicalPropertiesAndReactivityTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 5. Physical Properties of Aldehydes and Ketones */}
      <Section topic={5} n={1} title="Physical state">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Methanal (formaldehyde) is a gas at room temperature.</li>
          <li>Ethanal (acetaldehyde) is a volatile liquid.</li>
          <li>
            Most other common aldehydes and ketones are liquids or solids at
            room temperature.
          </li>
        </ul>
      </Section>

      <Section topic={5} n={2} title="Boiling points">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The boiling points of aldehydes and ketones are higher than those of
            non-polar hydrocarbons of comparable molecular mass.
          </li>
          <li>
            Their boiling points are lower than those of alcohols of comparable
            molecular mass.
          </li>
        </ul>

        <Note>
          <strong>Reason:</strong> The polar carbonyl group produces
          dipole–dipole attractions between molecules. However, aldehydes and
          ketones cannot form intermolecular hydrogen bonds with one another
          because they do not have an <M tex="\mathrm{O{-}H}" /> or{" "}
          <M tex="\mathrm{N{-}H}" /> bond.
        </Note>

        <Formula expression="\text{Hydrocarbons} < \text{Ethers} < \text{Aldehydes / Ketones} < \text{Alcohols}" />

        <p className="text-sm text-neutral-600">
          Example comparison: compounds of roughly similar molecular mass such
          as butane, butanal and butan-1-ol show increasing boiling points in
          the order above.
        </p>
      </Section>

      <Section topic={5} n={3} title="Solubility in water">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Lower members such as methanal, ethanal and propanone are miscible
            with water in all proportions.
          </li>
          <li>
            The carbonyl oxygen can form hydrogen bonds with water molecules.
          </li>
          <li>
            As the length of the alkyl (hydrocarbon) chain increases, water
            solubility decreases rapidly because the non-polar part becomes
            larger and interferes with favourable interaction with water.
          </li>
        </ul>
      </Section>

      <Section topic={5} n={4} title="Solubility in organic solvents">
        <p>
          Aldehydes and ketones are fairly soluble in common organic solvents
          such as benzene, ether, methanol and chloroform.
        </p>
      </Section>

      <Section topic={5} n={5} title="Odour">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Lower aldehydes generally have sharp, pungent odours.</li>
          <li>
            As the molecular size increases, the odour tends to become less
            pungent and more fragrant.
          </li>
          <li>
            Many naturally occurring aldehydes and ketones have pleasant smells
            and are used in perfumes and flavourings.
          </li>
        </ul>
      </Section>

      {/* 6.1 – 6.2 Nucleophilic Addition Mechanism & Reactivity */}
      <Section topic={6} n={1} title="General mechanism of nucleophilic addition">
        <p>
          Because the <M tex="\mathrm{C=O}" /> bond is polar, a nucleophile
          attacks the electrophilic carbonyl carbon. The <M tex="\pi" />{" "}
          electrons shift to oxygen, producing an alkoxide intermediate.
          Protonation then gives the addition product.
        </p>

        <Formula expression="\mathrm{R_2C=O + Nu^- \longrightarrow R_2C(O^-)(Nu) \xrightarrow{H^+} R_2C(OH)(Nu)}" />

        <Box title="Two broad steps" tone="muted">
          <ol className="list-decimal space-y-1 pl-5 text-neutral-700">
            <li>
              Nucleophilic attack on the carbonyl carbon and formation of a
              tetrahedral alkoxide intermediate.
            </li>
            <li>
              Protonation of the oxygen atom to form the addition product.
            </li>
          </ol>
        </Box>
      </Section>

      <Section topic={6} n={2} title="Reactivity of aldehydes and ketones">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Aldehydes are generally <strong>more reactive</strong> towards
            nucleophilic addition than ketones.
          </li>
          <li>
            Aldehydes have less steric hindrance and only one alkyl/aryl
            substituent attached to the carbonyl carbon; ketones have two.
          </li>
          <li>
            Alkyl groups donate electron density, reducing the positive
            character of the carbonyl carbon. Therefore, increasing alkyl
            substitution generally decreases reactivity.
          </li>
          <li>
            Benzaldehyde is relatively less reactive than expected because
            resonance with the aromatic ring reduces the electrophilic character
            of its carbonyl carbon.
          </li>
          <li>
            Electron-withdrawing groups (for example, <M tex="\mathrm{-NO_2}" />{" "}
            and halogens) increase carbonyl reactivity; electron-releasing
            groups (such as alkyl groups) decrease it.
          </li>
        </ul>

        <Formula expression="\mathrm{HCHO > CH_3CHO > CH_3CH_2CHO > CH_3COCH_3 > CH_3COC_2H_5 > \text{(more substituted ketones)}}" />
      </Section>
    </div>
  );
}
