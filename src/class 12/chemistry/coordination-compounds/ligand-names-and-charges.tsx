import React from "react";
import { Section, M, Table } from "./topic-ui";

export default function LigandNamesAndChargesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={4} n={1} title="Monodentate neutral ligands">
        <Table
          minWidth="min-w-[500px]"
          head={["Ligand", "Name", "Ligand", "Name"]}
          rows={[
            [
              <M key="h2o" tex="\mathrm{H_2O}" />,
              "Aqua",
              <M key="py" tex="\mathrm{C_5H_5N}" />,
              "Pyridine",
            ],
            [
              <M key="nh3" tex="\mathrm{NH_3}" />,
              "Ammine",
              <M key="n2" tex="\mathrm{N_2}" />,
              "Dinitrogen",
            ],
            [
              <M key="no" tex="\mathrm{NO}" />,
              "Nitrosyl",
              <M key="o2" tex="\mathrm{O_2}" />,
              "Dioxygen",
            ],
            [
              <M key="co" tex="\mathrm{CO}" />,
              "Carbonyl",
              <M key="urea" tex="\mathrm{NH_2CONH_2}" />,
              "Urea",
            ],
            [
              <M key="cs" tex="\mathrm{CS}" />,
              "Thiocarbonyl",
              <M key="ph3" tex="\mathrm{PH_3}" />,
              "Phosphine",
            ],
            [
              <M key="ns" tex="\mathrm{NS}" />,
              "Thionitrosyl",
              <M key="ph3p" tex="\mathrm{Ph_3P}" />,
              "Triphenylphosphine",
            ],
          ]}
        />
      </Section>

      <Section topic={4} n={2} title="Bidentate neutral ligand">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{CH_2\text{–}NH_2\ /\ CH_2\text{–}NH_2}" /> (en):
            ethylenediamine
          </li>
        </ul>
      </Section>

      <Section topic={4} n={3} title="Monodentate cationic ligands">
        <Table
          minWidth="min-w-[400px]"
          head={["Ligand", "Charge", "Name"]}
          rows={[
            [<M key="nop" tex="\mathrm{NO^+}" />, <M key="c1" tex="+1" />, "Nitrosonium"],
            [<M key="no2p" tex="\mathrm{NO_2^+}" />, <M key="c2" tex="+1" />, "Nitronium"],
            [
              <M key="hyd" tex="\mathrm{NH_2\text{–}NH_3^+}" />,
              <M key="c3" tex="+1" />,
              "Hydrazinium",
            ],
          ]}
        />
      </Section>

      <Section topic={4} n={4} title="Monodentate anionic ligands">
        <Table
          minWidth="min-w-[400px]"
          head={["Ligand", "Charge", "Name"]}
          rows={[
            [<M key="h" tex="\mathrm{H^-}" />, <M key="a1" tex="-1" />, "Hydrido"],
            [<M key="o2m" tex="\mathrm{O^{2-}}" />, <M key="a2" tex="-2" />, "Oxo"],
            [<M key="oh" tex="\mathrm{OH^-}" />, <M key="a3" tex="-1" />, "Hydroxo"],
            [<M key="cn" tex="\mathrm{CN^-}" />, <M key="a4" tex="-1" />, "Cyano"],
            [<M key="nc" tex="\mathrm{NC^-}" />, <M key="a5" tex="-1" />, "Isocyano"],
            [<M key="o22m" tex="\mathrm{O_2^{2-}}" />, <M key="a6" tex="-2" />, "Peroxo"],
            [<M key="f" tex="\mathrm{F^-}" />, <M key="a7" tex="-1" />, "Fluoro"],
            [<M key="cl" tex="\mathrm{Cl^-}" />, <M key="a8" tex="-1" />, "Chloro"],
            [<M key="br" tex="\mathrm{Br^-}" />, <M key="a9" tex="-1" />, "Bromo"],
            [<M key="i" tex="\mathrm{I^-}" />, <M key="a10" tex="-1" />, "Iodo"],
            [<M key="ac" tex="\mathrm{CH_3COO^-}" />, <M key="a11" tex="-1" />, "Aceto"],
            [<M key="so3" tex="\mathrm{SO_3^{2-}}" />, <M key="a12" tex="-2" />, "Sulphito"],
            [<M key="s" tex="\mathrm{S^{2-}}" />, <M key="a13" tex="-2" />, "Sulphido"],
            [<M key="nh2" tex="\mathrm{NH_2^-}" />, <M key="a14" tex="-1" />, "Amido"],
            [<M key="n3" tex="\mathrm{N_3^-}" />, <M key="a15" tex="-1" />, "Azido"],
            [<M key="scn" tex="\mathrm{SCN^-}" />, <M key="a16" tex="-1" />, "Thiocyanato"],
            [<M key="ncs" tex="\mathrm{NCS^-}" />, <M key="a17" tex="-1" />, "Isothiocyanato"],
          ]}
        />
      </Section>

      <Section topic={4} n={5} title="Bidentate anionic ligands">
        <Table
          minWidth="min-w-[420px]"
          head={["Ligand", "Charge", "Name"]}
          rows={[
            [<M key="so4" tex="\mathrm{SO_4^{2-}}" />, <M key="b1" tex="-2" />, "Sulphato"],
            [
              <span key="gly">
                Glycinate (<M tex="\mathrm{NH_2CH_2COO^-}" />)
              </span>,
              <M key="b2" tex="-1" />,
              "Glycinato",
            ],
            [
              <span key="ox">
                Oxalate (<M tex="\mathrm{C_2O_4^{2-}}" />)
              </span>,
              <M key="b3" tex="-2" />,
              "Oxalato",
            ],
            [<M key="co3" tex="\mathrm{CO_3^{2-}}" />, <M key="b4" tex="-2" />, "Carbonato"],
          ]}
        />
      </Section>

      <Section topic={4} n={6} title="Polydentate (hexadentate) anionic ligand">
        <Table
          minWidth="min-w-[420px]"
          head={["Ligand", "Charge", "Name"]}
          rows={[
            ["EDTA", <M key="p1" tex="-4" />, "Ethylenediaminetetraacetate"],
          ]}
        />
      </Section>
    </div>
  );
}
