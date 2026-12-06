import React from "react";
import { Section, M, FormulaButton } from "./topic-ui";

function MeltingPointGraph() {
  // Approximate melting points (in 10^3 K) for 3d, 4d, 5d series (groups 4 to 12: Ti..Zn, Zr..Cd, Hf..Hg)
  const labels = [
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

  // Y scale: 0 to 4 (x10^3 K) mapped to y = 210 down to 20 (height 190, 47.5 px per 10^3 K)
  const xStart = 64;
  const xStep = 56;
  const toY = (val: number) => 210 - val * 47.5;

  const s3d = [1.94, 2.18, 2.18, 1.52, 1.81, 1.77, 1.73, 1.36, 0.69];
  const s4d = [2.13, 2.75, 2.9, 2.43, 2.61, 2.24, 1.83, 1.23, 0.59];
  const s5d = [2.51, 3.29, 3.69, 3.46, 3.31, 2.72, 2.04, 1.34, 0.23];

  const pts = (arr: number[]) =>
    arr.map((v, i) => `${xStart + i * xStep},${toY(v)}`).join(" ");

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-neutral-700">
          Trends in melting points of transition elements
        </p>
        <FormulaButton
          formulaSlug="melting-point-trend-explorer"
          label="Formula Studio: Melting-Point Explorer"
        />
      </div>
      <svg
        viewBox="0 0 560 255"
        className="w-full max-w-[560px]"
        role="img"
        aria-label="Trends in melting points of transition elements"
      >
        {/* Grid lines */}
        {[1, 2, 3, 4].map((tick) => (
          <g key={tick}>
            <line
              x1="48"
              y1={toY(tick)}
              x2="530"
              y2={toY(tick)}
              stroke="#e5e7eb"
              strokeDasharray="3 3"
            />
            <text
              x="40"
              y={toY(tick) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#525252"
            >
              {tick}
            </text>
          </g>
        ))}

        {/* Axes */}
        <line x1="48" y1="15" x2="48" y2="210" stroke="#404040" strokeWidth="1.2" />
        <line x1="48" y1="210" x2="530" y2="210" stroke="#404040" strokeWidth="1.2" />

        {/* Y-axis label */}
        <text
          x="14"
          y="115"
          textAnchor="middle"
          fontSize="11"
          fill="#404040"
          transform="rotate(-90 14 115)"
        >
          M.P. / 10³ K
        </text>

        {/* X-axis label */}
        <text x="290" y="246" textAnchor="middle" fontSize="11" fill="#404040">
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

        {/* Points and labels */}
        {labels.map((grp, i) => {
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
                fontSize="9.5"
                fill="#525252"
              >
                {grp.join("/")}
              </text>
            </g>
          );
        })}

        {/* Key peaks / dips callouts */}
        <text x={xStart + 2 * xStep} y={toY(s5d[2]) - 8} textAnchor="middle" fontSize="10" fontWeight="600" fill="#C0222E">
          W (peak)
        </text>
        <text x={xStart + 3 * xStep} y={toY(s3d[3]) + 14} textAnchor="middle" fontSize="9.5" fill="#2563eb">
          Mn
        </text>
        <text x={xStart + 3 * xStep} y={toY(s4d[3]) + 13} textAnchor="middle" fontSize="9.5" fill="#16a34a">
          Tc
        </text>

        {/* Legend */}
        <g transform="translate(415, 22)">
          <line x1="0" y1="0" x2="16" y2="0" stroke="#C0222E" strokeWidth="2" />
          <text x="22" y="4" fontSize="10.5" fill="#404040">5d series</text>
          <line x1="0" y1="16" x2="16" y2="16" stroke="#16a34a" strokeWidth="2" />
          <text x="22" y="20" fontSize="10.5" fill="#404040">4d series</text>
          <line x1="0" y1="32" x2="16" y2="32" stroke="#2563eb" strokeWidth="2" />
          <text x="22" y="36" fontSize="10.5" fill="#404040">3d series</text>
        </g>
      </svg>
    </div>
  );
}

