import React from "react";
import { Section, M, Formula, Solution, Note, Box, FormulaStudioButton } from "./topic-ui";

function RaoultGraph() {
  return (
    <figure className="rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-medium text-neutral-500">
        Vapour pressure vs mole fraction (ideal binary solution)
      </p>
      <svg
        viewBox="0 0 420 250"
        className="mx-auto h-auto w-full max-w-md text-neutral-800"
        role="img"
        aria-label="Vapour pressure vs mole fraction graph for Raoult's law"
      >
        {/* Plot box */}
        <rect
          x="65"
          y="25"
          width="300"
          height="175"
          fill="#fafafa"
          stroke="#d4d4d4"
          strokeWidth="1.4"
        />

        {/* P_A = P_A° X_A (from (65, 55) to (365, 200)) */}
        <line
          x1="65"
          y1="55"
          x2="365"
          y2="200"
          stroke="#2563eb"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {/* P_B = P_B° X_B (from (65, 200) to (365, 95)) */}
        <line
          x1="65"
          y1="200"
          x2="365"
          y2="95"
          stroke="#059669"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {/* P_T = P_A + P_B (from (65, 55) to (365, 95)) */}
        <line
          x1="65"
          y1="55"
          x2="365"
          y2="95"
          stroke="#C0222E"
          strokeWidth="2.4"
        />

        {/* Endpoint dots */}
        <circle cx="65" cy="55" r="3.5" fill="#C0222E" />
        <circle cx="365" cy="95" r="3.5" fill="#C0222E" />

        {/* Labels */}
        <text x="56" y="59" textAnchor="end" fontSize="12" fontWeight="600" fill="#171717">
          Pₐ°
        </text>
        <text x="374" y="99" textAnchor="start" fontSize="12" fontWeight="600" fill="#171717">
          Pᵦ°
        </text>

        <text x="215" y="64" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#C0222E">
          Pₜ = Pₐ + Pᵦ
        </text>
        <text x="155" y="128" textAnchor="middle" fontSize="11" fill="#2563eb">
          Pₐ = Pₐ° Xₐ
        </text>
        <text x="285" y="148" textAnchor="middle" fontSize="11" fill="#059669">
          Pᵦ = Pᵦ° Xᵦ
        </text>

        {/* Axis titles & edge compositions */}
        <text
          x="22"
          y="115"
          textAnchor="middle"
          fontSize="11.5"
          fill="#525252"
          transform="rotate(-90 22 115)"
        >
          Vapour Pressure
        </text>
        <text x="65" y="218" textAnchor="middle" fontSize="11" fill="#404040">
          Xₐ = 1, Xᵦ = 0
        </text>
        <text x="65" y="233" textAnchor="middle" fontSize="10" fill="#737373">
          (Pure A)
        </text>
        <text x="365" y="218" textAnchor="middle" fontSize="11" fill="#404040">
          Xₐ = 0, Xᵦ = 1
        </text>
        <text x="365" y="233" textAnchor="middle" fontSize="10" fill="#737373">
          (Pure B)
        </text>
        <text x="215" y="238" textAnchor="middle" fontSize="11.5" fill="#525252">
          Mole Fraction (Composition)
        </text>
      </svg>
    </figure>
  );
}

export default function VapourPressureAndRaoultsLawTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 8.1 */}
      <Section topic={8} n={1} title="Vapour pressure">
        <p>
          <strong>Vapour pressure</strong> is the pressure exerted by the vapour
          of a liquid when it is in <strong>dynamic equilibrium</strong> with
          its liquid at a given temperature in a closed container.
        </p>
      </Section>

      {/* 8.2 */}
      <Section topic={8} n={2} title="Factors affecting vapour pressure">
        <div className="space-y-3">
          <Box title="1. Nature of liquid" tone="muted">
            <p className="mb-2 text-neutral-700">
              Weaker the intermolecular forces, greater the amount of vapour
              pressure.
            </p>
            <Formula expression="\text{Vapour pressure} \propto \frac{1}{\text{forces of attraction between molecules}}" />
          </Box>

          <Box title="2. Temperature" tone="muted">
            <p className="text-neutral-700">
              Higher the temperature, greater the vapour pressure.
            </p>
          </Box>
        </div>
      </Section>

      {/* 8.3 */}
      <Section topic={8} n={3} title="Vapour pressure of liquid-liquid solutions">
        <p>
          For a liquid–liquid solution, since both components are volatile, each
          component forms vapour pressure above the liquid. This is governed by{" "}
          <strong>Raoult&apos;s law</strong>.
        </p>

        <Note>
          In a solution of volatile liquids, the{" "}
          <strong>partial vapour pressure</strong> of each component of the
          solution is directly proportional to its{" "}
          <strong>mole fraction</strong> present in solution.
        </Note>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Component A" tone="muted">
            <Formula expression="P_A \propto X_A \implies P_A = P_A^\circ X_A" />
            <p className="mt-2 text-xs text-neutral-600">
              where <M tex="P_A^\circ" /> is the vapour pressure of pure
              component A at the same temperature.
            </p>
          </Box>
          <Box title="Component B" tone="muted">
            <Formula expression="P_B \propto X_B \implies P_B = P_B^\circ X_B" />
            <p className="mt-2 text-xs text-neutral-600">
              where <M tex="P_B^\circ" /> is the vapour pressure of pure
              component B at the same temperature.
            </p>
          </Box>
        </div>

        <FormulaStudioButton
          formulaSlug="raoults-law"
          label="Formula Studio: Raoult's Law"
        />
      </Section>

      {/* 8.4 */}
      <Section topic={8} n={4} title="Dalton's law of partial pressure">
        <Solution
          expression={String.raw`\begin{aligned}
P_{\text{total}} &= P_A + P_B \\
&= P_A^\circ X_A + P_B^\circ X_B \\
&= P_A^\circ(1 - X_B) + P_B^\circ X_B \\
&= P_A^\circ - P_A^\circ X_B + P_B^\circ X_B \\
&= P_A^\circ + X_B(P_B^\circ - P_A^\circ)
\end{aligned}`}
        />

        <p>
          If <M tex="Y_A" /> and <M tex="Y_B" /> represent the mole fractions of
          component A and B respectively in the <strong>vapour phase</strong>:
        </p>

        <Formula expression="Y_A = \frac{P_A}{P_{\text{total}}}, \qquad Y_B = \frac{P_B}{P_{\text{total}}}" />
      </Section>

      {/* 8.5 */}
      <Section topic={8} n={5} title="Graph: vapour pressure vs composition">
        <RaoultGraph />
      </Section>

      {/* 8.6 */}
      <Section topic={8} n={6} title="Raoult's law as a special case of Henry's law">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Raoult's law" tone="muted">
            <Formula expression="P_i = P_i^\circ X_i" />
          </Box>
          <Box title="Henry's law" tone="muted">
            <Formula expression="p = K_H X" />
          </Box>
        </div>

        <Note>
          On comparing both equations, <strong>Raoult&apos;s law</strong>{" "}
          becomes a special case of <strong>Henry&apos;s law</strong> in which{" "}
          <M tex="K_H" /> becomes equal to <M tex="P_i^\circ" />. Only the
          proportionality constant differs.
        </Note>
      </Section>
    </div>
  );
}
