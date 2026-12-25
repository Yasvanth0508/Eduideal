"use client";

import React from "react";
import { Formula, M, Note, Section } from "./topic-ui";

export default function ElectricFieldLinesAndForceDueToAContinuousChargeDistribution() {
  return (
    <div className="space-y-6">
      <Section topic={8} n={1} title="Electric Field Lines">
        <Note>
          <strong>Definition:</strong> Electric field lines are imaginary lines
          in a region of space along which a free positive charge{" "}
          <M tex="(q_0)" /> would move if allowed to do so in an electric field.
          The tangent drawn to such a line at any point gives the direction of
          the electric field at that point.
        </Note>
      </Section>

      <Section topic={8} n={2} title="Properties of Electric Field Lines of Force">
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Lines of force are{" "}
            <strong>continuous curves without any breaks</strong>.
          </li>
          <li>
            <strong>No two lines of force can cross</strong> each other.
          </li>
          <li>
            They start at positive charges and end at negative charges, or at
            infinity when no opposite charge is present; they do not form
            closed loops.
          </li>
          <li>
            The <strong>relative closeness</strong> of the lines of force
            indicates the <strong>strength of the electric field</strong> at
            different points.
          </li>
          <li>
            They are{" "}
            <strong>always normal to the surface of the conductor</strong>.
          </li>
          <li>
            They have a tendency to <strong>contract lengthwise</strong> and{" "}
            <strong>expand laterally</strong>.
          </li>
        </ol>
      </Section>

      <Section
        topic={8}
        n={3}
        title="Force due to a Continuous Charge Distribution"
      >
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The force exerted on charge <M tex="q_0" /> due to a continuous
            charge distribution is:
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec F = \frac{q_0}{4\pi\varepsilon_0}\int\frac{dq}{r^2}\,\hat r`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The electric field due to a continuous charge distribution is
            written in the original as:
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec E = \frac{1}{4\pi\varepsilon_0}\int\frac{dq}{r^2}\,\hat r`}
        />
        <Note>
          <strong>Note:</strong> The second expression is labelled
          &quot;F due to continuous charge&quot; in the original. It is written
          here as <M tex={String.raw`\vec E`} />, because it contains no{" "}
          <M tex="q_0" />.
        </Note>
      </Section>
    </div>
  );
}
