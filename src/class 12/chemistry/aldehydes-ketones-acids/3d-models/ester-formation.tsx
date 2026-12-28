"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { lab as shared } from "../../alcohols-phenols-ethers/3d-models/esterification";

export const lab = {
  ...shared,
  title: "Esterification",
  badge: "10.4 · ACID + ALCOHOL",
};

export default function EsterFormation() {
  return <Stage lab={lab} about={ABOUT["ester-formation"]} />;
}
