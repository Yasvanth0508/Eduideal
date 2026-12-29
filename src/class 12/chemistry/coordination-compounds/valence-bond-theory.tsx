"use client";

import React from "react";
import { Formula, Section, Table } from "./topic-ui";
import { VbtOrbitalDiagram } from "./vbt-cft-diagrams";

export default function ValenceBondTheory() {
  return (
    <div className="space-y-6">
      <Section topic={8} n={1} title="Basic idea">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            VBT explains bonding in coordination compounds. The d-orbitals of
            most transition metal complexes are incomplete.
          </li>
          <li>
            Hybridisation is considered because the penultimate d-orbitals are
            close in energy to the s and p orbitals of the outermost shell. This
            allows various types of hybridisation.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={2} title="Assumptions">
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            The central metal ion provides suitable vacant orbitals to accept
            lone pairs from the ligands. The coordination number is the number
            of ligand donor atoms bonded to the metal; it is not necessarily
            the number of d-orbitals used in hybridisation.
          </li>
          <li>
            Strong bonds form when metal and ligand orbitals overlap. The
            greater the overlap, the more stable the complex. Different orbitals
            (s, p and d) hybridise to form a set of equivalent hybrid orbitals
            that take part in ligand bonding.
          </li>
          <li>
            Each ligand contributes two electrons to the central metal ion or
            atom.
          </li>
          <li>
            The inner orbitals contain non-bonding metal electrons that do not
            take part in bonding.
          </li>
          <li>
            A complex is paramagnetic if it contains unpaired electrons. It is
            diamagnetic if it does not contain unpaired electrons.
          </li>
          <li>
            Under the influence of a strong ligand (CN⁻, CO), electrons can be
            forced to pair up, violating Hund&apos;s rule of multiplicity.
          </li>
        </ol>
      </Section>

      <Section topic={8} n={3} title="Hybridisation for CN = 4">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            sp³ gives a tetrahedral geometry. The complex is an{" "}
            <strong>outer orbital</strong> complex.
          </li>
          <li>
            dsp² gives a square planar geometry. The complex is an{" "}
            <strong>inner orbital</strong> complex.
          </li>
          <li>
            <p>Definitions from the notes:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Inner shell complex: uses (n−1)d orbitals in hybridisation.
              </li>
              <li>
                Outer shell complex: uses nd orbitals in hybridisation and does
                not use (n−1)d orbitals.
              </li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={8} n={4} title="Ligand strength in VBT">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Strong ligands:</strong> NH₃, CO, py, en, CN⁻, NO₂⁻, NO⁺.
          </li>
          <li>
            <strong>Weak ligands:</strong> F⁻, Cl⁻, Br⁻, I⁻, OH⁻, H₂O, S²⁻,
            SCN⁻.
          </li>
          <li>Ligand strength is decided by the spectrochemical series.</li>
        </ul>
      </Section>

      <Section topic={8} n={5} title="Examples">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <p>
              <strong>[NiCl₄]²⁻ (tetrahedral, sp³):</strong>
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Ni²⁺ is 3d⁸.</li>
              <li>
                Cl⁻ is a weak ligand, so no pairing occurs. The 3d electrons
                stay as they are, and sp³ hybrid orbitals from 4s and 4p accept
                the four Cl⁻ pairs.
              </li>
              <li>
                The complex has unpaired electrons, so it is{" "}
                <strong>paramagnetic</strong> and <strong>coloured</strong>.
              </li>
              <li>High spin, outer orbital complex.</li>
            </ul>
            <VbtOrbitalDiagram
              complex="[NiCl₄]²⁻"
              metalConfig="Ni²⁺ · 3d⁸"
              hybridisation="sp³"
              geometry="Tetrahedral"
              groups={[
                {
                  label: "3d",
                  slots: [
                    { type: "e2" },
                    { type: "e2" },
                    { type: "e2" },
                    { type: "e1" },
                    { type: "e1" },
                  ],
                },
                { label: "4s", slots: [{ type: "ligand" }] },
                {
                  label: "4p",
                  slots: [
                    { type: "ligand" },
                    { type: "ligand" },
                    { type: "ligand" },
                  ],
                },
              ]}
              hybridSpan={{
                startGroup: 1,
                endGroup: 2,
                label: "sp³ (4 × Cl⁻)",
              }}
              caption="2 unpaired electrons → paramagnetic, outer orbital, high spin"
            />
          </li>
          <li>
            <p>
              <strong>[Ni(CN)₄]²⁻ (square planar, dsp²):</strong>
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                CN⁻ is a strong ligand, so the single 3d electron in the eighth
                position pairs up and frees one 3d orbital.
              </li>
              <li>
                Hybridisation: dsp². The complex is square planar,{" "}
                <strong>diamagnetic</strong>, an <strong>inner orbital</strong>{" "}
                complex and a <strong>low spin</strong> complex.
              </li>
            </ul>
            <VbtOrbitalDiagram
              complex="[Ni(CN)₄]²⁻"
              metalConfig="Ni²⁺ · 3d⁸ (paired)"
              hybridisation="dsp²"
              geometry="Square planar"
              groups={[
                {
                  label: "3d",
                  slots: [
                    { type: "e2" },
                    { type: "e2" },
                    { type: "e2" },
                    { type: "e2" },
                    { type: "ligand" },
                  ],
                },
                { label: "4s", slots: [{ type: "ligand" }] },
                {
                  label: "4p",
                  slots: [
                    { type: "ligand" },
                    { type: "ligand" },
                    { type: "empty" },
                  ],
                },
              ]}
              hybridSpan={{
                startGroup: 0,
                endGroup: 2,
                label: "dsp² (one 3d + 4s + two 4p)",
              }}
              caption="0 unpaired electrons → diamagnetic, inner orbital, low spin"
            />
          </li>
          <li>
            <p>
              <strong>[Co(NH₃)₆]³⁺ (octahedral, d²sp³):</strong>
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Co³⁺ is 3d⁶. NH₃ is a strong ligand, so the electrons pair up
                and two 3d orbitals are free.
              </li>
              <li>
                Hybridisation: d²sp³. The complex is octahedral,{" "}
                <strong>low spin</strong>, <strong>diamagnetic</strong> and an{" "}
                <strong>inner orbital</strong> complex.
              </li>
            </ul>
            <VbtOrbitalDiagram
              complex="[Co(NH₃)₆]³⁺"
              metalConfig="Co³⁺ · 3d⁶ (paired)"
              hybridisation="d²sp³"
              geometry="Octahedral"
              groups={[
                {
                  label: "3d",
                  slots: [
                    { type: "e2" },
                    { type: "e2" },
                    { type: "e2" },
                    { type: "ligand" },
                    { type: "ligand" },
                  ],
                },
                { label: "4s", slots: [{ type: "ligand" }] },
                {
                  label: "4p",
                  slots: [
                    { type: "ligand" },
                    { type: "ligand" },
                    { type: "ligand" },
                  ],
                },
              ]}
              hybridSpan={{
                startGroup: 0,
                endGroup: 2,
                label: "d²sp³ (two 3d + 4s + three 4p)",
              }}
              caption="0 unpaired electrons → diamagnetic, inner orbital, low spin"
            />
          </li>
          <li>
            <p>
              <strong>[CoF₆]³⁻ (octahedral, sp³d²):</strong>
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>F⁻ is a weak ligand, so electrons stay unpaired.</li>
              <li>
                Hybridisation: sp³d². The complex is octahedral,{" "}
                <strong>high spin</strong>, an <strong>outer orbital</strong>{" "}
                complex and <strong>paramagnetic</strong>.
              </li>
            </ul>
            <VbtOrbitalDiagram
              complex="[CoF₆]³⁻"
              metalConfig="Co³⁺ · 3d⁶"
              hybridisation="sp³d²"
              geometry="Octahedral"
              groups={[
                {
                  label: "3d",
                  slots: [
                    { type: "e2" },
                    { type: "e1" },
                    { type: "e1" },
                    { type: "e1" },
                    { type: "e1" },
                  ],
                },
                { label: "4s", slots: [{ type: "ligand" }] },
                {
                  label: "4p",
                  slots: [
                    { type: "ligand" },
                    { type: "ligand" },
                    { type: "ligand" },
                  ],
                },
                {
                  label: "4d",
                  slots: [
                    { type: "ligand" },
                    { type: "ligand" },
                    { type: "empty" },
                    { type: "empty" },
                    { type: "empty" },
                  ],
                },
              ]}
              hybridSpan={{
                startGroup: 1,
                endGroup: 3,
                label: "sp³d² (4s + three 4p + two 4d)",
              }}
              caption="4 unpaired electrons → paramagnetic, outer orbital, high spin"
            />
          </li>
        </ul>
      </Section>

      <Section topic={8} n={6} title="Common hybridisation types">
        <Table
          head={["Coordination number", "Hybridisation", "Shape", "Geometry"]}
          rows={[
            ["2", "sp", "Linear", "X–A–X"],
            ["4", "sp³", "Tetrahedral", "Tetrahedral"],
            ["4", "dsp²", "Square planar", "Square planar"],
            [
              "5",
              "sp³d or dsp³",
              "Trigonal bipyramidal",
              "Trigonal bipyramidal",
            ],
            ["6", "d²sp³ or sp³d²", "Octahedral", "Octahedral"],
          ]}
        />
      </Section>

      <Section topic={8} n={7} title="Magnetic properties">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Complexes with at least one unpaired electron are paramagnetic.
            Complexes with no unpaired electrons are diamagnetic.
          </li>
          <li>
            <p>
              Magnetic moment: μ = √(n(n+2)) BM, where n is the number of
              unpaired electrons.
            </p>
            <div className="mt-2">
              <Formula
                expression={String.raw`\mu = \sqrt{n(n+2)}\ \mathrm{BM}`}
                formulaSlug="spin-only-magnetic-moment"
              />
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>If μ = 0, n = 0, and the complex is diamagnetic.</li>
              <li>If μ ≠ 0, n &gt; 0, and the complex is paramagnetic.</li>
            </ul>
          </li>
          <li>
            For Ti³⁺, V³⁺ and Cr³⁺, the number of unpaired electrons can be
            observed directly, because two d-orbitals are available for
            hybridisation.
          </li>
          <li>
            Metals after Mn do not have a free (n−1)d orbital for hybridisation,
            because those orbitals already contain electrons.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={8} title="Limitations of VBT">
        <ol className="list-decimal space-y-1 pl-5">
          <li>VBT says nothing about colour.</li>
          <li>VBT does not give quantitative data for magnetic properties.</li>
          <li>VBT does not distinguish between strong and weak ligands.</li>
          <li>
            VBT cannot predict whether a CN = 4 complex is square planar or
            tetrahedral.
          </li>
        </ol>
      </Section>
    </div>
  );
}