function AtomisationEnthalpyGraph() {
  // Approximate ΔH_a (kJ/mol) across the 10 elements of each series (Sc..Zn, Y..Cd, La..Hg)
  const xStart = 64;
  const xStep = 50;
  // Scale 0 to 900 -> y = 210 down to 20 (190 / 900)
  const toY = (val: number) => 210 - (val / 900) * 190;

  const s1 = [326, 473, 515, 397, 281, 416, 425, 430, 339, 130]; // 3d (series 1)
  const s2 = [422, 609, 726, 658, 677, 643, 556, 378, 285, 112]; // 4d (series 2)
  const s3 = [431, 619, 782, 849, 775, 791, 665, 565, 366, 61]; // 5d (series 3)

  const pts = (arr: number[]) =>
    arr.map((v, i) => `${xStart + i * xStep},${toY(v)}`).join(" ");

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-neutral-700">
          Trends in enthalpies of atomisation of transition elements
        </p>
        <FormulaButton
          formulaSlug="atomisation-enthalpy-explorer"
          label="Formula Studio: Atomisation Enthalpy Explorer"
        />
      </div>
      <svg
        viewBox="0 0 560 250"
        className="w-full max-w-[560px]"
        role="img"
        aria-label="Trends in enthalpies of atomisation of transition elements"
      >
        {[0, 300, 600, 900].map((tick) => (
          <g key={tick}>
            <line
              x1="54"
              y1={toY(tick)}
              x2="530"
              y2={toY(tick)}
              stroke="#e5e7eb"
              strokeDasharray={tick === 0 ? undefined : "3 3"}
            />
            <text
              x="46"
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
        <line x1="54" y1="15" x2="54" y2="210" stroke="#404040" strokeWidth="1.2" />
        <line x1="54" y1="210" x2="530" y2="210" stroke="#404040" strokeWidth="1.2" />

        {/* Y-axis label */}
        <text
          x="15"
          y="115"
          textAnchor="middle"
          fontSize="11"
          fill="#404040"
          transform="rotate(-90 15 115)"
        >
          ΔH / kJ mol⁻¹
        </text>

        {/* X-axis label */}
        <text x="292" y="238" textAnchor="middle" fontSize="11" fill="#404040">
          Atomic number
        </text>

        {/* Curves */}
        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
          points={pts(s1)}
        />
        <polyline
          fill="none"
          stroke="#16a34a"
          strokeWidth="2"
          points={pts(s2)}
        />
        <polyline
          fill="none"
          stroke="#C0222E"
          strokeWidth="2"
          points={pts(s3)}
        />

        {s1.map((_, i) => {
          const x = xStart + i * xStep;
          return (
            <g key={i}>
              <circle cx={x} cy={toY(s1[i])} r="3" fill="#2563eb" />
              <circle cx={x} cy={toY(s2[i])} r="3" fill="#16a34a" />
              <circle cx={x} cy={toY(s3[i])} r="3" fill="#C0222E" />
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(425, 22)">
          <line x1="0" y1="0" x2="16" y2="0" stroke="#C0222E" strokeWidth="2" />
          <text x="22" y="4" fontSize="10.5" fill="#404040">series 3</text>
          <line x1="0" y1="16" x2="16" y2="16" stroke="#16a34a" strokeWidth="2" />
          <text x="22" y="20" fontSize="10.5" fill="#404040">series 2</text>
          <line x1="0" y1="32" x2="16" y2="32" stroke="#2563eb" strokeWidth="2" />
          <text x="22" y="36" fontSize="10.5" fill="#404040">series 1</text>
        </g>
      </svg>
    </div>
  );
}

export default function PhysicalPropertiesAndPeriodicTrendsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={2} n={1} title="General physical properties of d-block elements">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The <M tex="(n-1)d" /> orbital is more towards the periphery of
            atoms, and hence it affects the surrounding molecules/atoms and is
            affected by them as well. This is the reason d-block elements have
            different and unique properties compared to <M tex="ns" />- and{" "}
            <M tex="np" />-block elements.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={2} title="Metallic property">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            All transition elements display metallic properties such as high
            tensile strength, ductility, malleability, high thermal and
            electrical conductivity, and metallic lustre.
          </li>
          <li>
            Except <M tex="\mathrm{Zn}" />, <M tex="\mathrm{Cd}" />,{" "}
            <M tex="\mathrm{Hg}" /> and <M tex="\mathrm{Mn}" />, they have one
            or more typical metallic structures at normal temperature.
          </li>
          <li>
            d-block elements have loosely packed <M tex="ns" /> electrons, which
            are easily donated. They have very low ionisation enthalpy, and
            hence show metallic nature.
          </li>
          <li>
            The more unpaired electrons in the <M tex="d" />-orbital, the
            stronger the metallic bonding, and hence the harder/stronger the
            metal.
          </li>
          <li>
            <M tex="\mathrm{Zn}" />, <M tex="\mathrm{Cd}" />,{" "}
            <M tex="\mathrm{Hg}" /> and <M tex="\mathrm{Cn}" />: because of the
            unavailability of unpaired electrons, they are soft metals.
          </li>
          <li>
            <M tex="\mathrm{Cr}" />, <M tex="\mathrm{Mo}" />,{" "}
            <M tex="\mathrm{W}" /> have the maximum number of unpaired
            electrons. Hence metallic bonding is strongest and these metals are
            the hardest.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={3} title="Melting and boiling point">
        <MeltingPointGraph />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Up to <M tex="\mathrm{Cr}" />, <M tex="\mathrm{Mo}" />,{" "}
            <M tex="\mathrm{W}" /> (3d, 4d, 5d), the melting point seems to
            increase. <M tex="\mathrm{Mn}" />, <M tex="\mathrm{Tc}" />,{" "}
            <M tex="\mathrm{Re}" /> show a sudden decrease in melting point.
          </li>
          <li>
            Up to the middle of the series, melting point increases; later it
            starts decreasing.
          </li>
          <li>
            <strong>Reason:</strong> up to the middle of the series, the number
            of unpaired electrons increases, so metallic bonding is stronger,
            atomisation energy is higher, and hence the melting point is higher.
            Later, towards the end of the series, the number of unpaired
            electrons starts decreasing; metallic bonding becomes weaker and the
            melting point lower.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{Mn}\ (Z = 25)" />:
            </strong>{" "}
            the <M tex="4s" /> orbital is filled with 2 electrons, and the five{" "}
            <M tex="3d" /> orbitals each have one electron (stable electronic
            configuration). The electrons are more attached towards the nucleus,
            so metallic bonding weakens and melting point decreases.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={4} title="Atomisation enthalpy">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Metallic bonding can also be observed through atomisation enthalpy.
          </li>
        </ul>
        <AtomisationEnthalpyGraph />
      </Section>
    </div>
  );
}
