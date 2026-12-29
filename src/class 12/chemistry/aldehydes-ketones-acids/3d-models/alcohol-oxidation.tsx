"use client";

import React from "react";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { lab } from "../../alcohols-phenols-ethers/3d-models/oxidation";

const here = {
  ...lab,
  title: "Alcohols to Aldehydes and Ketones",
  badge: "4.1, 4.2 · LOSING HYDROGEN",
};

export default function AlcoholOxidation() {
  return <Stage lab={here} />;
}
