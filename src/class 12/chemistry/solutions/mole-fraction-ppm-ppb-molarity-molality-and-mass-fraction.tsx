import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

export default function MoleFractionPpmPpbMolarityMolalityAndMassFractionTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 4.1 */}
      <Section topic={4} n={1} title="Mole fraction">
        <p>
          The ratio of mole of component and mole of solution is called{" "}
          <strong>mole fraction</strong>.
        </p>

        <Formula
          expression="X_A = \frac{n_A}{n_A + n_B}"
          formulaSlug="concentration-calculator"
          eq="mole"
        />

        <Note>
          For a binary solution (<M tex="A + B \to \text{solution}" />),{" "}
          <M tex="X_A + X_B = 1" />.
        </Note>
      </Section>

      {/* 4.2 */}
      <Section topic={4} n={2} title="PPM (part per million)">
        <p>
          According to mass or volume, the amount of solute present in{" "}
          <M tex="10^6" /> parts of the solution is known as{" "}
          <strong>PPM</strong>.
        </p>

        <Formula
          expression="\text{No. of PPM} = \frac{\text{Mass of solute (g)}}{\text{Mass of solution (g)}} \times 10^6"
          formulaSlug="concentration-calculator"
          eq="ppm"
        />

        <Box title="Example" tone="muted">
          <p className="text-neutral-700">
            Sugar <strong>2 PPM</strong> in a solution → <strong>2 g</strong>{" "}
            sugar in <M tex="10^6\ \mathrm{g}" /> of solution.
          </p>
        </Box>
      </Section>

      {/* 4.3 */}
      <Section topic={4} n={3} title="PPB (part per billion)">
        <p>
          According to mass or volume, the amount of solute present in{" "}
          <M tex="10^9" /> parts of the solution is known as{" "}
          <strong>PPB</strong>.
        </p>

        <Formula
          expression="\text{No. of PPB} = \frac{\text{mass of solute (g)}}{\text{mass of solution (g)}} \times 10^9"
          formulaSlug="concentration-calculator"
          eq="ppb"
        />
      </Section>

      {/* 4.4 */}
      <Section topic={4} n={4} title="Molarity">
        <p>
          The number of moles of solute dissolved in{" "}
          <strong>one litre of solution</strong> is called{" "}
          <strong>molarity</strong>.
        </p>

        <Formula
          expression="\text{Molarity} = \frac{\text{no. of moles of solute}}{\text{volume of solution (L)}}"
          formulaSlug="concentration-calculator"
          eq="molarity"
        />

        <div className="space-y-3 pt-1">
          <Box title="4.4.1 On dilution" tone="muted">
            <div className="space-y-2.5">
              <Formula
                expression="n = MV"
                formulaSlug="concentration-calculator"
                eq="molesMV"
              />
              <Formula
                expression="M_1V_1 = M_2V_2"
                formulaSlug="concentration-calculator"
                eq="dilution"
              />
            </div>
          </Box>

          <Box title="4.4.2 Molarity of mixture" tone="muted">
            <Formula
              expression="M = \frac{M_1V_1 + M_2V_2}{V_1 + V_2}"
              formulaSlug="concentration-calculator"
              eq="mixture"
            />
          </Box>
        </div>
      </Section>

      {/* 4.5 */}
      <Section topic={4} n={5} title="Molality or molal concentration">
        <p>
          The number of moles of solute dissolved in{" "}
          <strong>1 kilogram of solvent</strong>. It is denoted by{" "}
          <M tex="m" />.
        </p>

        <Formula
          expression="m = \frac{\text{no. of moles of solute}}{\text{mass of solvent in kg}}"
          formulaSlug="concentration-calculator"
          eq="molality"
        />
      </Section>

      {/* 4.6 */}
      <Section topic={4} n={6} title="Mass fraction">
        <p>
          The ratio of mass of a component to the total mass of the mixture is
          called <strong>mass fraction</strong>.
        </p>

        <Formula
          expression="X_A = \frac{m_A}{m_A + m_B}"
          formulaSlug="concentration-calculator"
          eq="massfraction"
        />
      </Section>
    </div>
  );
}
