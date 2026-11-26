import React from "react";
import { Section, M, Note, Table, Box } from "./topic-ui";

export default function LanthanoidsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={7} n={1} title="Definition and electronic configuration">
        <p>
          Lanthanoids are the 14 elements from Ce (58) to Lu (71), in which electrons enter the 4f subshell. Lanthanum (57) is the first member and is placed with them in the series. They are found in monazite sand and are also called rare earth metals.
        </p>
        <Box title="General electronic configuration">
          <M tex="\mathrm{4f^{0-14}\ 5d^{0-1}\ 6s^{2}}" />
        </Box>
      </Section>

      <Section topic={7} n={2} title="Oxidation states">
        <Table
          head={["Oxidation state", "Stability", "Examples"]}
          rows={[
            ["+3", "Most stable and most common", "La³⁺, Ce³⁺, Gd³⁺, Lu³⁺"],
            ["+2", "Stable when 4f⁷ (half-filled) or 4f¹⁴ (full)", "Eu²⁺, Yb²⁺ (both tend to oxidise to +3)"],
            ["+4", "Stable when 4f⁰ (empty) or 4f⁷ (half-filled)", "Ce⁴⁺, Pr⁴⁺, Nd⁴⁺, Tb⁴⁺, Dy⁴⁺ (mainly in oxides)"],
          ]}
        />
        <Note>
          Eu²⁺ is a strong reducing agent because Eu³⁺ (4f⁶) is more stable than Eu²⁺ (4f⁷). Ce⁴⁺ and Tb⁴⁺ are oxidising agents because they tend to be reduced to +3.
        </Note>
      </Section>

      <Section topic={7} n={3} title="Lanthanoid contraction">
        <Box title="Definition">
          A steady decrease in atomic and ionic radii across the lanthanoid series from La to Lu. Each added 4f electron screens the nucleus poorly, so the effective nuclear charge increases and the atoms contract.
        </Box>
        <Box title="Reason">
          The 4f orbitals lie close to the nucleus, and their electrons have a highly distorted shape, so they screen poorly. The increase in nuclear charge is therefore not balanced.
        </Box>
        <Box title="Consequences">
          The basic strength of oxides and hydroxides decreases from La to Lu. The 4d and 5d elements have almost the same radii (for example, Zr = 145 pm and Hf = 144 pm). Lanthanoids are very hard to separate because their chemistry is so similar.
        </Box>
      </Section>

      <Section topic={7} n={4} title="Physical and chemical properties">
        <Box title="Physical">
          Silvery-white soft metals that tarnish rapidly in air. Hardness increases with atomic number, and Sm is exceptionally hard. They are good conductors of heat and electricity. Densities are high (6.77 to 9.74 g cm⁻³), and melting points are high, around 1000 K to 1200 K.
        </Box>
        <Box title="Magnetic and colour properties">
          La³⁺, Ce⁴⁺ and Lu³⁺ have no unpaired electrons, so they are diamagnetic and colourless. Most other Ln³⁺ ions are paramagnetic and coloured, because f–f transitions are possible.
        </Box>
        <Box title="Chemical reactions">
          The early members are reactive, similar to calcium. They react with dilute acids to liberate H₂ and form metal salts. They react with O₂ to give Ln₂O₃, with water to give Ln(OH)₃, with halogens to give LnX₃, with sulphur to give Ln₂S₃, and with carbon to give LnC₂.
        </Box>
        <Note>
          Lanthanoids do not form complexes easily, because their ions are large and have a low charge.
        </Note>
      </Section>
    </div>
  );
}