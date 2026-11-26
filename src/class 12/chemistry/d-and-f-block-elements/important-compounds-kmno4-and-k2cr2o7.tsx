import React from "react";
import { Section, M, Note, Table, Box } from "./topic-ui";

export default function ImportantCompoundsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={6} n={1} title="Potassium permanganate (KMnO₄): preparation">
        <Box title="Step 1: from pyrolusite">
          Pyrolusite (MnO₂) is fused with KOH in the presence of air or O₂ to give green potassium manganate: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.
        </Box>
        <Box title="Step 2: oxidation of manganate to permanganate">
          Electrolytic oxidation: MnO₄²⁻ loses an electron at the anode and gives purple MnO₄⁻. Other oxidants can also be used. Cl₂ gives 2K₂MnO₄ + Cl₂ → 2KMnO₄ + 2KCl. Ozone gives 2K₂MnO₄ + O₃ + H₂O → 2KMnO₄ + 2KOH + O₂.
        </Box>
      </Section>

      <Section topic={6} n={2} title="KMnO₄: properties">
        <p>
          KMnO₄ forms dark purple, needle-like crystals with a metallic lustre. Its melting point is 523 K, and it is moderately soluble in water. It is a strong oxidising agent in acidic, neutral and alkaline media.
        </p>
        <Table
          head={["Medium", "Product of MnO₄⁻", "Example reaction"]}
          rows={[
            ["Acidic", "Mn²⁺ (colourless)", "2MnO₄⁻ + 5SO₂ + 2H₂O → 2Mn²⁺ + 5SO₄²⁻ + 4H⁺"],
            ["Neutral", "MnO₂ (brown)", "2MnO₄⁻ + H₂O + 3[O] → 2MnO₂ + 2OH⁻ (MnSO₄ + KMnO₄ gives MnO₂)"],
            ["Alkaline", "MnO₄²⁻ (green)", "2KMnO₄ + 2KOH → 2K₂MnO₄ + H₂O + [O]"],
          ]}
        />
        <Note>
          Acidified KMnO₄ oxidises Fe²⁺ to Fe³⁺, oxalate to CO₂, iodide to I₂, and sulphite to sulphate. KMnO₄ also oxidises H₂S to S, and in cold alkaline conditions it oxidises ethene to ethylene glycol.
        </Note>
      </Section>

      <Section topic={6} n={3} title="Potassium dichromate (K₂Cr₂O₇): preparation">
        <Box title="Steps from chromite ore">
          Fuse chromite ore (FeCr₂O₄) with NaOH and air to give yellow Na₂CrO₄: 4FeCr₂O₄ + 16NaOH + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8H₂O. Acidify with dilute H₂SO₄ to give orange Na₂Cr₂O₇: 2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O. Add KCl to crystallise K₂Cr₂O₇: Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl.
        </Box>
        <Table
          head={["Property", "Details"]}
          rows={[
            ["Appearance", "Orange crystalline solid"],
            ["Melting point", "670 K"],
            ["Solubility", "Appreciably soluble in hot water, moderately soluble in cold water"],
            ["Thermal decomposition", "4KMnO₄ (heat) → 4K₂CrO₄ + 2Cr₂O₃ + 3O₂ (for the KMnO₄ case; K₂Cr₂O₇ decomposes on strong heating)"],
          ]}
        />
      </Section>

      <Section topic={6} n={4} title="K₂Cr₂O₇: pH equilibrium and oxidising nature">
        <Box title="pH equilibrium">
          <M tex="\mathrm{2CrO_4^{2-} + 2H^+ \rightleftharpoons Cr_2O_7^{2-} + H_2O}" />. Yellow chromate (CrO₄²⁻) is favoured in basic solution. Orange dichromate (Cr₂O₇²⁻) is favoured in acidic solution. Adding NaOH to an orange solution turns it yellow.
        </Box>
        <Box title="Oxidising nature in acid">
          Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O. It oxidises I⁻ to I₂, Fe²⁺ to Fe³⁺, H₂S to S, SO₃²⁻ to SO₄²⁻, and Sn²⁺ to Sn⁴⁺.
        </Box>
        <Box title="Chromyl chloride test">
          K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2KHSO₄ + 4NaHSO₄ + 2CrO₂Cl₂ + 3H₂O. The red vapour of chromyl chloride (CrO₂Cl₂) confirms the presence of chloride and dichromate.
        </Box>
        <Note>
          K₂Cr₂O₇ reacts with H₂O₂ in acid to give CrO₅, which has a deep blue colour. CrO₅ is stable only in ether or pyridine.
        </Note>
      </Section>

      <Section topic={6} n={5} title="Uses">
        <Table
          head={["Compound", "Uses"]}
          rows={[
            ["KMnO₄", "Strong oxidising agent; disinfectant; volumetric analysis of salts; used in dry cells (MnO₂ form)"],
            ["K₂Cr₂O₇", "Volumetric estimation; chrome tanning in leather industries; oxidising agent"],
          ]}
        />
      </Section>
    </div>
  );
}