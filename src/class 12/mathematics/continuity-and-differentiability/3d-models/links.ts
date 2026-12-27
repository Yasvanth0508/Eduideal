import type { ModelLinks } from "../../../physics/shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [
    { slug: "broken-road", mode: "cliff", label: "A cliff" },
    { slug: "broken-road", mode: "hole", label: "A hole" },
  ],
  "1.2": [{ slug: "broken-road", mode: "ramp", label: "Close the road" }],
  "2.2": [{ slug: "chain-gears", mode: "chain", label: "Three gears" }],
  "2.3": [{ slug: "product-box", mode: "grow", label: "The growing box" }],
  "3.2": [
    { slug: "moving-point", mode: "wheel", label: "Rolling wheel" },
    { slug: "moving-point", mode: "thread", label: "Thread and spool" },
  ],
};
