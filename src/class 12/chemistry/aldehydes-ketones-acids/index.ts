import dynamic from "next/dynamic";
import React from "react";

export const aldehydesKetonesAcidsTopicPages: Record<string, React.ComponentType> = {
  "introduction-general-structures-and-importance": dynamic(
    () => import("./introduction-general-structures-and-importance")
  ),
  "nomenclature-of-aldehydes-and-ketones": dynamic(
    () => import("./nomenclature-of-aldehydes-and-ketones")
  ),
  "structure-of-the-carbonyl-group": dynamic(
    () => import("./structure-of-the-carbonyl-group")
  ),
  "preparation-of-aldehydes-and-ketones": dynamic(
    () => import("./preparation-of-aldehydes-and-ketones")
  ),
  "physical-properties-of-aldehydes-and-ketones": dynamic(
    () => import("./physical-properties-of-aldehydes-and-ketones")
  ),
  "nucleophilic-addition-reactions": dynamic(
    () => import("./nucleophilic-addition-reactions")
  ),
  "reduction-and-oxidation-reactions": dynamic(
    () => import("./reduction-and-oxidation-reactions")
  ),
  "reactions-involving-alpha-hydrogen-cannizzaro-reaction-and-uses": dynamic(
    () => import("./reactions-involving-alpha-hydrogen-cannizzaro-reaction-and-uses")
  ),
  "carboxylic-acids-introduction-nomenclature-structure-and-preparation": dynamic(
    () =>
      import(
        "./carboxylic-acids-introduction-nomenclature-structure-and-preparation"
      )
  ),
  "carboxylic-acids-physical-properties-acidity-reactions-and-uses": dynamic(
    () =>
      import("./carboxylic-acids-physical-properties-acidity-reactions-and-uses")
  ),
};

export default aldehydesKetonesAcidsTopicPages;
