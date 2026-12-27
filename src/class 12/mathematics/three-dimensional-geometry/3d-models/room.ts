import * as THREE from "three";
import { rod, vector, type Kit, type V3 } from "../../../physics/shared/lab";
import { add, angle, dot, unit, type Vec } from "../../shared/space";

/** Every line and every vector has the same thickness. */
export const LINE = 0.045;

/** The z-axis of the book points upwards. x comes to the front, y goes right. */
export function room(kit: Kit, k: number, origin: V3 = [0, 1.7, 0]) {
  const at = ([x, y, z]: Vec): V3 => [
    origin[0] + y * k,
    origin[1] + z * k,
    origin[2] + x * k,
  ];
  const ball = new THREE.SphereGeometry(0.1, 20, 14);
  return {
    at,
    /** Three axes with their names. */
    axes(long: number) {
      const names: [Vec, string, string][] = [
        [[1, 0, 0], "x", "#DC2626"],
        [[0, 1, 0], "y", "#16A34A"],
        [[0, 0, 1], "z", "#2563EB"],
      ];
      for (const [d, name, color] of names) {
        vector(kit, color, 0.03)(at([0, 0, 0]), at(add([0, 0, 0], d, long)));
        rod(
          kit,
          "#CBD5E1",
          0.014,
        )(at([0, 0, 0]), at(add([0, 0, 0], d, -long * 0.6)));
        kit.label(name, at(add([0, 0, 0], d, long * 1.12)), { tone: color });
      }
    },
    point(color: string, tag = true) {
      const dot3 = kit.mesh(ball, kit.material(color, { clearcoat: 1 }));
      const place = kit.group();
      const name = kit.label("", [0, 0, 0], { parent: place, tone: color });
      place.visible = tag;
      return (p: Vec, text = "", shift: V3 = [0, 0.32, 0]) => {
        const [x, y, z] = at(p);
        dot3.position.set(x, y, z);
        place.position.set(x + shift[0], y + shift[1], z + shift[2]);
        if (tag) name(text);
      };
    },
    /** Fan between two directions. `open` goes from 0 to 1. */
    fan(color: string, r: number) {
      const count = 24;
      const shape = new THREE.BufferGeometry();
      const places = new Float32Array((count + 2) * 3);
      shape.setAttribute("position", new THREE.BufferAttribute(places, 3));
      shape.setAttribute(
        "normal",
        new THREE.BufferAttribute(new Float32Array(places.length).fill(0.6), 3),
      );
      shape.setIndex(
        Array.from({ length: count }, (_, i) => [0, i + 1, i + 2]).flat(),
      );
      const sheet = kit.mesh(
        shape,
        kit.material(color, { opacity: 0.5, side: THREE.DoubleSide }),
      );
      sheet.frustumCulled = false;
      const place = kit.group();
      const name = kit.label("", [0, 0, 0], { parent: place, tone: color });
      return (from: Vec, a: Vec, b: Vec, open: number, text: string) => {
        const [u, v] = [unit(a), unit(b)];
        const w = unit(add(v, u, -dot(u, v)));
        const whole = (angle(u, v) * Math.PI) / 180;
        const spot = (t: number, far: number): Vec =>
          add(add(from, u, far * Math.cos(t)), w, far * Math.sin(t));
        [
          from,
          ...Array.from({ length: count + 1 }, (_, i) =>
            spot((whole * open * i) / count, r),
          ),
        ].forEach((p, i) => places.set(at(p), i * 3));
        shape.attributes.position.needsUpdate = true;
        shape.computeVertexNormals();
        place.position.set(...at(spot((whole * open) / 2, r * 1.35)));
        name(text);
      };
    },
  };
}
