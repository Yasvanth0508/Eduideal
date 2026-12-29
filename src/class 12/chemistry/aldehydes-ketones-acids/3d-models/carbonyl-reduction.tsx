"use client";

import React from "react";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { lab } from "../../alcohols-phenols-ethers/3d-models/carbonyl-reduction";

const here = {
  ...lab,
  title: "Reducing C=O to an Alcohol",
  badge: "7.1, 10.5 · ADDING HYDROGEN",
};

export default function CarbonylReduction() {
  return <Stage lab={here} />;
}
