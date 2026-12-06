import React from "react";
import { Section, M, Formula } from "./topic-ui";

function ElectronSpinDiagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 rounded-lg border border-neutral-200 bg-neutral-50 px-6 py-4">
      {/* Anticlockwise (-1/2) */}
      <div className="flex flex-col items-center gap-1.5">
        <svg viewBox="0 0 90 90" className="h-20 w-20" aria-hidden="true">
          <line
            x1="45"
            y1="8"
            x2="45"
            y2="82"
            stroke="#737373"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <circle cx="45" cy="45" r="16" fill="#ffffff" stroke="#C0222E" strokeWidth="2" />
          <text
            x="45"
            y="49"
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="#C0222E"
          >
            e⁻
          </text>
          {/* Curved arrow anticlockwise */}
          <path
            d="M 22 45 A 23 10 0 0 0 68 45"
            fill="none"
            stroke="#2563eb"
            strokeWidth="1.8"
          />
          <polygon points="68,45 62,40 62,49" fill="#2563eb" />
        </svg>
        <span className="text-xs font-medium text-neutral-700">
          Anticlockwise (<M tex="-\frac{1}{2}" />)
        </span>
      </div>

      {/* Clockwise (+1/2) */}
      <div className="flex flex-col items-center gap-1.5">
        <svg viewBox="0 0 90 90" className="h-20 w-20" aria-hidden="true">
          <line
            x1="45"
            y1="8"
            x2="45"
            y2="82"
            stroke="#737373"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <circle cx="45" cy="45" r="16" fill="#ffffff" stroke="#C0222E" strokeWidth="2" />
          <text
            x="45"
            y="49"
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="#C0222E"
          >
            e⁻
          </text>
          {/* Curved arrow clockwise */}
          <path
            d="M 68 45 A 23 10 0 0 0 22 45"
            fill="none"
            stroke="#16a34a"
            strokeWidth="1.8"
          />
          <polygon points="22,45 28,40 28,49" fill="#16a34a" />
        </svg>
        <span className="text-xs font-medium text-neutral-700">
          Clockwise (<M tex="+\frac{1}{2}" />)
        </span>
      </div>
    </div>
  );
}

export default function MagneticPropertiesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={6} n={1} title="Magnetic property of transition elements">
        <ElectronSpinDiagram />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Electrons spin anticlockwise (<M tex="-\frac{1}{2}" />) or clockwise
            (<M tex="+\frac{1}{2}" />).
          </li>
          <li>An orbital can hold a maximum of 2 electrons.</li>
          <li>
            While rotating on its own axis, every electron behaves like a
            magnet and creates a magnetic field.
          </li>
          <li>
            Because of opposite spins, both electrons in a paired orbital cancel
            each other&apos;s spin magnetic field.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={2} title="Diamagnetic substances">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When electrons are paired in an orbital, they have net magnetic
            moment (<M tex="\mu" />) <M tex="= 0" /> and are called diamagnetic
            substances.
          </li>
          <li>
            <strong>Diamagnetic:</strong> not repelled by a magnetic field.{" "}
            <M tex="\mu = 0" />, no unpaired electrons.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={3} title="Magnetic substances with one electron">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            If there is only one electron in an orbital, there is no other
            electron to cancel its magnetic field. Hence such substances are
            magnetic in nature.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={4} title="Bohr magneton and magnetic moment">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>★ Bohr magneton (BM) and magnetic moment (<M tex="\mu" />):</li>
        </ul>
        <Formula
          expression={String.raw`\mu = \sqrt{n(n+2)}\ \mathrm{BM}`}
          formulaSlug="spin-only-magnetic-moment"
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            where <M tex="n" /> is the number of unpaired electrons.
          </li>
          <li>
            If <M tex="n = 0" />,{" "}
            <M tex="\mu = \sqrt{0(0+2)}\ \mathrm{BM} = 0" />, because it is a
            diamagnetic substance.
          </li>
          <li>
            <M tex="1\ \mathrm{BM} = 9.27 \times 10^{-24}\ \mathrm{A\,m^2}" />.
          </li>
          <li>
            ★ More unpaired electrons &rarr; larger value of <M tex="\mu" />.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={5} title="Paramagnetic substances">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Paramagnetic: attracted by a magnetic field.</li>
          <li>
            <M tex="\mu \neq 0" />; they have unpaired electrons.
          </li>
          <li>
            Examples: <M tex="\mathrm{Fe}^{3+}" />,{" "}
            <M tex="\mathrm{Cu}^{2+}" />, <M tex="\mathrm{Cr}^{3+}" />.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={6} title="Ferromagnetic substances">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Strongly attracted by a magnetic field, and they retain their
            magnetic behaviour even after the magnetic field is removed.
          </li>
          <li>
            Examples: <M tex="\mathrm{Fe}" />, <M tex="\mathrm{Co}" />,{" "}
            <M tex="\mathrm{Ni}" />.
          </li>
        </ul>
      </Section>

      <Section topic={6} n={7} title="Spin-only magnetic moment">
        <Formula
          expression={String.raw`\mu_s = \sqrt{4S(S+1)}`}
          formulaSlug="spin-only-magnetic-moment"
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Where <M tex="S = \frac{1}{2} \times n" />, <M tex="n =" /> number
            of unpaired electrons, and <M tex="S =" /> spin quantum number (
            <M tex="\frac{1}{2}" />).
          </li>
        </ul>
      </Section>
    </div>
  );
}
