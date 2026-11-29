import React from "react";
import { Section, M, Table, Box, View3DButton } from "./topic-ui";

export default function TypesOfSolutionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 2.1 */}
      <Section
        topic={2}
        n={1}
        title="Types of solution on basis of physical state of solvent"
      >
        <div className="grid gap-3 lg:grid-cols-3">
          <Box title="1. Solid solution" tone="muted">
            <p className="mb-2 text-neutral-700">
              A solution in which the solvent is <strong>solid</strong> and
              solid, liquid or gas can be solute.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Solid in solid</strong> → Alloys
              </li>
              <li>
                <strong>Liquid in solid</strong> → Amalgam of Hg with Na
              </li>
              <li>
                <strong>Gas in solid</strong> → <M tex="\mathrm{H_2}" /> in Pd,
                Cu in Au
              </li>
            </ul>
          </Box>

          <Box title="2. Liquid solution" tone="muted">
            <p className="mb-2 text-neutral-700">
              A solution in which the solvent is <strong>liquid</strong> and
              solid, liquid or gas component can be solute.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Solid in liquid</strong> → glucose dissolved in{" "}
                <M tex="\mathrm{H_2O}" />
              </li>
              <li>
                <strong>Liquid in liquid</strong> → Ethanal dissolved in{" "}
                <M tex="\mathrm{H_2O}" />
              </li>
              <li>
                <strong>Gas in liquid</strong> → oxygen dissolved in{" "}
                <M tex="\mathrm{H_2O}" />
              </li>
            </ul>
          </Box>

          <Box title="3. Gaseous solution" tone="muted">
            <p className="text-neutral-700">
              A solution in which the solvent is <strong>gas</strong> and solid,
              liquid or gas can be solute.
            </p>
          </Box>
        </div>
      </Section>

      {/* 2.2 */}
      <Section topic={2} n={2} title="Table: Types of solutions">
        <Table
          minWidth="min-w-[540px]"
          head={["Type of solution", "Solute", "Solvent", "Common examples"]}
          rows={[
            [
              "Gaseous solutions",
              "Gas",
              "Gas",
              "Mixture of oxygen and nitrogen gases.",
            ],
            [
              "Gaseous solutions",
              "Liquid",
              "Gas",
              "Chloroform mixed with nitrogen gas",
            ],
            [
              "Gaseous solutions",
              "Solid",
              "Gas",
              "Camphor in nitrogen gas.",
            ],
            [
              "Liquid solutions",
              "Gas",
              "Liquid",
              "Oxygen dissolved in water.",
            ],
            [
              "Liquid solutions",
              "Liquid",
              "Liquid",
              "Ethanol dissolved in water.",
            ],
            [
              "Liquid solutions",
              "Solid",
              "Liquid",
              "Glucose dissolved in water.",
            ],
            [
              "Solid solutions",
              "Gas",
              "Solid",
              "Solution of hydrogen in palladium.",
            ],
            [
              "Solid solutions",
              "Liquid",
              "Solid",
              "Amalgam of mercury with sodium.",
            ],
            [
              "Solid solutions",
              "Solid",
              "Solid",
              "Copper dissolved in gold.",
            ],
          ]}
        />

        <View3DButton
          modelSlug="types-of-solutions"
          label="View 3D: Types of Solutions"
        />
      </Section>
    </div>
  );
}
