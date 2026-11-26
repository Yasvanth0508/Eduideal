import React from "react";
import { Section, Formula, Note, Table, Box } from "./topic-ui";

export default function ColourMagneticTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={5} n={1} title="Colour of transition metal compounds">
        <p>
          Colour arises from d–d transitions. An electron in a lower d-orbital absorbs visible light and jumps to a higher d-orbital. The colour we see is complementary to the colour absorbed. The wavelength depends on the ligand, so the same ion can show different colours in different complexes.
        </p>
        <Table
          head={["Ion", "d-configuration", "Colour"]}
          rows={[
            ["Sc³⁺", "d⁰", "Colourless"],
            ["Ti³⁺", "d¹", "Coloured"],
            ["V³⁺", "d²", "Coloured"],
            ["Mn²⁺", "d⁵", "Pale pink (weak d–d transitions)"],
            ["Cu²⁺", "d⁹", "Blue"],
            ["Zn²⁺", "d¹⁰", "Colourless"],
          ]}
        />
        <Note>
          Ions with d⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Zn²⁺, Cd²⁺) configurations have no d–d transitions and are colourless or white.
        </Note>
      </Section>

      <Section topic={5} n={2} title="Magnetic properties">
        <Box title="Diamagnetic, paramagnetic and ferromagnetic">
          When electrons are paired in an orbital, their magnetic moments cancel, so the net moment is zero and the substance is diamagnetic. Unpaired electrons give a net moment, so the substance is paramagnetic. Fe, Co and Ni are ferromagnetic: they are strongly attracted and keep their magnetism after the field is removed.
        </Box>
        <Formula expression={String.raw`\mu = \sqrt{n(n+2)}\ \mathrm{BM}`} />
        <p>Here n is the number of unpaired electrons and BM is the Bohr magneton (1 BM = 9.27 × 10⁻²⁴ A m²).</p>
        <Table
          head={["Ion", "n (unpaired)", "μ (BM)"]}
          rows={[
            ["Ti³⁺ or Cu²⁺", "1", "1.73"],
            ["V³⁺ or Ni²⁺", "2", "2.83"],
            ["Cr³⁺ or Co²⁺", "3", "3.87"],
            ["Fe²⁺", "4", "4.90"],
            ["Mn²⁺", "5", "5.92"],
          ]}
        />
      </Section>

      <Section topic={5} n={3} title="Complex formation">
        <Box title="Why transition metals form complexes">
          Transition metal ions are small, have a high charge density, and have vacant d-orbitals. These features let them accept lone pairs from ligands (lone-pair donors), so coordination compounds form. s-block and p-block elements do not form such complexes in the same way.
        </Box>
        <Box title="Crystal field splitting (octahedral)">
          The five d-orbitals split into a lower-energy t₂g set and a higher-energy e_g set. The energy gap depends on the ligand and sets the colour absorbed. A strong-field ligand gives a larger gap.
        </Box>
        <Note>
          Colourless compounds are formed by elements that have no unpaired electrons. Complementary colour: an ion absorbs one colour and shows the complementary colour.
        </Note>
      </Section>

      <Section topic={5} n={4} title="Co(II) and Co(III)">
        <Box title="Stability in water and in strong ligands">
          Co²⁺ is stable in aqueous solution and is difficult to oxidise. In the presence of strong ligands, many Co(II) complexes are readily oxidised to Co(III) complexes. Co³⁺ (d⁶) gains more crystal field stabilisation energy than Co²⁺ (d⁷) with strong ligands, so the oxidation becomes favourable.
        </Box>
      </Section>
    </div>
  );
}