"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { replacements } from "../../haloalkanes-haloarenes/3d-models/alcohol-to-halide";

export const lab = replacements("6.2 & 7.1–7.3 · C–O BOND BREAKS");

export default function ReplaceOh() {
  return <Stage lab={lab} about={ABOUT["replace-oh"]} />;
}
