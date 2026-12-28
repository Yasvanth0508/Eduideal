"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { lab as shared } from "../../alcohols-phenols-ethers/3d-models/carbonyl-reduction";

export const lab = {
  ...shared,
  title: "Reducing C=O to an Alcohol",
  badge: "7.1, 10.5 · ADDING HYDROGEN",
};

export default function CarbonylReduction() {
  return <Stage lab={lab} about={ABOUT["carbonyl-reduction"]} />;
}
