import dynamic from "next/dynamic";
import React from "react";

export const aldehydesKetonesAcidsTopicPages: Record<string, React.ComponentType> = {
  "introduction-nomenclature-and-structure-of-the-carbonyl-group": dynamic(
    () => import("./introduction-nomenclature-and-structure-of-the-carbonyl-group")
  ),
  "preparation-of-aldehydes-and-ketones": dynamic(
    () => import("./preparation-of-aldehydes-and-ketones")
  ),
  "physical-properties-and-reactivity-toward-nucleophilic-addition": dynamic(
    () => import("./physical-properties-and-reactivity-toward-nucleophilic-addition")
  ),
  "nucleophilic-addition-reactions": dynamic(
    () => import("./nucleophilic-addition-reactions")
  ),
  "reduction-oxidation-and-chemical-tests": dynamic(
    () => import("./reduction-oxidation-and-chemical-tests")
  ),
  "reactions-of-alpha-hydrogen-aldol-cannizzaro-and-electrophilic-substitution": dynamic(
    () =>
      import(
        "./reactions-of-alpha-hydrogen-aldol-cannizzaro-and-electrophilic-substitution"
      )
  ),
  "carboxylic-acids-nomenclature-structure-and-methods-of-preparation": dynamic(
    () =>
      import(
        "./carboxylic-acids-nomenclature-structure-and-methods-of-preparation"
      )
  ),
  "carboxylic-acids-physical-properties-and-acidity": dynamic(
    () => import("./carboxylic-acids-physical-properties-and-acidity")
  ),
  "carboxylic-acids-chemical-reactions-and-uses": dynamic(
    () => import("./carboxylic-acids-chemical-reactions-and-uses")
  ),
  "integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map": dynamic(
    () =>
      import(
        "./integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map"
      )
  ),
  "integrated-problem-solving-identification-of-unknown-compounds": dynamic(
    () =>
      import(
        "./integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map"
      )
  ),
};
