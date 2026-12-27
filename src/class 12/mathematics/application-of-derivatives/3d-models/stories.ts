import dynamic from "next/dynamic";
import type { Story } from "../../shared/frames";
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
  model: dynamic(() => import("./growing-cube").then((m) => m.CubeEdge), {
    ssr: false,
  }),
};
export const cubeVolume: Story = {
  title: "3D cube whose volume grows evenly",
  control: cube.volume,
  readouts: cubeRows.volume,
  model: dynamic(() => import("./growing-cube").then((m) => m.CubeVolume), {
    ssr: false,
  }),
};
export const pump: Story = {
  title: "3D balloon that is pumped up",
  control: balloon.pump,
  readouts: balloonRows.pump,
  model: dynamic(() => import("./balloon").then((m) => m.Pump), { ssr: false }),
};
export const skin: Story = {
  title: "3D balloon that gets one thin skin more",
  control: balloon.skin,
  readouts: balloonRows.skin,
  model: dynamic(() => import("./balloon").then((m) => m.Skin), { ssr: false }),
};
export const bubble: Story = {
  title: "3D air bubble under water",
  control: balloon.bubble,
  readouts: balloonRows.bubble,
  model: dynamic(() => import("./balloon").then((m) => m.Bubble), {
    ssr: false,
  }),
};
export const stretch: Story = {
  title: "3D balloon whose diameter depends on x",
  control: balloon.stretch,
  readouts: balloonRows.stretch,
  model: dynamic(() => import("./balloon").then((m) => m.Stretch), {
    ssr: false,
  }),
};
export const sand: Story = {
  title: "3D sand cone under a pipe",
  control: cone,
  readouts: coneRows,
  model: dynamic(() => import("./sand-cone").then((m) => m.Sand), {
    ssr: false,
  }),
};
