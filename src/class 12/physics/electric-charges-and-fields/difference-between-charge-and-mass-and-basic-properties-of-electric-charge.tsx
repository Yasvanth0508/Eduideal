"use client";

import React from "react";
import { Formula, M, Note, Section, Table } from "./topic-ui";

export default function DifferenceBetweenChargeAndMassAndBasicPropertiesOfElectricCharge() {
  return (
    <div className="space-y-6">
      <Section topic={3} n={1} title="Difference between Charge and Mass">
        <Table
          head={["Charge", "Mass"]}
          rows={[
            ["1. It can be positive, negative or zero.", "1. It is always positive."],
            [
              "2. It is always conserved.",
              "2. It is not conserved by itself; some mass changes into energy.",
            ],
            [
              "3. Charge is always associated with mass.",
              "3. A body possessing mass may not have any net charge.",
            ],
            [
              "4. Charge does not depend on speed.",
              "4. Its invariant value does not depend on speed; relativistic energy and momentum do.",
            ],
            [
              "5. Charge is always quantised.",
              "5. Quantisation of mass is not yet established.",
            ],
            [
              "6. Electrostatic force between two charges may be attractive or repulsive.",
              "6. Gravitation between two masses is always attractive.",
            ],
          ]}
        />
      </Section>

      <Section topic={3} n={2} title="Basic Properties of Electric Charge">
        <Note>
          <p>
            Charge has <strong>three basic properties</strong>:
          </p>
          <ol className="mt-1 list-decimal space-y-0.5 pl-5">
            <li>Additivity</li>
            <li>Quantisation</li>
            <li>Conservation</li>
          </ol>
        </Note>

        <p>
          <strong>(a) Additivity of Charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Additivity means that the total charge of a system is the{" "}
            <strong>algebraic sum</strong> of all individual charges located at
            different points inside the system.
          </li>
          <li>
            If a system contains charges <M tex="q_1, q_2, \dots, q_n" />, then
            the total charge is:
          </li>
        </ul>
        <Formula expression={String.raw`\boxed{q = q_1 + q_2 + \dots + q_n}`} />

        <p>
          <strong>(b) Quantisation of Charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Quantisation of electric charge means that the total charge{" "}
            <M tex="(q)" /> of a body is always an{" "}
            <strong>integral multiple</strong> of the basic quantum of charge.
          </li>
        </ul>
        <Formula expression={String.raw`\boxed{q = n\cdot e}`} formulaSlug="charge-quantisation" />
        <p>Where,</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex="q" /> = total charge of a body
          </li>
          <li>
            <M tex="n" /> = integer value
          </li>
          <li>
            <M tex="e" /> = charge on one electron{" "}
            <M tex={String.raw`(1.6\times10^{-19}\ \text{C})`} />
          </li>
        </ul>

        <p>
          <strong>(c) Conservation of Charge</strong>
        </p>
        <Note>
          <p>The law of conservation states that:</p>
          <ol className="mt-1 list-decimal space-y-0.5 pl-5">
            <li>
              The total charge of an{" "}
              <strong>isolated system remains conserved</strong>.
            </li>
            <li>
              Electric charge can neither be created nor destroyed; it can only
              be <strong>transferred from one body to another</strong>.
            </li>
          </ol>
        </Note>

        <p>
          <strong>Example of conservation of charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            When a glass rod is rubbed with a silk cloth, it develops a positive
            charge. At the same time, the silk cloth develops an equal negative
            charge.
          </li>
          <li>
            Thus, the net charge before and after rubbing is{" "}
            <strong>zero</strong>.
          </li>
        </ul>
      </Section>
    </div>
  );
}
