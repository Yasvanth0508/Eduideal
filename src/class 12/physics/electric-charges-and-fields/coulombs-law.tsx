"use client";

import React from "react";
import { CoulombSeparationDiagram, CoulombVectorDiagram } from "./diagrams";
import { Formula, M, Note, Section } from "./topic-ui";

export default function CoulombsLaw() {
  return (
    <div className="space-y-6">
      <Section topic={4} n={1} title="Statement of Coulomb's Law">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The electrostatic force acting between two charges is{" "}
            <strong>directly proportional</strong> to the product of the charges
            and <strong>inversely proportional</strong> to the square of the
            distance between them.
          </li>
        </ul>
        <CoulombSeparationDiagram />
        <Formula expression={String.raw`F \propto \frac{q_1 q_2}{r^2}`} />
      </Section>

      <Section topic={4} n={2} title="Mathematical Form">
        <Formula expression={String.raw`\boxed{F = \frac{k\,|q_1 q_2|}{r^2}}`} formulaSlug="coulombs-law" />
        <p>Where,</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            In vacuum, <M tex="k_0" /> is Coulomb&apos;s constant.
            <M tex={String.raw`k_0 = 9\times10^{9}\ \text{N m}^2\text{C}^{-2}`} />
            In a medium, use <M tex={String.raw`k = 1/(4\pi\varepsilon)`} />.
          </li>
          <li>
            <M tex="r" /> = distance between the charges
          </li>
        </ul>
        <p>Again,</p>
        <Formula
          expression={String.raw`k_0 = \frac{1}{4\pi\varepsilon_0} = 9\times10^{9}\ \text{N m}^2\text{C}^{-2}`}
        />
        <Formula
          expression={String.raw`\therefore\quad \boxed{F = \frac{1}{4\pi\varepsilon_0}\cdot\frac{|q_1 q_2|}{r^2}}`}
        />
      </Section>

      <Section topic={4} n={3} title="Definition of One Coulomb">
        <Note>
          One coulomb is the amount of charge that repels an equal and similar
          charge with a force of <M tex={String.raw`9\times10^{9}`} /> N when
          placed in vacuum at a distance of 1 m between them.
        </Note>
      </Section>

      <Section
        topic={4}
        n={4}
        title="Dependence, Dimension and Units of k and ε₀"
      >
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex="k" /> depends on the <strong>nature of the medium</strong>{" "}
            between the two charges.
          </li>
          <li>
            <strong>Dimension of <M tex="k" />:</strong>{" "}
            <M tex={String.raw`[ML^{3}T^{-4}A^{-2}]`} />
          </li>
          <li>
            <strong>Unit of <M tex="k" />:</strong>{" "}
            <M tex={String.raw`\text{N m}^2\text{C}^{-2}`} />
          </li>
          <li>
            <strong>
              Dimension of permittivity <M tex={String.raw`(\varepsilon_0)`} />:
            </strong>{" "}
            <M tex={String.raw`[M^{-1}L^{-3}T^{4}A^{2}]`} />
          </li>
          <li>
            <strong>
              Unit of <M tex={String.raw`\varepsilon_0`} />:
            </strong>{" "}
            <M tex={String.raw`\text{N}^{-1}\,\text{m}^{-2}\,\text{C}^{2}`} />
          </li>
        </ul>
      </Section>

      <Section topic={4} n={5} title="Coulomb's Law in Vector Form">
        <CoulombVectorDiagram />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Let the position vectors of charges <M tex="q_1" /> and{" "}
            <M tex="q_2" /> be <M tex={String.raw`\vec r_1`} /> and{" "}
            <M tex={String.raw`\vec r_2`} /> respectively.
          </li>
          <li>
            The force on <M tex="q_1" /> due to <M tex="q_2" /> is{" "}
            <M tex={String.raw`\vec F_{12}`} />, and the force on{" "}
            <M tex="q_2" /> due to <M tex="q_1" /> is{" "}
            <M tex={String.raw`\vec F_{21}`} />.
          </li>
        </ul>
        <Formula expression={String.raw`\vec F_{21} = -\vec F_{12}`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>From the triangle law of vectors:</li>
        </ul>
        <Formula
          expression={String.raw`\vec r_1 + \vec r_{12} = \vec r_2 \quad\Rightarrow\quad \vec r_{12} = \vec r_2 - \vec r_1`}
        />
        <Formula
          expression={String.raw`\vec r_2 + \vec r_{21} = \vec r_1 \quad\Rightarrow\quad \vec r_{21} = \vec r_1 - \vec r_2`}
        />
        <Formula expression={String.raw`\vec r_{12} = -\vec r_{21}`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The magnitudes of <M tex={String.raw`\vec r_{12}`} /> and{" "}
            <M tex={String.raw`\vec r_{21}`} /> are{" "}
            <M tex={String.raw`|\vec r_{12}|`} /> and{" "}
            <M tex={String.raw`|\vec r_{21}|`} />. Their unit vectors are:
          </li>
        </ul>
        <Formula
          expression={String.raw`\hat r_{12} = \frac{\vec r_{12}}{|\vec r_{12}|} \qquad \text{and} \qquad \hat r_{21} = \frac{\vec r_{21}}{|\vec r_{21}|}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            So, the force <M tex={String.raw`\vec F_{12}`} /> can be written as:
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec F_{12} = \left(\frac{k q_1 q_2}{r_{21}^2}\right)\hat r_{21} = \left(\frac{k q_1 q_2}{r_{21}^2}\right)\frac{\vec r_{21}}{|\vec r_{21}|} = \left(\frac{k q_1 q_2}{|\vec r_{21}|^3}\right)\vec r_{21}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Similarly, the force <M tex={String.raw`\vec F_{21}`} /> can be
            written as:
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec F_{21} = \left(\frac{k q_1 q_2}{|\vec r_{12}|^3}\right)\vec r_{12}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Sign rules:</strong>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex={String.raw`q_1 q_2 > 0 \;\rightarrow\;`} />{" "}
                <strong>repulsion</strong>
              </li>
              <li>
                <M tex={String.raw`q_1 q_2 < 0 \;\rightarrow\;`} />{" "}
                <strong>attraction</strong>
              </li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={4} n={6} title="Importance of the Vector Form">
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Since <M tex={String.raw`\vec r_{21} = -\vec r_{12}`} />, therefore{" "}
            <M tex={String.raw`\vec F_{12} = -\vec F_{21}`} />. The two charges
            exert <strong>equal and opposite</strong> forces. So, the Coulomb
            force obeys <strong>Newton&apos;s third law of motion</strong>.
          </li>
          <li>
            The Coulomb force acts along the{" "}
            <strong>line joining the two charges</strong>, so these are{" "}
            <strong>central forces</strong>.
          </li>
        </ol>
      </Section>

      <Section topic={4} n={7} title="Limitations of Coulomb's Law">
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            The electric charge must be <strong>at rest</strong>.
          </li>
          <li>
            The electric charge must be a <strong>point charge</strong>, i.e.,
            the extension (size) of the charges must be much smaller than the
            separation between the charges.
          </li>
          <li>
            The separation between the charges must be{" "}
            <strong>greater than the nuclear size</strong>{" "}
            <M tex={String.raw`(10^{-15}\ \text{m})`} />, because the strong
            nuclear force dominates the electrostatic force.
          </li>
        </ol>
      </Section>
    </div>
  );
}
