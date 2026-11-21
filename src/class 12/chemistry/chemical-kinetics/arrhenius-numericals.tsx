import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t08";

/* Reusable unit strings (LaTeX) */
const U = {
  s1: String.raw`\mathrm{s^{-1}}`,
  jmol: String.raw`\mathrm{J\,mol^{-1}}`,
  kjmol: String.raw`\mathrm{kJ\,mol^{-1}}`,
  R: String.raw`8.314\ \mathrm{J\,K^{-1}\,mol^{-1}}`,
};

function Section({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  const id = `${TOPIC_ID}-s0${n}`;
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-neutral-200 py-6 first:border-t-0 first:pt-0"
    >
      <h2 className="text-lg font-semibold text-neutral-900">
        <span className="mr-2 tabular-nums text-[#C0222E]">8.{n}</span>
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-neutral-700">
        {children}
      </div>
    </section>
  );
}

/* Inline math */
function M({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

/* Block formula (standalone results only) */
function Formula({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-center [&_.katex-display]:!my-0">
      <MathFormula expression={expression} display />
    </div>
  );
}

/* Compact, left-aligned solution block */
function Solution({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-md bg-neutral-50 px-3 py-2 [&_.katex-display]:!my-0 [&_.katex-display>.katex]:!text-left">
      <MathFormula expression={expression} display />
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-[#C0222E] pl-4 text-sm leading-6 text-neutral-700">
      {children}
    </div>
  );
}

function Table({
  head,
  rows,
  minWidth = "min-w-[540px]",
}: {
  head: React.ReactNode[];
  rows: React.ReactNode[][];
  minWidth?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200">
      <table className={`w-full ${minWidth} text-left text-sm leading-6`}>
        <thead className="bg-neutral-50 text-neutral-900">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 align-top">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-4 py-2 ${
                    c === 0 ? "font-medium text-neutral-900" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Plain content card */
function Box({
  title,
  children,
  tone = "plain",
}: {
  title?: string;
  children: React.ReactNode;
  tone?: "plain" | "muted";
}) {
  return (
    <div
      className={`rounded-lg border border-neutral-200 p-4 text-sm leading-6 ${
        tone === "muted" ? "bg-neutral-50" : "bg-white"
      }`}
    >
      {title && <h3 className="mb-1.5 font-semibold text-neutral-900">{title}</h3>}
      {children}
    </div>
  );
}

/* One worked example: title, problem, optional extra content, one solution block */
function Example({
  title,
  problem,
  solution,
  extra,
  note,
  wide = false,
}: {
  title: string;
  problem: React.ReactNode;
  solution: string;
  extra?: React.ReactNode;
  note?: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-lg border border-neutral-200 bg-white p-4 text-sm leading-6 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <h3 className="font-semibold text-neutral-900">{title}</h3>
      <div className="mt-1 text-neutral-700">{problem}</div>
      {extra && <div className="mt-2">{extra}</div>}
      <div className="mt-3">
        <Solution expression={solution} />
      </div>
      {note && <p className="mt-2 text-neutral-600">{note}</p>}
    </div>
  );
}

export default function ArrheniusNumericalsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 8.1 Toolkit */}
      <Section n={1} title="Toolkit">
        <p>
          Every Arrhenius numerical in the board papers uses the same
          two-temperature formula. It connects four quantities: two rate
          constants (or their ratio), two temperatures and{" "}
          <M tex="E_a" />. Know any three, find the fourth.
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
                With R in J, <M key="b" tex="E_a" /> is in{" "}
                <M key="c" tex={U.jmol} />. Divide by 1000 to get{" "}
                <M key="d" tex={U.kjmol} /> at the end.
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

      {/* 8.2 Method */}
      <Section n={2} title="Steps for every problem">
        <Box>
          <ol className="list-decimal space-y-1.5 pl-5 text-neutral-700">
            <li>
              Write what is given: <M tex="k_1,\ k_2,\ T_1,\ T_2,\ E_a" /> and
              mark the unknown.
            </li>
            <li>
              Convert temperatures to kelvin. Keep <M tex="T_1" /> as the one
              that goes with <M tex="k_1" />.
            </li>
            <li>
              Find <M tex="\log(k_2/k_1)" />.
            </li>
            <li>
              Substitute into the two-temperature formula and solve.
            </li>
            <li>
              Give the answer with the correct unit (J or kJ per mol, s⁻¹ or K).
            </li>
          </ol>
        </Box>
        <Note>
          <strong>Sense check:</strong> if <M tex="k" /> increases with
          temperature, <M tex="E_a" /> must be positive. Most reactions have{" "}
          <M tex="E_a" /> between about 10 and 300 kJ mol⁻¹.
        </Note>
      </Section>

      {/* 8.3 Finding Ea */}
      <Section n={3} title="Finding the activation energy">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Q77: k doubles from 300 K to 310 K"
            problem={
              <>
                The rate constant of a first-order reaction increases from{" "}
                <M tex="2\times10^{-2}" /> to <M tex="4\times10^{-2}" /> when the
                temperature changes from 300 K to 310 K. Find{" "}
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
            title="Q78: k at 500 K and 700 K"
            problem={
              <>
                The rate constants are <M tex={String.raw`0.02\ ${U.s1}`} /> at
                500 K and <M tex={String.raw`0.07\ ${U.s1}`} /> at 700 K. Find{" "}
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
            title="Q79: decomposition at 650 K and 700 K"
            problem={
              <>
                <M tex="k_1 = 2.15\times10^{-8}\ \mathrm{L\,mol^{-1}\,s^{-1}}" />{" "}
                at 650 K and <M tex="k_2 = 2.39\times10^{-8}" /> at 700 K. Find{" "}
                <M tex="E_a" />.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{2.39}{2.15} &= \log 1.112 \approx 0.046 \\[6pt]
E_a &= \frac{2.303\times8.314\times0.046\times650\times700}{50} \\[4pt]
&\approx 8000\ ${U.jmol} \approx 8.0\ ${U.kjmol}
\end{aligned}`}
            note="Printed answer keys give about 182 kJ mol⁻¹. That comes from using log 23.9 in place of log 2.39 and is wrong. The correct value is about 8 kJ mol⁻¹."
          />

          <Example
            title="Q81: rate becomes four times, 293 K to 313 K"
            problem={
              <>
                The rate becomes four times when the temperature changes from
                293 K to 313 K. Find <M tex="E_a" /> (
                <M tex="\log 4 = 0.6021" />).
              </>
            }
            solution={String.raw`\begin{aligned}
E_a &= \frac{2.303\times8.314\times0.6021\times293\times313}{20} \\[4pt]
&\approx 52\,863\ ${U.jmol} \approx 52.9\ ${U.kjmol}
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 8.4 Finding k or T */}
      <Section n={4} title="Finding a rate constant or a temperature">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Q84: k at a higher temperature (PH₃)"
            problem={
              <>
                For <M tex="\mathrm{4PH_3 \to P_4 + 6H_2}" />, rate ={" "}
                <M tex="k[\mathrm{PH_3}]" />.{" "}
                <M tex={String.raw`k = 6.0\times10^{-4}\ ${U.s1}`} /> at 300 K
                and <M tex="E_a = 3.05\times10^{5}\ \mathrm{J\,mol^{-1}}" />. Find{" "}
                <M tex="k" /> at 310 K.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{k_2}{k_1} &= \frac{3.05\times10^{5}}{2.303\times8.314}\times\frac{10}{300\times310} \approx 1.713 \\[6pt]
\frac{k_2}{k_1} &= \text{antilog}(1.713) \approx 51.6 \\[6pt]
k_2 &= 6.0\times10^{-4}\times51.6 \approx 3.1\times10^{-2}\ ${U.s1}
\end{aligned}`}
            note="Books that round the log to 1.71 get 3.07 × 10⁻² s⁻¹. Both are accepted."
          />

          <Example
            title="Q85: k at 700 K (ethyl iodide)"
            problem={
              <>
                For <M tex="\mathrm{C_2H_5I \to C_2H_4 + HI}" />,{" "}
                <M tex={String.raw`k = 1.6\times10^{-5}\ ${U.s1}`} /> at 600 K
                and <M tex="E_a = 209\ \mathrm{kJ\,mol^{-1}}" />. Find k at
                700 K.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{k_2}{k_1} &= \frac{209\,000}{2.303\times8.314}\times\frac{700-600}{700\times600} \approx 2.599 \\[6pt]
\frac{k_2}{k_1} &\approx 397 \\[6pt]
k_2 &= 1.6\times10^{-5}\times397 \approx 6.3\times10^{-3}\ ${U.s1}
\end{aligned}`}
          />

          <Example
            wide
            title="Q82: find the temperature for a given k"
            problem={
              <>
                <M tex={String.raw`k = 4.5\times10^{3}\ ${U.s1}`} /> at 10 °C
                and <M tex="E_a = 60\ \mathrm{kJ\,mol^{-1}}" />. At what
                temperature is <M tex={String.raw`k = 1.5\times10^{4}\ ${U.s1}`} />?
              </>
            }
            solution={String.raw`\begin{aligned}
T_1 &= 10 + 273 = 283\ \mathrm{K}, \qquad \log\frac{1.5\times10^{4}}{4.5\times10^{3}} = \log 3.33 = 0.5229 \\[6pt]
0.5229 &= \frac{60\,000}{2.303\times8.314}\left[\frac{T_2 - 283}{283\,T_2}\right] = 3133.6\left[\frac{T_2 - 283}{283\,T_2}\right] \\[6pt]
\frac{T_2 - 283}{283\,T_2} &= 1.669\times10^{-4} \;\Rightarrow\; T_2 - 283 = 0.0472\,T_2 \\[6pt]
0.9528\,T_2 &= 283 \;\Rightarrow\; T_2 \approx 297\ \mathrm{K} = 24\ ^{\circ}\mathrm{C}
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 8.5 From log k equation */}
      <Section n={5} title="From the equation log k = log A − Ea/(2.303RT)">
        <p>
          If a question gives <M tex="\log k" /> as an expression in{" "}
          <M tex="1/T" />, compare it with the Arrhenius equation. The
          coefficient of <M tex="1/T" /> equals{" "}
          <M tex="-E_a/2.303R" />, and the constant term equals{" "}
          <M tex="\log A" />.
        </p>

        <Example
          wide
          title="Q76: H₂O₂ decomposition"
          problem={
            <>
              For the first-order decomposition of{" "}
              <M tex="\mathrm{H_2O_2}" />,{" "}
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
          note="The k from the half-life holds at the temperature of the experiment. The intercept 14.2 gives log A, so A is about 1.6 × 10¹⁴ s⁻¹."
        />
      </Section>

      {/* 8.6 Pitfalls */}
      <Section n={6} title="Common pitfalls">
        <Table
          minWidth="min-w-[560px]"
          head={["Pitfall", "What to do"]}
          rows={[
            [
              "Mixing J and kJ",
              <>
                With <M key="a" tex="R = 8.314\ \mathrm{J}" />,{" "}
                <M key="b" tex="E_a" /> is in J mol⁻¹. If the question gives{" "}
                <M key="c" tex="E_a" /> in kJ (Q82, Q85), multiply by 1000
                before substituting.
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
                <M key="f" tex="\log 4 = 0.6021" /> as given. Check that you
                did not take log of the wrong number (Q79).
              </>,
            ],
            [
              "Mixing T₁ and T₂ in the bracket",
              <>
                The bracket is <M key="g" tex="(T_2 - T_1)/(T_1T_2)" />. Keep{" "}
                <M key="h" tex="T_1" /> with <M key="i" tex="k_1" /> and{" "}
                <M key="j" tex="T_2" /> with <M key="k" tex="k_2" />.
              </>,
            ],
            [
              "Taking the ratio upside down",
              <>
                Use <M key="l" tex="k_2/k_1" /> where{" "}
                <M key="m" tex="k_2" /> belongs to the higher temperature. The
                log is then positive.
              </>,
            ],
            [
              "Rounding too early",
              "Keep 4 digits through the working and round only at the end.",
            ],
          ]}
        />
      </Section>

      {/* 8.7 Practice */}
      <Section n={7} title="Quick practice with answers">
        <Table
          minWidth="min-w-[560px]"
          head={["Question", "Answer"]}
          rows={[
            [
              "The rate of most reactions doubles when T rises from 298 K to 308 K. Find Ea (Q74).",
              <M key="a" tex="\approx 52.9\ \mathrm{kJ\,mol^{-1}}" />,
            ],
            [
              "A log k vs 1/T graph has slope −4250 K. Find Ea (Q80).",
              <M key="b" tex="\approx 81.4\ \mathrm{kJ\,mol^{-1}}" />,
            ],
            [
              "The rate doubles for every 10° rise between 295 K and 305 K. Find Ea (Q83, Q86).",
              <M key="c" tex="\approx 51.9\ \mathrm{kJ\,mol^{-1}}" />,
            ],
            [
              "A reaction has Ea = 50 kJ mol⁻¹. By what factor does k change from 300 K to 310 K?",
              <M key="d" tex="\approx 1.9" />,
            ],
          ]}
        />
        <Note>
          The last question is a quick estimate:{" "}
          <M tex="\log(k_2/k_1) = \dfrac{50000\times10}{19.147\times300\times310} \approx 0.281" />
          , so <M tex="k_2/k_1 \approx 1.9" />. That is why the rule of thumb
          says &ldquo;about double&rdquo; and not exactly double.
        </Note>
      </Section>
    </div>
  );
}