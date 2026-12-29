import * as THREE from "three";
import { INK, type Kit, type V3 } from "./lab";

/** Colours of the two fields in every wave model. */
export const E_TONE = INK.field;
export const B_TONE = INK.magnetic;

/** Smooth path through many points, cheap enough to rebuild in every frame. */
class Track extends THREE.Curve<THREE.Vector3> {
  constructor(private points: V3[]) {
    super();
  }
  getPoint(u: number, target = new THREE.Vector3()) {
    const place = Math.min(1, Math.max(0, u)) * (this.points.length - 1);
    const i = Math.min(this.points.length - 2, Math.floor(place));
    const f = place - i;
    const [ax, ay, az] = this.points[i];
    const [bx, by, bz] = this.points[i + 1];
    return target.set(
      ax + (bx - ax) * f,
      ay + (by - ay) * f,
      az + (bz - az) * f,
    );
  }
  getPointAt(u: number, target?: THREE.Vector3) {
    return this.getPoint(u, target);
  }
  getTangentAt(u: number, target?: THREE.Vector3) {
    return this.getTangent(u, target);
  }
}

/** String whose points move, for travelling waves and bending field lines. */
export function string(
  kit: Kit,
  color: string,
  radius = 0.03,
  parent?: THREE.Object3D,
  opacity = 1,
) {
  const material = kit.material(color, { roughness: 0.4, opacity });
  const mesh = kit.mesh(
    new THREE.BufferGeometry(),
    material,
    [0, 0, 0],
    parent,
  );
  mesh.visible = false;
  return {
    mesh,
    material,
    draw(points: V3[], visible = true) {
      mesh.visible = visible && points.length > 2;
      if (!mesh.visible) return;
      mesh.geometry.dispose();
      mesh.geometry = new THREE.TubeGeometry(
        new Track(points),
        points.length - 1,
        radius,
        5,
      );
    },
  };
}

/** Short wave packet from one place to another. */
export function packet(
  from: V3,
  to: V3,
  {
    waves = 3,
    height = 0.14,
    phase = 0,
    side = [0, 1, 0] as V3,
    points = 40,
    fade = true,
  } = {},
): V3[] {
  return Array.from({ length: points + 1 }, (_, i) => {
    const u = i / points;
    const size = height * (fade ? Math.sin(Math.PI * u) : 1);
    const y = Math.sin(u * waves * Math.PI * 2 + phase) * size;
    return [
      from[0] + (to[0] - from[0]) * u + side[0] * y,
      from[1] + (to[1] - from[1]) * u + side[1] * y,
      from[2] + (to[2] - from[2]) * u + side[2] * y,
    ];
  });
}
