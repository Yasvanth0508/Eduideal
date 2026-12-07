import React from "react";
import { Section, M, Formula, Table, Box } from "./topic-ui";

function OrbitalBoxes({
  label,
  boxes,
  hybridLabel,
}: {
  label: string;
  boxes: ("pair" | "up" | "ligand" | "empty")[];
  hybridLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="w-16 font-semibold text-neutral-700">{label}</span>
      <div className="flex flex-wrap items-center gap-1">
        {boxes.map((state, i) => (
          <div
            key={i}
            className={`flex h-7 w-7 items-center justify-center rounded border text-[11px] font-bold ${
              state === "ligand"
                ? "border-[#C0222E] bg-[#C0222E]/10 text-[#C0222E]"
                : "border-neutral-300 bg-white text-neutral-800"
            }`}
          >
            {state === "pair"
              ? "⇅"
              : state === "up"
                ? "↑"
                : state === "ligand"
                  ? "××"
                  : ""}
          </div>
        ))}
      </div>
      {hybridLabel && (
        <span className="rounded bg-neutral-100 px-2 py-0.5 font-semibold text-neutral-700">
          {hybridLabel}
        </span>
      )}
    </div>
  );
}

function NiCl4Diagram() {
  return (
    <div className="grid gap-3 md:grid-cols-[1.3fr_1fr]">
      <div className="space-y-2 rounded-lg border border-neutral-200 bg-neutral-50 p-3">
        <OrbitalBoxes
          label="3d⁸"
          boxes={["pair", "pair", "pair", "up", "up"]}
        />
        <OrbitalBoxes
          label="4s, 4p"
          boxes={["ligand", "ligand", "ligand", "ligand"]}
          hybridLabel="sp³ (4 Cl⁻ pairs)"
        />
      </div>
      <div className="flex flex-col items-center justify-center rounded-lg border border-neutral-200 bg-white p-3">
        <svg viewBox="0 0 160 115" className="h-24 w-36" aria-label="Tetrahedral [NiCl4]2-">
          <line x1="80" y1="62" x2="80" y2="18" stroke="#404040" strokeWidth="1.5" />
          <line x1="80" y1="62" x2="32" y2="90" stroke="#404040" strokeWidth="1.5" />
          <line x1="80" y1="62" x2="128" y2="90" stroke="#404040" strokeWidth="1.5" />
          <line x1="80" y1="62" x2="100" y2="102" stroke="#404040" strokeWidth="1.5" />
          <circle cx="80" cy="62" r="12" fill="#C0222E" />
          <text x="80" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            Ni
          </text>
          {[
            [80, 12, "Cl"],
            [22, 95, "Cl"],
            [138, 95, "Cl"],
            [106, 110, "Cl"],
          ].map(([x, y, t], i) => (
            <text
              key={i}
              x={Number(x)}
              y={Number(y)}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#171717"
            >
              {t}
            </text>
          ))}
          <text x="145" y="20" fontSize="11" fontWeight="700" fill="#C0222E">
            2−
          </text>
        </svg>
        <span className="text-xs font-semibold text-neutral-700">
          Tetrahedral <M tex="[\mathrm{NiCl_4}]^{2-}" />
        </span>
      </div>
    </div>
  );
}

