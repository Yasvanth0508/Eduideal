import React from "react";
import { Section, M, Formula, Table } from "./topic-ui";

export default function NormalityAndEquivalentMassTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 5.1 */}
      <Section topic={5} n={1} title="Normality">
        <p>
          Number of <strong>gram equivalent of solute</strong> which are present
          in <strong>1 L solution</strong>. It is denoted by <M tex="N" />.
        </p>

        <Formula
          expression="N = \frac{\text{no. of gram equivalent of solute}}{\text{volume of solution}}"
          formulaSlug="concentration-calculator"
          eq="normality"
        />
      </Section>

      {/* 5.2 */}
      <Section topic={5} n={2} title="Equivalent mass">
        <p>
          The mass of a substance that reacts with or replaces{" "}
          <strong>1 mole of hydrogen atoms</strong> (or{" "}
          <strong>1 mole of electrons</strong>) in a chemical reaction.
        </p>

        <Formula
          expression="\text{Equivalent mass} = \frac{\text{Molecular mass}}{\text{valency factor } (X)}"
          formulaSlug="concentration-calculator"
          eq="equivalent"
        />
      </Section>

      {/* 5.3 */}
      <Section topic={5} n={3} title="Valency factor">
        <Table
          minWidth="min-w-[380px]"
          head={["Substance type", "Valency factor (X)"]}
          rows={[
            ["Acid", "Basicity"],
            ["Base", "Acidity"],
            ["Salt", "Total +ve charge on cation"],
          ]}
        />
      </Section>

      {/* 5.4 */}
      <Section topic={5} n={4} title="Note: relations">
        <div className="space-y-3">
          <Formula
            expression="\text{Number of gram equivalent} = \frac{\text{mass}}{\text{Equivalent mass}}"
            formulaSlug="concentration-calculator"
            eq="gramEq"
          />
          <Formula
            expression="\text{Number of gram equivalent} = \text{no. of moles} \times X"
            formulaSlug="concentration-calculator"
            eq="gramEqMoles"
          />
        </div>
      </Section>
    </div>
  );
}
