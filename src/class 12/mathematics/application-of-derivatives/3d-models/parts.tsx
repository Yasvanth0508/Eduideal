"use client";

import React from "react";
import * as THREE from "three";
import {
  Stage,
  vector,
  type Kit,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import type { Story } from "../../shared/frames";

/** Gives each mode of a model the slider and the numbers of its 2D frame. */
export function connect(
  table: Record<string, Story>,
): Pick<Lab, "controls" | "readouts"> {
  return {
    controls: Object.entries(table).map(([mode, { control }]) => ({
      ...control,
      id: mode,
      modes: [mode],
    })),
    readouts: (v, mode) => table[mode].readouts(v[mode]),
  };
}
/** The model as the picture of a question. */
export const pictureOf = (lab: Lab, mode: string) =>
  function ModelPicture({ value }: { value: number }) {
    return (
      <Stage
        lab={lab}
        embed={{
          mode,
          values: { [mode]: value },
          className: "h-full w-full",
        }}
      />
    );
  };

export const drum = () => new THREE.CylinderGeometry(1, 1, 1, 56);
export const hat = () => new THREE.ConeGeometry(1, 1, 56, 1, true);
export const ball = () => new THREE.SphereGeometry(1, 48, 32);

/** Double arrow with a name. */
export function measure(kit: Kit, tone: string, radius = 0.036) {
  const [a, b] = [vector(kit, tone, radius), vector(kit, tone, radius)];
  const place = kit.group();
  const name = kit.label("", [0, 0, 0], { parent: place, tone });
  return (from: V3, to: V3, text: string, shift: V3 = [0, 0, 0]) => {
    const mid: V3 = [
      (from[0] + to[0]) / 2,
      (from[1] + to[1]) / 2,
      (from[2] + to[2]) / 2,
    ];
    a(mid, to);
    b(mid, from);
    place.position.set(mid[0] + shift[0], mid[1] + shift[1], mid[2] + shift[2]);
    name(text);
  };
}

/** Glass tube whose level shows the quantity. The gold ring is the best value. */
export function gauge(
  kit: Kit,
  at: V3,
  color: string,
  title: string,
  best: number,
  high = 3,
) {
  const group = kit.group(at);
  kit.shadow(at[0], at[2], 1.4, 1.2);
  kit.cylinder(0.46, 0.12, kit.material("#334155"), [0, 0.06, 0], group);
  const level = kit.mesh(
    drum(),
    kit.material(color, { clearcoat: 1 }),
    [0, 0, 0],
    group,
  );
  kit.cylinder(
    0.32,
    high,
    kit.material("#DCEBFA", { opacity: 0.32 }),
    [0, 0.12 + high / 2, 0],
    group,
  );
  const ring = kit.mesh(
    new THREE.TorusGeometry(0.37, 0.045, 10, 40),
    kit.material("#F59E0B", { clearcoat: 1 }),
    [0, 0.12 + high * best, 0],
    group,
  );
  ring.rotation.x = Math.PI / 2;
  const place = kit.group([0, high + 0.5, 0], group);
  const name = kit.label("", [0, 0, 0], { parent: place, tone: color });
  return (share: number, text: string) => {
    const size = Math.max(0.01, Math.min(1, share)) * high;
    level.scale.set(0.27, size, 0.27);
    level.position.y = 0.12 + size / 2;
    name(`${title} ${text}`);
  };
}
