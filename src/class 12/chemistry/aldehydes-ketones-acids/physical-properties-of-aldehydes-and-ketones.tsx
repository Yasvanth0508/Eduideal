import React from "react";
import { Section, Formula } from "./topic-ui";

export default function PhysicalPropertiesOfAldehydesAndKetonesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={5} n={1} title="Physical state">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Methanal (formaldehyde) is a gas at room temperature.</li>
          <li>Ethanal (acetaldehyde) is a volatile liquid.</li>
          <li>
            Most other common aldehydes and ketones are liquids or solids at room
            temperature.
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
        <p>
          <strong>Reason:</strong> The polar carbonyl group produces
          dipole–dipole attractions between molecules. However, aldehydes and
          ketones cannot form intermolecular hydrogen bonds with one another
          because they do not have an O–H or N–H bond.
        </p>
        <p>General order for comparable molecular masses:</p>
        <Formula
          expression={String.raw`\text{Hydrocarbons} < \text{Ethers} < \text{Aldehydes/Ketones} < \text{Alcohols}`}
        />
        <p>
          Example comparison in the notes: compounds of roughly similar
          molecular mass such as butane, butanal and butan-1-ol show increasing
          boiling point in the order above.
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
    </div>
  );
}
