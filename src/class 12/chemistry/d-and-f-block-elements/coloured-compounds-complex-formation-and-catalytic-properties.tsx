import React from "react";
import { Section, M, Formula } from "./topic-ui";

function CrystalFieldSplittingDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        d-orbital splitting
      </p>
      <svg
        viewBox="0 0 520 210"
        className="w-full max-w-[520px]"
        role="img"
        aria-label="d-orbital crystal field splitting into t2g and eg levels"
      >
        {/* Energy axis */}
        <line x1="36" y1="190" x2="36" y2="20" stroke="#404040" strokeWidth="1.2" />
        <polygon points="36,14 32,23 40,23" fill="#404040" />
        <text
          x="16"
          y="105"
          textAnchor="middle"
          fontSize="11"
          fill="#404040"
          transform="rotate(-90 16 105)"
        >
          Energy
        </text>

        {/* Left: 5 degenerate d-orbitals */}
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={68 + i * 24}
              y="92"
              width="20"
              height="20"
              fill="#f5f5f5"
              stroke="#404040"
              strokeWidth="1.3"
            />
          ))}
          <text
            x="128"
            y="132"
            textAnchor="middle"
            fontSize="11"
            fill="#404040"
          >
            Degenerate d-orbitals
          </text>
          <text
            x="104"
            y="84"
            textAnchor="middle"
            fontSize="10"
            fill="#525252"
          >
            t₂g (3)
          </text>
          <text
            x="164"
            y="84"
            textAnchor="middle"
            fontSize="10"
            fill="#525252"
          >
            e_g (2)
          </text>
        </g>

        {/* Splitting dashed lines */}
        <line
          x1="192"
          y1="102"
          x2="310"
          y2="46"
          stroke="#a3a3a3"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <line
          x1="192"
          y1="102"
          x2="310"
          y2="158"
          stroke="#a3a3a3"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Right top: eg (2 orbitals) */}
        <g>
          {[0, 1].map((i) => (
            <rect
              key={i}
              x={318 + i * 26}
              y="36"
              width="22"
              height="20"
              fill="#fef2f2"
              stroke="#C0222E"
              strokeWidth="1.4"
            />
          ))}
          <text x="374" y="50" fontSize="12" fontWeight="600" fill="#C0222E">
            e_g (higher energy)
          </text>
        </g>

        {/* Right bottom: t2g (3 orbitals) */}
        <g>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={318 + i * 26}
              y="148"
              width="22"
              height="20"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="1.4"
            />
          ))}
          <text x="400" y="162" fontSize="12" fontWeight="600" fill="#2563eb">
            t₂g (lower energy)
          </text>
        </g>

        {/* Energy gap arrow */}
        <line x1="292" y1="50" x2="292" y2="154" stroke="#404040" strokeWidth="1.2" />
        <polygon points="292,46 288,54 296,54" fill="#404040" />
        <polygon points="292,158 288,150 296,150" fill="#404040" />
        <text x="284" y="106" textAnchor="end" fontSize="10.5" fill="#404040">
          Energy gap (Δ)
        </text>
      </svg>
    </div>
  );
}

export default function ColouredCompoundsComplexFormationAndCatalyticPropertiesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section
        topic={7}
        n={1}
        title="Formation of coloured compounds and ions"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Ligands are lone-pair donors.</li>
          <li>
            d-block elements all have vacant <M tex="d" />-orbitals.
          </li>
          <li>
            Example: <M tex="{}_{24}\mathrm{Cr}" /> has{" "}
            <M tex="3d^5\,4s^1" /> with empty <M tex="4p" /> and{" "}
            <M tex="4d" /> orbitals. Because they have vacant orbitals, they are
            good lone-pair acceptors, and coordination compounds form.
          </li>
          <li>
            Depending on the ligand and the energy absorbed, a d-block element
            shows the colour of the corresponding transition, and electrons jump
            from the lower level to the higher level, showing the complementary
            colour.
          </li>
        </ul>
      </Section>

      <Section topic={7} n={2} title="Crystal field splitting">
        <CrystalFieldSplittingDiagram />
      </Section>

      <Section topic={7} n={3} title="Colourless elements">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Elements that do not have unpaired electrons are colourless.
          </li>
        </ul>
      </Section>

      <Section topic={7} n={4} title="Formation of complex compounds">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Unique property:</strong> such complex compounds are not
            shown by <M tex="s" />- or <M tex="p" />-block elements.
          </li>
          <li>
            <strong>Reasons:</strong>
            <ol className="mt-1 list-decimal space-y-1 pl-5">
              <li>Smaller size of metal ions.</li>
              <li>High charge density (charge/size &uarr;).</li>
              <li>
                Vacant <M tex="d" />-orbitals.
              </li>
            </ol>
          </li>
          <li>
            Complex compounds are those in which metal ions bind a number of
            anions or neutral molecules, giving complex species with
            characteristic properties.
          </li>
        </ul>
      </Section>

      <Section topic={7} n={5} title="Catalytic properties">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Transition metals are widely used as catalysts at industrial level.
          </li>
          <li>
            Theories that explain the catalytic behaviour of these metals are:
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          (i) Variable oxidation state
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            They have the capacity to absorb or emit a variable range of
            energies. Hence they can provide the activation energy required for
            a reaction.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          (ii) Intermediate compound formation
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Example (contact process, catalyst <M tex="\mathrm{V_2O_5}" />{" "}
            above the arrow):
          </li>
        </ul>
        <Formula
          expression={String.raw`\begin{aligned}
\text{Intermediate step 1:}\quad & 2\mathrm{SO_2} + 2\mathrm{V_2O_5} \to 2\mathrm{SO_3} + 2\mathrm{V_2O_4} \quad (1) \\
\text{Intermediate step 2:}\quad & 2\mathrm{V_2O_4} + \mathrm{O_2} \to 2\mathrm{V_2O_5} \quad (2) \\
\text{Overall:}\quad & 2\mathrm{SO_2} + \mathrm{O_2} \xrightarrow{\mathrm{V_2O_5}} 2\mathrm{SO_3} \quad (\mathrm{V_2O_5}\text{ as catalyst})
\end{aligned}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The catalyst forms an intermediate compound with the reactant, which
            then degenerates into the product, and the catalyst is released as
            such.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          (iii) Adsorption theory
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Adsorption is an exothermic process.</li>
          <li>
            Because of the large surface area and free valencies on the surface,
            a maximum number of electrons get adsorbed on the surface of the
            catalyst. This process is exothermic, so the energy released is used
            by the reactant to form product, and the product later leaves the
            surface of the catalyst.
          </li>
        </ul>
      </Section>
    </div>
  );
}
