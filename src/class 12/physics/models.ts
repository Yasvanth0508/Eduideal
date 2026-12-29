import type { Model3DItem } from "../chemistry/aldehydes-ketones-acids/3d-models";
import { charges3DModels } from "./electric-charges-and-fields/3d-models";
import { currentElectricity3DModels } from "./current-electricity/3d-models";
import { potential3DModels } from "./electrostatic-potential-and-capacitance/3d-models";
import { movingCharges3DModels } from "./moving-charges-and-magnetism/3d-models";
import { magnetism3DModels } from "./magnetism-and-matter/3d-models";
import { induction3DModels } from "./electromagnetic-induction/3d-models";
import { alternating3DModels } from "./alternating-current/3d-models";
import { waves3DModels } from "./electromagnetic-waves/3d-models";
import { rayOptics3DModels } from "./ray-optics-and-optical-instruments/3d-models";
import { waveOptics3DModels } from "./wave-optics/3d-models";
import { dualNature3DModels } from "./dual-nature-of-radiation-and-matter/3d-models";
import { nuclei3DModels } from "./nuclei/3d-models";
import { semiconductor3DModels } from "./semiconductor-electronics/3d-models";
import { atoms3DModels } from "./atoms/3d-models";

/** 3D models of every chapter, by chapter slug and by chapter id. */
export const physics3DModels: Record<string, Model3DItem[]> = {
  "electric-charges-and-fields": charges3DModels,
  "phys-c01": charges3DModels,
  "current-electricity": currentElectricity3DModels,
  "phys-c03": currentElectricity3DModels,
  "electrostatic-potential-and-capacitance": potential3DModels,
  "phys-c02": potential3DModels,
  "moving-charges-and-magnetism": movingCharges3DModels,
  "phys-c04": movingCharges3DModels,
  "magnetism-and-matter": magnetism3DModels,
  "phys-c05": magnetism3DModels,
  "electromagnetic-induction": induction3DModels,
  "phys-c06": induction3DModels,
  "alternating-current": alternating3DModels,
  "phys-c07": alternating3DModels,
  "electromagnetic-waves": waves3DModels,
  "phys-c08": waves3DModels,
  "ray-optics-and-optical-instruments": rayOptics3DModels,
  "phys-c09": rayOptics3DModels,
  "wave-optics": waveOptics3DModels,
  "phys-c10": waveOptics3DModels,
  "dual-nature-of-radiation-and-matter": dualNature3DModels,
  "phys-c11": dualNature3DModels,
  nuclei: nuclei3DModels,
  "phys-c13": nuclei3DModels,
  "semiconductor-electronics": semiconductor3DModels,
  "phys-c14": semiconductor3DModels,
  atoms: atoms3DModels,
  "phys-c12": atoms3DModels,
};
