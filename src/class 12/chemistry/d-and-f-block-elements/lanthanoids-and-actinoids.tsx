import React from "react";
import { Section, M, Formula, Table, ModelButton } from "./topic-ui";

export default function LanthanoidsAndActinoidsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={10} n={1} title="Lanthanoids (rare earth metals)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            These 14 elements are found after the element lanthanum,{" "}
            <M tex="6s^2\,5d^1" />.
          </li>
          <li>
            Lanthanoids: <M tex="6s \to 4f \to 5d" /> (electron filling order
            shown by arrows).
          </li>
          <li>Monazite sand, a mineral, contains lanthanoid metals.</li>
          <li>
            Elements listed:{" "}
            <M tex="\mathrm{La, Ce, Pr, Nd, Pm, Sm, Eu, Gd, Tb, Dy, Ho, Er, Tm, Yb, Lu}" />
            .
          </li>
        </ul>
        <ModelButton
          modelSlug="f-block-electron-visualizer"
          label="View 3D: f-Block Elements"
        />

        <p className="pt-2 font-semibold text-neutral-900">
          General electronic configuration
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\{4f^{0\text{--}14}\,5d^{0\text{--}1}\,6s^2\}" />
          </li>
          <li>
            <M tex="\mathrm{Eu}^{2+}" /> is a strong reducing agent because it
            is more stable as <M tex="\mathrm{Eu}^{3+}" />.{" "}
            <M tex="\mathrm{Eu}^{2+} \to \mathrm{Eu}^{3+} + e^-" />.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Atomic and ionic radius
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            On moving along the lanthanoid series (
            <M tex="\mathrm{Ce} \to \mathrm{Lu}" />), atomic radius and ionic
            radius decrease continuously.
          </li>
          <li>
            ★ <M tex="6s^2\,5d^{0\text{--}1}\,4f^{1\text{--}14}" />
          </li>
          <li>
            <strong>Reason:</strong> the <M tex="4f" /> orbital is closer to the
            nucleus. Electrons increase in the <M tex="4f" /> orbital, and
            protons also increase in the nucleus, so{" "}
            <M tex="Z_{\text{eff}}" /> increases.
          </li>
          <li>
            Because of the highly distorted or diffuse shape of these orbitals,
            the electrons present show poor shielding effect, so atomic and
            ionic radius decreases.
          </li>
          <li>
            This effect is called <strong>LANTHANOID CONTRACTION</strong>.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">Oxidation state</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The most stable configuration is <M tex="+3" />. However,{" "}
            <M tex="+2" /> and <M tex="+4" /> are also observed in solid and
            solution compounds.
          </li>
          <li>
            Irregular oxidation states in the 0 state, just like ionisation
            enthalpy, because of half-filled, fully filled or empty{" "}
            <M tex="4f" /> orbitals.
          </li>
          <li>
            Both <M tex="+2" /> and <M tex="+4" /> have a tendency to revert to{" "}
            <M tex="+3" /> oxidation state.
          </li>
          <li>
            <M tex="E^\circ_{\mathrm{Ce}^{4+}|\mathrm{Ce}^{3+}} = +1.74\ \mathrm{V}" />
            . It can be oxidised by water. But it can be used as an oxidising
            agent.
          </li>
          <li>
            <M tex="\mathrm{Pr, Nd, Tb, Dy}" /> show <M tex="+4" /> oxidation
            state only in oxides <M tex="\mathrm{MO_2}" />.
          </li>
          <li>
            <M tex="\mathrm{Eu}^{2+}" /> and <M tex="\mathrm{Yb}^{2+}" /> have
            a tendency to undergo oxidation to <M tex="+3" /> oxidation state.{" "}
            <strong>[R.A]</strong>
          </li>
          <li>
            <M tex="\mathrm{Ce}^{4+}" /> and <M tex="\mathrm{Tb}^{4+}" /> have
            a tendency to undergo reduction to <M tex="+3" /> oxidation state,
            and are oxidising agents.
          </li>
          <li>
            <M tex="\mathrm{Eu}" /> and <M tex="\mathrm{Sm}" /> have{" "}
            <M tex="+2" /> and <M tex="+3" /> oxidation states.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Physical properties
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            (i) All lanthanoids are silvery-white soft metals, and they tarnish
            rapidly in air. Hardness increases with increase in atomic number.{" "}
            <M tex="\mathrm{Sm}" /> is exceptionally hard.
          </li>
          <li>
            (ii) They have typical metallic structure and are good conductors of
            heat and electricity.
          </li>
          <li>
            (iii) High density: <M tex="6.77" /> to{" "}
            <M tex="9.74\ \mathrm{g/cm^3}" />.
          </li>
          <li>
            (iv) High melting point: <M tex="1000\ \mathrm{K} - 1200\ \mathrm{K}" />{" "}
            (<M tex="\mathrm{Sm}: 1623\ \mathrm{K}" />).
          </li>
          <li>
            (v) <M tex="\mathrm{La}^{3+}" />, <M tex="\mathrm{Ce}^{4+}" /> and{" "}
            <M tex="\mathrm{Lu}^{3+}" /> have no unpaired electrons, so they are
            diamagnetic. The rest are paramagnetic.
          </li>
          <li>
            (vi) Most <M tex="\mathrm{M}^{3+}" /> ions are coloured both in
            solid and aqueous solution. This is due to partly filled{" "}
            <M tex="f" />-orbitals, which permit <M tex="f\text{–}f" />{" "}
            transitions. The rest do not.
          </li>
          <li>
            (vii) <M tex="\mathrm{IE}_1" /> of lanthanoids is around{" "}
            <M tex="600\ \mathrm{kJ/mol}" /> and <M tex="\mathrm{IE}_2" /> is{" "}
            <M tex="1200\ \mathrm{kJ/mol}" /> (comparable to{" "}
            <M tex="\mathrm{Ca}" />). The variation of <M tex="\mathrm{IE}_3" />{" "}
            shows the same pattern as in the <M tex="3d" /> series. In the
            transition series, the loss of the first <M tex="2e^-" /> is
            accompanied by exchange enthalpy. The loss of the 3rd electron is
            easier; <M tex="\mathrm{IE}_3" /> is low, because it leads to a
            stable empty, half-filled or completely filled configuration.
          </li>
          <li>
            (viii){" "}
            <M tex="E^\circ_{\mathrm{M}^{3+}|\mathrm{M}} = -2.2\text{ to }-2.4\ \mathrm{V}" />{" "}
            (<M tex="\mathrm{Eu} = -2.0" />).
          </li>
          <li>
            (ix) They lose electrons easily, so they are reducing agents.
          </li>
          <li>(x) Highly electropositive.</li>
          <li>
            (xi) They do not form complex salts because of their large size and
            low charge.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Chemical properties
        </p>
        <Formula
          expression={String.raw`\begin{aligned}
\mathrm{Ln} + \mathrm{H_2O} &\to \mathrm{Ln(OH)_3} \\
\mathrm{Ln} + \mathrm{N_2} &\xrightarrow{\Delta} \mathrm{LnN} \\
\mathrm{Ln} + \mathrm{S} &\xrightarrow{\Delta} \mathrm{Ln_2S_3} \\
\mathrm{Ln} + \mathrm{X_2} &\to \mathrm{LnX_3} \\
\mathrm{Ln} + \mathrm{H^+}\ (\text{acids}) &\to \text{metal salts} + \mathrm{H_2}\uparrow \\
\mathrm{Ln} + \mathrm{O_2} &\to \mathrm{Ln_2O_3} \\
\mathrm{Ln} + \mathrm{C} &\to \mathrm{LnC_2}
\end{aligned}`}
        />
      </Section>

      <Section topic={10} n={2} title="Actinoids">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Actinoids are the 14 elements found after actinium (
            <M tex="{}_{89}\mathrm{Ac}" />).
          </li>
          <li>
            They are also known as <M tex="5f" />-block elements.
          </li>
          <li>
            Series: <M tex="{}_{89}\mathrm{Ac}" />, then{" "}
            <M tex="{}_{90}\mathrm{Th}" /> to <M tex="{}_{103}\mathrm{Lr}" />.
          </li>
          <li>
            <strong>Radioactivity:</strong> all actinoids are radioactive.
            Initially placed metals have a half-life of about a day, while later
            elements have shorter half-lives (<M tex="\mathrm{Lr}" /> about 3
            minutes).
          </li>
          <li>
            The <M tex="7s" />, <M tex="6d" /> and <M tex="5f" /> energy gap is
            small, so they show variable oxidation states.
          </li>
          <li>
            Elements listed:{" "}
            <M tex="{}_{89}\mathrm{Ac}, {}_{90}\mathrm{Th}, \mathrm{Pa, U, Np, Pu, Am, Cm, Bk, Cf, Es, Fm, Md}, {}_{102}\mathrm{No}, {}_{103}\mathrm{Lr}" />
            .
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Electronic configuration
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ <M tex="5f" />-series:{" "}
            <M tex="\{7s^2\,6d^{0\text{--}1}\,5f^{1\text{--}14}\}" />
          </li>
          <li>
            No regular pattern in electronic configurations, because of
            stability factors like <M tex="5f^0" />, <M tex="5f^7" /> and{" "}
            <M tex="5f^{14}" />.
          </li>
          <li>
            ★ <M tex="\mathrm{Bk} \to 5f^9\,6d^0\,7s^2" /> (stable)
          </li>
          <li>
            ★ <M tex="\mathrm{Th} \to 7s^2\,6d^2" />. There are no electrons in
            its <M tex="f" />-orbital.
          </li>
          <li>
            <M tex="\mathrm{Ac}" /> and <M tex="\mathrm{Th}" /> show similar
            properties to the <M tex="5f" />-block elements.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">Ionic radius</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            On moving from <M tex="\mathrm{Ac}" /> to <M tex="\mathrm{Lr}" /> (
            <M tex="5f" />), the ionic radius decreases continuously. The{" "}
            <M tex="5f" /> orbitals have very poor shielding effect, and because
            of their distorted shape the electrons in the <M tex="5f" /> orbital
            do not repel each other strongly. <M tex="Z_{\text{eff}}" />{" "}
            increases and ionic radius decreases.
          </li>
          <li>
            This is called <strong>ACTINOID CONTRACTION</strong>.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">Oxidation states</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            (i) A large number of oxidation states, because of the very small
            energy gap between <M tex="5f" />, <M tex="6d" /> and{" "}
            <M tex="7s" /> orbitals.
          </li>
          <li>
            (ii) <M tex="+3" /> is the dominant oxidation state of all.
          </li>
          <li>
            (iii) Oxidation state increases up to the middle of the series, then
            decreases.
          </li>
          <li>
            Actinoids have low ionisation enthalpy because of the very small
            energy gap.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Physical properties
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>(i) Silvery appearance.</li>
          <li>(ii) High melting and boiling points (no regular trend).</li>
          <li>
            (iii) Except <M tex="\mathrm{Th}" /> and <M tex="\mathrm{Am}" />,
            they have high density.
          </li>
          <li>
            (iv) Cations are coloured (<M tex="f\text{–}f" /> transitions of
            unpaired electrons).
          </li>
          <li>(v) Electropositive (low I.E.).</li>
          <li>(vi) Strongly paramagnetic.</li>
          <li>(vii) Strong reducing agents (electron donors).</li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          General characteristics and comparison with lanthanoids
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Instead of all having the same colour (silver), actinoid metals
            display a variety of structures. This variety is due to
            irregularities in metallic radii, which are far greater than in
            lanthanoids.
          </li>
          <li>Actinoids are highly reactive metals.</li>
          <li>
            The magnetic properties of actinoids are more complex than those of
            lanthanoids.
          </li>
          <li>
            Actinoid ions are coloured, most probably due to{" "}
            <M tex="f\text{–}f" /> transitions.
          </li>
          <li>
            Actinide contraction is greater than lanthanoid contraction, due to
            poor shielding by <M tex="5f" />-electrons in actinides compared
            with <M tex="4f" />-electrons in lanthanoids.
          </li>
        </ul>
      </Section>

      <Section
        topic={10}
        n={3}
        title="Differences between lanthanoids and actinoids"
      >
        <Table
          minWidth="min-w-[540px]"
          head={["Lanthanoids", "Actinoids"]}
          rows={[
            [
              <>
                1. In addition to <M tex="+3" /> oxidation state, they exhibit{" "}
                <M tex="+2" /> and <M tex="+4" /> oxidation states only.
              </>,
              <>
                1. In addition to <M tex="+3" /> oxidation state, they show{" "}
                <M tex="+4, +5, +6" /> and <M tex="+7" /> oxidation states.
              </>,
            ],
            [
              "2. Most of their ions are colourless.",
              "2. Most of their ions are coloured.",
            ],
            [
              "3. They do not form complexes easily.",
              "3. They have a much greater tendency to form complexes.",
            ],
            [
              "4. They do not form oxo cations.",
              <>
                4. They form oxo cations such as{" "}
                <M tex="\mathrm{UO_2^{2+}}" />,{" "}
                <M tex="\mathrm{PuO_2^{2+}}" />.
              </>,
            ],
            [
              "5. Their compounds are less basic.",
              "5. Their compounds are more basic.",
            ],
            [
              "6. Except promethium, they are non-radioactive.",
              "6. They are radioactive.",
            ],
            [
              "7. Their magnetic properties can be easily explained.",
              "7. Their magnetic properties cannot be explained easily.",
            ],
          ]}
        />
      </Section>

      <Section topic={10} n={4} title="Applications of d-block elements">
        <p className="font-semibold text-neutral-900">
          Industrial and structural applications
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Iron and steel:</strong> the backbone of modern
            infrastructure. Iron and its alloy steel are used extensively in the
            construction of buildings, bridges, automobiles and machinery.
            Adding other d-block elements such as chromium and nickel improves
            steel&apos;s properties and makes it resistant to corrosion.
          </li>
          <li>
            <strong>Titanium:</strong> known for its high strength-to-weight
            ratio and corrosion resistance. It is vital in the aerospace
            industry for manufacturing aircraft and spacecraft components, and
            it is used in medical implants because of its biocompatibility.
          </li>
          <li>
            <strong>Copper:</strong> an excellent conductor of electricity and
            heat. Used primarily in electrical wiring and plumbing, and in
            alloys such as brass (with zinc) and bronze (with tin).
          </li>
          <li>
            <strong>Zinc:</strong> used in the galvanisation of iron to protect
            it from rusting. Zinc is also a crucial component of batteries and
            various alloys.
          </li>
          <li>
            <strong>Tungsten:</strong> its exceptionally high melting point
            makes it suitable for filaments in incandescent light bulbs and
            heating elements in high-temperature furnaces.
          </li>
          <li>
            <strong>Chromium and nickel:</strong> widely used for electroplating
            to provide a decorative and protective coating on other metals.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Catalytic applications
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Many transition metals and their compounds are excellent catalysts,
            because they exhibit multiple oxidation states and form intermediate
            complexes.
          </li>
          <li>
            Iron is used as a catalyst in the Haber–Bosch process for the
            synthesis of ammonia.
          </li>
          <li>
            Vanadium pentoxide (<M tex="\mathrm{V_2O_5}" />) is used as a
            catalyst in the contact process for the manufacture of sulphuric
            acid.
          </li>
          <li>
            Nickel is a crucial catalyst in the hydrogenation of vegetable oils.
          </li>
          <li>
            Palladium chloride (<M tex="\mathrm{PdCl_2}" />) is used in the
            Wacker process to oxidise ethene to ethanol.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Other important applications
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Photography:</strong> silver bromide (
            <M tex="\mathrm{AgBr}" />) is a light-sensitive compound used in
            photographic films and papers.
          </li>
          <li>
            <strong>Batteries:</strong> manganese dioxide (
            <M tex="\mathrm{MnO_2}" />) is a common component of dry cell
            batteries.
          </li>
          <li>
            <strong>Pigments:</strong> many compounds of transition elements are
            coloured and used as pigments in paints and dyes. For instance,
            titanium dioxide (<M tex="\mathrm{TiO_2}" />) is a brilliant white
            pigment.
          </li>
          <li>
            <strong>
              Potassium permanganate (<M tex="\mathrm{KMnO_4}" />) and
              potassium dichromate (<M tex="\mathrm{K_2Cr_2O_7}" />):
            </strong>{" "}
            strong oxidising agents with numerous applications in volumetric
            analysis, organic synthesis, and as disinfectants.
          </li>
        </ul>
      </Section>

      <Section topic={10} n={5} title="Applications of f-block elements">
        <p className="font-semibold text-neutral-900">Lanthanoids</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Alloys (mischmetal):</strong> mischmetal is an alloy of
            lanthanoid metals (mainly cerium) with iron. It is used in the
            production of bullets, shells and lighter flints. Magnesium-based
            alloys containing mischmetal are used in jet engine parts.
          </li>
          <li>
            <strong>Catalysts:</strong> certain lanthanoid oxides are used as
            catalysts in the petroleum industry for cracking crude oil.
          </li>
          <li>
            <strong>Glass and ceramics:</strong> lanthanoid oxides are used for
            polishing glass and in the production of coloured glasses and
            optical lenses. For example, neodymium and praseodymium salts are
            used to make coloured glasses for goggles.
          </li>
          <li>
            <strong>Electronics:</strong> due to their magnetic and luminescent
            properties, lanthanoids are used in making phosphors for television
            screens and other display devices.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">Actinoids</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Applications of actinoids are primarily centred on their
            radioactivity.
          </li>
          <li>
            <strong>Nuclear fuels:</strong> uranium and plutonium are the most
            significant actinoids, serving as fuel in nuclear reactors for the
            generation of electricity.
          </li>
          <li>
            <strong>Nuclear weapons:</strong> plutonium is also used in the
            production of atomic bombs.
          </li>
          <li>
            <strong>Medical applications:</strong> some actinoids have
            applications in medicine. For example, thorium has been used in the
            treatment of cancer.
          </li>
          <li>
            <strong>Other uses:</strong> thorium is also used in incandescent
            gas mantles.
          </li>
        </ul>
      </Section>
    </div>
  );
}
