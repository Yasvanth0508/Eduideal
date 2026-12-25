"use client";

import React from "react";
import { Formula, Section } from "./topic-ui";

export default function BondingInCarbonylsStabilityAndApplications() {
  return (
    <div className="space-y-6">
      <Section topic={10} n={1} title="Carbonyl complexes">
        <ul className="list-disc space-y-1 pl-5">
          <li>Carbonyl compounds usually form homoleptic complexes.</li>
          <li>
            <p>Examples and geometries from the notes:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Ni(CO)₄: tetrahedral.</li>
              <li>Fe(CO)₅: trigonal bipyramidal.</li>
              <li>Cr(CO)₆: octahedral.</li>
              <li>
                Mn₂(CO)₁₀: two Mn atoms bonded to each other, with CO ligands.
              </li>
              <li>Co₂(CO)₈: two Co atoms bridged by CO groups.</li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={10} n={2} title="Bonding in carbonyls">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            CO forms the strongest bond with metals. The bonding involves both s
            and p orbitals.
          </li>
          <li>
            <strong>(i) σ bond:</strong> formed by donation of the lone pair
            from the carbon of CO into a vacant d-orbital of the metal.
          </li>
          <li>
            <strong>(ii) π bond:</strong> formed when the metal donates electron
            density from a filled d-orbital into the vacant anti-bonding π*
            orbital of CO. This is called <strong>back bonding</strong>.
          </li>
          <li>
            The σ and π contributions together give{" "}
            <strong>synergic bonding</strong>. Each contribution strengthens the
            other.
          </li>
          <li>Ligands that form synergic bonds: CO, CN⁻, NO.</li>
        </ul>
      </Section>

      <Section topic={10} n={3} title="Stability of coordination compounds">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Stability of a complex in solution refers to the degree of
            association between the metal and ligands at equilibrium.
          </li>
          <li>
            <p>Stepwise equilibria:</p>
            <div className="mt-2 space-y-2">
              <Formula expression="M + L ⇌ ML,   K₁ = [ML]/([M][L])" />
              <Formula expression="ML + L ⇌ ML₂,   K₂ = [ML₂]/([ML][L])" />
              <Formula expression="ML₂ + L ⇌ ML₃,   K₃ = [ML₃]/([ML₂][L])" />
              <Formula expression="ML₃ + L ⇌ ML₄,   K₄ = [ML₄]/([ML₃][L])" />
            </div>
          </li>
          <li>
            <p>Overall stability constant:</p>
            <div className="mt-2">
              <Formula
                expression={String.raw`\beta_4 = K_1 K_2 K_3 K_4 = \frac{[ML_4]}{[M][L]^4}`}
                formulaSlug="stepwise-stability-constant"
              />
            </div>
          </li>
          <li>
            The notes give K₁ &gt; K₂ &gt; K₃ &gt; K₄, so stability falls with
            each step.
          </li>
          <li>The instability constant is K_inst ∝ 1/β.</li>
        </ul>
      </Section>

      <Section topic={10} n={4} title="Importance and applications">
        <p>
          <strong>In biological systems</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Haemoglobin, found in blood, carries oxygen. It is a coordination
            molecule with Fe²⁺ as the central atom and a porphyrin ring.
          </li>
          <li>
            Cobalamin (cyanocobalamin, vitamin B₁₂) is a coordination molecule
            containing cobalt.
          </li>
          <li>
            Chlorophyll, the pigment responsible for the green colour of plants
            and for photosynthesis, is a coordination molecule containing a
            magnesium central atom.
          </li>
        </ol>

        <p>
          <strong>Metallurgical use</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Metal extraction: silver and gold form complexes with NaCN when
            dissolved, and this is used to extract them.
          </li>
          <li>
            Mond&apos;s process purifies nickel. Impure Ni is converted to
            [Ni(CO)₄], which is then decomposed to give pure nickel.
          </li>
        </ol>

        <p>
          <strong>Analytical chemistry</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Metals are detected by forming complexes. For example, Cu²⁺ ions can
            be identified by forming their complex.
          </li>
          <li>
            Coordination chemistry can be used to calculate the hardness of
            water.
          </li>
          <li>
            Nickel is detected by treating it with dimethylglyoxime (DMG), which
            gives a red-coloured complex.
          </li>
          <li>
            Ag⁺ and Hg²⁺ can be separated by dissolving AgCl in NH₃ to form a
            complex. Hg₂Cl₂ forms an insoluble black material.
          </li>
        </ol>

        <p>
          <strong>Pharmaceutical use</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Cisplatin, cis-[Pt(NH₃)₂Cl₂], is a frequently used anti-tumour drug.
          </li>
          <li>
            Lead toxicity is treated with a combination of calcium and EDTA.
          </li>
          <li>
            Excess copper and iron in animal systems are removed by forming
            complexes with chelating ligands such as D-penicillamine and
            desferrioxamine B.
          </li>
        </ol>
      </Section>
    </div>
  );
}
