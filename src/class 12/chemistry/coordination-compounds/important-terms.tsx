"use client";

import React from "react";
import { Formula, Section } from "./topic-ui";

export default function ImportantTerms() {
  return (
    <div className="space-y-6">
      <Section topic={2} n={1} title="Central metal atom or ion (CMA)">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The metal atom or ion at the centre of the compound. It accepts a
            lone pair of electrons from ligands and forms coordinate bonds with
            them.
          </li>
          <li>
            The central metal atom accepts a lone pair of electrons, so it acts
            as a <strong>Lewis acid</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={2} title="Ligands">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Ligands are atoms, groups of atoms or ions that donate a lone pair
            of electrons to the central metal atom to form a coordinate bond.
          </li>
          <li>
            Ligands are lone-pair donors, so they are{" "}
            <strong>Lewis bases</strong>.
          </li>
          <li>
            Ligands surround the metal (CMA) in a specific form, and the
            compound gains a specific shape.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={3} title="Coordination polyhedron">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            When ligands surround the CMA, they form a particular shape called a
            coordination polyhedron.
          </li>
          <li>
            Shapes shown in the notes: tetrahedral, square planar and
            octahedral.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={4} title="Coordination entity (coordination sphere)">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The coordination entity consists of the CMA and its ligands. It is
            written inside square brackets and is also called the coordination
            sphere.
          </li>
          <li>
            Example: K₄[Fe(CN)₆], where [Fe(CN)₆]⁴⁻ is the coordination sphere.
            It is non-ionisable.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={5} title="Counter ion">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            A counter ion is placed outside the coordination sphere and is
            ionisable.
          </li>
          <li>
            <p>
              Example: [Co(NH₃)₆]Cl₃ → [Co(NH₃)₆]³⁺ + 3Cl⁻, where the Cl⁻ ions
              are the counter ions.
            </p>
            <div className="mt-2">
              <Formula expression="[Co(NH₃)₆]Cl₃ → [Co(NH₃)₆]³⁺ + 3Cl⁻" />
            </div>
          </li>
          <li>
            Example: in K₄[Fe(CN)₆], the 4K⁺ ions are the counter ions.
          </li>
          <li>A counter ion can be an anion or a cation.</li>
        </ul>
      </Section>

      <Section topic={2} n={6} title="Coordination number (CN)">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The number of bonds formed between the ligands and the central metal
            atom.
          </li>
          <li>
            Example: [Fe(C₂O₄)₃]³⁻ has three bidentate oxalate ligands, so CN =
            6.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={7} title="Oxidation number">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The charge on the CMA when all attached ligands and counter ions are
            removed.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={8} title="Homoleptic and heteroleptic complexes">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Homoleptic:</strong> all ligands are of the same type.
            Example: K₄[Fe(CN)₆].
          </li>
          <li>
            <strong>Heteroleptic:</strong> different types of ligands are
            present. Example: [Co(NH₃)₄Cl₂]Cl.
          </li>
        </ul>
      </Section>
    </div>
  );
}
