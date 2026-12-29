"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { lab as shared } from "../../alcohols-phenols-ethers/3d-models/iodoform-test";

export const lab = {
  ...shared,
  title: "Haloform Reaction",
  badge: "7.6 · METHYL KETONES",
};

export default function HaloformReaction() {
  return <Stage lab={lab} about={ABOUT["haloform-reaction"]} />;
}
