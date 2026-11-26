import React from "react";
import { Section, Note, Table, Box } from "./topic-ui";

export default function PhysicalPropertiesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={2} n={1} title="Metallic character">
        <p>
          All transition elements show metallic properties: high tensile strength, ductility, malleability, high thermal and electrical conductivity, and metallic lustre. Their (n−1)d electrons take part in metallic bonding, which makes the metals strong.
        </p>
        <Box title="Rule">
          The more unpaired d-electrons an element has, the stronger its metallic bonding, and so the harder the metal and the higher its melting point. Zn, Cd and Hg have no unpaired d-electrons, so they are soft.
        </Box>
      </Section>

      <Section topic={2} n={2} title="Melting and boiling points">
        <Box title="Trend">
          Melting points rise up to the middle of each series, reach a peak near Cr, Mo and W (3d, 4d and 5d), and then fall. Mn, Tc and Re show sudden dips.
        </Box>
        <Note>
          Up to the middle of a series the number of unpaired electrons increases, so metallic bonding strengthens and the enthalpy of atomisation rises. After the middle the number of unpaired electrons falls, so bonding weakens and the melting point drops. Mn, Tc and Re are dips because the half-filled d⁵ configuration holds electrons more tightly and leaves fewer free for bonding.
        </Note>
      </Section>

      <Section topic={2} n={3} title="Enthalpy of atomisation">
        <p>
          The enthalpy of atomisation is high in the middle of each series and lowest for Zn. Zn has no unpaired d-electrons, so its metallic bonding is weak. Its value is about 126 kJ mol⁻¹. The trend follows the same shape as the melting point curve, because both depend on metallic bond strength.
        </p>
      </Section>

      <Section topic={2} n={4} title="Atomic and ionic radii">
        <Table
          head={["Part of the series", "Observed trend", "Reason"]}
          rows={[
            ["Sc to Mn", "Radius decreases", "Zeff rises and d-electrons screen poorly"],
            ["Fe to Ni", "Almost constant", "Added d-electrons cause interelectronic repulsion, which balances the rise in Zeff"],
            ["Cu to Zn", "Radius increases", "The full d-subshell gives maximum screening, which overcomes Zeff"],
          ]}
        />
        <Box title="Effective nuclear charge and screening">
          Zeff = Z − σ, where Z is the nuclear charge and σ is the screening constant. The electrons of the (n−1)d subshell screen the outer electrons poorly, so Zeff rises steadily across the first part of the series.
        </Box>
        <Box title="Ionic radius">
          Ionic radius decreases as the oxidation state of the metal increases, because the same nucleus holds fewer electrons. Ionic radius is always smaller than atomic radius.
        </Box>
        <Box title="Lanthanoid contraction effect on 4d and 5d metals">
          On going from 4d to 5d the atomic radius stays almost the same. The 4f electrons present in the 5d series screen very poorly, so the increase in nuclear charge is not balanced and the 5d atoms contract.
        </Box>
      </Section>

      <Section topic={2} n={5} title="Density">
        <p>
          Density increases from Ti to Cu. Atomic radius decreases across the series while atomic mass increases, so the atoms pack more mass into a smaller volume.
        </p>
      </Section>
    </div>
  );
}