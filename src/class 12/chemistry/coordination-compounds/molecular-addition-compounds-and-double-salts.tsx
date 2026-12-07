import React from "react";
import { Section, Formula } from "./topic-ui";

export default function MolecularAdditionCompoundsAndDoubleSaltsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={1} n={1} title="Molecular or addition compounds">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When a solution containing two or more simple stable compounds in
            molecular proportions is allowed to evaporate, it produces crystals
            of new substances known as molecular or addition compounds.
          </li>
          <li>Examples:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{KCl} + \mathrm{MgCl_2} + 6\mathrm{H_2O} \to \mathrm{KCl\cdot MgCl_2\cdot 6H_2O}\ \text{(carnallite)}`}
        />
        <Formula
          expression={String.raw`\mathrm{CuSO_4} + 4\mathrm{NH_3} \to [\mathrm{Cu(NH_3)_4}]\mathrm{SO_4}\ \text{(tetrammine copper(II) sulphate)}`}
        />
      </Section>

      <Section topic={1} n={2} title="Types of molecular compounds">
        <p className="font-semibold text-neutral-900">(1) Double salt</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            A double salt is a substance formed by combining two different salts
            that crystallise as a single substance but ionise as two distinct
            salts when dissolved in water.
          </li>
          <li>
            These salts lose their identity in solution, which means that when
            dissolved in water, they test positive for all of the ions present
            in the salt.
          </li>
          <li>Examples: Mohr&apos;s salt, potash alum.</li>
          <li>Example reaction:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{FeSO_4\cdot (NH_4)_2SO_4\cdot 6H_2O} \to \mathrm{Fe^{2+}}(aq) + 2\mathrm{NH_4^+}(aq) + 2\mathrm{SO_4^{2-}}(aq) + 6\mathrm{H_2O}`}
        />

        <p className="pt-2 font-semibold text-neutral-900">
          (2) Coordination compounds
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            A coordination compound is a molecular compound formed by the
            combination of two or more simple molecular compounds that retains
            its identity both in solid and dissolved state.
          </li>
          <li>Example:</li>
        </ul>
        <Formula
          expression={String.raw`[\mathrm{Cu(NH_3)_4}]\mathrm{SO_4} \rightleftharpoons [\mathrm{Cu(NH_3)_4}]^{2+} + \mathrm{SO_4^{2-}}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Coordination compounds are those compounds that are formed by two or
            more stable salts which retain their property/identity in solid as
            well as in aqueous form.
          </li>
          <li>
            When an atom has a lone pair of electrons available, it donates its
            lone pair to the metal. The bond formed is a coordination bond.
          </li>
          <li>General formula:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{A}_x[\mathrm{ML}_n] \;/\; [\mathrm{ML}_n]\mathrm{B}_y`}
        />
      </Section>
    </div>
  );
}
