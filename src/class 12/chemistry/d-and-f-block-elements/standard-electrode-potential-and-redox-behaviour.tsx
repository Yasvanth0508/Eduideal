import React from "react";
import { Section, M, Formula, Box } from "./topic-ui";

function ElectrodePotentialGraph() {
  const elements = ["Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn"];
  // Standard electrode potentials E°(M2+/M) in V (NCERT observed & calculated)
  const observed = [-1.63, -1.18, -0.9, -1.18, -0.44, -0.28, -0.25, 0.34, -0.76];
  const calculated = [-1.52, -1.19, -0.98, -1.03, -0.58, -0.35, -0.28, 0.14, -0.76];

  const xStart = 70;
  const xStep = 55;
  // Scale: +0.5 to -2.0 -> y = 25 down to 205 (height 180, range 2.5 => 72 px/V)
  const toY = (v: number) => 25 + (0.5 - v) * 72;

  const pts = (arr: number[]) =>
    arr.map((v, i) => `${xStart + i * xStep},${toY(v)}`).join(" ");

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 560 245"
        className="w-full max-w-[560px]"
        role="img"
        aria-label="Observed and calculated values for the standard electrode potentials of Ti to Zn"
      >
        {[0.5, 0.0, -0.5, -1.0, -1.5, -2.0].map((tick) => (
          <g key={tick}>
            <line
              x1="56"
              y1={toY(tick)}
              x2="530"
              y2={toY(tick)}
              stroke={tick === 0 ? "#737373" : "#e5e7eb"}
              strokeDasharray={tick === 0 ? undefined : "3 3"}
              strokeWidth={tick === 0 ? "1.1" : "1"}
            />
            <text
              x="48"
              y={toY(tick) + 4}
              textAnchor="end"
              fontSize="10.5"
              fill="#525252"
            >
              {tick > 0 ? `+${tick.toFixed(1)}` : tick.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Y-axis */}
        <line x1="56" y1="18" x2="56" y2="210" stroke="#404040" strokeWidth="1.2" />

        {/* Y-axis label */}
        <text
          x="15"
          y="115"
          textAnchor="middle"
          fontSize="10.5"
          fill="#404040"
          transform="rotate(-90 15 115)"
        >
          Standard electrode potential / V
        </text>

        {/* Curves */}
        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="1.8"
          strokeDasharray="4 3"
          points={pts(calculated)}
        />
        <polyline
          fill="none"
          stroke="#C0222E"
          strokeWidth="2"
          points={pts(observed)}
        />

        {elements.map((el, i) => {
          const x = xStart + i * xStep;
          const yo = toY(observed[i]);
          const yc = toY(calculated[i]);
          return (
            <g key={el}>
              {/* Calculated: diamond */}
              <polygon
                points={`${x},${yc - 4} ${x + 4},${yc} ${x},${yc + 4} ${x - 4},${yc}`}
                fill="#2563eb"
              />
              {/* Observed: square */}
              <rect
                x={x - 3.2}
                y={yo - 3.2}
                width="6.4"
                height="6.4"
                fill="#C0222E"
              />
              <text
                x={x}
                y="226"
                textAnchor="middle"
                fontSize="11"
                fontWeight="500"
                fill="#404040"
              >
                {el}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(390, 165)">
          <rect x="0" y="-4" width="7" height="7" fill="#C0222E" />
          <text x="14" y="3" fontSize="10.5" fill="#404040">
            Observed values (■)
          </text>
          <polygon points="3.5,14 7.5,18 3.5,22 -0.5,18" fill="#2563eb" />
          <text x="14" y="21" fontSize="10.5" fill="#404040">
            Calculated values (◆)
          </text>
        </g>
      </svg>
      <p className="mt-2 text-center text-xs text-neutral-600">
        Observed and calculated values for the standard electrode potentials (
        <M tex="\mathrm{M}^{2+} \to \mathrm{M}^\circ" />) of the elements{" "}
        <M tex="\mathrm{Ti}" /> to <M tex="\mathrm{Zn}" />.
      </p>
    </div>
  );
}

export default function StandardElectrodePotentialAndRedoxBehaviourTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={5} n={1} title="Standard electrode potential (E°)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Thermodynamically, the lower the I.E. of a metal, the more stable
            the compound will be.
          </li>
          <li>
            In solution form, stability depends on the electrode potential.
          </li>
          <li>
            <strong>Born–Haber-type cycle (as drawn):</strong>{" "}
            <M tex="\mathrm{X}(s) \to \mathrm{X}^+(aq)" /> with enthalpy{" "}
            <M tex="\Delta_r H" />; <M tex="\mathrm{X}(s) \to \mathrm{X}(g)" />{" "}
            via <M tex="\Delta_{\text{sub}}H" />;{" "}
            <M tex="\mathrm{X}(g) \to \mathrm{X}^+(g)" /> via I.E. (loses an{" "}
            <M tex="e^-" />); <M tex="\mathrm{X}^+(g) \to \mathrm{X}^+(aq)" />{" "}
            via <M tex="\Delta_{\text{hyd}}H" />.
          </li>
        </ul>
        <Formula
          expression={String.raw`\Delta_r H = \Delta_{\text{sub}}H + \mathrm{I.E.} + \Delta_{\text{hyd}}H`}
          formulaSlug="electrode-potential-cycle"
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The top arrow (<M tex="\Delta_r H" />) is the one used to measure
            electrode potential.
          </li>
        </ul>
      </Section>

      <Section topic={5} n={2} title="E°M²⁺|M">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            More positive <M tex="E^\circ_{\mathrm{M}^{2+}|\mathrm{M}}" />{" "}
            &rarr; more stable the compound.
          </li>
          <li>Less negative / positive &rarr; stability decreases.</li>
          <li>
            <strong>Trend:</strong> no regular pattern is observed in{" "}
            <M tex="E^\circ_{\mathrm{M}^{2+}|\mathrm{M}}" /> values. This is
            because the 3d-series elements have different sums of{" "}
            <M tex="\mathrm{IE}_1" />, <M tex="\mathrm{IE}_2" />,{" "}
            <M tex="\Delta_{\text{sub}}H" /> and{" "}
            <M tex="\Delta_{\text{hyd}}H" />.
          </li>
          <li>
            In general, <M tex="E^\circ_{\mathrm{M}^{2+}|\mathrm{M}}" /> becomes
            less negative across the series, with some exceptions due to
            increases in the sum of <M tex="\mathrm{IE}_1" />,{" "}
            <M tex="\mathrm{IE}_2" /> and <M tex="\Delta_{\text{sub}}H" />.
          </li>
        </ul>
        <ElectrodePotentialGraph />
      </Section>

      <Section topic={5} n={3} title="Copper">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{Cu}^{2+} + 2e^- \to \mathrm{Cu}(s)" />;{" "}
            <M tex="E^\circ_{\mathrm{Cu}^{2+}|\mathrm{Cu}} = +0.34\ \mathrm{V}" />
            .
          </li>
          <li>
            <M tex="\mathrm{Cu}" /> can be easily reduced, so{" "}
            <M tex="\mathrm{Cu}^{2+}" /> compounds are less stable.
          </li>
          <li>
            <M tex="\mathrm{Cu}\ (29): 4s^1\,3d^{10}" />.{" "}
            <M tex="\mathrm{I.E}_1" /> removes the <M tex="4s" /> electron
            &rarr; <M tex="4s^0\,3d^{10}" /> (stable).{" "}
            <M tex="\mathrm{I.E}_2" /> removes a <M tex="3d" /> electron &rarr;{" "}
            <M tex="4s^0\,3d^9" /> (unstable).
          </li>
        </ul>
      </Section>

      <Section topic={5} n={4} title="Electrochemical series">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="E^\circ_{\mathrm{H}^+|\mathrm{H}_2} = 0.00\ \mathrm{V}" />
          </li>
          <li>
            Except <M tex="\mathrm{Cu}" />, all other 3d-series elements have{" "}
            <M tex="E^\circ_{\mathrm{M}^{2+}|\mathrm{M}}" /> negative. They can
            therefore react with acid and displace <M tex="\mathrm{H}" /> from
            the acid as <M tex="\mathrm{H}_2" />.
          </li>
        </ul>
        <Formula
          expression={String.raw`\mathrm{Zn} + \mathrm{H_2SO_4} \to \mathrm{ZnSO_4} + \mathrm{H_2}\uparrow`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            For <M tex="\mathrm{Cu}" />,{" "}
            <M tex="E^\circ_{\mathrm{Cu}^{2+}|\mathrm{Cu}} = +0.34\ \mathrm{V}" />
            , so it cannot displace <M tex="\mathrm{H}_2" /> from acid.
          </li>
          <li>
            For <M tex="\mathrm{Mn}" /> and <M tex="\mathrm{Zn}" />,{" "}
            <M tex="\Delta_r H" /> is more negative.
          </li>
          <li>
            If <M tex="E^\circ_{\mathrm{M}^{3+}|\mathrm{M}^{2+}}" /> is
            positive, reduction is easy, meaning the <M tex="\mathrm{M}^{3+}" />{" "}
            form is less stable than the <M tex="\mathrm{M}^{2+}" /> form.
          </li>
        </ul>
      </Section>

      <Section
        topic={5}
        n={5}
        title="Stability of oxidation states from E° values"
      >
        <div className="grid gap-3 md:grid-cols-2">
          <Box>
            <p className="font-semibold text-neutral-900">Sc</p>
            <p className="mt-1 text-neutral-700">
              Very negative value of{" "}
              <M tex="E^\circ_{\mathrm{M}^{3+}|\mathrm{M}^{2+}}" />.{" "}
              <M tex="\mathrm{M}^{2+}" /> is less stable and{" "}
              <M tex="\mathrm{M}^{3+}" /> is more stable.
            </p>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              V:{" "}
              <span className="font-normal">
                <M tex="E^\circ_{\mathrm{V}^{3+}|\mathrm{V}^{2+}} = -0.26\ \mathrm{V}" />
              </span>
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{V}^{2+}" /> (<M tex="3d^3" /> with{" "}
                <M tex="t_{2g}^3" /> half filled) is stable.
              </li>
              <li>
                <M tex="\mathrm{V}^{3+}" /> (<M tex="t_{2g}^2" />) is less
                stable.
              </li>
              <li>
                <M tex="\mathrm{V}^{3+} + 1e^- \to \mathrm{V}^{2+}" />.
              </li>
            </ul>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              Cr:{" "}
              <span className="font-normal">
                <M tex="E^\circ_{\mathrm{Cr}^{3+}|\mathrm{Cr}^{2+}} = -0.41\ \mathrm{V}" />
              </span>
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{Cr}^{3+}" /> (<M tex="3d^3, t_{2g}^3" />) is
                stable.
              </li>
              <li>
                <M tex="\mathrm{Cr}^{2+}" /> (<M tex="3d^4, t_{2g}^3 e_g^1" />)
                is less stable. It is not easy to reduce{" "}
                <M tex="\mathrm{Cr}^{3+}" />.
              </li>
            </ul>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              Mn:{" "}
              <span className="font-normal">
                <M tex="E^\circ_{\mathrm{Mn}^{3+}|\mathrm{Mn}^{2+}} = +1.57\ \mathrm{V}" />
              </span>
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{Mn}^{3+}" /> (<M tex="3d^4" />) is unstable.{" "}
                <M tex="\mathrm{Mn}^{3+} + 1e^- \to \mathrm{Mn}^{2+}" /> (
                <M tex="3d^5" />), which is stable.
              </li>
              <li>
                <M tex="\mathrm{M}^{3+}" /> is a strong oxidising agent.
              </li>
            </ul>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              Fe:{" "}
              <span className="font-normal">
                <M tex="E^\circ_{\mathrm{Fe}^{3+}|\mathrm{Fe}^{2+}} = +0.77\ \mathrm{V}" />
              </span>
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{Fe}^{3+}" /> (<M tex="3d^5" />) is stable.{" "}
                <M tex="\mathrm{Fe}^{3+} + 1e^- \to \mathrm{Fe}^{2+}" /> (
                <M tex="3d^6" />), which is unstable.
              </li>
              <li>
                Note: <M tex="\mathrm{Fe}^{2+}" /> has negative{" "}
                <M tex="\Delta_{\text{hyd}}H" />.
              </li>
            </ul>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              Co:{" "}
              <span className="font-normal">
                <M tex="E^\circ_{\mathrm{Co}^{3+}|\mathrm{Co}^{2+}} = +1.97\ \mathrm{V}" />
              </span>
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{Co}^{3+}" /> (<M tex="3d^6" />) +{" "}
                <M tex="1e^- \to \mathrm{Co}^{2+}" /> (<M tex="3d^7" />).{" "}
                <M tex="\mathrm{Co}^{2+}" /> has highly negative{" "}
                <M tex="\Delta_{\text{hyd}}H" />.
              </li>
            </ul>
          </Box>

          <Box>
            <p className="font-semibold text-neutral-900">
              Zn:{" "}
              <span className="font-normal">
                <M tex="E^\circ_{\mathrm{Zn}^{3+}|\mathrm{Zn}^{2+}}" />
              </span>
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{Zn}^{3+}" /> (<M tex="3d^9" />, less stable) +{" "}
                <M tex="1e^- \to \mathrm{Zn}^{2+}" /> (<M tex="3d^{10}" />,
                stable). <M tex="\mathrm{Zn}^{3+}" /> is easily reduced.
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      <Section
        topic={5}
        n={6}
        title="Trends in stability of higher oxidation states of transition metals"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In general, oxidation state increases from{" "}
            <M tex="\mathrm{Sc}(+3)" />, <M tex="\mathrm{Ti}(+4)" />,{" "}
            <M tex="\mathrm{V}(+5)" />, <M tex="\mathrm{Cr}(+6)" />, to{" "}
            <M tex="\mathrm{Mn}(+7)" />. <M tex="\mathrm{Mn}" /> does not show{" "}
            <M tex="+7" /> with halogens, but does with oxygen and fluorine (as
            in <M tex="\mathrm{MnO_3F}" />).
          </li>
          <li>
            After <M tex="\mathrm{Mn}" />, only <M tex="\mathrm{Fe}(+3)" /> and{" "}
            <M tex="\mathrm{Co}(+3)" /> show oxidation states with halogens. The
            rest show either <M tex="+2" /> or <M tex="+1" /> oxidation states.
          </li>
        </ul>
      </Section>

      <Section topic={5} n={7} title="Higher oxidation states and fluorine">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            A higher oxidation state of a metal is mainly observed with{" "}
            <M tex="\mathrm{F}" />.
          </li>
          <li>
            <strong>Reason:</strong> <M tex="\mathrm{F}" /> is the most
            electronegative element, so it gives very high lattice energy in
            ionic compounds (for example <M tex="\mathrm{CoF_3}" />) and high
            bond enthalpy in covalently bonded compounds such as{" "}
            <M tex="\mathrm{VF_5}" /> and <M tex="\mathrm{CrF_6}" />{" "}
            (Fajan&apos;s rule).
          </li>
        </ul>
      </Section>

      <Section topic={5} n={8} title="Lower oxidation state fluorides">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Lower oxidation state fluorides are not stable, except{" "}
            <M tex="\mathrm{CuF_2}" />.
          </li>
          <li>
            Example: <M tex="\mathrm{Cu}^{2+}" /> is reduced;{" "}
            <M tex="\mathrm{I}^-" /> is oxidised.
          </li>
        </ul>
        <Formula
          expression={String.raw`2\,\mathrm{Cu}^{2+}\mathrm{I}_2^{-1} \to \mathrm{Cu}_2^+\mathrm{I}_2 + \mathrm{I}_2`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{CuX}" /> in <M tex="+1" /> oxidation state is not
            very stable in solution form.
          </li>
          <li>
            <M tex="\mathrm{Cu}^{2+}(aq)" /> has more negative hydration
            enthalpy.
          </li>
        </ul>
        <Formula
          expression={String.raw`2\mathrm{Cu}^+ \to \mathrm{Cu}^{2+} + \mathrm{Cu}(s)`}
        />
      </Section>

      <Section topic={5} n={9} title="Iron in ferrate">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{Fe}" /> is seen in <M tex="+3" /> oxidation state. In
            ferrate(VI) ion <M tex="(\mathrm{FeO_4})^{2-}" /> it shows{" "}
            <M tex="+6" /> oxidation state, but this decomposes into{" "}
            <M tex="\mathrm{Fe_2O_3}" /> and <M tex="\mathrm{O_2}" />.
          </li>
        </ul>
      </Section>
    </div>
  );
}
