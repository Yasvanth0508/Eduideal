import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example, U } from "./topic-ui";

export default function ArrheniusNumericalsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 8.1 */}
      <Section topic={8} n={1} title="Toolkit">
        <p>
          Every Arrhenius numerical uses the same two-temperature formula. It
          connects four quantities: two rate constants (or their ratio), two
          temperatures and <M tex="E_a" />. Know any three, find the fourth.
        </p>

        <Formula expression="\log\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left[\frac{T_2 - T_1}{T_1\,T_2}\right]" />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Rearranged for Ea" tone="muted">
            <Solution expression="E_a = 2.303\,R\,\log\frac{k_2}{k_1}\times\frac{T_1\,T_2}{T_2 - T_1}" />
          </Box>
          <Box title="Constants" tone="muted">
            <p className="text-neutral-700">
              <M tex={U.R} /> gives <M tex="E_a" /> in <M tex={U.jmol} />.{" "}
              <M tex="2.303\times8.314 = 19.147" />.
            </p>
          </Box>
        </div>

        <Table
          minWidth="min-w-[480px]"
          head={["Rule", "Detail"]}
          rows={[
            [
              <>
                <M key="a" tex="T" /> in kelvin
              </>,
              "K = °C + 273.",
            ],
            [
              "Units of Ea",
              <>
                With R in J, <M key="b" tex="E_a" /> is in <M key="c" tex={U.jmol} />.
                Divide by 1000 to get <M key="d" tex={U.kjmol} /> at the end.
              </>,
            ],
            [
              "Only the ratio matters",
              <>
                If k doubles, triples or becomes four times, use{" "}
                <M key="e" tex="k_2/k_1 = 2,\,3,\,4" /> directly. The actual
                values of k are not needed.
              </>,
            ],
            [
              "Units of k",
              "Any unit works, as long as k₁ and k₂ have the same unit. They cancel in the ratio.",
            ],
          ]}
        />

        <Table
          minWidth="min-w-[420px]"
          head={["Ratio k₂/k₁", "2", "3", "4"]}
          rows={[
            [
              "log value to use",
              <M key="a" tex="0.3010" />,
              <M key="b" tex="0.4771" />,
              <M key="c" tex="0.6021" />,
            ],
          ]}
        />
      </Section>

      {/* 8.2 */}
      <Section topic={8} n={2} title="Steps for every problem">
        <Box>
          <ol className="list-decimal space-y-1.5 pl-5 text-neutral-700">
            <li>
              Write what is given: <M tex="k_1,\ k_2,\ T_1,\ T_2,\ E_a" /> and
              mark the unknown.
            </li>
            <li>
              Convert temperatures to kelvin. Keep <M tex="T_1" /> with{" "}
              <M tex="k_1" />.
            </li>
            <li>
              Find <M tex="\log(k_2/k_1)" />.
            </li>
            <li>Substitute into the two-temperature formula and solve.</li>
            <li>Give the answer with the correct unit (J or kJ per mol, s⁻¹ or K).</li>
          </ol>
        </Box>
        <Note>
          <strong>Sense check:</strong> if <M tex="k" /> increases with
          temperature, <M tex="E_a" /> must be positive. Most reactions have{" "}
          <M tex="E_a" /> between about 10 and 300 kJ mol⁻¹.
        </Note>
      </Section>

      {/* 8.3 */}
      <Section topic={8} n={3} title="Finding the activation energy">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example 1: k doubles from 300 K to 310 K"
            problem={
              <>
                <M tex="k" /> rises from <M tex="2\times10^{-2}" /> to{" "}
                <M tex="4\times10^{-2}" /> when T changes from 300 K to 310 K. Find{" "}
                <M tex="E_a" /> (<M tex="\log 2 = 0.301" />).
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{4\times10^{-2}}{2\times10^{-2}} &= \log 2 = 0.301 \\[6pt]
E_a &= \frac{2.303\times8.314\times0.301\times300\times310}{10} \\[4pt]
&\approx 53\,598\ ${U.jmol} \approx 53.6\ ${U.kjmol}
\end{aligned}`}
          />

          <Example
            title="Example 2: k at 500 K and 700 K"
            problem={
              <>
                <M tex={String.raw`k = 0.02\ ${U.s1}`} /> at 500 K and{" "}
                <M tex={String.raw`0.07\ ${U.s1}`} /> at 700 K. Find{" "}
                <M tex="E_a" />.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{0.07}{0.02} &= \log 3.5 = 0.544 \\[6pt]
E_a &= \frac{2.303\times8.314\times0.544\times500\times700}{200} \\[4pt]
&\approx 18\,228\ ${U.jmol} \approx 18.2\ ${U.kjmol}
\end{aligned}`}
          />

          <Example
            title="Example 3: ratio is not exactly 1"
            problem={
              <>
                <M tex="k_1 = 2.15\times10^{-8}" /> at 650 K and{" "}
                <M tex="k_2 = 2.39\times10^{-8}" /> at 700 K. Find{" "}
                <M tex="E_a" />.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{2.39}{2.15} &= \log 1.112 \approx 0.046 \\[6pt]
E_a &= \frac{2.303\times8.314\times0.046\times650\times700}{50} \\[4pt]
&\approx 8000\ ${U.jmol} \approx 8.0\ ${U.kjmol}
\end{aligned}`}
            note="A small change in k over 50 K means a small Ea. Take the log of the ratio 2.39/2.15, not of 2.39 or 23.9."
          />

          <Example
            title="Example 4: rate becomes four times, 293 K to 313 K"
            problem={
              <>
                Find <M tex="E_a" /> (<M tex="\log 4 = 0.6021" />).
              </>
            }
            solution={String.raw`\begin{aligned}
E_a &= \frac{2.303\times8.314\times0.6021\times293\times313}{20} \\[4pt]
&\approx 52\,863\ ${U.jmol} \approx 52.9\ ${U.kjmol}
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 8.4 */}
      <Section topic={8} n={4} title="Finding a rate constant or a temperature">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example 5: k at a higher temperature"
            problem={
              <>
                <M tex={String.raw`k = 6.0\times10^{-4}\ ${U.s1}`} /> at 300 K and{" "}
                <M tex="E_a = 3.05\times10^{5}\ \mathrm{J\,mol^{-1}}" />. Find{" "}
                <M tex="k" /> at 310 K.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{k_2}{k_1} &= \frac{3.05\times10^{5}}{2.303\times8.314}\times\frac{10}{300\times310} \approx 1.713 \\[6pt]
\frac{k_2}{k_1} &= \text{antilog}(1.713) \approx 51.6 \\[6pt]
k_2 &= 6.0\times10^{-4}\times51.6 \approx 3.1\times10^{-2}\ ${U.s1}
\end{aligned}`}
            note="Rounding the log to 1.71 gives 3.07 × 10⁻² s⁻¹. Both are accepted."
          />

          <Example
            title="Example 6: k at 700 K, Ea given in kJ"
            problem={
              <>
                <M tex={String.raw`k = 1.6\times10^{-5}\ ${U.s1}`} /> at 600 K and{" "}
                <M tex="E_a = 209\ \mathrm{kJ\,mol^{-1}}" />. Find k at 700 K.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{k_2}{k_1} &= \frac{209\,000}{2.303\times8.314}\times\frac{700-600}{700\times600} \approx 2.599 \\[6pt]
\frac{k_2}{k_1} &\approx 397 \\[6pt]
k_2 &= 1.6\times10^{-5}\times397 \approx 6.3\times10^{-3}\ ${U.s1}
\end{aligned}`}
            note="Ea was converted from kJ to J (209 000) before substituting."
          />

          <Example
            wide
            title="Example 7: find the temperature for a given k"
            problem={
              <>
                <M tex={String.raw`k = 4.5\times10^{3}\ ${U.s1}`} /> at 10 °C and{" "}
                <M tex="E_a = 60\ \mathrm{kJ\,mol^{-1}}" />. At what temperature is{" "}
                <M tex={String.raw`k = 1.5\times10^{4}\ ${U.s1}`} />?
              </>
            }
            solution={String.raw`\begin{aligned}
T_1 &= 10 + 273 = 283\ \mathrm{K}, \qquad \log\frac{1.5\times10^{4}}{4.5\times10^{3}} = \log 3.33 = 0.5229 \\[6pt]
0.5229 &= \frac{60\,000}{2.303\times8.314}\left[\frac{T_2 - 283}{283\,T_2}\right] = 3133.6\left[\frac{T_2 - 283}{283\,T_2}\right] \\[6pt]
\frac{T_2 - 283}{283\,T_2} &= 1.669\times10^{-4} \Rightarrow T_2 - 283 = 0.0472\,T_2 \\[6pt]
0.9528\,T_2 &= 283 \Rightarrow T_2 \approx 297\ \mathrm{K} = 24\ ^{\circ}\mathrm{C}
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 8.5 */}
      <Section topic={8} n={5} title="From the equation log k = log A − Ea/(2.303RT)">
        <p>
          If a problem gives <M tex="\log k" /> as an expression in{" "}
          <M tex="1/T" />, compare it with the Arrhenius equation. The
          coefficient of <M tex="1/T" /> equals <M tex="-E_a/2.303R" />, and the
          constant term equals <M tex="\log A" />.
        </p>

        <Example
          wide
          title="Example 8: H₂O₂ decomposition"
          problem={
            <>
              For the first-order decomposition of <M tex="\mathrm{H_2O_2}" />,{" "}
              <M tex="\log k = 14.2 - \dfrac{1.0\times10^{4}\ \mathrm{K}}{T}" />.
              Find <M tex="E_a" />, and find <M tex="k" /> if the half-life is
              200 minutes.
            </>
          }
          solution={String.raw`\begin{aligned}
\frac{E_a}{2.303\,R} &= 1.0\times10^{4}\ \mathrm{K} \\[6pt]
E_a &= 2.303\times8.314\times1.0\times10^{4} \approx 1.91\times10^{5}\ ${U.jmol} = 191\ ${U.kjmol} \\[8pt]
t_{1/2} &= 200\times60 = 12\,000\ \mathrm{s} \\[4pt]
k &= \frac{0.693}{t_{1/2}} = \frac{0.693}{12\,000} \approx 5.8\times10^{-5}\ ${U.s1}
\end{aligned}`}
          note="The intercept 14.2 gives log A, so A is about 1.6 × 10¹⁴ s⁻¹."
        />
      </Section>

      {/* 8.6 */}
      <Section topic={8} n={6} title="Common pitfalls">
        <Table
          minWidth="min-w-[560px]"
          head={["Pitfall", "What to do"]}
          rows={[
            [
              "Mixing J and kJ",
              <>
                With <M key="a" tex="R = 8.314\ \mathrm{J}" />,{" "}
                <M key="b" tex="E_a" /> is in J mol⁻¹. If a problem gives{" "}
                <M key="c" tex="E_a" /> in kJ, multiply by 1000 before
                substituting.
              </>,
            ],
            [
              "Using °C instead of K",
              "Add 273 to every temperature. A temperature difference is the same in °C and K, but T₁T₂ is not.",
            ],
            [
              "Reading log values wrongly",
              <>
                Use <M key="d" tex="\log 2 = 0.3010" />,{" "}
                <M key="e" tex="\log 3 = 0.4771" />,{" "}
                <M key="f" tex="\log 4 = 0.6021" /> as given. Take the log of the
                ratio <M key="g" tex="k_2/k_1" />.
              </>,
            ],
            [
              "Mixing T₁ and T₂ in the bracket",
              <>
                The bracket is <M key="h" tex="(T_2 - T_1)/(T_1T_2)" />. Keep{" "}
                <M key="i" tex="T_1" /> with <M key="j" tex="k_1" /> and{" "}
                <M key="k" tex="T_2" /> with <M key="l" tex="k_2" />.
              </>,
            ],
            [
              "Taking the ratio upside down",
              <>
                Use <M key="m" tex="k_2/k_1" /> where <M key="n" tex="k_2" />{" "}
                belongs to the higher temperature. The log is then positive.
              </>,
            ],
            [
              "Rounding too early",
              "Keep 4 digits through the working and round only at the end.",
            ],
          ]}
        />
      </Section>
    </div>
  );
}