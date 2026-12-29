"use client";

import React from "react";
import { Section, Table } from "./topic-ui";

export default function WernersTheory() {
  return (
    <div className="space-y-6">
      <Section topic={4} n={1} title="Werner's experiment">
        <p>
          Alfred Werner treated CoCl₃ with NH₃ and tested the number of chloride
          ions precipitated by AgNO₃:
        </p>
        <Table
          head={[
            "Compound",
            "Colour",
            "Moles of AgNO₃",
            "Moles of AgCl formed",
          ]}
          rows={[
            ["CoCl₃·6NH₃", "Yellow", "3", "3 AgCl"],
            ["CoCl₃·5NH₃", "Purple", "2", "2 AgCl"],
            ["CoCl₃·4NH₃", "Green", "1", "1 AgCl"],
            ["CoCl₃·4NH₃", "Violet", "1", "0 AgCl"],
          ]}
        />
        <p>
          The last two compounds have the same formula but different colours.
          This is an early example of isomerism.
        </p>
      </Section>

      <Section topic={4} n={2} title="Postulates">
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            A coordination compound contains two types of valency:{" "}
            <strong>primary valency</strong> and{" "}
            <strong>secondary valency</strong>.
          </li>
          <li>
            Primary valencies are ionisable. They are satisfied by anions and
            depend on the oxidation number of the metal.
          </li>
          <li>
            Secondary valencies are non-ionisable. They are satisfied by ions
            or neutral molecules and depend on the size and charge of the
            central atom.
          </li>
          <li>
            The secondary valency shows the coordination number of the central
            metal atom.
          </li>
          <li>
            Primary valency is non-directional, while secondary valency is
            directional. Because of secondary valencies, the compound occupies a
            particular geometry, shape and angle.
          </li>
        </ol>
      </Section>

      <Section topic={4} n={3} title="Examples of primary and secondary valencies">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            [Cr(H₂O)₆]Cl₃: the complex is cationic and Cr is +3. Primary valency
            = 3 (three Cl⁻). Secondary valency = 6 (six H₂O).
          </li>
          <li>
            CoCl₃·3NH₃: the Cl⁻ ions give primary valency = 3. Co is +3.
            Secondary valency = 6 (coordination number 6).
          </li>
          <li>
            [Co(NH₃)₄Cl₂]Cl: Co is +3. Primary valency = 3. Secondary valency =
            6 (four NH₃ and two Cl⁻ bonded to Co).
          </li>
          <li>
            K₂[Ni(CN)₄]: an anionic complex with Ni in +2. Primary valency = 2.
            Secondary valency = 4.
          </li>
        </ul>
      </Section>
    </div>
  );
}
