import React from "react";
import { Section, M, Formula } from "./topic-ui";

function InterstitialDiagram() {
  const cols = [0, 1, 2, 3];
  const rows = [0, 1, 2];
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Packed arrangement of metal atoms with interstitial voids
      </p>
      <svg
        viewBox="0 0 420 175"
        className="w-full max-w-[420px]"
        role="img"
        aria-label="Packed arrangement of metal atoms with interstitial spaces"
      >
        {/* Metal atoms */}
        {rows.map((r) =>
          cols.map((c) => (
            <circle
              key={`${r}-${c}`}
              cx={60 + c * 52}
              cy={38 + r * 52}
              r="22"
              fill="#f5f5f5"
              stroke="#525252"
              strokeWidth="1.5"
            />
          ))
        )}

        {/* Small interstitial atoms in voids */}
        <circle cx={86} cy={64} r="6.5" fill="#C0222E" />
        <circle cx={190} cy={64} r="6.5" fill="#C0222E" />
        <circle cx={138} cy={116} r="6.5" fill="#C0222E" />

        {/* Labels */}
        <line x1="216" y1="38" x2="270" y2="38" stroke="#525252" strokeWidth="1.1" />
        <text x="276" y="42" fontSize="11.5" fill="#262626">
          Metal atoms
        </text>

        <line x1="196" y1="64" x2="270" y2="74" stroke="#C0222E" strokeWidth="1.1" />
        <text x="276" y="78" fontSize="11.5" fontWeight="600" fill="#C0222E">
          Void (interstitial space)
        </text>
        <text x="276" y="94" fontSize="10.5" fill="#525252">
          Occupied by H, N, C, B
        </text>
      </svg>
    </div>
  );
}

