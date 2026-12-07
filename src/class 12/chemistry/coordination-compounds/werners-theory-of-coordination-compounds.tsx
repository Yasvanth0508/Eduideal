import React from "react";
import { Section, M, Formula } from "./topic-ui";

export default function WernersTheoryOfCoordinationCompoundsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={5} n={1} title="Werner's experiment">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Alfred Werner treated <M tex="\mathrm{CoCl_3}" /> with{" "}
            <M tex="\mathrm{NH_3}" /> and studied the products. The products
            reacted with <M tex="\mathrm{AgNO_3}" /> as follows:
          </li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{CoCl_3\cdot 6NH_3}\ \text{(yellow)} + 3\mathrm{AgNO_3} \to 3\mathrm{AgCl}`}
        />
        <Formula
          expression={String.raw`\mathrm{CoCl_3\cdot 5NH_3}\ \text{(purple)} + 2\mathrm{AgNO_3} \to 2\mathrm{AgCl}`}
        />
        <Formula
          expression={String.raw`\mathrm{CoCl_3\cdot 4NH_3}\ \text{(green)} + 1\mathrm{AgNO_3} \to 1\mathrm{AgCl}`}
        />
        <Formula
          expression={String.raw`\mathrm{CoCl_3\cdot 4NH_3}\ \text{(violet)} + \mathrm{AgNO_3} \to 1\mathrm{AgCl}`}
        />
      </Section>

      <Section topic={5} n={2} title="Postulates">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            A coordination compound contains two types of valencies: primary
            valency and secondary valency.
          </li>
          <li>
            Primary valencies are ionisable and can be satisfied by anions. They
            depend on the oxidation number of the metal.
          </li>
          <li>
            Secondary valencies are non-ionisable and are satisfied by ions or
            neutral molecules. They depend on the size and charge of the central
            atom.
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

      <Section
        topic={5}
        n={3}
        title="Examples of primary and secondary valencies"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>
              <M tex="[\mathrm{Cr(H_2O)_6}]\mathrm{Cl_3}" />:
            </strong>{" "}
            cationic complex. <M tex="\mathrm{Cr}" /> is in the{" "}
            <M tex="+3" /> oxidation state. Primary valency <M tex="= 3" />{" "}
            (three <M tex="\mathrm{Cl^-}" /> ions). Secondary valency{" "}
            <M tex="= 6" /> (six <M tex="\mathrm{H_2O}" /> molecules bound to{" "}
            <M tex="\mathrm{Cr}" />).
          </li>
          <li>
            <strong>
              <M tex="\mathrm{CoCl_3\cdot 3NH_3}" />:
            </strong>{" "}
            the <M tex="\mathrm{Cl^-}" /> ions contribute the primary valency,
            which is <M tex="3" />. Secondary valency is <M tex="6" />, since the
            coordination number is <M tex="6" />. <M tex="\mathrm{Co}" /> is in
            the <M tex="+3" /> oxidation state.
          </li>
          <li>
            <strong>
              <M tex="[\mathrm{Co(NH_3)_4Cl_2}]\mathrm{Cl}" />:
            </strong>{" "}
            <M tex="\mathrm{Co}" /> is in the <M tex="+3" /> oxidation state, so
            primary valency <M tex="= 3" />. Secondary valency <M tex="= 6" />{" "}
            (four <M tex="\mathrm{NH_3}" /> molecules and two{" "}
            <M tex="\mathrm{Cl^-}" /> ions linked to cobalt).
          </li>
          <li>
            <strong>
              <M tex="\mathrm{K_2[Ni(CN)_4]}" />:
            </strong>{" "}
            anionic complex. <M tex="\mathrm{Ni}" /> is in the <M tex="+2" />{" "}
            oxidation state. Primary valency <M tex="= 2" />, secondary valency{" "}
            <M tex="= 4" />.
          </li>
        </ul>
      </Section>
    </div>
  );
}
