"use client";

import React from "react";
import { Formula, Section, Table } from "./topic-ui";

export default function CarboxylicAcidsIntroductionNomenclatureStructureAndPreparation() {
  return (
    <div className="space-y-6">
      <Section topic={9} n={1} title="Definition and classification">
        <p>
          Carboxylic acids are organic compounds containing the{" "}
          <strong>carboxyl functional group (–COOH)</strong>.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>General formula: R–COOH.</li>
          <li>
            They may be <strong>aliphatic</strong> (R is an alkyl group) or{" "}
            <strong>aromatic</strong> (the –COOH group is attached to an
            aromatic ring).
          </li>
          <li>
            Fatty acids are higher aliphatic carboxylic acids. The notes mention
            C₁₂–C₁₈ acids occurring in natural fats as esters of glycerol.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={2} title="Nomenclature">
        <p>
          <strong>Common names:</strong> Often derived from the natural source
          from which the acid was first obtained; many end in “-ic acid”.
        </p>
        <p>
          <strong>IUPAC names:</strong> Replace the terminal “-e” of the parent
          alkane with “-oic acid”. The carboxyl carbon is included in the parent
          chain and is carbon 1. For compounds with more than one –COOH group,
          use “-dioic acid”, “-trioic acid”, etc.
        </p>
      </Section>

      <Section topic={9} n={3} title="Table of common and IUPAC names">
        <Table
          head={["Structure / formula", "Common name", "IUPAC name"]}
          rows={[
            ["HCOOH", "Formic acid", "Methanoic acid"],
            ["CH₃COOH", "Acetic acid", "Ethanoic acid"],
            ["CH₃CH₂COOH", "Propionic acid", "Propanoic acid"],
            ["CH₃CH₂CH₂COOH", "Butyric acid", "Butanoic acid"],
            ["(CH₃)₂CHCOOH", "Isobutyric acid", "2-Methylpropanoic acid"],
            ["HOOC–COOH", "Oxalic acid", "Ethanedioic acid"],
            ["HOOC–CH₂–COOH", "Malonic acid", "Propanedioic acid"],
            ["HOOC–(CH₂)₂–COOH", "Succinic acid", "Butanedioic acid"],
            ["HOOC–(CH₂)₃–COOH", "Glutaric acid", "Pentanedioic acid"],
            ["HOOC–(CH₂)₄–COOH", "Adipic acid", "Hexanedioic acid"],
            [
              "HOOC–CH₂–CH(COOH)–CH₂–COOH",
              "Tricarballylic acid",
              "Propane-1,2,3-tricarboxylic acid",
            ],
            [
              "C₆H₅COOH",
              "Benzoic acid",
              "Benzenecarboxylic acid / benzoic acid",
            ],
            ["C₆H₅CH₂COOH", "Phenylacetic acid", "2-Phenylethanoic acid"],
            [
              "Benzene-1,2-(COOH)₂",
              "Phthalic acid",
              "Benzene-1,2-dicarboxylic acid",
            ],
          ]}
        />
      </Section>

      <Section topic={9} n={4} title="Structure of the carboxyl group">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The carboxyl carbon is <strong>sp²-hybridised</strong>.
          </li>
          <li>
            The bonds around the carboxyl carbon lie in one plane and are
            separated by angles of approximately <strong>120°</strong>.
          </li>
          <li>
            The carboxyl group exhibits resonance. Electron delocalisation makes
            the carbonyl carbon less electrophilic than the carbonyl carbon in
            aldehydes and ketones.
          </li>
          <li>
            The two C–O bonds in the carboxylate ion become equivalent due to
            resonance.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={5} title="Preparation of carboxylic acids">
        <p>
          <strong>(a) Oxidation of primary alcohols and aldehydes</strong>
        </p>
        <p>
          Primary alcohols are oxidised to carboxylic acids using strong
          oxidising agents such as alkaline KMnO₄ or acidified dichromate/Jones
          reagent.
        </p>
        <Formula expression="RCH₂OH  →[oxidation]  RCOOH" />
        <p>Example shown:</p>
        <Formula expression="CH₃(CH₂)₃CH₂OH  →[CrO₃ / H₂SO₄]  CH₃(CH₂)₃COOH" />
        <p>
          Aldehydes can also be oxidised to carboxylic acids using mild oxidising
          agents:
        </p>
        <Formula expression="RCHO + [O] → RCOOH" />

        <p>
          <strong>(b) From alkylbenzenes</strong>
        </p>
        <p>
          Aromatic carboxylic acids are prepared by vigorous oxidation of
          alkylbenzenes. The entire side chain is oxidised to a carboxyl group,
          regardless of its length, provided a benzylic hydrogen is present.
        </p>
        <Formula expression="C₆H₅CH₃  →[KMnO₄ / KOH, heat; then H₃O⁺]  C₆H₅COOH" />
        <p>
          Examples in the notes include oxidation of toluene and longer
          alkylbenzene side chains to benzoic acid.
        </p>

        <p>
          <strong>(c) From nitriles and amides</strong>
        </p>
        <p>
          Nitriles are hydrolysed to amides, which undergo further hydrolysis to
          carboxylic acids under acidic or basic conditions.
        </p>
        <Formula expression="RCN  →[H₂O / H⁺ or OH⁻]  RCONH₂  →[further hydrolysis]  RCOOH" />
        <p>Example:</p>
        <Formula expression="CH₃CONH₂  →[H₃O⁺, heat]  CH₃COOH" />
        <p>Ethanamide gives ethanoic acid.</p>

        <p>
          <strong>(d) From Grignard reagents</strong>
        </p>
        <p>
          Grignard reagents react with carbon dioxide (dry ice) to form
          magnesium carboxylates. Acidic hydrolysis gives carboxylic acids
          containing one more carbon atom than the original Grignard alkyl
          group.
        </p>
        <Formula expression="RMgX + CO₂ → RCOOMgX  →[H₃O⁺]  RCOOH" />

        <p>
          <strong>(e) From acyl halides and anhydrides</strong>
        </p>
        <p>Acid chlorides give carboxylic acids on hydrolysis:</p>
        <Formula expression="RCOCl + H₂O → RCOOH + HCl" />
        <p>Acid anhydrides also hydrolyse to the corresponding acids:</p>
        <Formula expression="(RCO)₂O + H₂O → 2 RCOOH" />
        <p>Examples shown:</p>
        <Formula expression="(C₆H₅CO)₂O + H₂O → 2 C₆H₅COOH" />
        <Formula expression="C₆H₅CO–O–COCH₃ + H₂O → C₆H₅COOH + CH₃COOH" />

        <p>
          <strong>(f) From esters</strong>
        </p>
        <p>
          Esters are hydrolysed to carboxylic acids by acidic hydrolysis or to
          carboxylate salts by basic hydrolysis (saponification). Acidification
          of the salt gives the carboxylic acid.
        </p>
        <Formula expression="RCOOR′ + H₂O  →[H⁺]  RCOOH + R′OH" />
        <Formula expression="RCOOR′ + OH⁻ → RCOO⁻ + R′OH" />
        <p>Examples shown:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Ethyl benzoate → benzoic acid + ethanol (acidic hydrolysis).</li>
          <li>
            Ethyl butanoate → butanoate salt under alkaline hydrolysis;
            acidification gives butanoic acid.
          </li>
        </ul>
      </Section>
    </div>
  );
}
