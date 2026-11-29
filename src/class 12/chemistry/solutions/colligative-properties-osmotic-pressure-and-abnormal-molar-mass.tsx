import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, FormulaStudioButton, View3DButton } from "./topic-ui";

function BoilingPointElevationGraph() {
  return (
    <figure className="rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-medium text-neutral-500">
        Elevation in boiling point (vapour pressure vs temperature)
      </p>
      <svg
        viewBox="0 0 420 245"
        className="mx-auto h-auto w-full max-w-md text-neutral-800"
        role="img"
        aria-label="Vapour pressure vs temperature graph showing boiling point elevation"
      >
        {/* Axes */}
        <line x1="65" y1="20" x2="65" y2="195" stroke="#404040" strokeWidth="1.5" />
        <line x1="65" y1="195" x2="375" y2="195" stroke="#404040" strokeWidth="1.5" />

        {/* 1 atm horizontal line */}
        <line
          x1="65"
          y1="65"
          x2="355"
          y2="65"
          stroke="#94a3b8"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <text x="58" y="69" textAnchor="end" fontSize="11" fontWeight="600" fill="#525252">
          1 atm
        </text>

        {/* Solvent curve */}
        <path
          d="M 95 170 Q 175 130 220 65 L 238 38"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.2"
        />
        <text x="152" y="102" fontSize="11" fontWeight="600" fill="#2563eb">
          Solvent
        </text>

        {/* Solution curve */}
        <path
          d="M 115 180 Q 215 142 290 65 L 310 42"
          fill="none"
          stroke="#C0222E"
          strokeWidth="2.2"
        />
        <text x="242" y="138" fontSize="11" fontWeight="600" fill="#C0222E">
          Solution
        </text>

        {/* Drop lines to T_b° and T_b */}
        <line
          x1="220"
          y1="65"
          x2="220"
          y2="195"
          stroke="#2563eb"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <line
          x1="290"
          y1="65"
          x2="290"
          y2="195"
          stroke="#C0222E"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <circle cx="220" cy="65" r="3.5" fill="#2563eb" />
        <circle cx="290" cy="65" r="3.5" fill="#C0222E" />

        {/* ΔTb bracket */}
        <line x1="220" y1="184" x2="290" y2="184" stroke="#C0222E" strokeWidth="1.6" />
        <text x="255" y="177" textAnchor="middle" fontSize="11" fontWeight="600" fill="#C0222E">
          ΔTᵦ
        </text>

        {/* Labels */}
        <text x="220" y="212" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2563eb">
          Tᵦ°
        </text>
        <text x="290" y="212" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#C0222E">
          Tᵦ
        </text>
        <text x="220" y="232" textAnchor="middle" fontSize="11.5" fill="#525252">
          Temperature (K)
        </text>
        <text
          x="20"
          y="110"
          textAnchor="middle"
          fontSize="11.5"
          fill="#525252"
          transform="rotate(-90 20 110)"
        >
          Vapour Pressure
        </text>
      </svg>
    </figure>
  );
}

function FreezingPointDepressionGraph() {
  return (
    <figure className="rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-medium text-neutral-500">
        Depression in freezing point (vapour pressure vs temperature)
      </p>
      <svg
        viewBox="0 0 420 245"
        className="mx-auto h-auto w-full max-w-md text-neutral-800"
        role="img"
        aria-label="Vapour pressure vs temperature graph showing freezing point depression"
      >
        {/* Axes */}
        <line x1="65" y1="20" x2="65" y2="195" stroke="#404040" strokeWidth="1.5" />
        <line x1="65" y1="195" x2="375" y2="195" stroke="#404040" strokeWidth="1.5" />

        {/* Frozen solvent curve */}
        <path
          d="M 110 175 Q 155 150 250 85"
          fill="none"
          stroke="#404040"
          strokeWidth="2.2"
        />
        <text x="120" y="132" fontSize="10.5" fontWeight="600" fill="#404040">
          Frozen solvent
        </text>

        {/* Liquid solvent curve */}
        <path
          d="M 250 85 Q 290 62 340 40"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.2"
        />
        <text x="302" y="42" fontSize="11" fontWeight="600" fill="#2563eb">
          Liquid solvent
        </text>

        {/* Solution curve */}
        <path
          d="M 185 129 Q 250 105 340 72"
          fill="none"
          stroke="#C0222E"
          strokeWidth="2.2"
        />
        <text x="295" y="114" fontSize="11" fontWeight="600" fill="#C0222E">
          Solution
        </text>

        {/* Drop lines */}
        <line
          x1="185"
          y1="129"
          x2="185"
          y2="195"
          stroke="#C0222E"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <line
          x1="250"
          y1="85"
          x2="250"
          y2="195"
          stroke="#2563eb"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <circle cx="185" cy="129" r="3.5" fill="#C0222E" />
        <circle cx="250" cy="85" r="3.5" fill="#2563eb" />

        {/* ΔTf bracket */}
        <line x1="185" y1="184" x2="250" y2="184" stroke="#C0222E" strokeWidth="1.6" />
        <text x="217" y="177" textAnchor="middle" fontSize="11" fontWeight="600" fill="#C0222E">
          ΔTf
        </text>

        {/* Labels */}
        <text x="185" y="212" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#C0222E">
          Tf
        </text>
        <text x="250" y="212" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2563eb">
          Tf°
        </text>
        <text x="220" y="232" textAnchor="middle" fontSize="11.5" fill="#525252">
          Temperature (K)
        </text>
        <text
          x="20"
          y="110"
          textAnchor="middle"
          fontSize="11.5"
          fill="#525252"
          transform="rotate(-90 20 110)"
        >
          Vapour Pressure
        </text>
      </svg>
    </figure>
  );
}

