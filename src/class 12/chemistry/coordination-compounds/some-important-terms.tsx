import React from "react";
import { Section, M, Formula } from "./topic-ui";

function CoordinationPolyhedraDiagram() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {/* Tetrahedral */}
      <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-3">
        <svg viewBox="0 0 150 130" className="h-28 w-32" aria-label="Tetrahedral geometry">
          {/* Dashed tetrahedron edges */}
          <polygon
            points="75,20 28,96 122,96"
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* M-L bonds */}
          <line x1="75" y1="68" x2="75" y2="20" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="68" x2="28" y2="96" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="68" x2="122" y2="96" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="68" x2="94" y2="108" stroke="#404040" strokeWidth="1.6" />
          {/* Metal */}
          <circle cx="75" cy="68" r="11" fill="#C0222E" />
          <text x="75" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            M
          </text>
          {/* Ligands */}
          {[
            [75, 20],
            [28, 96],
            [122, 96],
            [94, 108],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" fill="#2563eb" />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                L
              </text>
            </g>
          ))}
        </svg>
        <span className="mt-1 text-xs font-semibold text-neutral-800">
          Tetrahedral
        </span>
      </div>

      {/* Square planar */}
      <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-3">
        <svg viewBox="0 0 150 130" className="h-28 w-32" aria-label="Square planar geometry">
          {/* Square outline */}
          <polygon
            points="35,28 115,28 115,102 35,102"
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* M-L bonds */}
          <line x1="75" y1="65" x2="35" y2="28" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="115" y2="28" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="115" y2="102" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="35" y2="102" stroke="#404040" strokeWidth="1.6" />
          {/* Metal */}
          <circle cx="75" cy="65" r="11" fill="#C0222E" />
          <text x="75" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            M
          </text>
          {/* Ligands */}
          {[
            [35, 28],
            [115, 28],
            [115, 102],
            [35, 102],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" fill="#2563eb" />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                L
              </text>
            </g>
          ))}
        </svg>
        <span className="mt-1 text-xs font-semibold text-neutral-800">
          Square planar
        </span>
      </div>

      {/* Octahedral */}
      <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-3">
        <svg viewBox="0 0 150 130" className="h-28 w-32" aria-label="Octahedral geometry">
          {/* Equatorial square */}
          <polygon
            points="44,44 122,44 106,86 28,86"
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {/* M-L bonds */}
          <line x1="75" y1="65" x2="75" y2="16" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="75" y2="114" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="44" y2="44" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="122" y2="44" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="106" y2="86" stroke="#404040" strokeWidth="1.6" />
          <line x1="75" y1="65" x2="28" y2="86" stroke="#404040" strokeWidth="1.6" />
          {/* Metal */}
          <circle cx="75" cy="65" r="11" fill="#C0222E" />
          <text x="75" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            M
          </text>
          {/* Ligands */}
          {[
            [75, 16],
            [75, 114],
            [44, 44],
            [122, 44],
            [106, 86],
            [28, 86],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="8.5" fill="#2563eb" />
              <text x={x} y={y + 3.2} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
                L
              </text>
            </g>
          ))}
        </svg>
        <span className="mt-1 text-xs font-semibold text-neutral-800">
          Octahedral
        </span>
      </div>
    </div>
  );
}

function ComplexLabelsDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 460 140"
        className="mx-auto w-full max-w-[460px]"
        role="img"
        aria-label="Parts of K4[Fe(CN)6] coordination compound"
      >
        {/* Top label: Coordination entity [Fe(CN)6] */}
        <path d="M 185 38 L 185 30 L 325 30 L 325 38" fill="none" stroke="#C0222E" strokeWidth="1.4" />
        <text x="255" y="20" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#C0222E">
          Coordination entity [Fe(CN)₆]
        </text>

        {/* Main formula */}
        <text x="230" y="76" textAnchor="middle" fontSize="26" fontWeight="700" fill="#171717">
          <tspan fill="#2563eb">K₄</tspan>
          <tspan>[</tspan>
          <tspan fill="#C0222E">Fe</tspan>
          <tspan>(</tspan>
          <tspan fill="#0d9488">CN</tspan>
          <tspan>)</tspan>
          <tspan fill="#d97706" fontSize="18" dy="5">6</tspan>
          <tspan dy="-5">]</tspan>
        </text>

        {/* Counter ion (K4) */}
        <line x1="158" y1="84" x2="110" y2="112" stroke="#2563eb" strokeWidth="1.2" />
        <text x="105" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill="#2563eb">
          Counter ion (K₄)
        </text>

        {/* Central metal atom (Fe) */}
        <line x1="205" y1="84" x2="205" y2="112" stroke="#C0222E" strokeWidth="1.2" />
        <text x="205" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill="#C0222E">
          Central metal atom (Fe)
        </text>

        {/* Ligand (CN) */}
        <line x1="258" y1="84" x2="295" y2="112" stroke="#0d9488" strokeWidth="1.2" />
        <text x="302" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0d9488">
          Ligand (CN)
        </text>

        {/* Coordination number */}
        <line x1="292" y1="84" x2="388" y2="112" stroke="#d97706" strokeWidth="1.2" />
        <text x="392" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill="#d97706">
          Coordination number
        </text>
      </svg>
    </div>
  );
}

