import React from "react";
import { Section, Formula, Note, Box, View3DButton } from "./topic-ui";

export default function SolubilityTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 6.1 */}
      <Section topic={6} n={1} title="Solubility">
        <p>
          At constant temperature, the amount of solid solute that dissolves in{" "}
          <strong>100 g of solvent</strong> to form a saturated solution is
          called <strong>solubility</strong>.
        </p>

        <Formula expression="S = \frac{\text{Mass of solute}}{\text{Mass of solvent}} \times 100" />
      </Section>

      {/* 6.2 */}
      <Section topic={6} n={2} title="Dissolution">
        <p>
          When solute is added continuously in solvent (liquid), the
          concentration of solution keeps on increasing. This process is known
          as <strong>dissolution</strong>.
        </p>

        <View3DButton
          modelSlug="dissolution"
          label="View 3D: Dissolution"
        />
      </Section>

      {/* 6.3 */}
      <Section topic={6} n={3} title="Crystallization">
        <p>
          <strong>Crystallization</strong> is the process through which a pure
          solid forms from its solution by cooling or evaporation in the form of
          crystals.
        </p>

        <View3DButton
          modelSlug="crystallization"
          label="View 3D: Crystallization"
        />
      </Section>

      {/* 6.4 */}
      <Section topic={6} n={4} title="Saturated solution">
        <Box title="Saturated solution" tone="muted">
          <p className="text-neutral-700">
            A saturated solution is a solution in which{" "}
            <strong>no more solute can be dissolved</strong> at a given
            temperature and pressure.
          </p>
        </Box>

        <View3DButton
          modelSlug="saturated-unsaturated"
          mode="sat"
          label="View 3D: Saturated Solution"
        />
      </Section>

      {/* 6.5 */}
      <Section topic={6} n={5} title="Unsaturated solution">
        <Box title="Unsaturated solution" tone="muted">
          <p className="text-neutral-700">
            An unsaturated solution is a solution that contains{" "}
            <strong>less solute than the maximum amount</strong> it can dissolve
            at a given temperature and pressure.
          </p>
        </Box>

        <View3DButton
          modelSlug="saturated-unsaturated"
          mode="unsat"
          label="View 3D: Unsaturated Solution"
        />
      </Section>

      {/* 6.6 */}
      <Section topic={6} n={6} title="Solubility of a solid in a liquid">
        <p>
          The solubility of a solid in a liquid at any temperature is defined as
          the maximum amount of the solid (solute) in grams which can dissolve
          in <strong>100 g of liquid (solvent)</strong> to form a saturated
          solution at a specific temperature.
        </p>

        <div className="space-y-3 pt-1">
          <Box title="6.6.1 Factors affecting solubility" tone="muted">
            <ol className="list-decimal space-y-1 pl-5 text-neutral-700">
              <li>Nature of solute and solvent.</li>
              <li>Temperature.</li>
            </ol>
          </Box>

          <Note>
            <strong>Note:</strong> Pressure has very little effect on solubility
            of a solid in a liquid, because solids and liquids are highly
            incompressible.
          </Note>

          <Box title="6.6.2 Nature of solute and solvent" tone="muted">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                <strong>“Like dissolves like”:</strong> a solid solute dissolves
                in a solvent which is chemically similar.
              </li>
              <li>
                Polar (ionic) solutes dissolve in polar solvents, and non-polar
                solutes dissolve in non-polar solvents.
              </li>
            </ul>
          </Box>

          <Box title="6.6.3 Effect of temperature on solubility" tone="muted">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                If the process of dissolution is <strong>exothermic</strong>,
                the solubility <strong>decreases</strong> with increase in
                temperature.
              </li>
              <li>
                If the process of dissolution is <strong>endothermic</strong>,
                the solubility <strong>increases</strong> with increase in
                temperature.
              </li>
            </ul>
          </Box>
        </div>
      </Section>
    </div>
  );
}
