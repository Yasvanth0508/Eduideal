import React from "react";
import { Section, M, Formula } from "./topic-ui";

function AtomicRadiiGraph() {
  // Approximate metallic/atomic radii (in 10^-11 m / scale 12 to 19, matching NCERT)
  const xStart = 64;
  const xStep = 50;
  // Scale 12 to 19 -> y = 210 down to 20 (190 / 7)
  const toY = (val: number) => 210 - ((val - 12) / 7) * 190;

  const s3d = [16.4, 14.7, 13.5, 12.9, 13.7, 12.6, 12.5, 12.5, 12.8, 13.7]; // Sc..Zn
  const s4d = [18.2, 16.0, 14.7, 14.0, 13.5, 13.4, 13.4, 13.7, 14.4, 15.2]; // Y..Cd
  const s5d = [18.8, 15.9, 14.7, 14.1, 13.8, 13.5, 13.6, 13.9, 14.4, 15.5]; // La, Hf..Hg

  const pts = (arr: number[]) =>
    arr.map((v, i) => `${xStart + i * xStep},${toY(v)}`).join(" ");

  const xLabels = [
    ["Sc", "Y", "La"],
    ["Ti", "Zr", "Hf"],
    ["V", "Nb", "Ta"],
    ["Cr", "Mo", "W"],
    ["Mn", "Tc", "Re"],
    ["Fe", "Ru", "Os"],
    ["Co", "Rh", "Ir"],
    ["Ni", "Pd", "Pt"],
    ["Cu", "Ag", "Au"],
    ["Zn", "Cd", "Hg"],
  ];

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Trends in atomic radii of transition elements
      </p>
      <svg
        viewBox="0 0 560 255"
        className="w-full max-w-[560px]"
        role="img"
        aria-label="Trends in atomic radii of transition elements"
      >
        {[12, 13, 14, 15, 16, 17, 18, 19].map((tick) => (
          <g key={tick}>
            <line
              x1="50"
              y1={toY(tick)}
              x2="530"
              y2={toY(tick)}
              stroke="#e5e7eb"
              strokeDasharray={tick === 12 ? undefined : "3 3"}
            />
            <text
              x="42"
              y={toY(tick) + 4}
              textAnchor="end"
              fontSize="10.5"
              fill="#525252"
            >
              {tick}
            </text>
          </g>
        ))}

        {/* Axes */}
        <line x1="50" y1="15" x2="50" y2="210" stroke="#404040" strokeWidth="1.2" />
        <line x1="50" y1="210" x2="530" y2="210" stroke="#404040" strokeWidth="1.2" />

        {/* Y-axis label */}
        <text
          x="15"
          y="115"
          textAnchor="middle"
          fontSize="11"
          fill="#404040"
          transform="rotate(-90 15 115)"
        >
          Radius
        </text>

        {/* X-axis label */}
        <text x="290" y="248" textAnchor="middle" fontSize="11" fill="#404040">
          Atomic number
        </text>

        {/* Curves */}
        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
          points={pts(s3d)}
        />
        <polyline
          fill="none"
          stroke="#16a34a"
          strokeWidth="2"
          points={pts(s4d)}
        />
        <polyline
          fill="none"
          stroke="#C0222E"
          strokeWidth="2"
          points={pts(s5d)}
        />

        {xLabels.map((grp, i) => {
          const x = xStart + i * xStep;
          return (
            <g key={i}>
              <circle cx={x} cy={toY(s3d[i])} r="3" fill="#2563eb" />
              <circle cx={x} cy={toY(s4d[i])} r="3" fill="#16a34a" />
              <circle cx={x} cy={toY(s5d[i])} r="3" fill="#C0222E" />
              <text
                x={x}
                y="224"
                textAnchor="middle"
                fontSize="8.5"
                fill="#525252"
              >
                {grp.join("/")}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(425, 22)">
          <line x1="0" y1="0" x2="16" y2="0" stroke="#2563eb" strokeWidth="2" />
          <text x="22" y="4" fontSize="10.5" fill="#404040">3d series</text>
          <line x1="0" y1="16" x2="16" y2="16" stroke="#16a34a" strokeWidth="2" />
          <text x="22" y="20" fontSize="10.5" fill="#404040">4d series</text>
          <line x1="0" y1="32" x2="16" y2="32" stroke="#C0222E" strokeWidth="2" />
          <text x="22" y="36" fontSize="10.5" fill="#404040">5d series</text>
        </g>
      </svg>
    </div>
  );
}

export default function AtomicAndIonicRadiiScreeningAndOxidationStatesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={3} n={1} title="Atomic and ionic radius">
        <AtomicRadiiGraph />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In a series:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Initially the atomic radius decreases (
                <M tex="\mathrm{Sc} \to \mathrm{Mn}" />).
              </li>
              <li>
                In the middle, the atomic radius does not decrease
                significantly (<M tex="\mathrm{Fe\text{–}Co\text{–}Ni}" />);
                only a very small change is observed.
              </li>
              <li>
                In the last part, the atomic radius increases with increase in
                atomic number (<M tex="\mathrm{Cu} \to \mathrm{Zn}" />).
              </li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={3} n={2} title="Reasons for the trend">
        <p className="font-semibold text-neutral-900">
          (i) Effective nuclear charge (<M tex="Z_{\text{eff}}" />)
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The net attractive force available with the nucleus to attract the
            valence shell electrons.
          </li>
        </ul>
        <Formula
          expression={String.raw`Z_{\text{eff}} = Z - \sigma`}
          formulaSlug="effective-nuclear-charge"
        />

        <p className="pt-2 font-semibold text-neutral-900">
          (ii) Screening effect (<M tex="\sigma" />)
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Repulsion by inner shell electrons (electrons from the same shell
            also) on the electrons of the valence shell.
          </li>
          <li>
            Initially the atomic radius decreases, because with each increase in
            atomic number one proton is added to the nucleus.{" "}
            <M tex="Z_{\text{eff}}" /> increases, and the one electron added is
            in the <M tex="(n-1)d" /> orbital, where the screening effect is not
            strong.
          </li>
          <li>
            In the middle, the atomic radius becomes almost constant. In the{" "}
            <M tex="(n-1)d" /> orbital, the increase in electrons causes
            interelectronic repulsion between <M tex="d" />-orbital electrons,
            hence the screening effect increases. Here{" "}
            <M tex="Z_{\text{eff}}" /> is counterbalanced by the screening
            effect.
          </li>
          <li>
            At the end, the atomic radius increases because of the fully filled{" "}
            <M tex="(n-1)d" /> orbital. Interelectronic repulsion is maximum, so
            the screening effect is maximum and overcomes{" "}
            <M tex="Z_{\text{eff}}" />.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={3} title="Radius within a group">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ Atomic radius within a group increases from <M tex="3d" /> to{" "}
            <M tex="4d" /> series. From <M tex="4d" /> to <M tex="5d" /> series
            it becomes almost similar.
          </li>
          <li>
            <strong>Reason:</strong> for <M tex="n = 6" />, the configuration
            goes <M tex="6s^2 \to 4f^{1\text{--}14} \to 5d^{1\text{--}10}" />.
            In the <M tex="5d" /> series, the intervening <M tex="4f" /> orbital
            is filled before <M tex="5d" />. Because <M tex="(n-2)f" /> and{" "}
            <M tex="(n-1)d" /> orbitals are at the periphery of the atom and have
            a distorted shape, they are not strongly influenced by the nucleus.
            Electrons of these shells show very little screening effect on{" "}
            <M tex="ns" /> orbitals.
          </li>
          <li>
            With increase in atomic number, protons also increase in the
            nucleus, so <M tex="Z_{\text{eff}}" /> increases. This is not
            counterbalanced by the screening effect, and the atomic radius
            decreases on going from <M tex="4d \to 5d" /> series. This effect
            is called <strong>lanthanoid contraction</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={4} title="Ionic radius">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ionic radius decreases with increase in charge/oxidation state of
            the metal.
          </li>
        </ul>
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm">
          <div className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-center">
            <div className="font-semibold text-neutral-900">
              <M tex="{}_{26}\mathrm{M}^{2+}" />
            </div>
            <div className="text-xs text-neutral-600">
              <M tex="26\,p^+" /> and <M tex="24\,e^-" />
            </div>
          </div>
          <div className="flex flex-col items-center text-xs font-medium text-[#C0222E]">
            <span>
              <M tex="Z_{\text{eff}}" /> constant, S.E &darr;&darr;
            </span>
            <span className="text-base leading-none">&rarr;</span>
          </div>
          <div className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-center">
            <div className="font-semibold text-neutral-900">
              <M tex="{}_{26}\mathrm{M}^{3+}" />
            </div>
            <div className="text-xs text-neutral-600">
              <M tex="26\,p^+" /> and <M tex="23\,e^-" />
            </div>
          </div>
        </div>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Compared with atomic radius, the ionic radius is smaller.</li>
        </ul>
      </Section>

      <Section topic={3} n={5} title="Oxidation state">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Oxidation state:</strong> the charge present on an atom when
            all the attached atoms are removed from it.
          </li>
          <li>
            In general, all d-block elements show oxidation states because of
            the <M tex="ns" />-orbital electrons and the <M tex="(n-1)d" />
            -orbital electrons, since the energy gap is very low.
          </li>
          <li>
            Generally, <M tex="ns^2" /> electrons are in the{" "}
            <M tex="+2" /> oxidation state (the common oxidation state).
            Exception: <M tex="\mathrm{Sc}^{3+}" />.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={6} title="Fajan's rule">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Lower O.S. &rarr; more ionic compound. Higher O.S. &rarr; less
            ionic, more covalent.
          </li>
          <li>
            As O.N. rises to <M tex="+3, +4, +5, +6, +7" />,{" "}
            <M tex="(n-1)d" />-orbital electrons start participating in bonding.
            But <M tex="(n-1)d" /> electrons are more stable and closer to the
            nucleus, so they are difficult to donate; they are shared instead,
            and a covalent bond is formed.
          </li>
          <li>
            Examples: <M tex="\mathrm{KMnO_4}" /> (<M tex="\mathrm{Mn}\ +7" />)
            and <M tex="\mathrm{K_2Cr_2O_7}" /> (<M tex="\mathrm{Cr}\ +6" />)
            are covalent compounds. <M tex="\mathrm{MnCl_2}" /> (
            <M tex="\mathrm{Mn}\ +2" />) is an ionic compound.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={7} title="Oxidation state patterns">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ <M tex="\mathrm{Sc}" /> shows only <M tex="+3" /> oxidation state.
            As we move to the middle of the series, the O.S. increases and then
            decreases as we go towards the end of the series.{" "}
            <M tex="\mathrm{Zn}" /> shows only <M tex="+2" />.
          </li>
          <li>
            <strong>Reason:</strong> as we move towards the middle of the
            series, the number of unpaired electrons increases; later it
            decreases towards the end of the series.
          </li>
          <li>
            ★ <M tex="\mathrm{Sc}^{3+}" /> has argon gas configuration, so
            rather than releasing <M tex="2e^-" /> from <M tex="4s^2" />, it
            donates <M tex="3e^-" />: 2 from <M tex="4s" /> and 1 from{" "}
            <M tex="3d" />.
          </li>
          <li>
            ★ Elements with the maximum number of unpaired electrons have the
            maximum number of oxidation states:{" "}
            <M tex="\mathrm{Mn} = +7" />, <M tex="\mathrm{Os} = +8" />.
          </li>
          <li>
            Up to <M tex="\mathrm{Mn}" />, the maximum oxidation state a element
            shows is the sum of its <M tex="s" />- and <M tex="d" />-orbital
            electrons.
          </li>
          <li>
            Transition elements arise from incomplete filling of the{" "}
            <M tex="d" />-orbital, so their oxidation states differ from each
            other by unity.
          </li>
        </ul>
      </Section>
    </div>
  );
}
