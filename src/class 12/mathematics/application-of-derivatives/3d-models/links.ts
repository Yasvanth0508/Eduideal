import type { ModelLinks } from "../../../physics/shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.3": [
    { slug: "growing-cube", mode: "edge", label: "Growing cube" },
    { slug: "balloon", mode: "pump", label: "Pump the balloon" },
  ],
  "1.4": [{ slug: "sand-cone", label: "Sand cone" }],
  "3.4": [
    { slug: "open-box", mode: "square", label: "Open box" },
    { slug: "tin-can", mode: "drink", label: "Best can" },
    { slug: "cone-in-sphere", label: "Cone in a sphere" },
    { slug: "cylinder-inside", mode: "sphere", label: "Cylinder in a sphere" },
    { slug: "three-cones", mode: "slant", label: "Three cone problems" },
    { slug: "water-tank", label: "Cheapest tank" },
  ],
};
