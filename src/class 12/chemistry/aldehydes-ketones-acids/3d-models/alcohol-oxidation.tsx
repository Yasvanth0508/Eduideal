"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { lab as shared } from "../../alcohols-phenols-ethers/3d-models/oxidation";

export const lab = {
  ...shared,
  title: "Alcohols to Aldehydes and Ketones",
  badge: "4.1, 4.2 · LOSING HYDROGEN",
};

export default function AlcoholOxidation() {
  return <Stage lab={lab} about={ABOUT["alcohol-oxidation"]} />;
}
