import React from "react";
import { Section, M, Formula, Note, Table, Box, ReactionScheme } from "./topic-ui";

export default function MagnetismColourComplexesCatalysisInterstitialAlloysTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 5.1 */}
      <Section topic={5} n={1} title="Magnetic behaviour">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            An electron spinning on its axis acts as a tiny magnet.{" "}
            <strong>Diamagnetic</strong> substances have paired electrons that
            cancel (<M tex="\mu = 0" />, weakly repelled by a field).{" "}
            <strong>Paramagnetic</strong> substances have unpaired electrons (
            <M tex="\mu \neq 0" />, attracted by a field).
          </li>
          <li>
            <strong>Ferromagnetic</strong> substances (Fe, Co, Ni) are strongly
            attracted and stay magnetised after the field is removed.
          </li>
        </ul>

        <Formula expression="\mu = \sqrt{n(n+2)}\ \mathrm{BM} \qquad (1\ \mathrm{BM} = 9.27 \times 10^{-24}\ \mathrm{A\,m^2})" />

        <Table
          minWidth="min-w-[420px]"
          head={["Unpaired electrons (n)", "1", "2", "3", "4", "5"]}
          rows={[["Spin-only μ (BM)", "1.73", "2.84", "3.87", "4.90", "5.92"]]}
        />

        <Note>
          <M tex="\mathrm{Mn^{2+}}" /> (<M tex="d^5" />, <M tex="n = 5" />) shows
          the maximum paramagnetism among divalent 3d ions. Transition metals and
          their compounds are generally paramagnetic because of unpaired{" "}
          <M tex="(n-1)d" /> electrons.
        </Note>
      </Section>

      {/* 5.2 */}
      <Section topic={5} n={2} title="Colour">
        <p>
          Ligands split the d-orbitals into two sets (<M tex="t_{2g}" /> lower,{" "}
          <M tex="e_g" /> higher in an octahedral field). An electron jumps from{" "}
          <M tex="t_{2g}" /> to <M tex="e_g" /> (a{" "}
          <strong>d–d transition</strong>), absorbing visible light. The colour
          we see is the <strong>complementary colour</strong> of the absorbed
          light and depends on the ligand.
        </p>

        <Note>
          <M tex="d^0" /> ions (<M tex="\mathrm{Sc^{3+}, Ti^{4+}}" />) and{" "}
          <M tex="d^{10}" /> ions (<M tex="\mathrm{Zn^{2+}, Cd^{2+}, Cu^+}" />)
          are <strong>colourless</strong> because no d–d transition is possible.{" "}
          <M tex="\mathrm{Cu^{2+}}" /> (<M tex="d^9" />) is coloured.
        </Note>

        <Table
          minWidth="min-w-[520px]"
          head={["Ion", "Ti³⁺", "V³⁺", "Cr³⁺", "Mn²⁺", "Fe²⁺", "Fe³⁺", "Co²⁺", "Ni²⁺", "Cu²⁺"]}
          rows={[
            [
              "Aqueous colour",
              "Purple",
              "Green",
              "Violet",
              "Pink",
              "Green",
              "Yellow",
              "Pink",
              "Green",
              "Blue",
            ],
          ]}
        />
      </Section>

      {/* 5.3 */}
      <Section topic={5} n={3} title="Complex formation">
        <p>
          Transition metals form complexes very readily (unlike s- and p-block
          metals) for three reasons:
        </p>
        <div className="grid gap-3 lg:grid-cols-3">
          <Box title="1. Small ionic size" tone="muted">
            <p className="text-neutral-700">Compact metal cations.</p>
          </Box>
          <Box title="2. High charge density" tone="muted">
            <p className="text-neutral-700">Strong electrostatic attraction for ligands.</p>
          </Box>
          <Box title="3. Vacant d-orbitals" tone="muted">
            <p className="text-neutral-700">Available orbitals to accept lone pairs from ligands.</p>
          </Box>
        </div>
      </Section>

      {/* 5.4 */}
      <Section topic={5} n={4} title="Catalytic properties">
        <p>
          Transition metals and their compounds act as effective catalysts due
          to: <strong>(a)</strong> variable oxidation states (forming unstable
          intermediates and alternative low-energy paths),{" "}
          <strong>(b)</strong> large surface area and free valencies for
          adsorption, and <strong>(c)</strong> complex formation.
        </p>

        <Table
          minWidth="min-w-[460px]"
          head={["Catalyst", "Process / Reaction"]}
          rows={[
            [<M key="v" tex="\mathrm{V_2O_5}" />, "Contact process (2SO₂ + O₂ → 2SO₃)"],
            ["Fe (with Mo promoter)", "Haber process (N₂ + 3H₂ → 2NH₃)"],
            ["Pt / Rh", "Ostwald process (NH₃ → NO)"],
            ["Ni", "Hydrogenation of vegetable oils"],
            [<M key="pd" tex="\mathrm{PdCl_2}" />, "Wacker process (ethene → ethanal)"],
          ]}
        />

        <Note>
          The Wacker process converts ethene to{" "}
          <strong>ethanal (acetaldehyde)</strong>, not ethanol.
        </Note>

        <ReactionScheme
          label="V₂O₅ catalytic cycle in the Contact process"
          steps={[
            {
              node: <M tex="\mathrm{SO_2 + V_2O_5}" />,
              arrow: { above: "", width: 55 },
            },
            {
              node: <M tex="\mathrm{SO_3 + V_2O_4}" />,
              arrow: { above: "+ ½O₂", width: 70 },
            },
            { node: <M tex="\mathrm{V_2O_5}" /> },
          ]}
        />
      </Section>

      {/* 5.5 */}
      <Section topic={5} n={5} title="Interstitial compounds">
        <p>
          Small atoms (<strong>H, B, C, N</strong>) get trapped inside the
          crystal lattice voids of transition metals (e.g.{" "}
          <M tex="\mathrm{TiC}" />, <M tex="\mathrm{Fe_3H}" />,{" "}
          <M tex="\mathrm{TiH_{1.7}}" />
          ).
        </p>

        <Box title="Characteristic properties" tone="muted">
          <ul className="list-disc space-y-1 pl-5 text-neutral-700">
            <li>Non-stoichiometric; neither purely ionic nor covalent.</li>
            <li>Very hard and rigid, with melting points higher than the pure metal.</li>
            <li>Retain metallic conductivity and are chemically inert.</li>
          </ul>
        </Box>
      </Section>

      {/* 5.6 */}
      <Section topic={5} n={6} title="Alloys">
        <p>
          Homogeneous solid solutions formed when the metallic radii of the
          component metals are within about <strong>15%</strong> of each other.
          Alloys are hard and have high melting points. Examples include{" "}
          <strong>steel</strong>, <strong>brass (Cu + Zn)</strong> and{" "}
          <strong>bronze (Cu + Sn)</strong>.
        </p>

        <Box title="Mischmetal" tone="muted">
          <p className="text-neutral-700">
            Contains about <strong>95% lanthanoid metals</strong> (mainly Ce),
            about <strong>5% Fe</strong>, and traces of S, C, Ca and Al. It is
            used in Mg-based alloys for bullets, shells and lighter flints.
          </p>
        </Box>
      </Section>
    </div>
  );
}
