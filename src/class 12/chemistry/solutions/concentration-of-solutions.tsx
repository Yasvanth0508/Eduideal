import React from "react";
import { Section, M, Formula, Table, Box } from "./topic-ui";

export default function ConcentrationOfSolutionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 3.3 */}
      <Section topic={3} n={3} title="Concentration terms">
        <Table
          minWidth="min-w-[460px]"
          head={[
            "Volume related (temperature dependent)",
            "Mass related (T independent)",
          ]}
          rows={[
            ["% by volume", "wt/wt %"],
            ["wt by volume", "Mole fraction"],
            ["Molarity", "Molality"],
            ["Normality", "PPM or PPB"],
          ]}
        />
      </Section>

      {/* 3.4 */}
      <Section topic={3} n={4} title="wt/wt %">
        <p>
          <strong>Mass percentage</strong> of a solution is defined as the
          percentage by mass of the solute present in the solution.
        </p>

        <Formula
          expression="\text{wt/wt \%} = \frac{\text{mass of solute (g)}}{\text{mass of solution (g)}} \times 100"
          formulaSlug="concentration-calculator"
          eq="wtwt"
        />

        <Box title="Example" tone="muted">
          <p className="text-neutral-700">
            A solution of <M tex="\mathrm{NaCl}" /> in water is{" "}
            <strong>5% (wt/wt)</strong> → <strong>5 g</strong> of{" "}
            <M tex="\mathrm{NaCl}" /> is present in <strong>100 g</strong> of
            solution.
          </p>
        </Box>
      </Section>

      {/* 3.5 */}
      <Section topic={3} n={5} title="Volume by volume %">
        <p>
          <strong>Volume percentage</strong> of a solution is defined as the
          percentage by volume of the solute present in the solution.
        </p>

        <Formula
          expression="\text{V/V \%} = \frac{\text{Volume of solute (mL)}}{\text{volume of solution (mL)}} \times 100"
          formulaSlug="concentration-calculator"
          eq="vv"
        />

        <Box title="Example" tone="muted">
          <p className="text-neutral-700">
            An <M tex="\mathrm{HCl}" /> solution is <strong>7% (V/V%)</strong> →{" "}
            <strong>7 mL</strong> of <M tex="\mathrm{HCl}" /> is present in{" "}
            <strong>100 mL</strong> of solution.
          </p>
        </Box>
      </Section>

      {/* 3.6 */}
      <Section topic={3} n={6} title="wt by volume %">
        <p>
          <strong>Mass by volume percentage</strong> of a solution is defined as
          the mass of solute (in g) present in <M tex="100\ \mathrm{mL}" /> of
          the solution.
        </p>

        <Formula
          expression="\text{wt/V \%} = \frac{\text{mass of solute (g)}}{\text{volume of solution (mL)}} \times 100"
          formulaSlug="concentration-calculator"
          eq="wtv"
        />

        <Box title="Example" tone="muted">
          <p className="text-neutral-700">
            A sugar solution is <strong>3% (wt/V)</strong> →{" "}
            <strong>3 g</strong> of sugar dissolved in <strong>100 mL</strong>{" "}
            water.
          </p>
        </Box>
      </Section>
    </div>
  );
}
