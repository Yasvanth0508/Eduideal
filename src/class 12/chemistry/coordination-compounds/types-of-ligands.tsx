"use client";

import React from "react";
import { Section, Table } from "./topic-ui";

export default function TypesOfLigands() {
  return (
    <div className="space-y-6">
      <Section topic={3} n={1} title="On the basis of charge">
        <ul className="list-disc space-y-1 pl-5">
          <li>Neutral ligands.</li>
          <li>Positively charged ligands (cationic).</li>
          <li>Negatively charged ligands (anionic).</li>
          <li>
            Anionic examples from the notes: F⁻, Cl⁻, Br⁻, CN⁻, SO₄²⁻, S²⁻,
            CO₃²⁻, OH⁻, O²⁻.
          </li>
          <li>Neutral examples: H₂O, NH₃, CO.</li>
          <li>Cationic examples: NO⁺, NH₂–NH₃⁺.</li>
        </ul>
      </Section>

      <Section topic={3} n={2} title="Chelate ligands">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            When a bidentate or polydentate ligand coordinates to a metal ion
            through more than one donor atom, it forms a ring-like structure
            called a chelate ring. The ligand is called a chelate ligand.
          </li>
        </ul>
      </Section>

      <Section topic={3} n={3} title="On the basis of denticity">
        <p>Denticity is the number of coordinate bonds a ligand can form.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <p>
              <strong>(a) Monodentate:</strong> forms a single coordinate bond,
              using one donor atom.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Examples: F⁻, Cl⁻, OH⁻, S²⁻, O²⁻, H₂O, NH₃.</li>
            </ul>
          </li>
          <li>
            <p>
              <strong>(b) Bidentate:</strong> has two donor atoms and can form
              two coordinate bonds at a time.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Ethane-1,2-diamine (en): CH₂–NH₂ / CH₂–NH₂.</li>
              <li>Oxalate (ox): C₂O₄²⁻.</li>
              <li>Glycinate (gly): NH₂–CH₂–COO⁻.</li>
            </ul>
          </li>
          <li>
            <p>
              <strong>(c) Polydentate:</strong> has many lone-pair donor atoms.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Example: EDTA (ethylenediaminetetraacetate), which is
                hexadentate.
              </li>
            </ul>
          </li>
          <li>
            <p>
              <strong>(d) Ambidentate:</strong> has two donor atoms but donates
              the lone pair through only one at a time.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Examples: NO₂⁻, SCN⁻ and NCS⁻, CN⁻ and NC⁻.</li>
              <li>Nitrito-O: M←O–N=O.</li>
              <li>Nitrito-N: M←N(O)O.</li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section topic={3} n={4} title="Tables of common ligands">
        <p>
          <strong>Monodentate neutral ligands:</strong>
        </p>
        <Table
          head={["Formula", "Name", "Formula", "Name"]}
          rows={[
            ["H₂O", "Aqua", "C₅H₅N", "Pyridine"],
            ["NH₃", "Ammine", "N₂", "Dinitrogen"],
            ["NO", "Nitrosyl", "O₂", "Dioxygen"],
            ["CO", "Carbonyl", "NH₂CONH₂", "Urea"],
            ["CS", "Thiocarbonyl", "PH₃", "Phosphine"],
            ["NS", "Thionitrosyl", "Ph₃P", "Triphenylphosphine"],
          ]}
        />

        <p>
          <strong>Bidentate neutral ligand:</strong> ethylenediamine (en).
        </p>

        <p>
          <strong>Monodentate cationic ligands:</strong>
        </p>
        <Table
          head={["Ligand", "Charge", "Name"]}
          rows={[
            ["NO⁺", "+1", "Nitrosonium"],
            ["NO₂⁺", "+1", "Nitronium"],
            ["NH₂–NH₃⁺", "+1", "Hydrazinium"],
          ]}
        />

        <p>
          <strong>Monodentate anionic ligands:</strong>
        </p>
        <Table
          head={["Ligand", "Charge", "Name"]}
          rows={[
            ["H⁻", "−1", "Hydrido"],
            ["O²⁻", "−2", "Oxo"],
            ["OH⁻", "−1", "Hydroxo"],
            ["CN⁻", "−1", "Cyano"],
            ["NC⁻", "−1", "Isocyano"],
            ["O₂⁻", "−2", "Peroxo"],
            ["F⁻", "−1", "Fluoro"],
            ["Cl⁻", "−1", "Chloro"],
            ["Br⁻", "−1", "Bromo"],
            ["I⁻", "−1", "Iodo"],
            ["CH₃COO⁻", "−1", "Acetato"],
            ["SO₃²⁻", "−2", "Sulphito"],
            ["S²⁻", "−2", "Sulphido"],
            ["NH₂⁻", "−1", "Amido"],
            ["N₃⁻", "−1", "Azido"],
            ["SCN⁻", "−1", "Thiocyanato"],
            ["NCS⁻", "−1", "Isothiocyanato"],
          ]}
        />

        <p>
          <strong>Bidentate anionic ligands:</strong>
        </p>
        <Table
          head={["Ligand", "Charge", "Name"]}
          rows={[
            ["SO₄²⁻", "−2", "Sulphato"],
            ["Glycinate", "−1", "Glycinato"],
            ["Oxalate", "−2", "Oxalato"],
            ["CO₃²⁻", "−2", "Carbonato"],
          ]}
        />

        <p>
          <strong>Hexadentate anionic ligand:</strong> EDTA, charge −4, named
          ethylenediaminetetraacetate.
        </p>
      </Section>
    </div>
  );
}
