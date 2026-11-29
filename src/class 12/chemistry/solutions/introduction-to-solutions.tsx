import React from "react";
import { Section, Note, Box, View3DButton } from "./topic-ui";

export default function IntroductionToSolutionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 1.1 */}
      <Section topic={1} n={1} title="Solution">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            A <strong>solution</strong> is a homogeneous mixture of two or more
            substances, in which the solute is uniformly dispersed at the
            molecular or ionic level within the solvent.
          </li>
          <li>
            In a solution, <strong>solute(s)</strong> can be more than one, but{" "}
            <strong>solvent</strong> must be unique.
          </li>
        </ul>

        <Note>
          A true solution has a single phase with uniform composition and
          properties throughout.
        </Note>
      </Section>

      {/* 1.2 */}
      <Section topic={1} n={2} title="Homogeneous mixture">
        <p>
          That mixture which is found as <strong>uniform</strong> throughout is
          called a <strong>homogeneous mixture</strong>.
        </p>

        <View3DButton
          modelSlug="homogeneous-hetrogeneous"
          mode="homo"
          label="View 3D: Homogeneous Mixture"
        />
      </Section>

      {/* 1.3 */}
      <Section topic={1} n={3} title="Heterogeneous mixture">
        <p>
          That mixture where throughout the mixture the composition is{" "}
          <strong>not uniform</strong> is called a{" "}
          <strong>heterogeneous mixture</strong>.
        </p>

        <View3DButton
          modelSlug="homogeneous-hetrogeneous"
          mode="hetero"
          label="View 3D: Heterogeneous Mixture"
        />
      </Section>

      {/* 1.4 & 1.5 */}
      <Section topic={1} n={4} title="Solute">
        <Box title="Solute (dispersed component)" tone="muted">
          <p className="text-neutral-700">
            The substance that is dissolved in a solvent to form a solution. It
            is present in a <strong>smaller amount</strong>.
          </p>
        </Box>
      </Section>

      {/* 1.5 */}
      <Section topic={1} n={5} title="Solvent">
        <Box title="Solvent (dispersing medium)" tone="muted">
          <p className="text-neutral-700">
            The substance which <strong>decides the physical state</strong> of
            the solution and contains the solute.
          </p>
        </Box>
      </Section>

      {/* 1.6 */}
      <Section topic={1} n={6} title="Binary solution">
        <p>
          <strong>Binary solution:</strong> a solution in which{" "}
          <strong>only one solute</strong> is present (one solute + one
          solvent).
        </p>
      </Section>
    </div>
  );
}