export default function SomeImportantTermsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={2} n={1} title="Addition compounds / salts">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When more than one simple salt combines with another in a
            stoichiometric ratio, the salt formed is called an addition salt.
          </li>
          <li>
            Examples:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex="\mathrm{KCl} + \mathrm{MgCl_2} + 6\mathrm{H_2O} \to \mathrm{KCl\cdot MgCl_2\cdot 6H_2O}" />{" "}
                (carnallite)
              </li>
              <li>
                <M tex="\mathrm{FeSO_4\cdot (NH_4)_2SO_4\cdot 6H_2O}" />{" "}
                (Mohr&apos;s salt)
              </li>
              <li>
                <M tex="\mathrm{K_2SO_4\cdot Fe_2(SO_4)_3\cdot 24H_2O}" />{" "}
                (ferric alum)
              </li>
            </ul>
          </li>
          <li>Addition compounds are of two types:</li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(i) Double salt</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Loses its identity in aqueous form.</li>
          <li>Solid state is stable.</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{KCl\cdot MgCl_2\cdot 6H_2O} \xrightarrow{aq} \mathrm{K^+}(aq) + \mathrm{Mg^{2+}}(aq) + 3\mathrm{Cl^-}(aq) + 6\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Mohr&apos;s salt:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{FeSO_4(NH_4)_2SO_4\cdot 6H_2O} \to \mathrm{Fe^{2+}} + \mathrm{SO_4^{2-}} + \mathrm{NH_4^+},\ \mathrm{SO_4^{2-}},\ 6\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Double salts exist in the solid state.</li>
          <li>Potash alum:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{KAl(SO_4)_2\cdot 12H_2O} \to \mathrm{K^+},\ \mathrm{Al^{3+}},\ 2\mathrm{SO_4^{2-}},\ 12\mathrm{H_2O}`}
        />

        <p className="pt-2 font-semibold text-neutral-900">
          (ii) Coordination salt (complex)
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Retains its identity.</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{Fe(CN)_2} + 4\mathrm{KCN} \to \mathrm{K_4[Fe(CN)_6]}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>In aqueous solution:</li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{K_4[Fe(CN)_6]} \to 4\mathrm{K^+} + [\mathrm{Fe(CN)_6}]^{4-}`}
        />
      </Section>

      <Section topic={2} n={2} title="Central metal atom / ion">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The atom or ion of metal which is present at the centre of the
            compound, accepts a lone pair of electrons from the ligand, and
            forms a coordination bond with it.
          </li>
          <li>
            ★ The central metal atom accepts a lone pair of electrons, and hence
            acts as a <strong>Lewis acid</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={3} title="Ligands">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ligands are atoms, groups of atoms, or ions that donate their lone
            pair of electrons to the central metal atom to form a coordination
            bond with it.
          </li>
          <li>
            ★ Ligands are lone-pair donors, and hence are{" "}
            <strong>Lewis bases</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={4} title="Coordination polyhedron">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ Ligands surround the metal (CMI) in a specific form, and the
            compound gains a specific shape.
          </li>
          <li>
            When ligands surround the central metal atom, they take up a
            particular shape called a coordination polyhedron.
          </li>
        </ul>
        <CoordinationPolyhedraDiagram />
      </Section>

      <Section
        topic={2}
        n={5}
        title="Coordination entity and coordination sphere"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The coordination entity comprises the central metal atom/ion and the
            ligands, and is represented inside a square bracket. It is also known
            as the coordination sphere.
          </li>
          <li>
            Example: in <M tex="\mathrm{K_4[Fe(CN)_6]}" />,{" "}
            <M tex="\mathrm{[Fe(CN)_6]}" /> is the coordination sphere
            (non-ionisable).
          </li>
        </ul>
      </Section>

      <Section topic={2} n={6} title="Counter ion">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            A counter ion is placed outside the coordination sphere and is
            ionisable.
          </li>
          <li>
            Example: The <M tex="\mathrm{Cl^-}" /> ions are counter ions.
          </li>
        </ul>
        <Formula
          expression={String.raw`[\mathrm{Co(NH_3)_6}]\mathrm{Cl_3} \to [\mathrm{Co(NH_3)_6}]^{3+} + 3\mathrm{Cl^-}\ \text{(anion)}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Example: The <M tex="\mathrm{K^+}" /> ions are counter ions.
          </li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{K_4[Fe(CN)_6]} \to 4\mathrm{K^+}\ \text{(cation)} + [\mathrm{Fe(CN)_6}]^{4-}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Note: a counter ion can be an anion or a cation.</li>
        </ul>
      </Section>

      <Section topic={2} n={7} title="Coordination number">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The number of bonds formed between the ligands and the central metal
            atom.
          </li>
          <li>
            Example: <M tex="[\mathrm{Fe(C_2O_4)_3}]^{3-}" /> has three
            bidentate oxalate ligands, so <M tex="\mathrm{CN} = 6" />.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={8} title="Oxidation number">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The charge present on the central metal atom when all the attached
            ligands and counter ions are removed.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={9} title="Worked oxidation number examples">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{K_4[Fe(CN)_6]}" /> (with <M tex="+2" /> on{" "}
            <M tex="\mathrm{Fe}" />):
          </li>
        </ul>
        <Formula
          expression={String.raw`4(1) + x + 6(-1) = 0 \to 4 + x - 6 = 0 \to x = +2`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="[\mathrm{Co(NH_3)_6}]\mathrm{Cl_3}" />:
          </li>
        </ul>
        <Formula
          expression={String.raw`x + 6(0) + 3(-1) = 0 \to x + (-3) = 0 \to x = +3`}
        />
        <ComplexLabelsDiagram />
      </Section>

      <Section topic={2} n={10} title="Homoleptic and heteroleptic complexes">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Homoleptic:</strong> same type of ligands. Example:{" "}
            <M tex="\mathrm{K_4[Fe(CN)_6]}" />.
          </li>
          <li>
            <strong>Heteroleptic:</strong> different types of ligands. Example:{" "}
            <M tex="[\mathrm{Co(NH_3)_4Cl_2}]\mathrm{Cl}" />.
          </li>
        </ul>
      </Section>
    </div>
  );
}
