"use client";

import React from "react";
import type { Picture as Spec, Show } from "../lib/types";
import { GraphPicture } from "./graph-picture";
import { MapPicture } from "./map-picture";
import { PlanePicture } from "./plane-picture";
import { RelationPicture } from "./relation-picture";
import {
  Chain,
  Lines,
  Parallel,
  Rings,
  Seats,
  Similar,
  Subsets,
  Swap,
} from "./scenes";

/** Draws whatever a sum needs. */
export function Picture({
  spec,
  show,
  controls = true,
}: {
  spec: Spec;
  show?: Show;
  controls?: boolean;
}) {
  switch (spec.kind) {
    case "relation":
      return <RelationPicture {...spec} show={show} fixedView={!controls} />;
    case "plane":
      return <PlanePicture {...spec} show={show} />;
    case "graph":
      return <GraphPicture spec={spec} show={show} controls={controls} />;
    case "map":
      return <MapPicture {...spec} show={show} />;
    case "rings":
      return <Rings show={show} />;
    case "similar":
      return <Similar show={show} />;
    case "parallel":
      return <Parallel show={show} />;
    case "swap":
      return <Swap show={show} />;
    case "seats":
      return <Seats show={show} n={spec.n} />;
    case "lines":
      return <Lines show={show} />;
    case "chain":
      return <Chain {...spec} show={show} />;
    case "subsets":
      return <Subsets show={show} />;
  }
}
