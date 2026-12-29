"use client";

import React from "react";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { lab } from "../../alcohols-phenols-ethers/3d-models/grignard-alcohols";

const here = {
  ...lab,
  title: "Grignard Reagents Add to C=O",
  badge: "6.5 · 1°, 2° AND 3° ALCOHOLS",
};

export default function GrignardAddition() {
  return <Stage lab={here} />;
}
