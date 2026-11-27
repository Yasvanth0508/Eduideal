import React from "react";
import { Section, M, Note, Table, Box } from "./topic-ui";

export default function TheActinoidsComparisonAndApplicationsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 10.1 */}
      <Section topic={10} n={1} title="Introduction and configuration">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            14 elements from <strong>Th (90) to Lr (103)</strong> following
            actinium (89). All are <strong>radioactive</strong>, and the later
            ones have very short half-lives (from minutes down to seconds).
          </li>
          <li>
            General electronic configuration:{" "}
            <M tex="[\mathrm{Rn}]\,5f^{1\text{–}14}\,6d^{0\text{–}1}\,7s^2" />.
            Configurations are irregular due to the stability of{" "}
            <M tex="5f^0,\ 5f^7" /> and <M tex="5f^{14}" /> and the very small
            energy gaps between <M tex="5f,\ 6d" /> and <M tex="7s" />.
          </li>
          <li>
            <strong>Examples:</strong> Th (<M tex="6d^2\,7s^2" />, no 5f
            electrons), Cm (<M tex="5f^7\,6d^1\,7s^2" />), Bk (
            <M tex="5f^9\,7s^2" />
            ).
          </li>
        </ul>
      </Section>

      {/* 10.2 */}
      <Section topic={10} n={2} title="Actinoid contraction">
        <p>
          Ionic radius decreases steadily from Ac to Lr. It is{" "}
          <strong>greater than the lanthanoid contraction</strong> because{" "}
          <M tex="5f" /> electrons shield nuclear charge even more poorly than{" "}
          <M tex="4f" /> electrons.
        </p>
      </Section>

      {/* 10.3 */}
      <Section topic={10} n={3} title="Oxidation states">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>+3</strong> is the dominant oxidation state, but actinoids
            show many more states (<strong>+4, +5, +6, +7</strong>) because the
            energy gaps between <M tex="5f,\ 6d" /> and <M tex="7s" /> are
            small.
          </li>
          <li>
            The number of states increases up to the middle (Np and Pu show up
            to <strong>+7</strong>) and then decreases.
          </li>
          <li>
            They form oxo-cations such as <M tex="\mathrm{UO_2^{2+}}" /> and{" "}
            <M tex="\mathrm{PuO_2^{2+}}" />.
          </li>
        </ul>
      </Section>

      {/* 10.4 */}
      <Section topic={10} n={4} title="Properties">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Silvery metals with many different structures (irregular metallic
            radii, far more than in lanthanoids). High density and melting
            points (not regular).
          </li>
          <li>
            Highly reactive (especially when finely divided), electropositive,
            strong reducing agents and strongly paramagnetic.
          </li>
          <li>
            Their ions are coloured (<strong>f–f transitions</strong>), and they
            form complexes much more readily than lanthanoids.
          </li>
          <li>
            <strong>Reactions:</strong> boiling water gives a mixture of oxide
            and hydride, and dilute acids react readily.
          </li>
        </ul>
      </Section>

      {/* 10.5 */}
      <Section topic={10} n={5} title="Comparison: Lanthanoids vs Actinoids">
        <Table
          minWidth="min-w-[540px]"
          head={["Property", "Lanthanoids", "Actinoids"]}
          rows={[
            ["Orbital filled", "4f", "5f"],
            [
              "Oxidation states",
              "+3 mostly; +2 and +4 only occasionally",
              "+3 plus +4, +5, +6, +7",
            ],
            ["Cause", "Large 4f–5d energy gap", "Small 5f–6d–7s gaps"],
            ["Contraction", "Smaller", "Greater (poorer 5f shielding)"],
            [
              "Oxo-cations",
              "Not formed",
              <M key="oxo" tex="\mathrm{UO_2^{2+},\ PuO_2^{2+}}" />,
            ],
            ["Complex formation", "Poor (large size, low charge)", "Much greater tendency"],
            ["Radioactivity", "Non-radioactive (except Pm)", "All radioactive"],
            ["Magnetic behaviour", "Easier to explain", "More complex"],
            [
              "Reactivity",
              "Early members like Ca, later like Al",
              "Highly reactive (finely divided)",
            ],
          ]}
        />
      </Section>

      {/* 10.6 */}
      <Section topic={10} n={6} title="Applications of the d- and f-blocks">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="d-block applications">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Fe/steel:</strong> with Cr and Ni for corrosion resistance.
              </li>
              <li>
                <strong>Ti:</strong> high strength-to-weight (aerospace, implants).
              </li>
              <li>
                <strong>Cu:</strong> wiring, plumbing, brass, bronze.
              </li>
              <li>
                <strong>Zn:</strong> galvanisation, batteries;{" "}
                <strong>MnO₂</strong> in dry cells.
              </li>
              <li>
                <strong>W:</strong> bulb filaments, furnace heating elements.
              </li>
              <li>
                <strong>Cr/Ni:</strong> electroplating; <strong>TiO₂</strong>{" "}
                pigment; <strong>AgBr</strong> in photography.
              </li>
              <li>
                <strong>Catalysts:</strong> Fe, <M tex="\mathrm{V_2O_5}" />, Ni,{" "}
                <M tex="\mathrm{PdCl_2}" />.
              </li>
              <li>
                <strong>KMnO₄ / K₂Cr₂O₇:</strong> volumetric analysis, organic
                synthesis and disinfectants.
              </li>
            </ul>
          </Box>
          <Box title="f-block applications">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Mischmetal</strong>, oxide catalysts for petroleum
                cracking, glass polishing and coloured glass, display phosphors.
              </li>
              <li>
                <strong>U and Pu:</strong> nuclear fuel; <strong>Pu</strong> in
                atomic weapons.
              </li>
              <li>
                <strong>Th:</strong> gas mantles.
              </li>
            </ul>
          </Box>
        </div>

        <Note>
          Thorium in cancer treatment is sometimes mentioned in notes, though
          medical applications mostly use other radioisotopes.
        </Note>
      </Section>
    </div>
  );
}
