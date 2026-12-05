import React from "react";
import { Section, M, Table, Note } from "./topic-ui";

export default function IntegratedProblemSolvingTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* Master Map of Named Reactions */}
      <Section topic={10} n={1} title="Name-reaction master map">
        <p>
          Summary of key named reactions covered across Aldehydes, Ketones and
          Carboxylic Acids:
        </p>

        <Table
          minWidth="min-w-[580px]"
          head={["Reaction", "Substrate", "Reagents", "Product"]}
          rows={[
            [
              "Rosenmund reduction",
              <M key="r1" tex="\mathrm{RCOCl}" />,
              <M key="rg1" tex="\mathrm{H_2,\;Pd/BaSO_4}" />,
              <M key="p1" tex="\mathrm{RCHO}" />,
            ],
            [
              "Stephen reaction",
              <M key="r2" tex="\mathrm{RCN}" />,
              <M key="rg2" tex="\mathrm{SnCl_2/HCl;\;H_2O}" />,
              <M key="p2" tex="\mathrm{RCHO}" />,
            ],
            [
              "Etard reaction",
              <M key="r3" tex="\mathrm{C_6H_5CH_3}" />,
              <M key="rg3" tex="\mathrm{CrO_2Cl_2/CS_2;\;H_3O^+}" />,
              <M key="p3" tex="\mathrm{C_6H_5CHO}" />,
            ],
            [
              "Gattermann–Koch reaction",
              <M key="r4" tex="\mathrm{C_6H_6}" />,
              <M key="rg4" tex="\mathrm{CO + HCl,\;AlCl_3/CuCl}" />,
              <M key="p4" tex="\mathrm{C_6H_5CHO}" />,
            ],
            [
              "Clemmensen reduction",
              <M key="r5" tex="\mathrm{R_2C=O}" />,
              <M key="rg5" tex="\mathrm{Zn(Hg)\;/\;\text{conc. }HCl}" />,
              <M key="p5" tex="\mathrm{R_2CH_2}" />,
            ],
            [
              "Wolff–Kishner reduction",
              <M key="r6" tex="\mathrm{R_2C=O}" />,
              <M key="rg6" tex="\mathrm{NH_2NH_2,\;KOH,\;\Delta}" />,
              <M key="p6" tex="\mathrm{R_2CH_2 + N_2}" />,
            ],
            [
              "Aldol condensation",
              "Aldehydes / ketones with α-H",
              <M key="rg7" tex="\text{dil. }\mathrm{NaOH};\;\Delta" />,
              "β-Hydroxy carbonyl → α,β-unsaturated carbonyl",
            ],
            [
              "Cannizzaro reaction",
              "Aldehydes without α-H",
              <M key="rg8" tex="\text{conc. }\mathrm{NaOH}" />,
              <M key="p8" tex="\mathrm{RCH_2OH + RCOO^-}" />,
            ],
            [
              "Hell–Volhard–Zelinsky (HVZ)",
              <M key="r9" tex="\mathrm{RCH_2COOH}" />,
              <M key="rg9" tex="\mathrm{X_2\,/\,\text{red P};\;H_2O}" />,
              <M key="p9" tex="\mathrm{RCHXCOOH}" />,
            ],
            [
              "Decarboxylation",
              <M key="r10" tex="\mathrm{RCOONa}" />,
              <M key="rg10" tex="\mathrm{NaOH + CaO,\;\Delta}" />,
              <M key="p10" tex="\mathrm{RH + Na_2CO_3}" />,
            ],
          ]}
        />
      </Section>

      {/* Distinguishing Chemical Tests */}
      <Section topic={10} n={2} title="Distinguishing chemical tests">
        <Table
          minWidth="min-w-[560px]"
          head={["Test / Reagent", "Positive Observation", "Compounds Identified"]}
          rows={[
            [
              "2,4-DNP test (2,4-DNPH)",
              "Yellow, orange or red solid derivative",
              "Aldehydes and ketones (carbonyl group)",
            ],
            [
              "Tollens’ test ([Ag(NH₃)₂]⁺)",
              "Silver mirror (metallic Ag)",
              "Aldehydes (ketones generally negative)",
            ],
            [
              "Fehling’s test (CuSO₄ + Rochelle salt)",
              "Brick-red Cu₂O precipitate",
              "Aliphatic aldehydes (aromatic aldehydes & ketones negative)",
            ],
            [
              "Iodoform test (I₂ + NaOH)",
              "Yellow precipitate of CHI₃",
              "Methyl ketones (RCOCH₃) & CH₃CH(OH)– compounds",
            ],
            [
              "Sodium bicarbonate test (NaHCO₃)",
              "Brisk CO₂ effervescence",
              "Carboxylic acids (distinguishes from phenols)",
            ],
          ]}
        />

        <Note>
          Use these tests together to distinguish between aldehydes, ketones,
          methyl ketones and carboxylic acids in unknown-compound problems.
        </Note>
      </Section>
    </div>
  );
}
