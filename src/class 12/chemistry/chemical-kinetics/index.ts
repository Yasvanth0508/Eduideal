import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export const chemicalKineticsTopicPages: Record<string, ComponentType> = {
  "introduction-and-rate-of-reaction": dynamic(() =>
    import("./lesson").then((m) => m.topic(1)),
  ),
  "average-and-instantaneous-rate": dynamic(() =>
    import("./lesson").then((m) => m.topic(2)),
  ),
  "factors-influencing-rate-of-reaction": dynamic(() =>
    import("./lesson").then((m) => m.topic(3)),
  ),
  "rate-law-rate-constant-and-order": dynamic(() =>
    import("./lesson").then((m) => m.topic(4)),
  ),
  "molecularity-of-reaction": dynamic(() =>
    import("./lesson").then((m) => m.topic(5)),
  ),
  "zero-order-reaction": dynamic(() =>
    import("./lesson").then((m) => m.topic(6)),
  ),
  "first-order-reaction": dynamic(() =>
    import("./lesson").then((m) => m.topic(7)),
  ),
  "pseudo-first-order-and-temperature": dynamic(() =>
    import("./lesson").then((m) => m.topic(8)),
  ),
  "arrhenius-and-collision-theory": dynamic(() =>
    import("./lesson").then((m) => m.topic(9)),
  ),
  "effect-of-catalyst": dynamic(() =>
    import("./lesson").then((m) => m.topic(10)),
  ),
};
