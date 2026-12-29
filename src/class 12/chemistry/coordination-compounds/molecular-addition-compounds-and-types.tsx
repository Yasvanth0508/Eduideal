"use client";

import React from "react";
import { Formula, Section } from "./topic-ui";

export default function MolecularAdditionCompoundsAndTypes() {
  return (
    <div className="space-y-6">
      <Section topic={1} n={1} title="Molecular or addition compounds">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            When a solution containing two or more simple stable compounds in
            molecular proportions is allowed to evaporate, it produces crystals
            of new substances called molecular or addition compounds.
          </li>
          <li>
            <p>Examples:</p>
            <div className="mt-2 space-y-2">
              <Formula expression="KCl + MgCl₂ + 6H₂O → KCl·MgCl₂·6H₂O (carnallite)" />
              <Formula expression="CuSO₄ + 4NH₃ → [Cu(NH₃)₄]SO₄ (tetrammine copper(II) sulphate)" />
            </div>
          </li>
        </ul>
      </Section>

      <Section topic={1} n={2} title="Double salts">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            A double salt is formed by combining two different salts that
            crystallise as a single substance but ionise as two distinct salts
            when dissolved in water.
          </li>
          <li>
            The salts lose their identity in solution, so the solution gives
            positive tests for all the ions present.
          </li>
          <li>Examples: Mohr&apos;s salt, potash alum.</li>
          <li>
            <p>Example:</p>
            <div className="mt-2">
              <Formula expression="FeSO₄·(NH₄)₂SO₄·6H₂O → Fe²⁺(aq) + 6H₂O + 2NH₄⁺(aq) + 2SO₄²⁻(aq)" />
            </div>
          </li>
        </ul>
      </Section>

      <Section topic={1} n={3} title="Coordination compounds">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            A coordination compound is a molecular compound formed by combining
            two or more simple molecular compounds. It keeps its identity both
            in the solid state and in solution.
          </li>
          <li>
            <p>Example:</p>
            <div className="mt-2">
              <Formula expression="[Cu(NH₃)₄]SO₄ ⇌ [Cu(NH₃)₄]²⁺ + SO₄²⁻" />
            </div>
          </li>
          <li>
            Coordination compounds are formed by two or more stable salts that
            retain their properties in solid form and in aqueous form.
          </li>
          <li>
            When an atom has a lone pair of electrons available, it donates the
            lone pair to the metal. The bond formed is a{" "}
            <strong>coordination bond</strong>.
          </li>
          <li>
            General formula: Aₓ[MLₙ] or [MLₙ]Bᵧ, where M is the central metal
            atom or ion, L is the ligand, A is the cation and B is the anion.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={4} title="Types of addition compounds">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <p>Addition compounds are of two types.</p>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <p>
                  <strong>(i) Double salts:</strong>
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  <li>Lose their identity in aqueous solution.</li>
                  <li>
                    Remain stable in the solid state and exist as such in the
                    solid.
                  </li>
                  <li>
                    <p>Example, carnallite:</p>
                    <div className="mt-1">
                      <Formula expression="KCl·MgCl₂·6H₂O (aq) → K⁺ + Mg²⁺ + 3Cl⁻ + 6H₂O" />
                    </div>
                  </li>
                  <li>
                    <p>Example, Mohr&apos;s salt:</p>
                    <div className="mt-1">
                      <Formula expression="Fe²⁺ + SO₄²⁻ + NH₄⁺ + SO₄²⁻ + 6H₂O" />
                    </div>
                  </li>
                  <li>
                    <p>Example, potash alum:</p>
                    <div className="mt-1">
                      <Formula expression="KAl(SO₄)₂·12H₂O → K⁺ + Al³⁺ + 2SO₄²⁻ + 12H₂O" />
                    </div>
                  </li>
                </ul>
              </li>
              <li>
                <p>
                  <strong>(ii) Coordination salts (complexes):</strong>
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  <li>Retain their identity in solution.</li>
                  <li>
                    <p>Example:</p>
                    <div className="mt-1">
                      <Formula expression="FeCN₂ + 4KCN → K₄[Fe(CN)₆] (aq) → 4K⁺ + [Fe(CN)₆]⁴⁻" />
                    </div>
                  </li>
                  <li>
                    (The handwritten formula &quot;FeCN₂&quot; is probably
                    Fe(CN)₂.)
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </Section>
    </div>
  );
}
