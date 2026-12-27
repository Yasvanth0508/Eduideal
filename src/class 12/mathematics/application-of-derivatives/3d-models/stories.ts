import dynamic from "next/dynamic";
import type React from "react";
import type { Story } from "../../shared/frames";
import * as mixed from "../2d-frames/miscellaneous";
import * as shape from "../2d-frames/optimum";
import {
  balloon,
  balloonRows,
  cone,
  coneRows,
  cube,
  cubeRows,
} from "./controls";

/** The 3D models as pictures of a question. The 3D code loads only when needed. */
export const cubeEdge: Story = {
  title: "3D cube whose edge grows evenly",
  control: cube.edge,
  readouts: cubeRows.edge,
  model: dynamic(() => import("./growing-cube").then((m) => m.CubeEdge)),
};
export const cubeVolume: Story = {
  title: "3D cube whose volume grows evenly",
  control: cube.volume,
  readouts: cubeRows.volume,
  model: dynamic(() => import("./growing-cube").then((m) => m.CubeVolume)),
};
export const pump: Story = {
  title: "3D balloon that is pumped up",
  control: balloon.pump,
  readouts: balloonRows.pump,
  model: dynamic(() => import("./balloon").then((m) => m.Pump)),
};
export const skin: Story = {
  title: "3D balloon that gets one thin skin more",
  control: balloon.skin,
  readouts: balloonRows.skin,
  model: dynamic(() => import("./balloon").then((m) => m.Skin)),
};
export const bubble: Story = {
  title: "3D air bubble under water",
  control: balloon.bubble,
  readouts: balloonRows.bubble,
  model: dynamic(() => import("./balloon").then((m) => m.Bubble)),
};
export const stretch: Story = {
  title: "3D balloon whose diameter depends on x",
  control: balloon.stretch,
  readouts: balloonRows.stretch,
  model: dynamic(() => import("./balloon").then((m) => m.Stretch)),
};
export const sand: Story = {
  title: "3D sand cone under a pipe",
  control: cone,
  readouts: coneRows,
  model: dynamic(() => import("./sand-cone").then((m) => m.Sand)),
};

/** A 2D frame turned into a 3D picture with the same slider and numbers. */
const solid = (
  story: Story,
  load: () => Promise<React.ComponentType<{ value: number }>>,
): Story => ({
  title: `3D: ${story.title}`,
  control: story.control,
  readouts: story.readouts,
  model: dynamic(load),
});
export const box18 = solid(shape.box18, () =>
  import("./open-box").then((m) => m.Square),
);
export const box45 = solid(shape.box45, () =>
  import("./open-box").then((m) => m.Sheet),
);
export const tin = solid(shape.tin, () =>
  import("./tin-can").then((m) => m.Tin),
);
export const drink = solid(shape.drink, () =>
  import("./tin-can").then((m) => m.Drink),
);
export const coneInBall = solid(shape.coneInBall, () =>
  import("./cone-in-sphere").then((m) => m.Picture),
);
export const canInBall = solid(shape.canInBall, () =>
  import("./cylinder-inside").then((m) => m.InSphere),
);
export const canInCone = solid(shape.canInCone, () =>
  import("./cylinder-inside").then((m) => m.InCone),
);
export const tent = solid(shape.tent, () =>
  import("./three-cones").then((m) => m.Tent),
);
export const slant = solid(shape.slant, () =>
  import("./three-cones").then((m) => m.Slant),
);
export const surface = solid(shape.surface, () =>
  import("./three-cones").then((m) => m.Surface),
);
export const tank = solid(mixed.tank, () =>
  import("./water-tank").then((m) => m.Picture),
);
export const wheat = solid(mixed.wheat, () =>
  import("./wheat-tank").then((m) => m.Picture),
);
