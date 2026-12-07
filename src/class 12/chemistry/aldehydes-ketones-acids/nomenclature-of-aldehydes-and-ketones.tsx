import React from "react";
import { Section, M } from "./topic-ui";

export default function NomenclatureOfAldehydesAndKetonesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={2} n={1} title="Common names of aldehydes">
        <p>
          The common names of many aldehydes are derived from the common names
          of the corresponding carboxylic acids by replacing the ending{" "}
          <strong>&ldquo;-ic acid&rdquo;</strong> with{" "}
          <strong>&ldquo;-aldehyde&rdquo;</strong>.
        </p>
        <p>Examples:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{HCHO}" /> &mdash; formaldehyde (methanal)
          </li>
          <li>
            <M tex="\mathrm{CH_3CHO}" /> &mdash; acetaldehyde (ethanal)
          </li>
          <li>
            <M tex="\mathrm{C_6H_5CHO}" /> &mdash; benzaldehyde
          </li>
          <li>
            <M tex="\mathrm{CH_3CH_2CH_2CHO}" /> &mdash; butyraldehyde
            (butanal)
          </li>
          <li>
            <M tex="\mathrm{BrCH_2CH_2CH_2CHO}" /> &mdash;{" "}
            <M tex="\beta" />-bromobutyraldehyde (as labelled in the notes; the
            Greek-letter position is counted from the –CHO carbon)
          </li>
        </ul>
        <p>
          The simplest dimethyl ketone is called <strong>acetone</strong>.
        </p>
      </Section>

      <Section topic={2} n={2} title="Common names of ketones">
        <p>
          Alkyl phenyl ketones are named by adding the name of the acyl group as
          a prefix to <strong>phenone</strong>.
        </p>
        <p>Examples illustrated in the notes:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Acetophenone:</strong> <M tex="\mathrm{C_6H_5COCH_3}" />
          </li>
          <li>
            <strong>Propiophenone:</strong>{" "}
            <M tex="\mathrm{C_6H_5COCH_2CH_3}" />
          </li>
          <li>
            <strong>Benzophenone:</strong>{" "}
            <M tex="\mathrm{C_6H_5COC_6H_5}" />
          </li>
        </ul>
        <p>Other aromatic aldehyde examples shown:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Salicylaldehyde (2-hydroxybenzaldehyde)</li>
          <li>Vanillin (4-hydroxy-3-methoxybenzaldehyde)</li>
          <li>
            Cinnamaldehyde (<M tex="\mathrm{C_6H_5CH=CHCHO}" />)
          </li>
        </ul>
      </Section>

      <Section topic={2} n={3} title="IUPAC names of aldehydes and ketones">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            The longest carbon chain containing the carbonyl carbon is selected
            as the parent chain.
          </li>
          <li>
            In aldehydes, the suffix <strong>-e</strong> of the corresponding
            alkane is replaced by <strong>-al</strong>. The aldehyde carbon is
            carbon 1; numbering therefore starts from the –CHO end.
          </li>
          <li>
            In ketones, the suffix <strong>-e</strong> is replaced by{" "}
            <strong>-one</strong>. Number the chain from the end nearer the
            carbonyl group and state the carbonyl position.
          </li>
          <li>
            Greek letters such as <M tex="\alpha, \beta, \gamma" />, etc. may
            be used in common-name systems to indicate the position of a
            substituent relative to the aldehyde group.
          </li>
          <li>
            When a –CHO group is attached directly to a ring, the suffix{" "}
            <strong>carbaldehyde</strong> is added to the ring name.
          </li>
        </ol>
        <p>Examples from the notes:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{CH_3CHO}" /> &mdash; ethanal
          </li>
          <li>
            <M tex="\mathrm{C_6H_5CHO}" /> &mdash; benzaldehyde /
            benzenecarbaldehyde
          </li>
          <li>
            <M tex="\mathrm{CH_3COCH_3}" /> &mdash; propanone
          </li>
          <li>4-bromo-3-methylheptanal (the handwritten example)</li>
          <li>3-methylcyclopentanone</li>
          <li>
            <M tex="\mathrm{OHC\text{–}CH_2\text{–}CH_2\text{–}CH_2\text{–}CHO}" />{" "}
            &mdash; pentane-1,5-dial (the notes label the dialdehyde example as
            a propane-1,2,3-tricarbaldehyde-type example; the displayed
            condensed structure has two terminal –CHO groups)
          </li>
          <li>4-nitrobenzaldehyde (also called 4-nitrobenzenecarbaldehyde)</li>
        </ul>
      </Section>
    </div>
  );
}
