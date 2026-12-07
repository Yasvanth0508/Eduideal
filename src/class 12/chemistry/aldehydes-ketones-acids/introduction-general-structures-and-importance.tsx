import React from "react";
import { Section, M } from "./topic-ui";

export default function IntroductionGeneralStructuresAndImportanceTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={1} n={1} title="Aldehydes">
        <p>
          Aldehydes are organic compounds containing the <strong>–CHO</strong>{" "}
          (formyl) functional group.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General structure: <strong>R–CHO</strong>
          </li>
          <li>
            In an aldehyde, the carbonyl carbon is bonded to at least one
            hydrogen atom. The other group, R, may be hydrogen, an alkyl group
            or an aryl group.
          </li>
          <li>
            Example: methanal, <M tex="\mathrm{HCHO}" />; ethanal,{" "}
            <M tex="\mathrm{CH_3CHO}" />.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={2} title="Ketones">
        <p>
          Ketones are organic compounds containing a carbonyl group (
          <strong>
            <M tex="\mathrm{>C=O}" />
          </strong>
          ) bonded to two carbon-containing groups.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General structure: <strong>R–CO–R′</strong>
          </li>
          <li>
            R and R′ may be the same or different alkyl or aryl groups.
          </li>
          <li>
            Example: propanone, <M tex="\mathrm{CH_3COCH_3}" />.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={3} title="Carboxylic acids">
        <p>
          Carboxylic acids contain the <strong>carboxyl group (–COOH)</strong>.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General structure: <strong>R–COOH</strong>
          </li>
          <li>R may be hydrogen, an alkyl group or an aryl group.</li>
          <li>
            The carboxyl group contains a carbonyl group (
            <M tex="\mathrm{C=O}" />) and a hydroxyl group (
            <M tex="\mathrm{O\text{–}H}" />) attached to the same carbon atom.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={4} title="Related functional groups shown in the notes">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Acid halide:</strong> <M tex="\mathrm{R\text{–}CO\text{–}X}" />
          </li>
          <li>
            <strong>Amide:</strong> <M tex="\mathrm{R\text{–}CONH_2}" />
          </li>
          <li>
            <strong>Ester:</strong> <M tex="\mathrm{R\text{–}COOR'}" />
          </li>
          <li>
            <strong>Acid anhydride:</strong>{" "}
            <M tex="\mathrm{R\text{–}CO\text{–}O\text{–}CO\text{–}R'}" />
          </li>
        </ul>
      </Section>

      <Section topic={1} n={5} title="Importance and applications">
        <p>
          Aldehydes, ketones and carboxylic acids have important roles in
          biological and industrial processes.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Important in biochemical processes.</li>
          <li>Responsible for flavours and fragrances in nature.</li>
          <li>
            Used in food products and pharmaceutical formulations for
            flavouring.
          </li>
          <li>Used as solvents; for example, acetone.</li>
          <li>
            Used as starting materials or raw materials in the manufacture of
            adhesives, paints, resins, perfumes, plastics and fabrics.
          </li>
        </ul>
      </Section>
    </div>
  );
}
