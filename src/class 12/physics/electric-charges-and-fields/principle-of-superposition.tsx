"use client";

import React from "react";
import { Formula, M, Section } from "./topic-ui";

export default function PrincipleOfSuperposition() {
  return (
    <div className="space-y-6">
      <Section topic={6} n={1} title="Statement of the Principle">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            According to this principle, when a number of charges are
            interacting, the <strong>total force on a given charge</strong> is
            the <strong>vector sum</strong> of the forces exerted on it due to
            all other charges.
          </li>
          <li>
            The force between two charges is <strong>not affected</strong> by
            the presence of other charges.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={2} title="Force on a Charge due to N Point Charges">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Consider <M tex="N" /> point charges{" "}
            <M tex="q_1, q_2, q_3, \dots, q_N" /> placed in vacuum at points
            whose position vectors with respect to origin <M tex="O" /> are{" "}
            <M tex={String.raw`\vec r_1, \vec r_2, \vec r_3, \dots, \vec r_N`} />
            .
          </li>
          <li>By the superposition principle:</li>
        </ul>
        <Formula
          expression={String.raw`\vec F_1 = \vec F_{12} + \vec F_{13} + \dots + \vec F_{1N}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>According to Coulomb&apos;s law:</li>
        </ul>
        <Formula
          expression={String.raw`\vec F_{12} = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1 q_2}{r_{12}^2}\,\hat r_{12}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            So, the total force on charge <M tex="q_1" /> is:
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec F_1 = \frac{1}{4\pi\varepsilon_0}\left[\frac{q_1 q_2}{r_{12}^2}\hat r_{12} + \frac{q_1 q_3}{r_{13}^2}\hat r_{13} + \dots + \frac{q_1 q_N}{r_{1N}^2}\hat r_{1N}\right]`}
        />
        <Formula
          expression={String.raw`\boxed{\vec F_1 = \frac{q_1}{4\pi\varepsilon_0}\sum_{i=2}^{N}\frac{q_i}{r_{1i}^2}\,\hat r_{1i}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>In vector form:</strong>
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec F_{12} = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1 q_2\,(\vec r_1 - \vec r_2)}{|\vec r_1 - \vec r_2|^3}`}
        />
        <Formula
          expression={String.raw`\boxed{\vec F_1 = \frac{q_1}{4\pi\varepsilon_0}\sum_{i=2}^{N} q_i\,\frac{\vec r_1 - \vec r_i}{|\vec r_1 - \vec r_i|^3}}`}
        />
      </Section>

      <Section topic={6} n={3} title="Magnitude of the Resultant Force">
        <ul className="list-disc space-y-1 pl-5">
          <li>Formula used for superposition:</li>
        </ul>
        <Formula
          expression={String.raw`\boxed{F = \sqrt{F_1^2 + F_2^2 + 2F_1F_2\cos\theta}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Where <M tex="F_1" /> and <M tex="F_2" /> are the magnitudes of the
            two forces and <M tex={String.raw`\theta`} /> is the angle between
            them.
          </li>
        </ul>
      </Section>
    </div>
  );
}
