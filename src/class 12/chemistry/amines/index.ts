import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export const aminesTopicPages: Record<string, ComponentType> = {
  "structure-and-classification": dynamic(() =>
    import("./lesson").then((m) => m.topic(1)),
  ),
  "amine-nomenclature": dynamic(() =>
    import("./lesson").then((m) => m.topic(2)),
  ),
  "preparation-of-amines": dynamic(() =>
    import("./lesson").then((m) => m.topic(3)),
  ),
  "physical-properties": dynamic(() =>
    import("./lesson").then((m) => m.topic(4)),
  ),
  "basic-nature": dynamic(() => import("./lesson").then((m) => m.topic(5))),
  "factors-affecting-basicity": dynamic(() =>
    import("./lesson").then((m) => m.topic(6)),
  ),
  "alkylation-and-acylation": dynamic(() =>
    import("./lesson").then((m) => m.topic(7)),
  ),
  "distinguishing-tests": dynamic(() =>
    import("./lesson").then((m) => m.topic(8)),
  ),
  "substitution-in-aniline": dynamic(() =>
    import("./lesson").then((m) => m.topic(9)),
  ),
  "diazonium-salts": dynamic(() => import("./lesson").then((m) => m.topic(10))),
};
