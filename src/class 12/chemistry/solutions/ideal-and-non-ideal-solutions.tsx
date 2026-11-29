import React from "react";
import { Section, M, Note, Table, Box, FormulaStudioButton } from "./topic-ui";

function SolutionDeviationGraph({
  mode,
}: {
  mode: "ideal" | "positive" | "negative";
}) {
  const title =
    mode === "ideal"
      ? "Ideal solution (obeys Raoult's law)"
      : mode === "positive"
        ? "Positive deviation from Raoult's law"
        : "Negative deviation from Raoult's law";

  // Ideal straight-line endpoints: A(60, 50) -> (320, 175), B(60, 175) -> (320, 82), Total(60, 50) -> (320, 82)
  const curveTotal =
    mode === "positive"
      ? "M 60 50 Q 190 22 320 82"
      : "M 60 50 Q 190 104 320 82";
  const curveA =
    mode === "positive"
      ? "M 60 50 Q 190 92 320 175"
      : "M 60 50 Q 190 138 320 175";
  const curveB =
    mode === "positive"
      ? "M 60 175 Q 190 108 320 82"
      : "M 60 175 Q 190 152 320 82";

  return (
    <figure className="rounded-lg border border-neutral-200 bg-white p-3.5">
      <p className="mb-2 text-xs font-semibold text-neutral-800">{title}</p>
      <svg
        viewBox="0 0 380 220"
        className="mx-auto h-auto w-full max-w-sm text-neutral-800"
        role="img"
        aria-label={title}
      >
        <rect
          x="60"
          y="20"
          width="260"
          height="155"
          fill="#fafafa"
          stroke="#d4d4d4"
          strokeWidth="1.3"
        />

        {/* Ideal reference lines (dashed when showing deviation) */}
        <line
          x1="60"
          y1="50"
          x2="320"
          y2="175"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="60"
          y1="175"
          x2="320"
          y2="82"
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="60"
          y1="50"
          x2="320"
          y2="82"
          stroke={mode === "ideal" ? "#C0222E" : "#94a3b8"}
          strokeWidth={mode === "ideal" ? "2.2" : "1.5"}
          strokeDasharray={mode === "ideal" ? undefined : "4 4"}
        />

        {/* Deviation curves */}
        {mode !== "ideal" && (
          <>
            <path d={curveTotal} fill="none" stroke="#C0222E" strokeWidth="2.3" />
            <path d={curveA} fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <path d={curveB} fill="none" stroke="#059669" strokeWidth="1.8" />
          </>
        )}

        <circle cx="60" cy="50" r="3" fill="#C0222E" />
        <circle cx="320" cy="82" r="3" fill="#C0222E" />

        <text x="52" y="54" textAnchor="end" fontSize="11" fontWeight="600" fill="#171717">
          Pₐ°
        </text>
        <text x="328" y="86" textAnchor="start" fontSize="11" fontWeight="600" fill="#171717">
          Pᵦ°
        </text>
        <text x="190" y={mode === "positive" ? "33" : mode === "negative" ? "98" : "58"} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#C0222E">
          Pₜ = Pₐ + Pᵦ
        </text>

        <text x="60" y="193" textAnchor="middle" fontSize="10" fill="#404040">
          Xₐ = 1, Xᵦ = 0
        </text>
        <text x="320" y="193" textAnchor="middle" fontSize="10" fill="#404040">
          Xₐ = 0, Xᵦ = 1
        </text>
        <text
          x="18"
          y="100"
          textAnchor="middle"
          fontSize="10.5"
          fill="#525252"
          transform="rotate(-90 18 100)"
        >
          Vapour Pressure
        </text>
      </svg>
    </figure>
  );
}

export default function IdealAndNonIdealSolutionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 9.1 */}
      <Section topic={9} n={1} title="Ideal solution">
        <p>
          An <strong>ideal solution</strong> is a solution that obeys{" "}
          <strong>Raoult&apos;s law</strong> under all standard temperatures and
          concentrations.
        </p>

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            No change in volume on mixing: <M tex="\Delta V_{\text{mix}} = 0" />
          </li>
          <li>
            No change in enthalpy on mixing:{" "}
            <M tex="\Delta H_{\text{mix}} = 0" /> (no heat absorbed or evolved)
          </li>
          <li>
            Intermolecular interactions between the components (<M tex="A\text{–}B" />)
            are of the same magnitude as in the pure components (
            <M tex="A\text{–}A" /> and <M tex="B\text{–}B" />).
          </li>
        </ul>

        <Box title="9.1.1 Examples of ideal solutions" tone="muted">
          <ol className="list-decimal space-y-1 pl-5 text-neutral-700">
            <li>Benzene + Toluene</li>
            <li>n-Hexane + n-Heptane</li>
            <li>Ethyl bromide + Ethyl chloride</li>
            <li>Chlorobenzene + Bromobenzene</li>
          </ol>
        </Box>

        <div className="pt-1">
          <SolutionDeviationGraph mode="ideal" />
        </div>
      </Section>

      {/* 9.2 */}
      <Section
        topic={9}
        n={2}
        title="Non-ideal solution (do not obey Raoult's law)"
      >
        <Table
          minWidth="min-w-[540px]"
          head={["Showing positive deviation", "Showing negative deviation"]}
          rows={[
            [
              "The interaction between components (A–B) is weaker than in pure components (A–A, B–B).",
              "The interaction between components (A–B) is stronger than in pure components (A–A, B–B).",
            ],
            [
              <M key="vp" tex="\Delta V_{\text{mix}} = +\text{ve}" />,
              <M key="vn" tex="\Delta V_{\text{mix}} = -\text{ve}" />,
            ],
            [
              <M key="hp" tex="\Delta H_{\text{mix}} = +\text{ve}" />,
              <M key="hn" tex="\Delta H_{\text{mix}} = -\text{ve}" />,
            ],
            [
              <M key="pp" tex="P_A > X_A P_A^\circ,\quad P_B > X_B P_B^\circ" />,
              <M key="pn" tex="P_A < X_A P_A^\circ,\quad P_B < X_B P_B^\circ" />,
            ],
            [
              "Form minimum boiling azeotropes.",
              "Form maximum boiling azeotropes.",
            ],
          ]}
        />

        <div className="grid gap-3 pt-1 lg:grid-cols-2">
          <SolutionDeviationGraph mode="positive" />
          <SolutionDeviationGraph mode="negative" />
        </div>

        <div className="grid gap-3 pt-1 lg:grid-cols-2">
          <Box title="9.2.2 (i) Positive deviation examples" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>Acetone + carbon disulphide</li>
              <li>Methyl alcohol + <M tex="\mathrm{H_2O}" /></li>
              <li>Acetone + Ethyl alcohol</li>
              <li>Acetone + Benzene</li>
              <li>Ethyl alcohol + <M tex="\mathrm{H_2O}" /></li>
              <li>Carbon tetrachloride + chloroform</li>
              <li><M tex="\mathrm{CCl_4}" /> + Benzene</li>
              <li><M tex="\mathrm{CCl_4}" /> + Toluene</li>
            </ul>
          </Box>

          <Box title="9.2.2 (ii) Negative deviation examples" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li><M tex="\mathrm{CHCl_3}" /> + Benzene</li>
              <li><M tex="\mathrm{CHCl_3}" /> + Diethyl ether</li>
              <li>Acetone + Aniline</li>
              <li><M tex="\mathrm{HCl + H_2O}" /></li>
              <li><M tex="\mathrm{HNO_3 + H_2O}" /></li>
              <li>Acetic acid + Pyridine</li>
              <li><M tex="\mathrm{HI + H_2O}" /></li>
            </ul>
          </Box>
        </div>
      </Section>

      {/* 9.3 */}
      <Section topic={9} n={3} title="Azeotropic or constant boiling mixture">
        <p>
          An <strong>azeotrope</strong> is a liquid mixture that has a{" "}
          <strong>constant boiling point</strong> and whose vapour has the{" "}
          <strong>same composition</strong> as the liquid.
        </p>

        <Note>
          Positive deviation gives <strong>minimum boiling azeotropes</strong>{" "}
          (e.g. Ethanol + water), whereas negative deviation gives{" "}
          <strong>maximum boiling azeotropes</strong> (e.g. Nitric acid +
          water).
        </Note>

        <FormulaStudioButton
          formulaSlug="ideal-non-ideal-solutions"
          label="Formula Studio: Ideal & Non-Ideal Graph"
        />
      </Section>
    </div>
  );
}
