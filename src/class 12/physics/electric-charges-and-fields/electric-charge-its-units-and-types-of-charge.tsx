"use client";

import React from "react";
import { GlassRodWoolDiagram } from "./diagrams";
import { Formula, M, Note, Section } from "./topic-ui";

export default function ElectricChargeItsUnitsAndTypesOfCharge() {
  return (
    <div className="space-y-6">
      <Section topic={1} n={1} title="Electrostatics">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Electrostatics is the study of electric charge{" "}
            <strong>at rest</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={2} title="Electric Charge">
        <Note>
          <strong>Definition:</strong> Electric charge is a fundamental property
          of elementary particles that causes them to exert electric forces on
          each other.
        </Note>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            It is a <strong>scalar</strong> quantity.
          </li>
          <li>
            It is denoted by <M tex="Q" /> or <M tex="q" />.
          </li>
          <li>Its magnitude is equal to the product of current and time:</li>
        </ul>
        <Formula expression={String.raw`\boxed{Q = I\,t}`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex="I" /> = current, <M tex="t" /> = time
          </li>
        </ul>
      </Section>

      <Section topic={1} n={3} title="SI Unit and Dimension of Charge">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>SI unit:</strong> ampere × second{" "}
            <M tex={String.raw`= \text{A·s} = \text{coulomb} = \text{C}`} />
          </li>
          <li>
            <strong>Dimension:</strong> <M tex="[AT]" /> or <M tex="[IT]" />
          </li>
        </ul>
      </Section>

      <Section topic={1} n={4} title="Other Units of Charge (CGS System)">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            CGS unit <M tex="=" /> stat coulomb <M tex="=" /> esu <M tex="=" />{" "}
            electrostatic unit
          </li>
        </ol>
        <p>Where,</p>
        <Formula
          expression={String.raw`\boxed{1\ \text{C} = 3\times10^{9}\ \text{stat coulomb}}`}
        />
        <Formula
          expression={String.raw`\boxed{1\ \text{C} = 3\times10^{9}\ \text{esu}}`}
        />
        <p>Also,</p>
        <Formula
          expression={String.raw`1\ \text{esu} = 1\ \text{stat coulomb}`}
        />
        <Formula
          expression={String.raw`1\ \text{esu} = \frac{1}{3\times10^{9}}\ \text{C}`}
        />
        <Formula
          expression={String.raw`1\ \text{stat-C} = \frac{1}{3\times10^{9}}\ \text{C}`}
        />
      </Section>

      <Section topic={1} n={5} title="Types of Charge">
        <p>
          <strong>(i) Positive charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            If a body <strong>loses</strong> an electron, the charge that
            appears on the body is called <strong>positive charge</strong>.
          </li>
          <li>
            So,
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Positive charge <M tex="=" /> loss of electron
              </li>
              <li>
                <M tex="=" /> decrease in number of electrons
              </li>
              <li>
                <M tex="=" /> small decrease in mass
              </li>
            </ul>
          </li>
        </ul>

        <p>
          <strong>(ii) Negative charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            If a body <strong>gains</strong> an electron, the charge of the body
            is called <strong>negative charge</strong>.
          </li>
          <li>
            So,
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Negative charge <M tex="=" /> gain of electron
              </li>
              <li>
                <M tex="=" /> increase in number of electrons
              </li>
              <li>
                <M tex="=" /> small increase in mass
              </li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={1} n={6} title="Examples">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            When a comb is rubbed over dry hair, the dry hair loses electrons
            and the comb gains electrons.
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                So, dry hair becomes <strong>positively charged</strong> and the
                comb becomes <strong>negatively charged</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Glass rod ≈ Woollen cloth</strong>
            <GlassRodWoolDiagram />
          </li>
        </ol>
      </Section>
    </div>
  );
}
