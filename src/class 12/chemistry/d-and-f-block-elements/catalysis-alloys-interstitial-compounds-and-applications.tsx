import React from "react";
import { Section, Note, Table, Box } from "./topic-ui";

export default function CatalysisTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={9} n={1} title="Catalytic properties of transition elements">
        <p>
          Transition metals and their compounds are widely used as catalysts at the industrial level. Their catalytic behaviour is explained by three properties.
        </p>
        <Box title="Three reasons">
          (1) Variable oxidation states: the metal can absorb or emit a range of energies, so it can supply the activation energy. (2) Intermediate compound formation: the catalyst forms an intermediate with the reactant, which breaks down to give the product and release the catalyst. (3) Adsorption: free valencies on the surface adsorb reactant molecules. Adsorption is exothermic, and the energy released helps form the product, which then leaves the surface.
        </Box>
        <Note>
          Example from the contact process: 2SO₂ + 2V₂O₅ → 2SO₃ + 2V₂O₄, followed by 2V₂O₄ + O₂ → 2V₂O₅. The catalyst is regenerated at the end. The overall reaction is 2SO₂ + O₂ → 2SO₃.
        </Note>
      </Section>

      <Section topic={9} n={2} title="Industrial catalysts">
        <Table
          head={["Process", "Catalyst", "Reaction"]}
          rows={[
            ["Haber process", "Finely divided Fe (Mo as promoter)", "N₂ + 3H₂ → 2NH₃"],
            ["Ostwald process", "Pt (platinised asbestos)", "4NH₃ + 5O₂ → 4NO + 6H₂O"],
            ["Contact process", "V₂O₅", "2SO₂ + O₂ → 2SO₃"],
            ["Wacker process", "PdCl₂", "Ethene → ethanal"],
            ["Hydrogenation of oils", "Nickel", "Unsaturated oil + H₂ → saturated fat"],
          ]}
        />
      </Section>

      <Section topic={9} n={3} title="Alloys">
        <Box title="Definition and conditions">
          Alloys are homogeneous solid solutions (blends) of metals. They form when the metal atoms have metallic radii within about 15 percent of each other. Alloys are generally hard and have high melting points.
        </Box>
        <Table
          head={["Alloy", "Composition", "Use"]}
          rows={[
            ["Brass", "Cu + Zn", "Fittings and instruments"],
            ["Bronze", "Cu + Sn", "Statues, bells and coins"],
            ["Mischmetal", "Lanthanoids (about 95%) + Fe (about 5%)", "Bullets, shells and lighter flints; Mg-based alloys for jet engine parts"],
          ]}
        />
      </Section>

      <Section topic={9} n={4} title="Interstitial compounds">
        <Box title="Formation">
          Small atoms of H, N, C and B are trapped in the voids (interstitial spaces) of the metal lattice. The compounds are neither ionic nor covalent, and they are non-stoichiometric. Examples: TiH₁.₇ and Fe₀.₉₅O.
        </Box>
        <Box title="Properties">
          They have higher melting points than the pure metal, are very hard, retain metallic conductivity, and are chemically inert.
        </Box>
      </Section>

      <Section topic={9} n={5} title="Applications of d-block elements">
        <Table
          head={["Element or compound", "Application"]}
          rows={[
            ["Iron and steel", "Backbone of construction, bridges, automobiles and machinery; Cr and Ni in steel make it corrosion resistant"],
            ["Titanium", "Aerospace (high strength-to-weight ratio, corrosion resistance) and medical implants (biocompatible)"],
            ["Copper", "Electrical wiring and plumbing; brass and bronze"],
            ["Zinc", "Galvanising iron to protect it from rusting; batteries"],
            ["Tungsten", "Filaments of incandescent bulbs; heating elements in high-temperature furnaces"],
            ["Chromium and nickel", "Electroplating for decorative and protective coatings"],
            ["AgBr", "Light-sensitive compound in photographic films and papers"],
            ["MnO₂", "Component of dry cell batteries"],
            ["TiO₂", "Brilliant white pigment in paints"],
            ["KMnO₄ and K₂Cr₂O₇", "Strong oxidising agents for volumetric analysis, organic synthesis and as disinfectants"],
          ]}
        />
      </Section>

      <Section topic={9} n={6} title="Applications of f-block elements">
        <Table
          head={["Series", "Application"]}
          rows={[
            ["Lanthanoids", "Mischmetal alloys; oxides as catalysts for cracking crude oil; polishing glass and making optical lenses; Nd and Pr salts for coloured goggle glass; phosphors for TV screens and displays"],
            ["Actinoids", "U and Pu as nuclear fuel for electricity; Pu in atomic bombs; Th in incandescent gas mantles and in cancer treatment"],
          ]}
        />
      </Section>
    </div>
  );
}