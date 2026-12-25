"use client";

import React from "react";
import { Formula, M, Note, Section } from "./topic-ui";

export default function DielectricConstantPermittivityAndComparisonOfElectrostaticAndOtherForces() {
  return (
    <div className="space-y-6">
      <Note>
        <strong>Note:</strong> The notes compare the electrostatic
        force with gravitational force, written below as <M tex="F_g" />.
      </Note>

      <Section topic={5} n={1} title="Dielectric Constant (K)">
        <ul className="list-disc space-y-1 pl-5">
          <li>Force in vacuum:</li>
        </ul>
        <Formula formulaSlug="dielectric-constant"
          expression={String.raw`F_e = \frac{k q_1 q_2}{r^2} \qquad\Rightarrow\qquad F_0 = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1 q_2}{r^2} \quad \text{..... (1)}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>Force in a medium:</li>
        </ul>
        <Formula
          expression={String.raw`F_m = \frac{k q_1 q_2}{r^2} \qquad\Rightarrow\qquad F_m = \frac{1}{4\pi\varepsilon}\cdot\frac{q_1 q_2}{r^2} \quad \text{..... (2)}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>Dividing (1) by (2):</li>
        </ul>
        <Formula
          expression={String.raw`\frac{F_0}{F_m} = \frac{\dfrac{1}{4\pi\varepsilon_0}\cdot\dfrac{q_1q_2}{r^2}}{\dfrac{1}{4\pi\varepsilon}\cdot\dfrac{q_1q_2}{r^2}} = \frac{\varepsilon}{\varepsilon_0}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The ratio <M tex={String.raw`\frac{\varepsilon}{\varepsilon_0}`} />{" "}
            is called the{" "}
            <strong>
              relative permittivity <M tex={String.raw`(\varepsilon_r)`} />
            </strong>{" "}
            or <strong>dielectric constant <M tex="(K)" /></strong> of the given
            medium.
          </li>
        </ul>
        <Formula
          expression={String.raw`\varepsilon_0 = 8.85\times10^{-12}\quad\text{(unit not written in the original)}`}
        />
        <Formula
          expression={String.raw`\boxed{\varepsilon_r \text{ or } K = \frac{\varepsilon}{\varepsilon_0} = \frac{F_0}{F_m}}`}
        />
        <Note>
          <strong>Definition:</strong> The dielectric constant or relative
          permittivity of a medium may be defined as the{" "}
          <strong>ratio of the force</strong> between two charged species placed
          at some distance in <strong>free space</strong> to the{" "}
          <strong>force between the same two charges</strong> when they are
          placed at the same distance in a <strong>given medium</strong>.
        </Note>
      </Section>

      <Section topic={5} n={2} title="Permittivity of a Medium">
        <Formula expression={String.raw`\boxed{F_m = \frac{F_0}{K}}`} />
        <Formula
          expression={String.raw`\boxed{F_m = \frac{1}{4\pi\varepsilon_0 K}\cdot\frac{q_1 q_2}{r^2}}`}
        />
        <Formula
          expression={String.raw`\boxed{F_0 = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1 q_2}{r^2}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex={String.raw`\varepsilon`} /> (<strong>permittivity</strong>)
            is a <strong>property of the medium</strong> which determines the
            electric force between two charges placed in that medium.
          </li>
        </ul>
      </Section>

      <Section topic={5} n={3} title="Dielectric Constants of Some Media">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex="K" /> (air) <M tex="= 1.00054" />
          </li>
          <li>
            <M tex="K" /> (water) <M tex="= 80" />
          </li>
        </ul>
      </Section>

      <Section
        topic={5}
        n={4}
        title="Similarities and Dissimilarities between F_E and F_g"
      >
        <p>
          <strong>Similarities</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Both forces obey the <strong>inverse square law</strong>.
          </li>
          <li>
            Each is proportional to the product of its sources: charge for
            electrostatic force and mass for gravitational force.
          </li>
          <li>
            Both act along the <strong>line joining the centres</strong>{" "}
            (central force).
          </li>
          <li>
            Both are <strong>conservative</strong> forces.
          </li>
          <li>
            Both forces can operate <strong>in vacuum</strong>.
          </li>
        </ol>

        <p>
          <strong>Dissimilarities</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            <M tex="F_E" /> is <strong>attractive as well as repulsive</strong>,
            but <M tex="F_g" /> is <strong>attractive only</strong>.
          </li>
          <li>
            <M tex="F_E" /> <strong>depends on the medium</strong>, while{" "}
            <M tex="F_g" /> does not.
          </li>
          <li>
            <M tex="F_E" /> is usually much stronger than <M tex="F_g" /> for
            ordinary charged particles.
          </li>
        </ol>
      </Section>
    </div>
  );
}
