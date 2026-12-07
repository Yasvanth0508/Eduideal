import React from "react";
import { Section, M } from "./topic-ui";

function AmbidentateNitritoDiagram() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {/* Nitrito-O */}
      <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-4">
        <svg
          viewBox="0 0 220 70"
          className="h-16 w-52"
          aria-label="Nitrito-O bonding mode"
        >
          <text
            x="28"
            y="40"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#C0222E"
          >
            M
          </text>
          {/* Coordinate arrow M <- O */}
          <line
            x1="78"
            y1="35"
            x2="44"
            y2="35"
            stroke="#2563eb"
            strokeWidth="1.8"
          />
          <polygon points="40,35 48,31 48,39" fill="#2563eb" />

          {/* :O - N = O */}
          <text
            x="92"
            y="40"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#171717"
          >
            O
          </text>
          <circle cx="82" cy="27" r="1.5" fill="#2563eb" />
          <circle cx="82" cy="43" r="1.5" fill="#2563eb" />

          <line
            x1="104"
            y1="35"
            x2="128"
            y2="35"
            stroke="#404040"
            strokeWidth="1.6"
          />
          <text
            x="140"
            y="40"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#171717"
          >
            N
          </text>
          <line
            x1="152"
            y1="32"
            x2="176"
            y2="32"
            stroke="#404040"
            strokeWidth="1.5"
          />
          <line
            x1="152"
            y1="38"
            x2="176"
            y2="38"
            stroke="#404040"
            strokeWidth="1.5"
          />
          <text
            x="188"
            y="40"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#171717"
          >
            O
          </text>
        </svg>
        <span className="mt-1 text-xs font-semibold text-neutral-700">
          nitrito-O (donates via O)
        </span>
      </div>

      {/* Nitrito-N */}
      <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-4">
        <svg
          viewBox="0 0 220 75"
          className="h-16 w-52"
          aria-label="Nitrito-N bonding mode"
        >
          <text
            x="28"
            y="42"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#C0222E"
          >
            M
          </text>
          {/* Coordinate arrow M <- N */}
          <line
            x1="82"
            y1="37"
            x2="44"
            y2="37"
            stroke="#2563eb"
            strokeWidth="1.8"
          />
          <polygon points="40,37 48,33 48,41" fill="#2563eb" />

          {/* N(=O)-O- */}
          <text
            x="96"
            y="42"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#171717"
          >
            N
          </text>

          {/* Upper =O */}
          <line
            x1="108"
            y1="30"
            x2="132"
            y2="18"
            stroke="#404040"
            strokeWidth="1.5"
          />
          <line
            x1="111"
            y1="35"
            x2="135"
            y2="23"
            stroke="#404040"
            strokeWidth="1.5"
          />
          <text
            x="148"
            y="24"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#171717"
          >
            O
          </text>

          {/* Lower -O */}
          <line
            x1="109"
            y1="43"
            x2="135"
            y2="55"
            stroke="#404040"
            strokeWidth="1.5"
          />
          <text
            x="150"
            y="62"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#171717"
          >
            O⁻
          </text>
        </svg>
        <span className="mt-1 text-xs font-semibold text-neutral-700">
          nitrito-N (donates via N)
        </span>
      </div>
    </div>
  );
}

export default function TypesOfLigandsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={3} n={1} title="On the basis of charge">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>(a) Neutral</li>
          <li>(b) Positively charged (cationic)</li>
          <li>(c) Negatively charged (anionic)</li>
        </ul>

        <p className="pt-1">
          <strong>Anionic ligands:</strong>{" "}
          <M tex="\mathrm{F^-,\ CN^-,\ CO_3^{2-},\ OH^-,\ O^{2-},\ Cl^-,\ SO_4^{2-},\ S^{2-},\ Br^-}" />
        </p>
        <p>
          <strong>Neutral ligands:</strong>{" "}
          <M tex="\mathrm{H_2O,\ NH_3,\ CO}" />
        </p>
        <p>
          <strong>Cationic ligands:</strong>{" "}
          <M tex="\mathrm{NO^+,\ NH_2\text{–}NH_3^+}" />
        </p>
      </Section>

      <Section topic={3} n={2} title="Chelate ligands and chelate rings">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When a bidentate or polydentate ligand coordinates to a metal ion
            through more than one donor atom, a ring-like structure is formed.
            This is called a chelate ring.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={3} title="On the basis of denticity">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Denticity is the number of coordination bonds that can be formed by
            a ligand.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(a) Monodentate</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ligands that form a single coordination bond (single donor atom with
            a lone pair).
          </li>
          <li>
            Examples:{" "}
            <M tex="\mathrm{F^-,\ Cl^-,\ OH^-,\ S^{2-},\ O^{2-},\ H_2O,\ NH_3}" />
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(b) Bidentate</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ligands with two donor atoms, which may form two coordination bonds
            at a time.
          </li>
          <li>
            Example: ethane-1,2-diamine (en),{" "}
            <M tex="\mathrm{CH_2\text{–}NH_2\ /\ CH_2\text{–}NH_2}" />
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(c) Polydentate</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ligands with many lone-pair donor atoms present in the ligand.
          </li>
          <li>
            Example: EDTA (ethylenediaminetetraacetate), which is hexadentate.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">(d) Ambidentate</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ligands that have two donor atoms but donate a lone pair through
            only one at a time.
          </li>
          <li>
            Examples: <M tex="\mathrm{NO_2^-}" />,{" "}
            <M tex="\mathrm{SCN^-}" /> and <M tex="\mathrm{NCS^-}" />,{" "}
            <M tex="\mathrm{CN^-}" /> and <M tex="\mathrm{NC^-}" />
          </li>
        </ul>
        <AmbidentateNitritoDiagram />

        <p className="pt-2 font-semibold text-neutral-900">
          Other bidentate ligands shown in the notes:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Oxalate (ox): <M tex="\mathrm{^-OOC\text{–}COO^-}" />
          </li>
          <li>
            Glycinate (gly): <M tex="\mathrm{NH_2CH_2COO^-}" />
          </li>
        </ul>
      </Section>
    </div>
  );
}
