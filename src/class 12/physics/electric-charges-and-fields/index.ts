import dynamic from "next/dynamic";
import React from "react";

export const electricChargesAndFieldsTopicPages: Record<
  string,
  React.ComponentType
> = {
  "electric-charge-its-units-and-types-of-charge": dynamic(
    () => import("./electric-charge-its-units-and-types-of-charge")
  ),
  "fundamental-law-of-electrostatics-classification-of-materials-and-methods-of-charging":
    dynamic(
      () =>
        import(
          "./fundamental-law-of-electrostatics-classification-of-materials-and-methods-of-charging"
        )
    ),
  "difference-between-charge-and-mass-and-basic-properties-of-electric-charge":
    dynamic(
      () =>
        import(
          "./difference-between-charge-and-mass-and-basic-properties-of-electric-charge"
        )
    ),
  "coulombs-law": dynamic(() => import("./coulombs-law")),
  "dielectric-constant-permittivity-and-comparison-of-electrostatic-and-other-forces":
    dynamic(
      () =>
        import(
          "./dielectric-constant-permittivity-and-comparison-of-electrostatic-and-other-forces"
        )
    ),
  "principle-of-superposition": dynamic(
    () => import("./principle-of-superposition")
  ),
  "electric-field-and-electric-field-intensity": dynamic(
    () => import("./electric-field-and-electric-field-intensity")
  ),
  "electric-field-lines-and-force-due-to-a-continuous-charge-distribution":
    dynamic(
      () =>
        import(
          "./electric-field-lines-and-force-due-to-a-continuous-charge-distribution"
        )
    ),
  "electric-dipole": dynamic(() => import("./electric-dipole")),
  "electric-flux-gausss-theorem-and-its-applications": dynamic(
    () => import("./electric-flux-gausss-theorem-and-its-applications")
  ),
};

export default electricChargesAndFieldsTopicPages;
