import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export type { Model3DItem };
export const electricChargesAndFields3DModels: Model3DItem[] = [
  { slug: "coulomb-force-vectors", title: "Coulomb-force Vector Simulator", description: "Compare attraction and repulsion vectors for two point charges.", formula: "F = k|q₁q₂|/r²", category: "Coulomb's Law", component: dynamic(() => import("./coulomb-force-vectors")) },
  { slug: "electric-field-lines", title: "Electric-field-line Visualizer", description: "Trace the direction of field lines between positive and negative charges.", formula: "E = F/q₀", category: "Electric Field", component: dynamic(() => import("./electric-field-lines")) },
  { slug: "dipole-field-comparison", title: "Dipole Axial/Equatorial Field", description: "Switch between exact axial and equatorial dipole-field geometry.", formula: "E_axial, E_equatorial", category: "Electric Dipole", component: dynamic(() => import("./dipole-field-comparison")) },
  { slug: "dipole-torque-rotation", title: "Dipole Torque Rotation", description: "Animate a dipole rotating in a uniform electric field.", formula: "τ = pE sinθ", category: "Electric Dipole", component: dynamic(() => import("./dipole-torque-rotation")) },
  { slug: "gaussian-surfaces", title: "Gaussian Surfaces", description: "Explore symmetric Gaussian surfaces for line, sheet, shell, and solid-sphere charge.", formula: "Φ_E = Q_enc/ε₀", category: "Gauss's Law", component: dynamic(() => import("./gaussian-surfaces")) },
  { slug: "superposition-sandbox", title: "Superposition Sandbox", description: "See how fields from multiple charges combine at a test point.", formula: "E_net = ΣE_i", category: "Superposition", component: dynamic(() => import("./superposition-sandbox")) },
];

export default electricChargesAndFields3DModels;
