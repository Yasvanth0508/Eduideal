"use client";

import React from "react";
import {
  Stage as PlainStage,
  type Embed,
  type Lab,
  type ModelAbout,
} from "../../electrochemistry/3d-models/stage";
import { SILK } from "./silk";

export type {
  Lab,
  Mode,
  ModelAbout,
  Step,
} from "../../electrochemistry/3d-models/stage";

/** Stage of the organic lessons, with crimson silk behind the molecules. */
export function Stage(props: { lab: Lab; about?: ModelAbout; embed?: Embed }) {
  return <PlainStage {...props} theme={SILK} />;
}