function NiCN4Diagram() {
  return (
    <div className="grid gap-3 md:grid-cols-[1.3fr_1fr]">
      <div className="space-y-2 rounded-lg border border-neutral-200 bg-neutral-50 p-3">
        <OrbitalBoxes
          label="3d⁸"
          boxes={["pair", "pair", "pair", "pair", "ligand"]}
          hybridLabel="1 empty 3d"
        />
        <OrbitalBoxes
          label="4s, 4p"
          boxes={["ligand", "ligand", "ligand", "empty"]}
          hybridLabel="dsp² (4 CN⁻)"
        />
      </div>
      <div className="flex flex-col items-center justify-center rounded-lg border border-neutral-200 bg-white p-3">
        <svg viewBox="0 0 160 115" className="h-24 w-36" aria-label="Square planar [Ni(CN)4]2-">
          <polygon
            points="40,24 120,24 120,92 40,92"
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <line x1="80" y1="58" x2="40" y2="24" stroke="#404040" strokeWidth="1.5" />
          <line x1="80" y1="58" x2="120" y2="24" stroke="#404040" strokeWidth="1.5" />
          <line x1="80" y1="58" x2="40" y2="92" stroke="#404040" strokeWidth="1.5" />
          <line x1="80" y1="58" x2="120" y2="92" stroke="#404040" strokeWidth="1.5" />
          <circle cx="80" cy="58" r="12" fill="#C0222E" />
          <text x="80" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            Ni
          </text>
          {[
            [28, 22, "CN"],
            [132, 22, "CN"],
            [28, 100, "CN"],
            [132, 100, "CN"],
          ].map(([x, y, t], i) => (
            <text
              key={i}
              x={Number(x)}
              y={Number(y)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#171717"
            >
              {t}
            </text>
          ))}
          <text x="148" y="16" fontSize="11" fontWeight="700" fill="#C0222E">
            2−
          </text>
        </svg>
        <span className="text-xs font-semibold text-neutral-700">
          Square planar <M tex="[\mathrm{Ni(CN)_4}]^{2-}" />
        </span>
      </div>
    </div>
  );
}

function MiniGeometry({
  type,
}: {
  type: "linear" | "tet" | "sq" | "tbp" | "oct";
}) {
  if (type === "linear") {
    return <span className="font-mono text-xs font-semibold">X–A–X</span>;
  }
  if (type === "tet") {
    return (
      <svg viewBox="0 0 70 50" className="h-10 w-14" aria-label="Tetrahedron">
        <line x1="35" y1="28" x2="35" y2="7" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="28" x2="14" y2="41" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="28" x2="56" y2="41" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="28" x2="43" y2="45" stroke="#404040" strokeWidth="1.4" />
        <circle cx="35" cy="28" r="4" fill="#C0222E" />
      </svg>
    );
  }
  if (type === "sq") {
    return (
      <svg viewBox="0 0 70 50" className="h-10 w-14" aria-label="Square planar">
        <rect x="17" y="9" width="36" height="32" fill="none" stroke="#d4d4d4" strokeDasharray="2 2" />
        <line x1="35" y1="25" x2="17" y2="9" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="53" y2="9" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="17" y2="41" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="53" y2="41" stroke="#404040" strokeWidth="1.4" />
        <circle cx="35" cy="25" r="4" fill="#C0222E" />
      </svg>
    );
  }
  if (type === "tbp") {
    return (
      <svg viewBox="0 0 70 50" className="h-10 w-14" aria-label="Trigonal bipyramidal">
        <line x1="35" y1="25" x2="35" y2="6" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="35" y2="44" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="14" y2="25" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="52" y2="17" stroke="#404040" strokeWidth="1.4" />
        <line x1="35" y1="25" x2="52" y2="33" stroke="#404040" strokeWidth="1.4" />
        <circle cx="35" cy="25" r="4" fill="#C0222E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 70 50" className="h-10 w-14" aria-label="Octahedral">
      <line x1="35" y1="25" x2="35" y2="6" stroke="#404040" strokeWidth="1.4" />
      <line x1="35" y1="25" x2="35" y2="44" stroke="#404040" strokeWidth="1.4" />
      <line x1="35" y1="25" x2="16" y2="17" stroke="#404040" strokeWidth="1.4" />
      <line x1="35" y1="25" x2="54" y2="17" stroke="#404040" strokeWidth="1.4" />
      <line x1="35" y1="25" x2="16" y2="33" stroke="#404040" strokeWidth="1.4" />
      <line x1="35" y1="25" x2="54" y2="33" stroke="#404040" strokeWidth="1.4" />
      <circle cx="35" cy="25" r="4" fill="#C0222E" />
    </svg>
  );
}

export default function ValenceBondTheoryTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={9} n={1} title="Introduction">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            VBT explains the bonding in coordination compounds because the{" "}
            <M tex="d" />-orbitals of most transition metal complexes are
            incomplete.
          </li>
          <li>
            VBT considers orbital hybridisation, because the penultimate{" "}
            <M tex="d" />-orbitals are close in energy to the <M tex="s" /> and{" "}
            <M tex="p" /> orbitals of the outermost shell. This allows various
            types of hybridisation.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={2} title="Assumptions of VBT">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            The central metal ion has a number of empty orbitals that can accept
            electrons donated by the ligands. The coordination number of the
            metal ion for a specific complex is equal to the number of empty{" "}
            <M tex="d" />-orbitals.
          </li>
          <li>
            Strong bonds are formed when the metal orbitals and ligand orbitals
            overlap. The greater the extent of overlap, the more stable the
            complex. Different orbitals (<M tex="s" />, <M tex="p" /> and{" "}
            <M tex="d" />) hybridise to form a set of equivalent hybridised
            orbitals that participate in ligand bonding.
          </li>
          <li>
            Each ligand contributes two electrons to the central metal ion/atom.
          </li>
          <li>
            The inner orbitals contain non-bonding metal electrons that do not
            participate in chemical bonding.
          </li>
          <li>
            A complex is paramagnetic if it contains unpaired electrons. It is
            diamagnetic if it does not contain any unpaired electron.
          </li>
          <li>
            Under the influence of a strong ligand (<M tex="\mathrm{CN^-}" />,{" "}
            <M tex="\mathrm{CO}" />), electrons can be forced to pair up, thereby
            violating Hund&apos;s rule of multiplicity.
          </li>
        </ol>
      </Section>

      <Section topic={9} n={3} title="Inner and outer orbital complexes">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ A complex that uses <M tex="(n-1)d" /> orbitals in hybridisation
            is called an <strong>inner orbital complex</strong> (also called
            inner shell complex).
          </li>
          <li>
            ★ A complex that uses <M tex="nd" /> orbitals in hybridisation,
            without using <M tex="(n-1)d" /> orbitals, is called an{" "}
            <strong>outer orbital complex</strong> (also called outer shell
            complex).
          </li>
        </ul>
      </Section>

      <Section topic={9} n={4} title="Hybridisation for CN = 4">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Hybridisation <M tex="sp^3" /> gives a tetrahedral geometry (outer
            orbital complex).
          </li>
          <li>
            Hybridisation <M tex="dsp^2" /> gives a square planar geometry
            (inner orbital complex).
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Ligand strength for CN = 4
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Strong ligands:{" "}
            <M tex="\mathrm{NH_3,\ CO,\ Py,\ en,\ CN^-,\ NO_2^-,\ NO^+}" />
          </li>
          <li>
            Weak ligands:{" "}
            <M tex="\mathrm{F^-,\ Cl^-,\ Br^-,\ I^-,\ OH^-,\ H_2O,\ S^{2-},\ SCN^-}" />
          </li>
          <li>
            The strength of ligands is decided by the spectrochemical series.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={5} title="Tetrahedral complex (sp³, CN = 4)">
        <div className="space-y-4">
          <Box title="Example: [NiCl₄]²⁻">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                <M tex="{}_{28}\mathrm{Ni}^{2+}" /> has <M tex="3d^8" />.
                Because <M tex="\mathrm{Cl^-}" /> is a weak ligand, the
                electrons stay unpaired in the <M tex="3d" /> orbitals.
              </li>
            </ul>
            <div className="my-3">
              <NiCl4Diagram />
            </div>
            <p className="text-neutral-700">
              <strong>Note:</strong> because of unpaired electrons, this complex
              is paramagnetic and coloured. It is a high spin complex and an
              outer orbital complex.
            </p>
          </Box>

          <Box title="Example: [Ni(CN)₄]²⁻ (strong ligand, CN = 4)">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                Because <M tex="\mathrm{CN^-}" /> is a strong ligand, the
                electrons pair up in <M tex="3d" />, leaving one empty{" "}
                <M tex="3d" /> orbital. The <M tex="4s" /> and <M tex="4p" />{" "}
                orbitals then form four <M tex="dsp^2" /> hybrid orbitals.
              </li>
            </ul>
            <div className="my-3">
              <NiCN4Diagram />
            </div>
            <ul className="space-y-1 text-neutral-700">
              <li>★ Square planar</li>
              <li>★ Diamagnetic</li>
              <li>★ Inner orbital complex</li>
              <li>★ Low spin complex (no unpaired electrons are available)</li>
              <li>
                ★ <M tex="dsp^2" /> hybridisation
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      <Section topic={9} n={6} title="Complexes with CN = 6">
        <div className="grid gap-4 md:grid-cols-2">
          <Box title="Example: [Co(NH₃)₆]³⁺ (strong ligands)">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                Oxidation state: <M tex="x + 6(0) = +3" />, so{" "}
                <M tex="x = +3" />.
              </li>
              <li>
                <M tex="{}_{27}\mathrm{Co}^{3+}" /> has <M tex="3d^6" />.
                Because <M tex="\mathrm{NH_3}" /> is a strong ligand, the
                electrons pair up, leaving two <M tex="3d" /> orbitals empty.
                These two <M tex="3d" />, one <M tex="4s" /> and three{" "}
                <M tex="4p" /> orbitals form six <M tex="d^2sp^3" /> hybrid
                orbitals. Each hybrid orbital accepts one{" "}
                <M tex="\mathrm{NH_3}" /> ligand.
              </li>
            </ul>
            <ul className="mt-2.5 space-y-1 text-neutral-700">
              <li>&rarr; Octahedral</li>
              <li>&rarr; Low spin complex</li>
              <li>&rarr; Diamagnetic</li>
              <li>
                &rarr; Inner orbital complex (<M tex="d^2sp^3" />)
              </li>
            </ul>
          </Box>

          <Box title="Example: [CoF₆]³⁻ (weak ligand F⁻)">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{F^-}" /> is a weak ligand, so the electrons do
                not pair up. The <M tex="3d" /> electrons stay unpaired. The{" "}
                <M tex="4s" />, <M tex="4p" /> and <M tex="4d" /> orbitals form
                six <M tex="sp^3d^2" /> hybrid orbitals, each accepting one{" "}
                <M tex="\mathrm{F^-}" />.
              </li>
            </ul>
            <ul className="mt-2.5 space-y-1 text-neutral-700">
              <li>&rarr; Octahedral</li>
              <li>&rarr; High spin complex</li>
              <li>
                &rarr; Outer orbital complex (<M tex="sp^3d^2" />)
              </li>
              <li>&rarr; Paramagnetic</li>
            </ul>
          </Box>
        </div>
      </Section>

      <Section topic={9} n={7} title="Common types of hybridisation">
        <Table
          minWidth="min-w-[520px]"
          head={["Coordination number", "Hybridisation", "Shape", "Geometry"]}
          rows={[
            ["2", <M key="h1" tex="sp" />, "Linear", <MiniGeometry key="g1" type="linear" />],
            ["4", <M key="h2" tex="sp^3" />, "Tetrahedron", <MiniGeometry key="g2" type="tet" />],
            ["4", <M key="h3" tex="dsp^2" />, "Square planar", <MiniGeometry key="g3" type="sq" />],
            [
              "5",
              <M key="h4" tex="sp^3d\text{ or }dsp^3" />,
              "Trigonal bipyramidal",
              <MiniGeometry key="g4" type="tbp" />,
            ],
            [
              "6",
              <M key="h5" tex="d^2sp^3\text{ or }sp^3d^2" />,
              "Octahedral",
              <MiniGeometry key="g5" type="oct" />,
            ],
          ]}
        />
      </Section>

      <Section topic={9} n={8} title="Magnetic properties">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Complexes in which the central metal atom has at least one unpaired
            electron are paramagnetic. Complexes with no unpaired electrons are
            diamagnetic.
          </li>
          <li>
            Magnetic moment: where <M tex="n" /> is the number of unpaired
            electrons.
          </li>
        </ul>
        <Formula expression={String.raw`\mu = \sqrt{n(n+2)}\ \mathrm{BM}`} />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            If <M tex="\mu = 0" />, then <M tex="n = 0" />, and the substance is
            diamagnetic.
          </li>
          <li>
            If <M tex="\mu \neq 0" />, then <M tex="n \neq 0\ (n > 0)" />, and
            the substance is paramagnetic.
          </li>
          <li>
            ★ For <M tex="{}_{22}\mathrm{Ti}^{3+}" />,{" "}
            <M tex="{}_{23}\mathrm{V}^{3+}" /> and{" "}
            <M tex="{}_{24}\mathrm{Cr}^{3+}" />, the number of unpaired
            electrons can be observed directly, because two <M tex="(n-1)d" />{" "}
            orbitals are available for hybridisation.
          </li>
          <li>
            ★ Metals after <M tex="\mathrm{Mn}" /> do not have an available{" "}
            <M tex="(n-1)d" /> orbital for hybridisation, because those orbitals
            already contain electrons.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={9} title="Limitations of VBT">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>VBT does not explain colour.</li>
          <li>VBT does not give quantitative data on magnetic properties.</li>
          <li>VBT does not differentiate between strong and weak ligands.</li>
          <li>
            VBT cannot predict whether a complex with CN = 4 is square planar or
            tetrahedral.
          </li>
        </ol>
      </Section>
    </div>
  );
}
