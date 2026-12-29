// Formula inputs are independent of the plotting window and its sliders.
type Domain =
  | "real"
  | "positive"
  | "nonnegative"
  | "probability"
  | "integer"
  | "percent"
  | "fraction";
type Values = Record<string, number>;
export type Variable = {
  name: string;
  label: string;
  initial: number;
  domain: Domain;
  equation?: string;
  compute?: (values: Values) => number;
};
const R = 0.008314462618; // kJ mol⁻¹ K⁻¹
const tex = String.raw;
export function field(
  name: string,
  label: string,
  initial: number,
  domain: Domain,
  equation?: string,
  compute?: Variable["compute"],
): Variable {
  return { name, label, initial, domain, equation, compute };
}
const elapsed = "Time (s)";
const k1 = "k (s⁻¹)";
const k0 = "k (M/s)";
const rate = "Rate (M/s)";
const activation = "Eₐ (kJ/mol)";
const temperature = "T (K)";
const half = "Half-life (s)";
const initial = "Initial concentration (M)";
const final = "Remaining concentration (M)";
function average(product: boolean) {
  const sign = product ? 1 : -1;
  const species = product ? "[P]" : "[R]";
  return [
    field(
      "r",
      rate,
      0.02,
      "nonnegative",
      product
        ? tex`r=\frac{C_2-C_1}{\Delta t}`
        : tex`r=\frac{C_1-C_2}{\Delta t}`,
      ({ a, b, t }) => (sign * (b - a)) / t,
    ),
    field(
      "a",
      `${species}₁ (M)`,
      product ? 0.2 : 0.6,
      "nonnegative",
      product ? tex`C_1=C_2-r\Delta t` : tex`C_1=C_2+r\Delta t`,
      ({ b, r, t }) => b - sign * r * t,
    ),
    field(
      "b",
      `${species}₂ (M)`,
      product ? 0.6 : 0.2,
      "nonnegative",
      product ? tex`C_2=C_1+r\Delta t` : tex`C_2=C_1-r\Delta t`,
      ({ a, r, t }) => a + sign * r * t,
    ),
    field(
      "t",
      "Δt (s)",
      20,
      "positive",
      product
        ? tex`\Delta t=\frac{C_2-C_1}{r}`
        : tex`\Delta t=\frac{C_1-C_2}{r}`,
      ({ a, b, r }) => (sign * (b - a)) / r,
    ),
  ];
}
function barrier(change: number) {
  const fields = [
    field(
      "peak",
      "Peak energy (kJ/mol)",
      90,
      "real",
      tex`E_{peak}=E_R+E_a`,
      ({ base, e }) => base + e,
    ),
    field(
      "e",
      activation,
      60,
      "nonnegative",
      tex`E_a=E_{peak}-E_R`,
      ({ peak, base }) => peak - base,
    ),
    field(
      "base",
      "Reactant energy (kJ/mol)",
      30,
      "real",
      tex`E_R=E_{peak}-E_a`,
      ({ peak, e }) => peak - e,
    ),
  ];
  if (!change) return fields;
  const op = change > 0 ? "+" : "-";
  const inverse = change > 0 ? "-" : "+";
  return [
    field(
      "modified",
      "New Eₐ (kJ/mol)",
      60 + change * 20,
      "nonnegative",
      tex`E'_a=E_a${op}D`,
      ({ e, d }) => e + change * d,
    ),
    field(
      "e",
      "Original Eₐ (kJ/mol)",
      60,
      "nonnegative",
      tex`E_a=E'_a${inverse}D`,
      ({ modified, d }) => modified - change * d,
    ),
    field(
      "d",
      "Barrier change D (kJ/mol)",
      20,
      "nonnegative",
      change > 0 ? tex`D=E'_a-E_a` : tex`D=E_a-E'_a`,
      ({ modified, e }) => change * (modified - e),
    ),
  ];
}
function powerLaw(pseudo: boolean) {
  const x = pseudo ? "" : "^{x}";
  const y = pseudo ? "m" : "y";
  const k = pseudo ? "k'" : "k";
  const fields = [
    field(
      "r",
      rate,
      2,
      "nonnegative",
      tex`r=${k}[A]${x}[B]^{${y}}`,
      ({ k, a, b, x = 1, y }) => k * a ** x * b ** y,
    ),
    field(
      "k",
      pseudo ? "k′ (M⁻ᵐ s⁻¹)" : "k (M¹⁻ⁿ s⁻¹)",
      1,
      "positive",
      tex`${k}=\frac{r}{[A]${x}[B]^{${y}}}`,
      ({ r, a, x = 1, b, y }) => r / (a ** x * b ** y),
    ),
    field(
      "a",
      "[A] (M)",
      1,
      "nonnegative",
      pseudo
        ? tex`[A]=\frac{r}{k'[B]^m}`
        : tex`[A]=\left(\frac{r}{k[B]^y}\right)^{1/x}`,
      ({ r, k, b, y, x = 1 }) =>
        x === 0 ? NaN : (r / (k * b ** y)) ** (1 / x),
    ),
    field(
      "b",
      pseudo ? "Excess [B] (M)" : "[B] (M)",
      pseudo ? 55.5 : 2,
      "nonnegative",
      tex`[B]=\left(\frac{r}{${k}[A]${x}}\right)^{1/${y}}`,
      ({ r, k, a, x = 1, y }) =>
        y === 0 ? NaN : (r / (k * a ** x)) ** (1 / y),
    ),
    field("y", pseudo ? "Power m" : "Order y", 1, "real"),
  ];
  if (!pseudo) fields.push(field("x", "Order x", 1, "real"));
  return fields;
}
export const calculators: Record<string, Variable[]> = {
  "average-rate": average(false),
  "product-rate": average(true),
  "stoichiometric-rate": [
    field(
      "r",
      rate,
      0.3,
      "nonnegative",
      tex`r=\frac{v_A}{\alpha}`,
      ({ a, x }) => a / x,
    ),
    field(
      "a",
      "A disappearance (M/s)",
      0.6,
      "nonnegative",
      tex`v_A=\alpha r`,
      ({ r, x }) => r * x,
    ),
    field("x", "Coefficient α", 2, "positive"),
  ],
  "rate-law": powerLaw(false),
  "pseudo-first": powerLaw(true),
  peroxide: [
    field(
      "r",
      "Disappearance (M/s)",
      0.1,
      "nonnegative",
      tex`r=k[H_2O_2][I^-]`,
      ({ k, a, b }) => k * a * b,
    ),
    field(
      "k",
      "k (M⁻¹ s⁻¹)",
      1,
      "positive",
      tex`k=\frac{r}{[H_2O_2][I^-]}`,
      ({ r, a, b }) => r / (a * b),
    ),
    field(
      "a",
      "[H₂O₂] (M)",
      1,
      "nonnegative",
      tex`[H_2O_2]=\frac{r}{k[I^-]}`,
      ({ r, k, b }) => r / (k * b),
    ),
    field(
      "b",
      "[I⁻] (M)",
      0.1,
      "nonnegative",
      tex`[I^-]=\frac{r}{k[H_2O_2]}`,
      ({ r, k, a }) => r / (k * a),
    ),
  ],
  "zero-order-integrated": [
    field(
      "b",
      final,
      1,
      "nonnegative",
      tex`[R]=[R]_0-kt`,
      ({ a, k, t }) => a - k * t,
    ),
    field(
      "a",
      initial,
      2,
      "nonnegative",
      tex`[R]_0=[R]+kt`,
      ({ b, k, t }) => b + k * t,
    ),
    field(
      "k",
      k0,
      0.01,
      "positive",
      tex`k=\frac{[R]_0-[R]}{t}`,
      ({ a, b, t }) => (a - b) / t,
    ),
    field(
      "t",
      elapsed,
      100,
      "nonnegative",
      tex`t=\frac{[R]_0-[R]}{k}`,
      ({ a, b, k }) => (a - b) / k,
    ),
  ],
  "zero-rate": [
    field("r", rate, 0.01, "positive", "r=k", ({ k }) => k),
    field("k", k0, 0.01, "positive", "k=r", ({ r }) => r),
  ],
  "zero-order-half-life": [
    field(
      "t",
      half,
      100,
      "positive",
      tex`t_{1/2}=\frac{[R]_0}{2k}`,
      ({ a, k }) => a / (2 * k),
    ),
    field(
      "a",
      initial,
      2,
      "positive",
      tex`[R]_0=2kt_{1/2}`,
      ({ k, t }) => 2 * k * t,
    ),
    field(
      "k",
      k0,
      0.01,
      "positive",
      tex`k=\frac{[R]_0}{2t_{1/2}}`,
      ({ a, t }) => a / (2 * t),
    ),
  ],
  "first-order-half-life": [
    field(
      "t",
      half,
      Math.LN2 / 0.01,
      "positive",
      tex`t_{1/2}=\frac{\ln 2}{k}`,
      ({ k }) => Math.LN2 / k,
    ),
    field(
      "k",
      k1,
      0.01,
      "positive",
      tex`k=\frac{\ln 2}{t_{1/2}}`,
      ({ t }) => Math.LN2 / t,
    ),
  ],
  "first-order-integrated": [
    field(
      "b",
      final,
      1,
      "positive",
      tex`[R]=[R]_0e^{-kt}`,
      ({ a, k, t }) => a * Math.exp(-k * t),
    ),
    field(
      "a",
      initial,
      2,
      "positive",
      tex`[R]_0=[R]e^{kt}`,
      ({ b, k, t }) => b * Math.exp(k * t),
    ),
    field(
      "k",
      k1,
      0.01,
      "positive",
      tex`k=\frac{1}{t}\ln\frac{[R]_0}{[R]}`,
      ({ a, b, t }) => Math.log(a / b) / t,
    ),
    field(
      "t",
      elapsed,
      Math.LN2 / 0.01,
      "nonnegative",
      tex`t=\frac{1}{k}\ln\frac{[R]_0}{[R]}`,
      ({ a, b, k }) => Math.log(a / b) / k,
    ),
  ],
  "first-order-ratio": [
    field(
      "l",
      "log₁₀([R]₀/[R])",
      1,
      "nonnegative",
      tex`\log_{10}\frac{[R]_0}{[R]}=\frac{kt}{\ln 10}`,
      ({ k, t }) => (k * t) / Math.LN10,
    ),
    field(
      "k",
      k1,
      0.01,
      "positive",
      tex`k=\frac{\ln 10}{t}\log_{10}\frac{[R]_0}{[R]}`,
      ({ l, t }) => (l * Math.LN10) / t,
    ),
    field(
      "t",
      elapsed,
      Math.LN10 / 0.01,
      "nonnegative",
      tex`t=\frac{\ln 10}{k}\log_{10}\frac{[R]_0}{[R]}`,
      ({ l, k }) => (l * Math.LN10) / k,
    ),
  ],
  arrhenius: [
    field(
      "k",
      k1,
      1,
      "positive",
      tex`k=Ae^{-E_a/(RT)}`,
      ({ a, e, t }) => a * Math.exp(-e / (R * t)),
    ),
    field(
      "a",
      "A (s⁻¹)",
      1e10,
      "positive",
      tex`A=ke^{E_a/(RT)}`,
      ({ k, e, t }) => k * Math.exp(e / (R * t)),
    ),
    field(
      "e",
      activation,
      50,
      "real",
      tex`E_a=RT\ln(A/k)`,
      ({ t, a, k }) => R * t * Math.log(a / k),
    ),
    field(
      "t",
      temperature,
      300,
      "positive",
      tex`T=\frac{E_a}{R\ln(A/k)}`,
      ({ e, a, k }) => e / (R * Math.log(a / k)),
    ),
  ],
  "two-temperature": [
    field(
      "b",
      "k₂ (s⁻¹)",
      2,
      "positive",
      tex`k_2=k_1e^{(E_a/R)(1/T_1-1/T_2)}`,
      ({ a, e, t, u }) => a * Math.exp((e / R) * (1 / t - 1 / u)),
    ),
    field(
      "a",
      "k₁ (s⁻¹)",
      1,
      "positive",
      tex`k_1=k_2e^{(E_a/R)(1/T_2-1/T_1)}`,
      ({ b, e, t, u }) => b * Math.exp((e / R) * (1 / u - 1 / t)),
    ),
    field(
      "e",
      activation,
      50,
      "real",
      tex`E_a=\frac{R\ln(k_2/k_1)}{1/T_1-1/T_2}`,
      ({ a, b, t, u }) => (R * Math.log(b / a)) / (1 / t - 1 / u),
    ),
    field(
      "u",
      "T₂ (K)",
      320,
      "positive",
      tex`T_2=\left(\frac1{T_1}-\frac{R}{E_a}\ln\frac{k_2}{k_1}\right)^{-1}`,
      ({ t, e, a, b }) => 1 / (1 / t - (R / e) * Math.log(b / a)),
    ),
    field(
      "t",
      "T₁ (K)",
      300,
      "positive",
      tex`T_1=\left(\frac1{T_2}+\frac{R}{E_a}\ln\frac{k_2}{k_1}\right)^{-1}`,
      ({ u, e, a, b }) => 1 / (1 / u + (R / e) * Math.log(b / a)),
    ),
  ],
  distribution: [
    field(
      "f",
      "Density (mol/kJ)",
      0.1,
      "nonnegative",
      tex`f(E)=\frac{2\sqrt{E}}{\sqrt{\pi}(RT)^{3/2}}e^{-E/(RT)}`,
      ({ e, t }) =>
        (2 * Math.sqrt(e / Math.PI) * Math.exp(-e / (R * t))) / (R * t) ** 1.5,
    ),
    field("e", "Energy (kJ/mol)", 3, "nonnegative"),
    field("t", temperature, 300, "positive"),
  ],
  collision: [
    field(
      "r",
      "Events L⁻¹ s⁻¹",
      1e16,
      "nonnegative",
      tex`r=PZ_{AB}e^{-E_a/(RT)}`,
      ({ p, z, e, t }) => p * z * Math.exp(-e / (R * t)),
    ),
    field(
      "p",
      "Steric factor P",
      0.2,
      "probability",
      tex`P=\frac{r}{Z_{AB}}e^{E_a/(RT)}`,
      ({ r, z, e, t }) => (r / z) * Math.exp(e / (R * t)),
    ),
    field(
      "z",
      "Z (L⁻¹ s⁻¹)",
      1e26,
      "nonnegative",
      tex`Z_{AB}=\frac{r}{P}e^{E_a/(RT)}`,
      ({ r, p, e, t }) => (r / p) * Math.exp(e / (R * t)),
    ),
    field(
      "e",
      activation,
      50,
      "nonnegative",
      tex`E_a=RT\ln(PZ_{AB}/r)`,
      ({ t, p, z, r }) => R * t * Math.log((p * z) / r),
    ),
    field(
      "t",
      temperature,
      300,
      "positive",
      tex`T=\frac{E_a}{R\ln(PZ_{AB}/r)}`,
      ({ e, p, z, r }) => e / (R * Math.log((p * z) / r)),
    ),
  ],
  "free-energy-catalyst": [
    field(
      "g",
      "ΔG (kJ/mol)",
      -6,
      "real",
      tex`\Delta G=\Delta H-T\Delta S/1000`,
      ({ h, t, s }) => h - (t * s) / 1000,
    ),
    field(
      "h",
      "ΔH (kJ/mol)",
      -30,
      "real",
      tex`\Delta H=\Delta G+T\Delta S/1000`,
      ({ g, t, s }) => g + (t * s) / 1000,
    ),
    field(
      "s",
      "ΔS (J/mol/K)",
      -80,
      "real",
      tex`\Delta S=1000(\Delta H-\Delta G)/T`,
      ({ h, g, t }) => (1000 * (h - g)) / t,
    ),
    field(
      "t",
      temperature,
      300,
      "positive",
      tex`T=1000(\Delta H-\Delta G)/\Delta S`,
      ({ g, h, s }) => (1000 * (h - g)) / s,
    ),
  ],
  threshold: barrier(0),
  catalysis: barrier(-1),
  inhibition: barrier(1),
};

