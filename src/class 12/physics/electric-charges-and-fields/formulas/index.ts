import React from "react";
import dynamic from "next/dynamic";
import type { FormulaItem } from "../../../chemistry/chemical-kinetics/formulas";

const load = (fn: () => Promise<{ default: React.ComponentType }>) => dynamic(fn);

export const physicsChapter1Formulas: FormulaItem[] = [
  { slug: "charge-quantisation", title: "Charge Quantisation", description: "Find q, n, or e from q = ne.", formula: String.raw`q = ne`, category: "Electric Charge", component: load(() => import("./charge-quantisation")) },
  { slug: "coulombs-law", title: "Coulomb's Law", description: "Find force, charge, separation, or Coulomb constant.", formula: String.raw`F = k|q_1q_2|/r^2`, category: "Electrostatics", component: load(() => import("./coulombs-law")) },
  { slug: "electric-field", title: "Electric Field", description: "Find E, charge, distance, or k for a point charge.", formula: String.raw`E = k|q|/r^2`, category: "Electric Field", component: load(() => import("./electric-field")) },
  { slug: "dielectric-constant", title: "Dielectric Constant", description: "Compare electrostatic force in vacuum and a medium.", formula: String.raw`K = F_0/F_m`, category: "Electrostatics", component: load(() => import("./dielectric-constant")) },
  { slug: "dipole-moment", title: "Dipole Moment", description: "Find p, charge, or separation from p = qd.", formula: String.raw`p = qd`, category: "Electric Dipole", component: load(() => import("./dipole-moment")) },
  { slug: "exact-dipole-field", title: "Exact Dipole Field", description: "Calculate exact axial or equatorial field and invert the relation.", formula: String.raw`E_{ax}=\frac{2kpx}{(x^2-a^2)^2}`, category: "Electric Dipole", component: load(() => import("./exact-dipole-field")) },
  { slug: "dipole-torque", title: "Dipole Torque", description: "Find torque, p, E, or angle.", formula: String.raw`\tau = pE\sin\theta`, category: "Electric Dipole", component: load(() => import("./dipole-torque")) },
  { slug: "electric-flux", title: "Electric Flux", description: "Find flux, field, area, or angle.", formula: String.raw`\Phi = EA\cos\theta`, category: "Electric Flux", component: load(() => import("./electric-flux")) },
  { slug: "gauss-law", title: "Gauss-Law Applications", description: "Use line, sheet, shell, or solid-sphere symmetry.", formula: String.raw`\Phi_E = Q_{enc}/\varepsilon_0`, category: "Gauss's Law", component: load(() => import("./gauss-law")) },
];

export default physicsChapter1Formulas;
