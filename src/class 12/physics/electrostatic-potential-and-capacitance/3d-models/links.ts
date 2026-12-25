import type { ModelLinks } from "../../shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [{ slug: "potential-hill", mode: "hill", label: "Potential hill" }],
  "1.3": [
    {
      slug: "potential-hill",
      mode: "difference",
      label: "Potential difference",
    },
  ],
  "1.4": [{ slug: "potential-hill", mode: "hill", label: "1/r landscape" }],
  "1.5": [
    { slug: "potential-hill", mode: "hill", label: "Potential near a charge" },
  ],
  "2.1": [{ slug: "dipole-potential", mode: "axis", label: "On the axis" }],
  "2.2": [
    { slug: "dipole-potential", mode: "equator", label: "On the equator" },
  ],
  "2.3": [{ slug: "dipole-potential", mode: "any", label: "Any direction" }],
  "3.1": [{ slug: "adding-potentials", label: "Add three potentials" }],
  "3.2": [{ slug: "field-is-slope", mode: "even", label: "Potential ramp" }],
  "3.3": [{ slug: "field-is-slope", mode: "curve", label: "Changing slope" }],
  "4.1": [
    { slug: "charged-spheres", mode: "metal", label: "Conducting sphere" },
  ],
  "4.2": [
    { slug: "charged-spheres", mode: "solid", label: "Insulating sphere" },
  ],
  "4.3": [
    {
      slug: "equipotential-surfaces",
      mode: "point",
      label: "Spheres round a charge",
    },
    {
      slug: "equipotential-surfaces",
      mode: "line",
      label: "Cylinders round a line",
    },
  ],
  "4.4": [
    {
      slug: "equipotential-surfaces",
      mode: "point",
      label: "Move without work",
    },
  ],
  "4.5": [
    { slug: "equipotential-surfaces", mode: "point", label: "Single charge" },
    { slug: "equipotential-surfaces", mode: "dipole", label: "Dipole" },
    { slug: "equipotential-surfaces", mode: "uniform", label: "Uniform field" },
  ],
  "5.1": [
    {
      slug: "assemble-charges",
      mode: "two",
      label: "Work to bring charges in",
    },
  ],
  "5.2": [{ slug: "assemble-charges", mode: "two", label: "Two charges" }],
  "5.3": [{ slug: "assemble-charges", mode: "three", label: "Three charges" }],
  "5.4": [
    { slug: "assemble-charges", mode: "field", label: "In an outside field" },
  ],
  "5.5": [
    { slug: "dipole-in-a-field", mode: "torque", label: "Torque on a dipole" },
    { slug: "dipole-in-a-field", mode: "energy", label: "Energy of a dipole" },
  ],
  "5.6": [
    { slug: "dipole-in-a-field", mode: "energy", label: "Stable and unstable" },
  ],
  "6.1": [
    {
      slug: "charge-vessels",
      mode: "vessel",
      label: "Capacitance as a vessel",
    },
  ],
  "6.2": [{ slug: "charge-vessels", mode: "sphere", label: "Size matters" }],
  "6.3": [{ slug: "charge-vessels", mode: "sphere", label: "Charged sphere" }],
  "6.4": [
    { slug: "parallel-plates", mode: "field", label: "Fields of two plates" },
    {
      slug: "parallel-plates",
      mode: "capacity",
      label: "Change area and distance",
    },
  ],
  "7.1": [{ slug: "dielectric-slab", mode: "slab", label: "Slab in the gap" }],
  "7.2": [
    { slug: "capacitor-combinations", mode: "series", label: "Series" },
    { slug: "capacitor-combinations", mode: "parallel", label: "Parallel" },
  ],
  "8.1": [
    {
      slug: "capacitor-energy",
      mode: "charge",
      label: "Charging step by step",
    },
  ],
  "8.2": [
    {
      slug: "conductor-in-a-field",
      mode: "solid",
      label: "Metal ball in a field",
    },
    { slug: "conductor-in-a-field", mode: "hollow", label: "Shielded cavity" },
    {
      slug: "conductor-in-a-field",
      mode: "skin",
      label: "Charge on the surface",
    },
  ],
  "8.3": [
    { slug: "capacitor-energy", mode: "density", label: "Energy density" },
  ],
  "8.4": [{ slug: "charge-sharing", mode: "share", label: "Share the charge" }],
  "9.1": [
    {
      slug: "dielectric-molecules",
      mode: "nonpolar",
      label: "Inside a dielectric",
    },
  ],
  "9.2": [
    { slug: "dielectric-molecules", mode: "polar", label: "Polar molecules" },
    {
      slug: "dielectric-molecules",
      mode: "nonpolar",
      label: "Non-polar molecules",
    },
  ],
  "9.3": [
    {
      slug: "dielectric-molecules",
      mode: "polar",
      label: "Lining up in a field",
    },
  ],
  "9.4": [{ slug: "polarised-slab", mode: "slab", label: "Polarised slab" }],
  "9.5": [{ slug: "polarised-slab", mode: "slab", label: "Susceptibility" }],
  "9.6": [{ slug: "polarised-slab", mode: "slab", label: "K times weaker" }],
  "9.7": [{ slug: "breakdown-spark", mode: "spark", label: "Breakdown" }],
  "10.1": [
    { slug: "zero-potential", mode: "first", label: "Find both zero points" },
  ],
  "10.2": [
    { slug: "zero-potential", mode: "second", label: "Find both zero points" },
  ],
  "10.3": [
    { slug: "dielectric-slab", mode: "slab", label: "Gap and dielectric" },
  ],
  "10.4": [
    { slug: "dielectric-slab", mode: "on", label: "Battery connected" },
    { slug: "dielectric-slab", mode: "off", label: "Battery removed" },
  ],
  "10.5": [
    { slug: "capacitor-energy", mode: "charge", label: "Stored energy" },
  ],
  "10.6": [
    {
      slug: "charge-sharing",
      mode: "share",
      label: "900 pF shares its charge",
    },
  ],
};