// Inverting a density can yield two roots. Offer the unique peak relation instead.
const peakFields = [
  field(
    "peak",
    "Most probable E (kJ/mol)",
    R * 150,
    "positive",
    tex`E_{mp}=RT/2`,
    ({ t }) => (R * t) / 2,
  ),
  field(
    "t",
    temperature,
    300,
    "positive",
    tex`T=2E_{mp}/R`,
    ({ peak }) => (2 * peak) / R,
  ),
];
export function modesFor(slug: string) {
  const groups = [calculators[slug]];
  if (slug === "distribution") groups.push(peakFields);
  return groups.flatMap((fields) =>
    fields
      .filter((v) => v.compute)
      .map((target) => ({
        target,
        fields,
        inputs: fields.filter((v) => v !== target),
      })),
  );
}
export type Mode = ReturnType<typeof modesFor>[number];
/** A value as a student types it. Powers of ten are written like 1.6e-19. */
export function typed(value: number) {
  const n = Number(value.toPrecision(12));
  const plain = n === 0 || (Math.abs(n) >= 1e-4 && Math.abs(n) < 1e6);
  return plain ? String(n) : n.toExponential().replace("e+", "e");
}
export function defaultsFor(mode: Mode) {
  const values: Values = Object.fromEntries(
    mode.fields.map((v) => [v.name, v.initial]),
  );
  const first = mode.fields[0];
  values[first.name] = first.compute!(values);
  return Object.fromEntries(
    Object.entries(values).map(([key, n]) => [key, typed(n)]),
  );
}
function invalid(field: Variable, n: number) {
  if (!Number.isFinite(n))
    return "No unique finite result. Check divisors, logarithms and input magnitudes.";
  if (field.domain === "integer" && (!Number.isInteger(n) || n <= 0))
    return `${field.label} must be a positive integer.`;
  if (field.domain === "percent" && (n < 0 || n > 100))
    return `${field.label} must be between 0 and 100%.`;
  if (field.domain === "fraction" && (n < 0 || n > 1))
    return "The fraction must be between 0 and 1.";
  if (field.domain === "positive" && n <= 0)
    return `${field.label} must be greater than zero.`;
  if (field.domain === "nonnegative" && n < 0)
    return `${field.label} cannot be negative.`;
  if (field.domain === "probability" && (n < 0 || n > 1))
    return "The steric factor must be between 0 and 1.";
  return "";
}
export function solve(mode: Mode, raw: Record<string, string>) {
  const values: Values = {};
  const fail = (error: string) => ({ answer: 0, error });
  for (const input of mode.inputs) {
    const value = raw[input.name]?.trim();
    if (!value || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value))
      return fail(`Enter a number for ${input.label}.`);
    const n = Number(value);
    const problem = invalid(input, n);
    if (problem) return fail(problem);
    values[input.name] = n;
  }
  if (
    mode.fields === calculators["rate-law"] ||
    mode.fields === calculators["pseudo-first"]
  ) {
    if ((values.a === 0 && values.x < 0) || (values.b === 0 && values.y < 0))
      return fail("A negative order requires a nonzero concentration.");
    if (
      (mode.target.name === "a" && values.x === 0) ||
      (mode.target.name === "b" && values.y === 0)
    )
      return fail("A zero-order rate cannot determine that concentration.");
  }
  const answer = mode.target.compute!(values);
  return { answer, error: invalid(mode.target, answer) };
}
