import React from "react";
import { Section, M, Formula, Note, Table, Box } from "./topic-ui";

export default function StandardElectrodePotentialsAndRedoxStabilityTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 4.1 */}
      <Section topic={4} n={1} title="Concept">
        <p>
          The standard electrode potential <M tex="E^\circ(\mathrm{M^{2+}/M})" />{" "}
          depends on three enthalpy terms in a Born–Haber-type cycle:
        </p>

        <Formula expression="\Delta_{\mathrm{total}}H = \Delta_{\mathrm{atom}}H + \Delta_i H\ (\mathrm{IE_1 + IE_2}) + \Delta_{\mathrm{hyd}}H" />

        <Note>
          A <strong>more positive</strong> <M tex="E^\circ" /> value means the
          metal is harder to oxidise and its ion is more easily reduced.
        </Note>
      </Section>

      {/* 4.2 */}
      <Section topic={4} n={2} title="E°(M²⁺/M) trends in the 3d series">
        <p>
          There is no regular pattern across the series because{" "}
          <M tex="\mathrm{IE_1 + IE_2}" />, <M tex="\Delta_{\mathrm{atom}}H" />{" "}
          and <M tex="\Delta_{\mathrm{hyd}}H" /> vary irregularly. In general,{" "}
          <M tex="E^\circ" /> becomes less negative across the series.
        </p>

        <Table
          minWidth="min-w-[460px]"
          head={["Metal couple", "E° (V)", "Key observation"]}
          rows={[
            [<M key="cr" tex="\mathrm{Cr^{2+}/Cr}" />, "−0.91", "Negative"],
            [
              <M key="mn" tex="\mathrm{Mn^{2+}/Mn}" />,
              "−1.18",
              "Exceptionally negative (stable d⁵ Mn²⁺)",
            ],
            [<M key="fe" tex="\mathrm{Fe^{2+}/Fe}" />, "−0.44", "Negative"],
            [<M key="co" tex="\mathrm{Co^{2+}/Co}" />, "−0.28", "Negative"],
            [<M key="ni" tex="\mathrm{Ni^{2+}/Ni}" />, "−0.25", "Negative"],
            [
              <strong key="cu">
                <M tex="\mathrm{Cu^{2+}/Cu}" />
              </strong>,
              <strong key="cuv">+0.34</strong>,
              "Exceptionally positive",
            ],
          ]}
        />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Why is Cu exceptionally positive (+0.34 V)?" tone="muted">
            <p className="text-neutral-700">
              The sum <M tex="\Delta_{\mathrm{atom}}H + \mathrm{IE}" /> is
              greater than <M tex="\Delta_{\mathrm{hyd}}H" />. Consequently,{" "}
              <strong>Cu is the only 3d metal</strong> that cannot liberate{" "}
              <M tex="\mathrm{H_2}" /> from dilute acids.
            </p>
          </Box>
          <Box title="Why are Mn²⁺ and Zn²⁺ exceptionally negative?" tone="muted">
            <p className="text-neutral-700">
              <M tex="\mathrm{Mn^{2+}}" /> (<M tex="d^5" />) and{" "}
              <M tex="\mathrm{Zn^{2+}}" /> (<M tex="d^{10}" />) are extra-stable
              ions with half-filled or fully filled shells, making{" "}
              <M tex="E^\circ(\mathrm{M^{2+}/M})" /> more negative than expected.
            </p>
          </Box>
        </div>
      </Section>

      {/* 4.3 */}
      <Section topic={4} n={3} title="E°(M³⁺/M²⁺) and stability of ions">
        <Table
          minWidth="min-w-[520px]"
          head={["Couple", "E° (V)", "Explanation"]}
          rows={[
            [
              <M key="sc" tex="\mathrm{Sc^{3+}}" />,
              "—",
              "Very stable (noble-gas Ar configuration)",
            ],
            [<M key="v" tex="\mathrm{V^{3+}/V^{2+}}" />, "−0.26", "V³⁺ is relatively stable"],
            [
              <M key="cr" tex="\mathrm{Cr^{3+}/Cr^{2+}}" />,
              "−0.41",
              "Cr³⁺ is d³ (stable t₂g³), so Cr²⁺ is strongly reducing",
            ],
            [
              <M key="mn" tex="\mathrm{Mn^{3+}/Mn^{2+}}" />,
              "+1.57",
              "Mn³⁺ (d⁴) readily reduces to stable Mn²⁺ (d⁵), so Mn³⁺ is a strong oxidising agent",
            ],
            [
              <M key="fe" tex="\mathrm{Fe^{3+}/Fe^{2+}}" />,
              "+0.77",
              "Fe³⁺ is d⁵ (stable), but Fe²⁺ has more negative ΔhydH so E° is much less positive than Mn",
            ],
            [
              <M key="co" tex="\mathrm{Co^{3+}/Co^{2+}}" />,
              "+1.97",
              "Highly negative hydration enthalpy of Co²⁺",
            ],
            [
              <M key="zn" tex="\mathrm{Zn^{3+}/Zn^{2+}}" />,
              "—",
              "Zn³⁺ is d⁹, very easily reduced to d¹⁰ Zn²⁺",
            ],
          ]}
        />

        <Note>
          <strong>General rule:</strong> a more positive{" "}
          <M tex="E^\circ(\mathrm{M^{3+}/M^{2+}})" /> means{" "}
          <M tex="\mathrm{M^{3+}}" /> is <strong>less stable</strong> than{" "}
          <M tex="\mathrm{M^{2+}}" />.
        </Note>
      </Section>

      {/* 4.4 */}
      <Section topic={4} n={4} title="Special stability points">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Mn²⁺ vs Fe²⁺ towards oxidation">
            <p className="text-neutral-700">
              <M tex="\mathrm{Mn^{2+}}" /> is <M tex="d^5" /> (half-filled), so
              its <M tex="\mathrm{IE_3}" /> is very high and it is hard to
              oxidise. <M tex="\mathrm{Fe^{2+}}" /> (<M tex="d^6" />) loses one
              electron easily to give the stable <M tex="d^5" />{" "}
              <M tex="\mathrm{Fe^{3+}}" />.
            </p>
          </Box>
          <Box title="Co(II) in water vs with strong ligands">
            <p className="text-neutral-700">
              <M tex="\mathrm{Co^{2+}}" /> is stable in water, but with strong
              ligands (<M tex="\mathrm{NH_3, CN^-}" />) it oxidises easily in
              air: <M tex="\mathrm{[Co(NH_3)_6]^{2+} \to [Co(NH_3)_6]^{3+}}" />.
              Reason: CFSE of <M tex="\mathrm{Co(III)}\ d^6\ (t_{2g}^6)" /> is
              greater than that of{" "}
              <M tex="\mathrm{Co(II)}\ d^7\ (t_{2g}^5 e_g^2)" />.
            </p>
          </Box>
          <Box title="Cu²⁺ vs Cu⁺ in water">
            <p className="text-neutral-700">
              Although <M tex="\mathrm{Cu^+}" /> is <M tex="d^{10}" />,{" "}
              <M tex="\mathrm{Cu^{2+}}" /> is more stable in water because of its
              much higher hydration enthalpy.
            </p>
          </Box>
          <Box title="Oxidising power of oxoanions">
            <p className="text-neutral-700">
              <M tex="\mathrm{VO_2^+ < Cr_2O_7^{2-} < MnO_4^-}" /> — due to a
              greater change in oxidation state and increasing stability of the
              reduced product.
            </p>
          </Box>
        </div>
      </Section>
    </div>
  );
}