export default function InterstitialCompoundsAlloysOxidesAndOxoanionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section
        topic={8}
        n={1}
        title="Use of transition metals as industrial catalysts"
      >
        <p className="font-semibold text-neutral-900">(a) Haber&apos;s process:</p>
        <Formula
          expression={String.raw`\mathrm{N_2} + 3\mathrm{H_2} \xrightarrow[\mathrm{Mo}]{\mathrm{Fe}} 2\mathrm{NH_3}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{Fe}" /> is the catalyst; <M tex="\mathrm{Mo}" /> is
            the promoter.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(b) Ostwald process:</p>
        <Formula
          expression={String.raw`\begin{aligned}
4\mathrm{NH_3} + 5\mathrm{O_2} &\xrightarrow{\mathrm{Pt}} 4\mathrm{NO} + 6\mathrm{H_2O} \\
4\mathrm{NO} + 2\mathrm{O_2} &\to 4\mathrm{NO_2} \\
4\mathrm{NO_2} + \mathrm{H_2O} + \mathrm{O_2} &\to 4\mathrm{HNO_3}
\end{aligned}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{Pt}" /> is the catalyst (platinised asbestos).
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(c) Contact process:</p>
        <Formula
          expression={String.raw`\begin{aligned}
2\mathrm{SO_2} + \mathrm{O_2} &\xrightarrow{\mathrm{V_2O_5}} 2\mathrm{SO_3} \\
\mathrm{SO_3} + \mathrm{H_2SO_4} &\to \mathrm{H_2S_2O_7} \\
\mathrm{H_2S_2O_7} + \mathrm{H_2O} &\to 2\mathrm{H_2SO_4}
\end{aligned}`}
        />
      </Section>

      <Section topic={8} n={2} title="Formation of interstitial compounds">
        <InterstitialDiagram />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Small elements such as <M tex="\mathrm{H, N, C, B}" /> are trapped
            in the voids (interstitial spaces) of metal atoms.
          </li>
          <li>
            When smaller-sized elements like <M tex="\mathrm{H, N, B, C}" />{" "}
            are trapped inside the voids of metal atoms, such compounds are
            called interstitial compounds.
          </li>
          <li>
            Properties:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Neither ionic nor covalent.</li>
              <li>
                Non-stoichiometric in nature. Examples:{" "}
                <M tex="\mathrm{TiH_{1.7}}" />,{" "}
                <M tex="\mathrm{Fe_{0.95}O}" />.
              </li>
              <li>High melting point, higher than that of the pure metal.</li>
              <li>Very hard.</li>
              <li>They retain metallic conductivity.</li>
              <li>They are chemically inert.</li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={8} n={3} title="Alloy formation">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>An alloy is a blend of metals.</li>
          <li>These are homogeneous solid solutions.</li>
          <li>
            ★ Alloys are formed by atoms with metallic radii that are within 15%
            of each other.
          </li>
          <li>Alloys are hard and have a high melting point.</li>
          <li>
            Alloys of non-transition metals: brass (<M tex="\mathrm{Cu + Zn}" />)
            and bronze (<M tex="\mathrm{Cu + Sn}" />).
          </li>
        </ul>
      </Section>

      <Section
        topic={8}
        n={4}
        title="Oxides and oxoanions of transition elements"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            3d metals form oxides with <M tex="\mathrm{O_2}" /> at high
            temperature. Their oxidation states vary from <M tex="+1" /> to{" "}
            <M tex="+7" />.
          </li>
          <li>
            Examples: <M tex="\mathrm{CuO}" /> and{" "}
            <M tex="\mathrm{Mn_2O_7}" /> (<M tex="\mathrm{Mn}\ +7" />).
          </li>
          <li>
            Oxides of 3d metals are ionic in nature, but as the oxidation number
            increases the ionic nature decreases.
          </li>
          <li>
            Series:{" "}
            <M tex="\mathrm{MnO}\ (+2) > \mathrm{Mn_3O_4}\ (+8/3) > \mathrm{Mn_2O_3}\ (+3) > \mathrm{MnO_2}\ (+4) > \mathrm{Mn_2O_7}\ (+7)" />
            .
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Basic at the left end (low O.S.), amphoteric in the middle,
                acidic at the right end (high O.S.).
              </li>
              <li>
                O.N. &uarr;; ionic character &darr;; covalent &uarr;.
              </li>
            </ul>
          </li>
          <li>Generally, metal oxides are basic in nature.</li>
          <li>Non-metal oxides are acidic:</li>
        </ul>
        <Formula
          expression={String.raw`\begin{aligned}
\mathrm{SO_2} + \mathrm{H_2O} &\to \mathrm{H_2SO_3} \\
\mathrm{SO_3} + \mathrm{H_2O} &\to \mathrm{H_2SO_4} \\
\mathrm{CO_2} + \mathrm{H_2O} &\to \mathrm{H_2CO_3}
\end{aligned}`}
        />
        <Formula
          expression={String.raw`\mathrm{Na_2O} + \mathrm{H_2O} \to 2\mathrm{NaOH}\ \text{(basic)}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The general rule (metal oxides basic) is not directly applicable to
            transition elements.
          </li>
          <li>
            ★ As the oxidation number increases, the nature of the oxide changes
            from basic to amphoteric to acidic:{" "}
            <strong>BASIC &rarr; AMPHOTERIC &rarr; ACIDIC.</strong>
          </li>
        </ul>
      </Section>

      <Section topic={8} n={5} title="Oxide examples by oxidation state">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Vanadium:</strong> <M tex="\mathrm{V_2O_3}\ (+3)" /> basic;{" "}
            <M tex="\mathrm{V_2O_4}\ (+4)" /> amphoteric;{" "}
            <M tex="\mathrm{V_2O_5}\ (+5)" /> acidic.
          </li>
          <li>
            <strong>Chromium:</strong> <M tex="\mathrm{CrO}\ (+2)" /> basic;{" "}
            <M tex="\mathrm{Cr_2O_3}\ (+3)" /> amphoteric;{" "}
            <M tex="\mathrm{CrO_3}\ (+6)" /> acidic.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={6} title="Solubility and reactivity of oxides">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Oxides are insoluble in water.</li>
          <li>
            Basic or amphoteric oxides are soluble in non-oxidising acids like{" "}
            <M tex="\mathrm{HCl}" />, forming complex salts.
          </li>
          <li>
            Oxides are soluble in acids and bases. They give oxometallic salts
            such as <M tex="\mathrm{KMnO_4}" />,{" "}
            <M tex="\mathrm{K_2Cr_2O_7}" />, <M tex="\mathrm{K_2CrO_4}" />,
            which are coloured.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={7} title="Lists of oxides by nature">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Basic oxides:</strong> <M tex="\mathrm{Sc_2O_3}" />;{" "}
            <M tex="\mathrm{TiO}" />; <M tex="\mathrm{VO}" />;{" "}
            <M tex="\mathrm{MnO}" />; <M tex="\mathrm{FeO}" />;{" "}
            <M tex="\mathrm{CoO}" />; <M tex="\mathrm{Ti_2O}" />;{" "}
            <M tex="\mathrm{V_2O_3}" />; <M tex="\mathrm{Fe_2O_3}" />;{" "}
            <M tex="\mathrm{Fe_3O_4}" />; <M tex="\mathrm{NiO}" />;{" "}
            <M tex="\mathrm{Cu_2O}" />.
          </li>
          <li>
            <strong>Amphoteric oxides:</strong> <M tex="\mathrm{TiO_2}" />;{" "}
            <M tex="\mathrm{VO_3}" />; <M tex="\mathrm{Cr_2O_3}" />;{" "}
            <M tex="\mathrm{CrO_2}" />; <M tex="\mathrm{MnO_3}" />;{" "}
            <M tex="\mathrm{Mn_3O_4}" />; <M tex="\mathrm{MnO_2}" />;{" "}
            <M tex="\mathrm{CuO}" />.
          </li>
          <li>
            <strong>Acidic oxides:</strong> <M tex="\mathrm{V_2O_5}" />;{" "}
            <M tex="\mathrm{CrO_3}" />; <M tex="\mathrm{Mn_2O_7}" />.
          </li>
        </ul>
      </Section>
    </div>
  );
}
