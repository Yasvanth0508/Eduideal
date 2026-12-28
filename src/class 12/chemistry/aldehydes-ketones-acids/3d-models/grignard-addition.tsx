"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { lab as shared } from "../../alcohols-phenols-ethers/3d-models/grignard-alcohols";

export const lab = {
  ...shared,
  title: "Grignard Reagents Add to C=O",
  badge: "6.5 · 1°, 2° AND 3° ALCOHOLS",
};

export default function GrignardAddition() {
  return <Stage lab={lab} about={ABOUT["grignard-addition"]} />;
}
