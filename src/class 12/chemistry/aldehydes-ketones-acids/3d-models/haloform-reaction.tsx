"use client";

import React from "react";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { lab } from "../../alcohols-phenols-ethers/3d-models/iodoform-test";

const here = {
  ...lab,
  title: "Haloform Reaction",
  badge: "7.6 · METHYL KETONES",
};

export default function HaloformReaction() {
  return <Stage lab={here} />;
}
