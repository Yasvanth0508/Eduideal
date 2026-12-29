import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export const electrochemistryTopicPages: Record<string, ComponentType> = {
  "electrolytes-and-conductance": dynamic(() =>
    import("./lesson").then((m) => m.topic(1)),
  ),
  "molar-and-equivalent-conductivity": dynamic(() =>
    import("./lesson").then((m) => m.topic(2)),
  ),
  "kohlrausch-law": dynamic(() => import("./lesson").then((m) => m.topic(3))),
  "electrochemical-cells": dynamic(() =>
    import("./lesson").then((m) => m.topic(4)),
  ),
  "electrochemical-series": dynamic(() =>
    import("./lesson").then((m) => m.topic(5)),
  ),
  "nernst-equation": dynamic(() => import("./lesson").then((m) => m.topic(6))),
  "concentration-cells": dynamic(() =>
    import("./lesson").then((m) => m.topic(7)),
  ),
  "electrolysis-and-faraday-laws": dynamic(() =>
    import("./lesson").then((m) => m.topic(8)),
  ),
  "batteries-and-fuel-cells": dynamic(() =>
    import("./lesson").then((m) => m.topic(9)),
  ),
  "corrosion-and-prevention": dynamic(() =>
    import("./lesson").then((m) => m.topic(10)),
  ),
};
