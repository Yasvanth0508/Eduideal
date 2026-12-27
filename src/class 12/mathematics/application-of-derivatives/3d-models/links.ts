import type { ModelLinks } from "../../../physics/shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.4": [
    { slug: "growing-cube", mode: "edge", label: "Growing cube" },
    { slug: "growing-cube", mode: "volume", label: "Surface of the cube" },
    { slug: "balloon", mode: "pump", label: "Pump the balloon" },
    { slug: "balloon", mode: "skin", label: "One thin skin" },
  ],
  "1.5": [{ slug: "sand-cone", label: "Sand cone" }],
};
