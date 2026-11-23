import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example } from "./topic-ui";

/* ------------------------------------------------------------------ */
/* Small inline diagrams (SVG, no image files needed)                  */
/* ------------------------------------------------------------------ */

/** Acyl group R-C(=O)-Z drawn as a skeletal structure. */
function AcylDiagram({ z, anhydride = false }: { z?: string; anhydride?: boolean }) {
  const line = { stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const };
  const label = { fill: "currentColor", fontSize: 14 };

  if (anhydride) {
    return (
      <svg
        viewBox="0 0 190 80"
        className="h-16 w-auto text-neutral-800"
        role="img"
        aria-label="Acid anhydride structure"
      >
        <line x1="47.5" y1="45" x2="47.5" y2="22" {...line} />
        <line x1="52.5" y1="45" x2="52.5" y2="22" {...line} />
        <text x="50" y="18" textAnchor="middle" {...label}>O</text>
        <line x1="50" y1="45" x2="24" y2="62" {...line} />
        <text x="20" y="69" textAnchor="end" {...label}>R</text>
        <line x1="50" y1="45" x2="80" y2="62" {...line} />
        <text x="86" y="70" textAnchor="middle" {...label}>O</text>
        <line x1="92" y1="62" x2="122" y2="45" {...line} />
        <line x1="119.5" y1="45" x2="119.5" y2="22" {...line} />
        <line x1="124.5" y1="45" x2="124.5" y2="22" {...line} />
        <text x="122" y="18" textAnchor="middle" {...label}>O</text>
        <line x1="122" y1="45" x2="148" y2="62" {...line} />
        <text x="152" y="69" textAnchor="start" {...label}>R′</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 80"
      className="h-16 w-auto text-neutral-800"
      role="img"
      aria-label={`Acyl group R-CO-${z}`}
    >
      <line x1="67.5" y1="45" x2="67.5" y2="22" {...line} />
      <line x1="72.5" y1="45" x2="72.5" y2="22" {...line} />
      <text x="70" y="18" textAnchor="middle" {...label}>O</text>
      <line x1="70" y1="45" x2="44" y2="62" {...line} />
      <text x="40" y="69" textAnchor="end" {...label}>R</text>
      <line x1="70" y1="45" x2="96" y2="62" {...line} />
      <text x="100" y="69" textAnchor="start" {...label}>{z}</text>
    </svg>
  );
}

/** Ring skeleton (benzene-type or saturated) with labelled substituents.
 *  Vertex 0 is the top; vertices run clockwise. A label starting with "="
 *  is drawn as a double bond (for example "=O" for a ring ketone). */
type RingProps = {
  n?: number;
  aromatic?: boolean;
  subs: Record<number, string>;
  name: string;
  iupac?: string;
};

const CX = 75;
const CY = 65;
const RR = 28;

function vertex(k: number, n: number, r: number) {
  const a = ((-90 + (360 / n) * k) * Math.PI) / 180;
  return {
    x: CX + r * Math.cos(a),
    y: CY + r * Math.sin(a),
    cos: Math.cos(a),
    sin: Math.sin(a),
  };
}

function RingDiagram({ n = 6, aromatic = false, subs, name, iupac }: RingProps) {
  const pts = Array.from({ length: n }, (_, k) => vertex(k, n, RR));
  const outline = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const inner = aromatic
    ? [0, 2, 4].map((k) => ({ a: vertex(k, n, RR - 6), b: vertex(k + 1, n, RR - 6) }))
    : [];

  return (
    <figure className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-2 text-center">
      <svg
        viewBox="0 0 150 130"
        className="h-28 w-auto text-neutral-800"
        role="img"
        aria-label={name}
      >
        <polygon
          points={outline}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {inner.map((d, i) => (
          <line
            key={i}
            x1={d.a.x}
            y1={d.a.y}
            x2={d.b.x}
            y2={d.b.y}
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        ))}
        {Object.entries(subs).map(([key, raw]) => {
          const k = Number(key);
          const v = pts[k];
          const isDouble = raw.startsWith("=");
          const text = isDouble ? raw.slice(1) : raw;
          const e = vertex(k, n, RR + 15);
          const anchor = v.cos > 0.3 ? "start" : v.cos < -0.3 ? "end" : "middle";
          const tx = e.x + (anchor === "start" ? 2 : anchor === "end" ? -2 : 0);
          const ty = e.y + 4 + 7 * v.sin;
          const px = -v.sin * 2.2;
          const py = v.cos * 2.2;
          return (
            <g key={key}>
              {isDouble ? (
                <>
                  <line
                    x1={v.x + px}
                    y1={v.y + py}
                    x2={e.x + px}
                    y2={e.y + py}
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                  />
                  <line
                    x1={v.x - px}
                    y1={v.y - py}
                    x2={e.x - px}
                    y2={e.y - py}
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <line
                  x1={v.x}
                  y1={v.y}
                  x2={e.x}
                  y2={e.y}
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              )}
              <text x={tx} y={ty} textAnchor={anchor} fontSize={11} fill="currentColor">
                {text}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 text-xs leading-5">
        <span className="font-medium text-neutral-900">{name}</span>
        {iupac && (
          <>
            <br />
            <span className="text-neutral-600">{iupac}</span>
          </>
        )}
      </figcaption>
    </figure>
  );
}

/** Planar view of the carbonyl group: 120° angles and the dipole. */
function CarbonylPlaneDiagram() {
  const line = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const };
  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full max-w-sm text-neutral-800"
      role="img"
      aria-label="Trigonal planar carbonyl group with 120 degree bond angles and a C to O dipole"
    >
      <defs>
        <marker
          id="cp-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M0 0L10 5L0 10z" fill="currentColor" />
        </marker>
      </defs>

      {/* C=O double bond */}
      <line x1="143" y1="106" x2="223" y2="106" {...line} />
      <line x1="143" y1="114" x2="223" y2="114" {...line} />
      {/* C-R and C-R' */}
      <line x1="124.5" y1="100.5" x2="100" y2="57.7" {...line} />
      <line x1="124.5" y1="119.5" x2="100" y2="162.3" {...line} />

      {/* atom labels */}
      <text x="130" y="116" textAnchor="middle" fontSize="17" fill="currentColor">C</text>
      <text x="235" y="116" textAnchor="middle" fontSize="17" fill="currentColor">O</text>
      <text x="95" y="53" textAnchor="middle" fontSize="17" fill="currentColor">R</text>
      <text x="95" y="177" textAnchor="middle" fontSize="17" fill="currentColor">R′</text>

      {/* 120 degree arcs */}
      <path d="M158 110 A28 28 0 0 0 116 85.8" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
      <path d="M158 110 A28 28 0 0 1 116 134.2" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
      <path d="M116 85.8 A28 28 0 0 0 116 134.2" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
      <text x="156" y="72" textAnchor="middle" fontSize="11" fill="currentColor">120°</text>
      <text x="156" y="156" textAnchor="middle" fontSize="11" fill="currentColor">120°</text>
      <text x="76" y="114" textAnchor="middle" fontSize="11" fill="currentColor">120°</text>

      {/* dipole arrow */}
      <line x1="130" y1="196" x2="235" y2="196" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cp-arrow)" />
      <line x1="130" y1="190" x2="130" y2="202" stroke="currentColor" strokeWidth="1.6" />
      <text x="130" y="220" textAnchor="middle" fontSize="13" fill="currentColor">δ+</text>
      <text x="235" y="220" textAnchor="middle" fontSize="13" fill="currentColor">δ−</text>
      <text x="182" y="188" textAnchor="middle" fontSize="11" fill="currentColor">dipole</text>
    </svg>
  );
}

/** Side view: sigma framework in the plane, pi cloud above and below. */
function CarbonylOrbitalDiagram() {
  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full max-w-sm text-neutral-800"
      role="img"
      aria-label="Side view of the carbonyl group showing the sigma bond and the pi cloud above and below the plane"
    >
      {/* molecular plane seen edge-on */}
      <line x1="20" y1="115" x2="320" y2="115" stroke="currentColor" strokeWidth="1" strokeDasharray="5 4" opacity="0.5" />
      <text x="22" y="134" fontSize="10" fill="currentColor" opacity="0.7">molecular plane (edge-on)</text>

      {/* pi cloud above and below */}
      <ellipse cx="172" cy="68" rx="82" ry="26" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="172" cy="162" rx="82" ry="26" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" />
      <text x="172" y="72" textAnchor="middle" fontSize="12" fill="currentColor">π cloud (above)</text>
      <text x="172" y="166" textAnchor="middle" fontSize="12" fill="currentColor">π cloud (below)</text>

      {/* sigma bond and atoms */}
      <line x1="105" y1="115" x2="240" y2="115" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="105" cy="115" r="9" fill="currentColor" />
      <circle cx="240" cy="115" r="9" fill="currentColor" />
      <text x="105" y="102" textAnchor="middle" fontSize="13" fill="currentColor">C</text>
      <text x="240" y="102" textAnchor="middle" fontSize="13" fill="currentColor">O</text>
      <text x="172" y="106" textAnchor="middle" fontSize="11" fill="currentColor">σ</text>

      {/* substituents in the plane */}
      <line x1="96" y1="115" x2="60" y2="115" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <text x="40" y="119" textAnchor="middle" fontSize="13" fill="currentColor">R, R′</text>

      {/* lone pairs on oxygen */}
      <circle cx="262" cy="104" r="2.2" fill="currentColor" />
      <circle cx="268" cy="104" r="2.2" fill="currentColor" />
      <circle cx="262" cy="126" r="2.2" fill="currentColor" />
      <circle cx="268" cy="126" r="2.2" fill="currentColor" />
      <text x="280" y="119" fontSize="10" fill="currentColor">lone pairs</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const importance = [
  {
    name: "Biochemical processes",
    text: "Glucose is an aldehyde sugar and fructose is a ketone sugar. Retinal (vision) and steroid hormones such as progesterone contain carbonyl groups. Fatty acids and amino acids are carboxylic acids.",
  },
  {
    name: "Fragrance and flavour",
    text: "Vanillin (vanilla), cinnamaldehyde (cinnamon) and benzaldehyde (almond) give natural smell and taste.",
  },
  {
    name: "Food and pharmaceuticals",
    text: "Used as flavouring agents in food products and in medicines.",
  },
  {
    name: "Solvents",
    text: "Acetone (propanone) dissolves many organic compounds and is a common solvent.",
  },
  {
    name: "Raw materials",
    text: "Used to make adhesives, paints, resins, perfumes, plastics (such as bakelite) and fabrics.",
  },
];

const familyRows = [
  { cls: "Aldehyde", z: "H", general: String.raw`\mathrm{R{-}CHO}`, ex: String.raw`\text{Ethanal, }\mathrm{CH_3CHO}` },
  { cls: "Ketone", z: "R′", general: String.raw`\mathrm{R{-}CO{-}R'}`, ex: String.raw`\text{Propanone, }\mathrm{CH_3COCH_3}` },
  { cls: "Carboxylic acid", z: "OH", general: String.raw`\mathrm{R{-}COOH}`, ex: String.raw`\text{Ethanoic acid, }\mathrm{CH_3COOH}` },
  { cls: "Acyl halide", z: "X", general: String.raw`\mathrm{R{-}COX}`, ex: String.raw`\text{Ethanoyl chloride, }\mathrm{CH_3COCl}` },
  { cls: "Amide", z: "NH₂", general: String.raw`\mathrm{R{-}CONH_2}`, ex: String.raw`\text{Ethanamide, }\mathrm{CH_3CONH_2}` },
  { cls: "Ester", z: "OR′", general: String.raw`\mathrm{R{-}COOR'}`, ex: String.raw`\text{Ethyl ethanoate, }\mathrm{CH_3COOC_2H_5}` },
  { cls: "Acid anhydride", z: "", general: String.raw`\mathrm{(RCO)_2O}`, ex: String.raw`\text{Ethanoic anhydride, }\mathrm{(CH_3CO)_2O}` },
];

const acidToAldehyde = [
  { acid: "Formic acid", ald: "Formaldehyde", f: String.raw`\mathrm{HCHO}` },
  { acid: "Acetic acid", ald: "Acetaldehyde", f: String.raw`\mathrm{CH_3CHO}` },
  { acid: "Propionic acid", ald: "Propionaldehyde", f: String.raw`\mathrm{CH_3CH_2CHO}` },
  { acid: "Butyric acid", ald: "Butyraldehyde", f: String.raw`\mathrm{CH_3CH_2CH_2CHO}` },
  { acid: "Benzoic acid", ald: "Benzaldehyde", f: String.raw`\mathrm{C_6H_5CHO}` },
];

const ketoneCommon = [
  { f: String.raw`\mathrm{CH_3COCH_3}`, rule: "Two methyl groups on C=O", name: "Dimethyl ketone = acetone" },
  { f: String.raw`\mathrm{CH_3COCH_2CH_3}`, rule: "Alkyl groups in alphabetical order, then ketone", name: "Ethyl methyl ketone" },
  { f: String.raw`\mathrm{CH_3CH_2COCH_2CH_3}`, rule: "Same group twice, so use di", name: "Diethyl ketone" },
  { f: String.raw`\mathrm{C_6H_5COCH_3}`, rule: "Acyl group acetyl + phenone", name: "Acetophenone" },
  { f: String.raw`\mathrm{C_6H_5COCH_2CH_3}`, rule: "Acyl group propionyl + phenone", name: "Propiophenone" },
  { f: String.raw`\mathrm{C_6H_5COC_6H_5}`, rule: "Acyl group benzoyl + phenone", name: "Benzophenone" },
];

const aldehydeNames = [
  { f: String.raw`\mathrm{HCHO}`, common: "Formaldehyde", iupac: "Methanal" },
  { f: String.raw`\mathrm{CH_3CHO}`, common: "Acetaldehyde", iupac: "Ethanal" },
  { f: String.raw`\mathrm{CH_3CH_2CHO}`, common: "Propionaldehyde", iupac: "Propanal" },
  { f: String.raw`\mathrm{CH_3CH_2CH_2CHO}`, common: "Butyraldehyde", iupac: "Butanal" },
  { f: String.raw`\mathrm{(CH_3)_2CHCHO}`, common: "Isobutyraldehyde", iupac: "2-Methylpropanal" },
  { f: String.raw`\mathrm{CH_3CH{=}CHCHO}`, common: "Crotonaldehyde", iupac: "But-2-enal" },
  { f: String.raw`\mathrm{C_6H_5CHO}`, common: "Benzaldehyde", iupac: "Benzenecarbaldehyde" },
];

const ketoneNames = [
  { f: String.raw`\mathrm{CH_3COCH_3}`, common: "Acetone", iupac: "Propanone" },
  { f: String.raw`\mathrm{CH_3COCH_2CH_3}`, common: "Ethyl methyl ketone", iupac: "Butanone" },
  { f: String.raw`\mathrm{CH_3CH_2COCH_2CH_3}`, common: "Diethyl ketone", iupac: "Pentan-3-one" },
  { f: String.raw`\mathrm{C_6H_5COCH_3}`, common: "Acetophenone", iupac: "1-Phenylethan-1-one" },
  { f: String.raw`\mathrm{C_6H_5COCH_2CH_3}`, common: "Propiophenone", iupac: "1-Phenylpropan-1-one" },
  { f: String.raw`\mathrm{C_6H_5COC_6H_5}`, common: "Benzophenone", iupac: "Diphenylmethanone" },
];

const priorityRows = [
  { g: String.raw`\mathrm{{-}COOH}`, cls: "Carboxylic acid", suffix: "-oic acid", prefix: "carboxy" },
  { g: String.raw`\mathrm{{-}CHO}`, cls: "Aldehyde", suffix: "-al", prefix: "formyl or oxo" },
  { g: String.raw`\mathrm{>C{=}O}`, cls: "Ketone", suffix: "-one", prefix: "oxo" },
  { g: String.raw`\mathrm{{-}OH}`, cls: "Alcohol", suffix: "-ol", prefix: "hydroxy" },
];

const reverseNaming = [
  { name: "2-Methylbutanal", f: String.raw`\mathrm{CH_3CH_2CH(CH_3)CHO}`, how: "Four-carbon chain, CHO is C-1, methyl on C-2." },
  { name: "3-Methylbutanal", f: String.raw`\mathrm{(CH_3)_2CHCH_2CHO}`, how: "CHO is C-1, methyl on C-3." },
  { name: "3-Methylpentanal", f: String.raw`\mathrm{CH_3CH_2CH(CH_3)CH_2CHO}`, how: "Five-carbon chain, CHO is C-1, methyl on C-3." },
  { name: "4-Chloropentan-2-one", f: String.raw`\mathrm{CH_3COCH_2CH(Cl)CH_3}`, how: "C=O on C-2, chlorine on C-4." },
  { name: "1-Phenylpentan-1-one", f: String.raw`\mathrm{C_6H_5CO(CH_2)_3CH_3}`, how: "Pentane chain with C=O at C-1 carrying a phenyl group." },
  { name: "p-Methylbenzaldehyde", f: String.raw`\mathrm{4\text{-}CH_3C_6H_4CHO}`, how: "CHO on the ring (C-1), methyl para to it." },
];

/* ------------------------------------------------------------------ */
/* Topic                                                               */
/* ------------------------------------------------------------------ */

export default function IntroductionNomenclatureAndStructureOfTheCarbonylGroupTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 1.1 */}
      <Section topic={1} n={1} title="The carbonyl family">
        <p>
          Aldehydes, ketones and carboxylic acids all contain the{" "}
          <strong>carbonyl group</strong>, <M tex="\mathrm{C{=}O}" />. What is attached to
          the carbonyl carbon decides the family.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Aldehyde:</strong> the carbonyl carbon is bonded to H and to R (or
            to H in methanal). The group <M tex="\mathrm{{-}CHO}" /> is always at the end
            of a chain.
          </li>
          <li>
            <strong>Ketone:</strong> the carbonyl carbon is bonded to two carbon groups,
            R and R′, which may be the same or different (alkyl or aryl).
          </li>
          <li>
            <strong>Carboxylic acid:</strong> the carbonyl carbon is bonded to R and OH.
          </li>
        </ul>

        <Table
          minWidth="min-w-[640px]"
          head={["Class", "Structure", "General formula", "Example"]}
          rows={familyRows.map((r) => [
            r.cls,
            r.cls === "Acid anhydride" ? (
              <AcylDiagram key="s" anhydride />
            ) : (
              <AcylDiagram key="s" z={r.z} />
            ),
            <M key="g" tex={r.general} />,
            <M key="e" tex={r.ex} />,
          ])}
        />

        <Note>
          In every structure above, R is H, an alkyl group or an aryl group (H only for
          methanal and methanoic acid). Aldehydes and ketones have H or carbon on the
          carbonyl carbon, so they mainly undergo <strong>addition</strong>. In acids and
          their derivatives the carbonyl carbon carries a hetero-atom group (OH, X, NH₂,
          OR′), so <strong>substitution</strong> is possible.
        </Note>
      </Section>

      {/* 1.2 */}
      <Section topic={1} n={2} title="Importance of carbonyl compounds">
        <dl className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          {importance.map((f) => (
            <div
              key={f.name}
              className="grid gap-1 px-4 py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-4"
            >
              <dt className="text-sm font-medium text-neutral-900">{f.name}</dt>
              <dd className="text-sm leading-6 text-neutral-700">{f.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 1.3 */}
      <Section topic={1} n={3} title="Common (trivial) names">
        <Box title="Aldehydes: replace -ic acid with -aldehyde">
          <p className="text-neutral-700">
            The common name of most aldehydes comes from the common name of the
            carboxylic acid with the same number of carbons. Drop <strong>-ic acid</strong>{" "}
            and add <strong>-aldehyde</strong>.
          </p>
          <div className="mt-3">
            <Table
              minWidth="min-w-[440px]"
              head={["Acid (common name)", "Aldehyde (common name)", "Formula"]}
              rows={acidToAldehyde.map((r) => [
                r.acid,
                r.ald,
                <M key="f" tex={r.f} />,
              ])}
            />
          </div>
        </Box>

        <Box title="Greek letters mark the position of substituents" tone="muted">
          <p className="text-neutral-700">
            The carbonyl carbon is not labelled. The carbon next to it is{" "}
            <M tex="\alpha" />, then <M tex="\beta" />, <M tex="\gamma" />,{" "}
            <M tex="\delta" /> and so on.
          </p>
          <div className="mt-2">
            <Formula expression={String.raw`\underset{\gamma}{\mathrm{CH_3}}-\underset{\beta}{\mathrm{CH(Br)}}-\underset{\alpha}{\mathrm{CH_2}}-\mathrm{CHO}\qquad \beta\text{-Bromobutyraldehyde}`} />
          </div>
          <p className="mt-1 text-neutral-700">
            The IUPAC name of this compound is <strong>3-bromobutanal</strong>.
          </p>
        </Box>

        <Box title="Ketones">
          <p className="text-neutral-700">
            Name the two groups on the carbonyl carbon (alphabetical order), then add{" "}
            <strong>ketone</strong>. Alkyl phenyl ketones are named by the{" "}
            <strong>acyl group + phenone</strong>.
          </p>
          <div className="mt-3">
            <Table
              minWidth="min-w-[520px]"
              head={["Ketone", "How it is named", "Common name"]}
              rows={ketoneCommon.map((r) => [
                <M key="f" tex={r.f} />,
                r.rule,
                r.name,
              ])}
            />
          </div>
        </Box>

        <p className="font-medium text-neutral-900">Aromatic carbonyl compounds</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <RingDiagram subs={{ 0: "CHO" }} aromatic name="Benzaldehyde" iupac="Benzenecarbaldehyde" />
          <RingDiagram subs={{ 0: "CHO", 1: "OH" }} aromatic name="Salicylaldehyde" iupac="2-Hydroxybenzaldehyde" />
          <RingDiagram subs={{ 0: "CHO", 2: "OCH₃", 3: "OH" }} aromatic name="Vanillin" iupac="4-Hydroxy-3-methoxybenzaldehyde" />
          <RingDiagram subs={{ 0: "CH=CH–CHO" }} aromatic name="Cinnamaldehyde" iupac="3-Phenylprop-2-enal" />
          <RingDiagram subs={{ 0: "COCH₃" }} aromatic name="Acetophenone" iupac="1-Phenylethan-1-one" />
          <RingDiagram subs={{ 0: "COCH₂CH₃" }} aromatic name="Propiophenone" iupac="1-Phenylpropan-1-one" />
        </div>
        <Note>
          Benzophenone (<M tex="\mathrm{C_6H_5COC_6H_5}" />) has two phenyl rings on the
          carbonyl carbon. Its IUPAC name is diphenylmethanone.
        </Note>
      </Section>

      {/* 1.4 */}
      <Section topic={1} n={4} title="IUPAC nomenclature: rules">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Aldehydes">
            <Formula expression={String.raw`\text{Alkane}\ \xrightarrow{\ -\mathrm{e}\ +\ \mathrm{al}\ }\ \text{Alkanal}`} />
            <p className="mt-2 text-neutral-700">
              The longest chain must <strong>include the CHO carbon</strong>, which is
              always <strong>C-1</strong>. Its locant is not written (propanal, not
              1-propanal).
            </p>
          </Box>
          <Box title="Ketones">
            <Formula expression={String.raw`\text{Alkane}\ \xrightarrow{\ -\mathrm{e}\ +\ \mathrm{one}\ }\ \text{Alkanone}`} />
            <p className="mt-2 text-neutral-700">
              Number from the end <strong>nearer to the C=O</strong> so that it gets the
              lowest locant, and write the locant (pentan-2-one). Propanone needs none.
            </p>
          </Box>
        </div>

        <Box title="Step-by-step method" tone="muted">
          <ol className="list-decimal space-y-1.5 pl-5 text-neutral-700">
            <li>Find the longest chain that contains the carbonyl carbon.</li>
            <li>
              Number it: C-1 is the CHO carbon (aldehyde), or the end that gives the C=O the
              lowest number (ketone).
            </li>
            <li>
              Name and locate every substituent. List prefixes in{" "}
              <strong>alphabetical order</strong>. Ignore di-, tri- when alphabetising.
            </li>
            <li>
              If there is a C=C, keep it in the name: <em>pent-3-en-2-one</em>. The C=O gets
              the lowest number first, then the C=C.
            </li>
            <li>
              The final -e of the alkane is dropped <strong>only before a vowel</strong>:
              propan<strong>al</strong>, butan<strong>one</strong>. It is kept before a
              consonant: butane<strong>dial</strong>, pentane-2,4-<strong>dione</strong>,
              ethane<strong>carb</strong>aldehyde.
            </li>
          </ol>
        </Box>

        <Box title="Cyclic and aromatic compounds">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>CHO on a ring:</strong> add the suffix <em>carbaldehyde</em> after the
              full name of the ring. The ring carbon bearing CHO is C-1. Benzene gives{" "}
              <strong>benzenecarbaldehyde</strong> (benzaldehyde).
            </li>
            <li>
              <strong>C=O inside a ring:</strong> name it cycloalkanone. The carbonyl carbon is
              C-1, so no locant is needed for it.
            </li>
            <li>
              <strong>Several CHO groups on a chain:</strong> use tri-, di- before carbaldehyde.
            </li>
          </ul>
        </Box>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <RingDiagram n={5} subs={{ 0: "=O", 2: "CH₃" }} name="3-Methylcyclopentanone" />
          <RingDiagram n={6} subs={{ 0: "=O", 1: "C₂H₅" }} name="2-Ethylcyclohexanone" />
          <RingDiagram n={5} subs={{ 0: "CHO" }} name="Cyclopentanecarbaldehyde" />
          <RingDiagram subs={{ 0: "CHO", 3: "NO₂" }} aromatic name="4-Nitrobenzaldehyde" iupac="4-Nitrobenzenecarbaldehyde" />
        </div>

        <Box title="Propane-1,2,3-tricarbaldehyde" tone="muted">
          <Formula expression={String.raw`\mathrm{OHC{-}CH_2{-}CH(CHO){-}CH_2{-}CHO}`} />
          <p className="mt-1 text-neutral-700">
            Each of the three carbons of propane carries one CHO group, hence 1,2,3.
          </p>
        </Box>

        <Box title="Which group gets the suffix? (priority order)">
          <Table
            minWidth="min-w-[480px]"
            head={["Group", "Class", "As suffix", "As prefix"]}
            rows={priorityRows.map((r) => [
              <M key="g" tex={r.g} />,
              r.cls,
              r.suffix,
              r.prefix,
            ])}
          />
          <p className="mt-2 text-neutral-700">
            Higher priority group takes the suffix. The lower one becomes a prefix. So a
            ketone group in an aldehyde is written <strong>oxo</strong>, and an OH in a
            ketone is written <strong>hydroxy</strong>.
          </p>
        </Box>
      </Section>

      {/* 1.5 */}
      <Section topic={1} n={5} title="Naming practice">
        <div className="grid gap-3 lg:grid-cols-3">
          <Example
            title="Example: aldehyde with halogen"
            problem={<M tex={String.raw`\mathrm{CH_3CH_2CH_2CH(Br)CH(CH_3)CH_2CHO}`} />}
            solution={String.raw`\begin{aligned}
&\text{Chain: 7 C, so heptanal; CHO = C-1} \\[4pt]
&\text{Br on C-4, CH}_3\text{ on C-3} \\[4pt]
&\text{Alphabetical: bromo before methyl} \\[4pt]
&\Rightarrow \textbf{4-Bromo-3-methylheptanal}
\end{aligned}`}
          />
          <Example
            title="Example: ketone with halogen"
            problem={<M tex={String.raw`\mathrm{CH_3COCH_2CH(Cl)CH_3}`} />}
            solution={String.raw`\begin{aligned}
&\text{Chain: 5 C, so pentanone} \\[4pt]
&\text{From the left, C=O is C-2; from the right, C-4} \\[4pt]
&\text{Choose C-2; Cl is then on C-4} \\[4pt]
&\Rightarrow \textbf{4-Chloropentan-2-one}
\end{aligned}`}
          />
          <Example
            title="Example: unsaturated ketone"
            problem={<M tex={String.raw`\mathrm{(CH_3)_2C{=}CHCOCH_3}`} />}
            solution={String.raw`\begin{aligned}
&\text{Chain: 5 C; C=O on C-2, C=C on C-3} \\[4pt]
&\text{CH}_3\text{ on C-4} \\[4pt]
&\Rightarrow \textbf{4-Methylpent-3-en-2-one}
\end{aligned}`}
          />
          <Example
            title="Example: aldehyde + ketone"
            problem={<M tex={String.raw`\mathrm{CH_3CH_2COCH_2CHO}`} />}
            solution={String.raw`\begin{aligned}
&\text{CHO outranks C=O, so aldehyde is the suffix} \\[4pt]
&\text{C=O becomes oxo on C-3} \\[4pt]
&\Rightarrow \textbf{3-Oxopentanal}
\end{aligned}`}
          />
          <Example
            title="Example: ketone + alcohol"
            problem={<M tex={String.raw`\mathrm{(CH_3)_2C(OH)CH_2COCH_3}`} />}
            solution={String.raw`\begin{aligned}
&\text{Ketone outranks alcohol; C=O on C-2} \\[4pt]
&\text{OH and CH}_3\text{ both on C-4} \\[4pt]
&\Rightarrow \textbf{4-Hydroxy-4-methylpentan-2-one}
\end{aligned}`}
          />
          <Example
            title="Example: alkyl phenyl ketone"
            problem={<M tex={String.raw`\mathrm{C_6H_5COCH_2CH_3}`} />}
            solution={String.raw`\begin{aligned}
&\text{Propane chain; C=O on C-1; phenyl on C-1} \\[4pt]
&\Rightarrow \textbf{1-Phenylpropan-1-one}\ (\text{propiophenone})
\end{aligned}`}
          />
        </div>

        <p className="font-medium text-neutral-900">Reading a name backwards (name to structure)</p>
        <Table
          minWidth="min-w-[600px]"
          head={["IUPAC name", "Condensed structure", "How to read it"]}
          rows={reverseNaming.map((r) => [
            r.name,
            <M key="f" tex={r.f} />,
            r.how,
          ])}
        />

        <Note>
          <strong>Common mistakes:</strong> writing a locant for an aldehyde (1-propanal),
          numbering a ketone from the wrong end, ignoring alphabetical order of prefixes, and
          forgetting that CHO outranks C=O (use oxo, not -one, when both are present).
        </Note>

        <Box title="Functional isomerism" tone="muted">
          <p className="text-neutral-700">
            An aldehyde and a ketone with the same molecular formula are{" "}
            <strong>functional isomers</strong>.
          </p>
          <div className="mt-2">
            <Formula expression={String.raw`\underset{\text{propanal}}{\mathrm{CH_3CH_2CHO}}\ \ \text{and}\ \ \underset{\text{propanone}}{\mathrm{CH_3COCH_3}}\qquad (\mathrm{C_3H_6O})`} />
          </div>
        </Box>

        <p className="font-medium text-neutral-900">Common and IUPAC names at a glance</p>
        <div className="grid gap-3 lg:grid-cols-2">
          <Table
            minWidth="min-w-[400px]"
            head={["Aldehyde", "Common", "IUPAC"]}
            rows={aldehydeNames.map((r) => [
              <M key="f" tex={r.f} />,
              r.common,
              r.iupac,
            ])}
          />
          <Table
            minWidth="min-w-[400px]"
            head={["Ketone", "Common", "IUPAC"]}
            rows={ketoneNames.map((r) => [
              <M key="f" tex={r.f} />,
              r.common,
              r.iupac,
            ])}
          />
        </div>
      </Section>

      {/* 1.6 */}
      <Section topic={1} n={6} title="Structure of the carbonyl group">
        <p>
          The carbonyl carbon is <strong>sp² hybridised</strong>. It forms three σ bonds (to
          O, R and R′ or H) that lie in <strong>one plane</strong> at about{" "}
          <strong>120°</strong>, so the geometry around it is <strong>trigonal planar</strong>.
        </p>

        <Box title="Hybridisation of the carbonyl carbon">
          <Table
            minWidth="min-w-[480px]"
            head={["Stage", "Valence electrons of carbon"]}
            rows={[
              ["Ground state", <M key="a" tex="2s^{2}\ 2p_x^{1}\ 2p_y^{1}" />],
              ["Excited state", <M key="b" tex="2s^{1}\ 2p_x^{1}\ 2p_y^{1}\ 2p_z^{1}" />],
              [
                "After sp² hybridisation",
                <M key="c" tex="(sp^{2})^{1}\ (sp^{2})^{1}\ (sp^{2})^{1}\ \ 2p_z^{1}" />,
              ],
            ]}
          />
          <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-700">
            <li>
              Three sp² orbitals form three <M tex="\sigma" /> bonds (with O, R and R′/H).
            </li>
            <li>
              The unhybridised <M tex="2p_z" /> orbital stays perpendicular to the plane.
            </li>
            <li>
              <M tex="2p_z" /> of carbon overlaps sideways with <M tex="2p_z" /> of oxygen to
              form the <M tex="\pi" /> bond.
            </li>
          </ul>
        </Box>

        <Note>
          A π bond is never formed by hybrid orbitals. It always comes from sideways overlap
          of unhybridised p orbitals. Oxygen uses one half-filled p orbital for the σ bond and
          another for the π bond, and it keeps two lone pairs.
        </Note>

        <div className="grid gap-4 lg:grid-cols-2">
          <figure className="rounded-lg border border-neutral-200 bg-white p-3">
            <CarbonylPlaneDiagram />
            <figcaption className="mt-1 text-xs leading-5 text-neutral-600">
              Top view: C, O, R and R′ lie in one plane with 120° angles. The dipole points
              from C (δ+) to O (δ−).
            </figcaption>
          </figure>
          <figure className="rounded-lg border border-neutral-200 bg-white p-3">
            <CarbonylOrbitalDiagram />
            <figcaption className="mt-1 text-xs leading-5 text-neutral-600">
              Side view: the σ bond lies in the plane. The π cloud lies above and below the
              plane.
            </figcaption>
          </figure>
        </div>

        <Table
          minWidth="min-w-[480px]"
          head={["Feature", "Carbonyl group"]}
          rows={[
            ["Hybridisation of C", <M key="a" tex="sp^{2}" />],
            ["Shape around C", "Trigonal planar"],
            ["Bond angle", "About 120°"],
            ["σ bonds at carbon", "Three (to O, R and R′ or H)"],
            ["π bond", "One, perpendicular to the plane of the σ bonds"],
            ["Lone pairs on O", "Two"],
            ["Polarity", <M key="b" tex="\overset{\delta+}{\mathrm{C}}{=}\overset{\delta-}{\mathrm{O}}" />],
          ]}
        />
      </Section>

      {/* 1.7 */}
      <Section topic={1} n={7} title="Polarity of the carbonyl group">
        <p>
          Oxygen is much more electronegative than carbon, so the π electrons are pulled
          towards oxygen. The C=O bond is therefore strongly polar. This is described by two
          resonance forms:
        </p>
        <Formula expression={String.raw`\overset{\delta+}{\mathrm{C}}{=}\overset{\delta-}{\mathrm{O}}\ \ \longleftrightarrow\ \ \overset{+}{\mathrm{C}}{-}\overset{-}{\mathrm{O}}`} />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Carbon (δ+)">
            <p className="text-neutral-700">
              Electron-poor, so it is the <strong>electrophile</strong> (Lewis acid). It is
              attacked by nucleophiles.
            </p>
          </Box>
          <Box title="Oxygen (δ−)">
            <p className="text-neutral-700">
              Electron-rich, so it is the <strong>nucleophilic (Lewis base)</strong> site. It
              picks up H⁺ or a Lewis acid.
            </p>
          </Box>
        </div>

        <Table
          minWidth="min-w-[520px]"
          head={["", "C=C (alkene)", "C=O (carbonyl)"]}
          rows={[
            ["Polarity", "Non-polar", "Polar"],
            ["First attacked by", "Electrophile", "Nucleophile (at the carbon)"],
            ["Typical reaction", "Electrophilic addition", "Nucleophilic addition"],
          ]}
        />

        <Note>
          This polarity explains the physical properties (dipole–dipole attraction, higher
          boiling points) and the main chemical behaviour (nucleophilic addition) covered in the
          next topics.
        </Note>
      </Section>
    </div>
  );
}