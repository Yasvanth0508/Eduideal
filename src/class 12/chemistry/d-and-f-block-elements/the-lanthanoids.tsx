import React from "react";
import { Section, M, Note, Box } from "./topic-ui";

export default function TheLanthanoidsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 9.1 */}
      <Section topic={9} n={1} title="Introduction">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            14 elements from <strong>Ce (58) to Lu (71)</strong> following
            lanthanum. They are called <strong>rare-earth metals</strong>, and
            their main source is <strong>monazite sand</strong>.
          </li>
          <li>
            General electronic configuration:{" "}
            <M tex="[\mathrm{Xe}]\,4f^{1\text{–}14}\,5d^{0\text{–}1}\,6s^2" />.
          </li>
          <li>
            <strong>Irregularities:</strong> La (<M tex="5d^1" />), Ce (
            <M tex="4f^1\,5d^1" />), Gd (<M tex="4f^7\,5d^1" /> for half-filled
            stability) and Lu (<M tex="4f^{14}\,5d^1" />).
          </li>
        </ul>
      </Section>

      {/* 9.2 */}
      <Section topic={9} n={2} title="Lanthanoid contraction">
        <p>
          The steady decrease in atomic and ionic radii from La to Lu (
          <M tex="\mathrm{La^{3+}}" /> about <strong>106 pm</strong> →{" "}
          <M tex="\mathrm{Lu^{3+}}" /> about <strong>85 pm</strong>).
        </p>

        <Note>
          <strong>Cause:</strong> each new electron enters a <M tex="4f" />{" "}
          orbital, whose diffuse, distorted shape gives{" "}
          <strong>poor shielding</strong>. Meanwhile one proton is added to the
          nucleus, so <M tex="Z_{\mathrm{eff}}" /> keeps increasing and the radius
          falls.
        </Note>

        <Box title="Consequences" tone="muted">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              4d and 5d elements have almost identical radii (
              <M tex="\mathrm{Zr \approx Hf}" />,{" "}
              <M tex="\mathrm{Nb \approx Ta}" />
              ), making their separation very difficult and giving them very
              similar chemistry.
            </li>
            <li>
              Basic strength of hydroxides decreases from{" "}
              <M tex="\mathrm{La(OH)_3}" /> to <M tex="\mathrm{Lu(OH)_3}" />{" "}
              (covalent character increases).
            </li>
            <li>
              5d metals have high ionisation enthalpies and form fewer simple
              cations.
            </li>
          </ul>
        </Box>
      </Section>

      {/* 9.3 */}
      <Section topic={9} n={3} title="Oxidation states">
        <p>
          <strong>+3</strong> is the dominant oxidation state.{" "}
          <strong>+2</strong> and <strong>+4</strong> occur in some solid and
          solution compounds due to the extra stability of{" "}
          <M tex="f^0,\ f^7" /> and <M tex="f^{14}" /> configurations.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="+4 state (oxidising)">
            <p className="text-neutral-700">
              <M tex="\mathrm{Ce^{4+}}" /> (<M tex="4f^0" />), also Pr, Tb (
              <M tex="4f^7" />) and Nd, Dy, mainly in oxides{" "}
              <M tex="\mathrm{MO_2}" />. <M tex="\mathrm{Ce^{4+}}" /> is a good
              oxidising agent (<M tex="E^\circ = +1.74\ \mathrm{V}" />), used in
              volumetric analysis, and reverts to +3.{" "}
              <M tex="\mathrm{Ce^{3+}}" /> (<M tex="4f^1" />) is easily oxidised
              to <M tex="\mathrm{Ce^{4+}}" /> (<M tex="4f^0" />).
            </p>
          </Box>
          <Box title="+2 state (reducing)">
            <p className="text-neutral-700">
              <M tex="\mathrm{Eu^{2+}}" /> (<M tex="4f^7" />),{" "}
              <M tex="\mathrm{Yb^{2+}}" /> (<M tex="4f^{14}" />), Sm.{" "}
              <M tex="\mathrm{Eu^{2+}}" /> and <M tex="\mathrm{Yb^{2+}}" /> are
              strong reducing agents and go to +3.{" "}
              <M tex="\mathrm{Eu^{2+}}" /> is more stable than{" "}
              <M tex="\mathrm{Ce^{2+}}" /> because <M tex="\mathrm{Eu^{2+}}" />{" "}
              has half-filled <M tex="4f^7" /> and empty <M tex="5d" />, while{" "}
              <M tex="\mathrm{Ce^{2+}}" /> (<M tex="4f^1\,5d^1" />) has neither.
            </p>
          </Box>
        </div>
      </Section>

      {/* 9.4 */}
      <Section topic={9} n={4} title="Physical and chemical properties">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Silvery-white, soft metals that tarnish in air. Hardness increases
            with atomic number (<strong>Sm</strong> is exceptionally hard).
            Density <M tex="6.77\text{–}9.74\ \mathrm{g\,cm^{-3}}" />, m.p.{" "}
            <M tex="1000\text{–}1200\ \mathrm{K}" /> (Sm{" "}
            <M tex="1623\ \mathrm{K}" />
            ). Good conductors.
          </li>
          <li>
            <M tex="\mathrm{IE_1 \approx 600\ kJ\,mol^{-1}}" /> and{" "}
            <M tex="\mathrm{IE_2 \approx 1200\ kJ\,mol^{-1}}" /> (similar to
            Ca). <M tex="E^\circ(\mathrm{Ln^{3+}/Ln}) \approx -2.2\text{ to }-2.4\ \mathrm{V}" />{" "}
            (Eu <M tex="-2.0\ \mathrm{V}" />
            ), so they are strong reducing agents and highly electropositive.
          </li>
          <li>
            <strong>Colour:</strong> many <M tex="\mathrm{Ln^{3+}}" /> ions are
            coloured because of <strong>f–f transitions</strong> in partly
            filled f-orbitals. <M tex="\mathrm{La^{3+}}" /> (<M tex="4f^0" />),{" "}
            <M tex="\mathrm{Lu^{3+}}" /> (<M tex="4f^{14}" />) and{" "}
            <M tex="\mathrm{Ce^{4+}}" /> are colourless.
          </li>
          <li>
            <strong>Magnetism:</strong> <M tex="\mathrm{La^{3+}}" />,{" "}
            <M tex="\mathrm{Ce^{4+}}" /> and <M tex="\mathrm{Lu^{3+}}" /> are
            diamagnetic; the rest are paramagnetic. Example (Q119):{" "}
            <M tex="\mathrm{Ce^{3+}} = [\mathrm{Xe}]\,4f^1" />, <M tex="n = 1" />,{" "}
            <M tex="\mu = \sqrt{3} = 1.73\ \mathrm{BM}" />.
          </li>
          <li>
            <strong>Reactivity:</strong> burn in air to give{" "}
            <M tex="\mathrm{Ln_2O_3}" />; react with halogens (
            <M tex="\mathrm{LnX_3}" />), <M tex="\mathrm{N_2}" /> (
            <M tex="\mathrm{LnN}" />), S (<M tex="\mathrm{Ln_2S_3}" />), C (
            <M tex="\mathrm{LnC_2}" />), water (<M tex="\mathrm{Ln(OH)_3 + H_2}" />)
            and acids (<M tex="\mathrm{H_2}" />). Early members behave like Ca
            and later ones behave more like Al. They do not form complexes
            easily due to large size and low charge.
          </li>
        </ul>
      </Section>

      {/* 9.5 */}
      <Section topic={9} n={5} title="Applications">
        <p>
          <strong>Mischmetal</strong> (see Topic 5), polishing glass, coloured
          glasses and goggles (Nd, Pr salts), petroleum-cracking catalysts, and
          phosphors for TV and display screens.
        </p>
      </Section>
    </div>
  );
}