export default function ColligativePropertiesOsmoticPressureAndAbnormalMolarMassTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 10.1 */}
      <Section topic={10} n={1} title="Colligative properties of solution">
        <p>
          That property of a solution which depends on the{" "}
          <strong>number of particles of solute</strong> and does{" "}
          <strong>not depend on the nature of solute</strong> is known as a{" "}
          <strong>colligative property</strong>.
        </p>

        <ol className="list-decimal space-y-1 pl-5">
          <li>Relative lowering of vapour pressure</li>
          <li>Elevation in boiling point</li>
          <li>Depression in freezing point</li>
          <li>Osmotic pressure of solution</li>
        </ol>
      </Section>

      {/* 10.2 */}
      <Section topic={10} n={2} title="Relative lowering of vapour pressure">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When a non-volatile solute is present in a liquid solvent, the
            vapour pressure of the solution decreases compared to that of the
            pure solvent. This is known as{" "}
            <strong>lowering of vapour pressure</strong>.
          </li>
          <li>
            Let vapour pressure of pure solvent be <M tex="P^\circ" /> and
            vapour pressure of solution be <M tex="P_S" />.
          </li>
          <li>
            Since non-volatile solute does not contribute to total vapour
            pressure, vapour pressure of solution equals vapour pressure of the
            solvent in solution:
          </li>
        </ul>

        <Solution
          expression={String.raw`\begin{aligned}
P_S &= X_1 P^\circ \implies \frac{P_S}{P^\circ} = X_1 = \frac{n_1}{n_1 + n_2} \quad \text{(eq. 1)} \\
\frac{P^\circ - P_S}{P^\circ} &= \frac{n_2}{n_1 + n_2} = X_2
\end{aligned}`}
        />

        <Note>
          <M tex="P^\circ - P_S" /> is the <strong>lowering of vapour pressure</strong>,
          and <M tex="\dfrac{P^\circ - P_S}{P^\circ}" /> is the{" "}
          <strong>relative lowering of vapour pressure</strong>. Thus, the
          relative lowering of vapour pressure of a solution containing a
          non-volatile solute is equal to the <strong>mole fraction of solute</strong>{" "}
          in the solution.
        </Note>

        <Formula expression="\frac{P^\circ - P_S}{P_S} = \frac{n_2}{n_1} \qquad (\text{valid for dilute as well as concentrated solutions})" />
        <FormulaStudioButton
          formulaSlug="relative-lowering-vapour-pressure"
          label="Formula Studio: Relative Lowering of Vapour Pressure"
        />
      </Section>

      {/* 10.3 */}
      <Section topic={10} n={3} title="Vapour pressure of solution of solid in liquid">
        <p>
          On adding a non-volatile solute to a solution, the presence of solute
          particles at the surface reduces the{" "}
          <strong>escaping tendency</strong> of solvent molecules into the
          vapour phase and thus lowers the vapour pressure of the solvent.
        </p>
      </Section>

      {/* 10.4 */}
      <Section topic={10} n={4} title="Elevation in boiling point">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When a non-volatile solid solute is dissolved in a liquid solvent,
            the boiling point of the resulting solution increases compared to
            that of the pure solvent.
          </li>
          <li>
            <strong>Boiling point (<M tex="T_b" />):</strong> the temperature at
            which liquid vapour pressure equals atmospheric pressure.
          </li>
          <li>
            Increase in boiling point: <M tex="\Delta T_b = T_b - T_b^\circ" />.
          </li>
          <li>
            Experimentally, <M tex="\Delta T_b \propto m" /> (molality):{" "}
            <M tex="\Delta T_b = K_b m" />, where <M tex="K_b" /> is the{" "}
            <strong>molal elevation constant</strong> (depends on solvent).
          </li>
        </ul>

        <Formula expression="\Delta T_b = \frac{K_b \times W_2 \times 1000}{M_2 \times W_1}" />

        <div className="pt-1">
          <BoilingPointElevationGraph />
        </div>

        <FormulaStudioButton
          formulaSlug="elevation-in-boiling-point"
          label="Formula Studio: Elevation in Boiling Point"
        />
      </Section>

      {/* 10.5 */}
      <Section topic={10} n={5} title="Depression in freezing point">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When a solid solute is dissolved in a liquid solvent, the freezing
            point of the solution decreases compared to that of the pure
            solvent.
          </li>
          <li>
            <strong>Freezing point:</strong> the temperature at which vapour
            pressure of the liquid state becomes equal to vapour pressure of the
            solid state.
          </li>
          <li>
            <M tex="\Delta T_f = T_f^\circ - T_f" />, and{" "}
            <M tex="\Delta T_f \propto m \implies \Delta T_f = K_f m" />, where{" "}
            <M tex="K_f" /> is the <strong>molal depression constant</strong>{" "}
            (depends on solvent).
          </li>
        </ul>

        <Formula expression="\Delta T_f = \frac{K_f \times W_2 \times 1000}{W_1 \times M_2}" />

        <div className="pt-1">
          <FreezingPointDepressionGraph />
        </div>

        <FormulaStudioButton
          formulaSlug="depression-in-freezing-point"
          label="Formula Studio: Depression in Freezing Point"
        />

        <Box title="10.5.2 Constants Kf and Kb" tone="muted">
          <div className="space-y-2.5">
            <Formula expression="K_f = \frac{R \times M_1 \times T_f^{\circ 2}}{1000 \times \Delta_{\text{fus}} H}, \qquad K_b = \frac{R \times M_1 \times T_b^2}{1000 \times \Delta_{\text{vap}} H}" />
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="R" /> = gas constant, <M tex="M_1" /> = molar mass of
                solvent.
              </li>
              <li>
                <M tex="T_f" /> = freezing point of pure solvent (K),{" "}
                <M tex="T_b" /> = boiling point of pure solvent (K).
              </li>
              <li>
                <M tex="\Delta_{\text{fus}} H" /> = enthalpy of fusion of
                solvent; <M tex="\Delta_{\text{vap}} H" /> = enthalpy of
                vapourisation of solvent.
              </li>
            </ul>
          </div>
        </Box>
      </Section>

      {/* 10.6 */}
      <Section topic={10} n={6} title="Osmotic pressure">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Osmotic pressure (<M tex="\pi" />):</strong> the minimum
            excess pressure that must be applied to a solution to stop the net
            flow of pure solvent into the solution through a{" "}
            <strong>semipermeable membrane (SPM)</strong>.
          </li>
          <li>
            <strong>SPM</strong> does not permit solute particles (e.g. animal
            membrane, cellophane, copper ferrocyanide).
          </li>
          <li>
            <M tex="\pi \propto C" /> (molarity) and <M tex="\pi \propto T" />{" "}
            (temperature in K).
          </li>
        </ul>

        <Formula
          expression="\pi = MRT = CRT \qquad (R = 0.082\ \mathrm{atm\,L\,mol^{-1}\,K^{-1}})"
          formulaSlug="osmotic-pressure"
          studioLabel="Formula Studio: Osmotic Pressure"
        />

        <Note>
          <strong>Note:</strong> Applied pressure must be greater than osmotic
          pressure to reverse the flow.
        </Note>
      </Section>

      {/* 10.7 */}
      <Section topic={10} n={7} title="Diffusion">
        <p>
          <strong>Diffusion</strong> is the process by which molecules move from
          a region of <strong>higher concentration</strong> to a region of{" "}
          <strong>lower concentration</strong>, until they are evenly
          distributed.
        </p>
      </Section>

      {/* 10.8 */}
      <Section
        topic={10}
        n={8}
        title="Types of solutions on the basis of osmotic pressure"
      >
        <div className="grid gap-3 lg:grid-cols-3">
          <Box title="Isotonic" tone="muted">
            <p className="text-neutral-700">
              Solutions with <strong>equal</strong> osmotic pressures.
            </p>
          </Box>
          <Box title="Hypotonic" tone="muted">
            <p className="text-neutral-700">
              Solution having <strong>lower</strong> osmotic pressure than the
              reference solution.
            </p>
          </Box>
          <Box title="Hypertonic" tone="muted">
            <p className="text-neutral-700">
              Solution having <strong>higher</strong> osmotic pressure than the
              reference solution.
            </p>
          </Box>
        </div>
      </Section>

      {/* 10.9 */}
      <Section topic={10} n={9} title="Reverse osmosis (RO)">
        <p>
          <strong>Reverse osmosis</strong> is a water purification process that
          uses a semipermeable membrane (under pressure greater than osmotic
          pressure) to remove ions, unwanted molecules, and large particles
          (like bacteria and salts) from water.
        </p>

        <View3DButton
          modelSlug="osmosis-reverse-osmosis"
          label="View 3D: Osmosis & Reverse Osmosis"
        />
      </Section>

      {/* 10.10 */}
      <Section topic={10} n={10} title="Abnormal molar mass">
        <p>
          The molar mass calculated through colligative properties is sometimes
          different from the experimentally determined (normal) molar mass due
          to association or dissociation of solute particles. This is known as{" "}
          <strong>abnormal molar mass</strong>.
        </p>
      </Section>

      {/* 10.11 */}
      <Section topic={10} n={11} title="Van't Hoff factor">
        <p>
          Van&apos;t Hoff introduced a factor <M tex="i" /> to account for the
          extent of dissociation or association:
        </p>

        <div className="space-y-2.5 py-1">
          <Formula
            expression={String.raw`i = \frac{\text{total moles of solute after dissociation or association}}{\text{total moles of solute before dissociation or association}}`}
          />
          <Formula
            expression={String.raw`i = \frac{\text{observed (actual) colligative property}}{\text{calculated colligative property}} = \frac{\text{normal molar mass}}{\text{observed molar mass}}`}
          />
          <FormulaStudioButton
            formulaSlug="vant-hoff-factor"
            label="Formula Studio: Van't Hoff Factor"
          />
        </div>

        <div className="space-y-3 pt-1">
          <Box title="10.11.1 Example: dissociation of K₄[Fe(CN)₆]" tone="muted">
            <Formula expression="\mathrm{K_4[Fe(CN)_6] \longrightarrow 4\,K^+ + [Fe(CN)_6]^{4-}}" />
            <div className="mt-3">
              <Table
                minWidth="min-w-[420px]"
                head={[
                  "",
                  <M key="h1" tex="\mathrm{K_4[Fe(CN)_6]}" />,
                  <M key="h2" tex="\mathrm{4\,K^+}" />,
                  <M key="h3" tex="\mathrm{[Fe(CN)_6]^{4-}}" />,
                ]}
                rows={[
                  ["Initial", "1", "0", "0"],
                  [
                    "Equilibrium",
                    <M key="e1" tex="1 - \alpha" />,
                    <M key="e2" tex="4\alpha" />,
                    <M key="e3" tex="\alpha" />,
                  ],
                ]}
              />
            </div>
            <p className="mt-3 text-neutral-700">
              <M tex="i = \dfrac{1 - \alpha + 4\alpha + \alpha}{1} = 1 + 4\alpha" />
              . In case of dissociation, <M tex="i > 1" />. At 100% dissociation (
              <M tex="\alpha = 1" />): <M tex="i = 1 + 4(1) = 5" />.
            </p>
          </Box>

          <Box title="10.11.2 Example: association of CH₃COOH" tone="muted">
            <Formula expression="\mathrm{2\,CH_3COOH \rightleftharpoons (CH_3COOH)_2}" />
            <div className="mt-3">
              <Table
                minWidth="min-w-[380px]"
                head={[
                  "",
                  <M key="a1" tex="\mathrm{CH_3COOH}" />,
                  <M key="a2" tex="\mathrm{(CH_3COOH)_2}" />,
                ]}
                rows={[
                  ["Initial", "1", "0"],
                  [
                    "Equilibrium",
                    <M key="ae1" tex="1 - \alpha" />,
                    <M key="ae2" tex="\alpha / 2" />,
                  ],
                ]}
              />
            </div>
            <p className="mt-3 text-neutral-700">
              For complete dimerisation, <M tex="i = \dfrac{1}{2}" />. In case
              of association, <M tex="i < 1" />.
            </p>
          </Box>

          <Box
            title="10.11.3 Summary of colligative relations with Van't Hoff factor"
            tone="muted"
          >
            <Solution
              expression={String.raw`\begin{aligned}
1.\quad \frac{P_1^\circ - P_1}{P_1^\circ} &= i \times \frac{n_2}{n_1} \\[0.85em]
2.\quad \Delta T_b &= i\,K_b\,m \\[0.85em]
3.\quad \Delta T_f &= i\,K_f\,m \\[0.85em]
4.\quad \pi &= i\,CRT
\end{aligned}`}
            />
          </Box>
        </div>
      </Section>
    </div>
  );
}
