"use client";

import React from "react";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { lab } from "../../alcohols-phenols-ethers/3d-models/esterification";

const here = {
  ...lab,
  title: "Esterification",
  badge: "10.4 · ACID + ALCOHOL",
};

export default function EsterFormation() {
  return <Stage lab={here} />;
}
