import React from "react";
import { Section, M, Formula } from "./topic-ui";

export default function StructureOfTheCarbonylGroupTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={3} n={1} title="Hybridisation and geometry">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In the carbonyl group, the carbon atom is{" "}
            <strong>sp²-hybridised</strong>.
          </li>
          <li>
            The oxygen atom is also <strong>sp²-hybridised</strong>.
          </li>
          <li>
            The carbonyl carbon has a <strong>trigonal planar</strong>{" "}
            arrangement, with bond angles of approximately{" "}
            <strong>120°</strong>.
          </li>
          <li>
            The <M tex="\mathrm{C=O}" /> double bond consists of one{" "}
            <M tex="\sigma" /> bond formed by head-on overlap and one{" "}
            <M tex="\pi" /> bond formed by sideways overlap of unhybridised{" "}
            <M tex="p" /> orbitals.
          </li>
          <li>
            The carbonyl group and the atoms directly attached to the carbonyl
            carbon lie approximately in one plane.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={2} title="Polarity of the carbonyl group">
        <p>Oxygen is more electronegative than carbon. Therefore:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Oxygen carries a partial negative charge (<M tex="\delta-" />).
          </li>
          <li>
            Carbon carries a partial positive charge (<M tex="\delta+" />).
          </li>
          <li>
            The <M tex="\mathrm{C=O}" /> bond is strongly polar.
          </li>
          <li>
            The carbonyl carbon is electron-deficient and behaves as an{" "}
            <strong>electrophile (Lewis acid)</strong>.
          </li>
          <li>
            The oxygen atom has lone pairs and behaves as a{" "}
            <strong>nucleophilic/basic (Lewis-base) site</strong>.
          </li>
        </ul>
        <p>The notes depict the resonance/polar character as:</p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} \;\longleftrightarrow\; \mathrm{R_2C^+\text{–}O^-}`}
        />
        <p>
          This polarity explains why nucleophiles attack the carbonyl carbon in
          aldehydes and ketones.
        </p>
      </Section>
    </div>
  );
}
