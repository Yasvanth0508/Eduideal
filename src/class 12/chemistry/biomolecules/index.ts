import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export const biomoleculesTopicPages: Record<string, ComponentType> = {
  "carbohydrate-classification": dynamic(() =>
    import("./lesson").then((m) => m.topic(1)),
  ),
  "glucose-and-fructose": dynamic(() =>
    import("./lesson").then((m) => m.topic(2)),
  ),
  disaccharides: dynamic(() => import("./lesson").then((m) => m.topic(3))),
  polysaccharides: dynamic(() => import("./lesson").then((m) => m.topic(4))),
  "amino-acids": dynamic(() => import("./lesson").then((m) => m.topic(5))),
  "peptides-and-proteins": dynamic(() =>
    import("./lesson").then((m) => m.topic(6)),
  ),
  "protein-structure-and-enzymes": dynamic(() =>
    import("./lesson").then((m) => m.topic(7)),
  ),
  vitamins: dynamic(() => import("./lesson").then((m) => m.topic(8))),
  "nucleic-acids": dynamic(() => import("./lesson").then((m) => m.topic(9))),
  "hormones-and-intext-solutions": dynamic(() =>
    import("./lesson").then((m) => m.topic(10)),
  ),
};
