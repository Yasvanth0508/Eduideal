import dynamic from "next/dynamic";
import type { ComponentType } from "react";
export const haloTopicPages: Record<string, ComponentType> = {
  "classification-and-nomenclature": dynamic(() =>
    import("./halo").then((m) => m.topic(1)),
  ),
  "carbon-halogen-bond": dynamic(() =>
    import("./halo").then((m) => m.topic(2)),
  ),
  "preparation-of-haloalkanes": dynamic(() =>
    import("./halo").then((m) => m.topic(3)),
  ),
  "preparation-of-haloarenes": dynamic(() =>
    import("./halo").then((m) => m.topic(4)),
  ),
  "properties-of-halides": dynamic(() =>
    import("./halo").then((m) => m.topic(5)),
  ),
  "nucleophilic-substitution": dynamic(() =>
    import("./halo").then((m) => m.topic(6)),
  ),
  "elimination-reactions": dynamic(() =>
    import("./halo").then((m) => m.topic(7)),
  ),
  "haloalkanes-with-metals": dynamic(() =>
    import("./halo").then((m) => m.topic(8)),
  ),
  "reactions-of-haloarenes": dynamic(() =>
    import("./halo").then((m) => m.topic(9)),
  ),
  "polyhalogen-compounds": dynamic(() =>
    import("./halo").then((m) => m.topic(10)),
  ),
};
export const alcoholsTopicPages: Record<string, ComponentType> = {
  "classification-of-alcohols-phenols-ethers": dynamic(() =>
    import("./alcohols").then((m) => m.topic(1)),
  ),
  "nomenclature-and-structure": dynamic(() =>
    import("./alcohols").then((m) => m.topic(2)),
  ),
  "preparation-of-alcohols": dynamic(() =>
    import("./alcohols").then((m) => m.topic(3)),
  ),
  "preparation-of-phenols": dynamic(() =>
    import("./alcohols").then((m) => m.topic(4)),
  ),
  "physical-properties-of-alcohols-phenols": dynamic(() =>
    import("./alcohols").then((m) => m.topic(5)),
  ),
  "acidity-and-oh-cleavage": dynamic(() =>
    import("./alcohols").then((m) => m.topic(6)),
  ),
  "co-cleavage-of-alcohols": dynamic(() =>
    import("./alcohols").then((m) => m.topic(7)),
  ),
  "reactions-of-phenols": dynamic(() =>
    import("./alcohols").then((m) => m.topic(8)),
  ),
  "commercial-alcohols-and-tests": dynamic(() =>
    import("./alcohols").then((m) => m.topic(9)),
  ),
  ethers: dynamic(() => import("./alcohols").then((m) => m.topic(10))),
};
