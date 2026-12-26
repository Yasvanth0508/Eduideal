import * as THREE from "three";
import { clamp, mixColor, type Kit, type V3 } from "./lab";
import { RAY } from "./optics";
import { string } from "./waves";

const TURN = Math.PI * 2;

/** Colour of light from its wavelength in nanometres. */
export function hue(nm: number) {
  const stops: [number, string][] = [
    [400, "#9A5BFF"],
    [450, "#4C7DFF"],
    [490, "#35D6F0"],
    [530, "#3EE787"],
    [580, "#FFE14D"],
    [610, "#FF9A3D"],
    [650, "#FF5148"],
    [700, "#F0303A"],
  ];
  const i = Math.max(
    1,
    stops.findIndex(([at]) => at >= nm),
  );
  const [a, from] = stops[i - 1];
  const [b, to] = stops[i];
  return mixColor(from, to, (nm - a) / (b - a)).getStyle();
}

/**
 * Flat sheet that shows a small live picture. It is cut into tiles, so that it
 * also looks right in the 2D renderer, which cannot bend a picture.
 */
function sheet(
  kit: Kit,
  width: number,
  height: number,
  cols: number,
  rows: number,
  [across, down]: [number, number],
  parent: THREE.Object3D,
  lift: number,
) {
  const image = new ImageData(cols, rows);
  const pixels = new Uint32Array(image.data.buffer);
  const tiles: {
    context: CanvasRenderingContext2D;
    texture: THREE.CanvasTexture;
    x: number;
    y: number;
  }[] = [];
  for (let i = 0; i < across; i++)
    for (let j = 0; j < down; j++) {
      // Neighbours share one row of pixels, which hides the joint.
      const x0 = Math.max(0, Math.round((i * cols) / across) - 1);
      const x1 = Math.min(cols, Math.round(((i + 1) * cols) / across) + 1);
      const y0 = Math.max(0, Math.round((j * rows) / down) - 1);
      const y1 = Math.min(rows, Math.round(((j + 1) * rows) / down) + 1);
      const canvas = document.createElement("canvas");
      canvas.width = x1 - x0;
      canvas.height = y1 - y0;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      const skin = new THREE.MeshBasicMaterial({
        map: texture,
        toneMapped: false,
      });
      skin.addEventListener("dispose", () => texture.dispose());
      const tile = kit.mesh(
        new THREE.PlaneGeometry(
          (width * (x1 - x0)) / cols,
          (height * (y1 - y0)) / rows,
        ),
        skin,
        [
          width * ((x0 + x1) / 2 / cols - 0.5),
          height * (0.5 - (y0 + y1) / 2 / rows),
          0,
        ],
        parent,
      );
      tile.userData.lift = lift;
      tiles.push({
        context: canvas.getContext("2d")!,
        texture,
        x: x0,
        y: y0,
      });
    }
  return {
    pixels,
    show() {
      for (const { context, texture, x, y } of tiles) {
        context.putImageData(image, -x, -y);
        texture.needsUpdate = true;
      }
    },
  };
}

const pack = (color: THREE.Color) => {
  const [r, g, b] = color
    .clone()
    .convertLinearToSRGB()
    .toArray()
    .map((part) => Math.round(clamp(part) * 255));
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
};
/** 256 colours through the given stops. */
function palette(stops: [at: number, color: THREE.ColorRepresentation][]) {
  const colors = stops.map(
    ([at, color]) => [at, new THREE.Color(color)] as const,
  );
  return Uint32Array.from({ length: 256 }, (_, i) => {
    const at = i / 255;
    const k = Math.max(
      1,
      colors.findIndex(([place]) => place >= at),
    );
    const [a, from] = colors[k - 1];
    const [b, to] = colors[k];
    return pack(from.clone().lerp(to, (at - a) / (b - a || 1)));
  });
}

/** Wave at one place: cosine part, sine part and the way it has come. */
export type Wave = [re: number, im: number, way: number];
/** Adds a wave that has come the distance `r`, with wavelength 1/k. */
export function add(
  wave: Wave,
  r: number,
  k: number,
  size = 1,
  early = 0,
  way = r,
) {
  const angle = (r * k + early) * TURN;
  wave[0] += size * Math.cos(angle);
  wave[1] += size * Math.sin(angle);
  wave[2] = Math.min(wave[2], way);
}
/** Waves become lower on their way, but stay visible. */
export const fall = (r: number) => 1 / Math.sqrt(1 + 0.45 * r);

/**
 * Water surface or field of light, seen from above. The sum of all wavelets is
 * worked out once for each setting. A frame then costs two products per pixel.
 */
export function pool(
  kit: Kit,
  {
    width = 6.4,
    depth = 4.6,
    at = [0, 0.05, 0] as V3,
    cols = 168,
    tone = RAY.cyan as string,
    deep = "#071329",
    rim = "#2B3D63",
    gain = 0.9,
    relief = 0,
    /** Colour of calm water, from 0 (dark) to 1. */
    calm = 0.24,
  } = {},
) {
  const rows = Math.round((cols * depth) / width);
  const group = kit.group(at);
  const flat = kit.group([0, 0, 0], group);
  flat.rotation.x = -Math.PI / 2;
  const skin = sheet(kit, width, depth, cols, rows, [4, 6], flat, -12);
  const re = new Float32Array(cols * rows);
  const im = new Float32Array(cols * rows);
  const way = new Float32Array(cols * rows);
  let colors = new Uint32Array(256);
  let shown = "";
  const tint = (next: string) => {
    if (next === shown) return;
    shown = next;
    const base = new THREE.Color(deep);
    colors = palette([
      [0, base],
      [0.38, base.clone().lerp(new THREE.Color(next), 0.12)],
      [0.72, base.clone().lerp(new THREE.Color(next), 0.72)],
      [0.9, next],
      [1, new THREE.Color(next).lerp(new THREE.Color("#ffffff"), 0.7)],
    ]);
  };
  tint(tone);
  if (rim) {
    const edge = kit.material(rim, { roughness: 0.4 });
    for (const [size, place] of [
      [
        [width + 0.24, 0.2, 0.12],
        [0, -0.02, depth / 2 + 0.06],
      ],
      [
        [width + 0.24, 0.2, 0.12],
        [0, -0.02, -depth / 2 - 0.06],
      ],
      [
        [0.12, 0.2, depth],
        [width / 2 + 0.06, -0.02, 0],
      ],
      [
        [0.12, 0.2, depth],
        [-width / 2 - 0.06, -0.02, 0],
      ],
    ] as [V3, V3][])
      kit.box(size, edge, place, group).userData.lift = -11;
  }
  let solved = "";
  const wave: Wave = [0, 0, 0];
  const spot = (i: number, j: number) =>
    [
      ((i + 0.5) / cols - 0.5) * width,
      ((j + 0.5) / rows - 0.5) * depth,
    ] as const;
  return {
    group,
    tint,
    /** Works out the field again when `key` changes. */
    solve(key: string, field: (x: number, z: number, wave: Wave) => void) {
      if (key === solved) return;
      solved = key;
      for (let j = 0, n = 0; j < rows; j++)
        for (let i = 0; i < cols; i++, n++) {
          wave[0] = wave[1] = 0;
          wave[2] = 1e9;
          const [x, z] = spot(i, j);
          field(x, z, wave);
          [re[n], im[n], way[n]] = wave;
        }
    },
    /** Paints the wave after `turns` periods. It has come `reach` far. */
    paint(turns: number, reach = 1e8) {
      const c = Math.cos(turns * TURN);
      const s = Math.sin(turns * TURN);
      const { pixels } = skin;
      let before = 0;
      for (let n = 0; n < pixels.length; n++) {
        const left = reach - way[n];
        let value = left <= 0 ? 0 : (re[n] * c + im[n] * s) * gain;
        if (left < 0.25 && left > 0) value *= left * 4;
        const slope = relief ? (value - before) * relief : 0;
        before = value;
        const tone = calm + value * 0.5 + slope;
        pixels[n] = colors[tone <= 0 ? 0 : tone >= 1 ? 255 : (tone * 255) | 0];
      }
      skin.show();
    },
    /** Height of the wave at one place, for things that float on it. */
    height(x: number, z: number, turns: number, reach = 1e8) {
      const i = clamp(Math.floor((x / width + 0.5) * cols), 0, cols - 1);
      const j = clamp(Math.floor((z / depth + 0.5) * rows), 0, rows - 1);
      const n = j * cols + i;
      if (reach < way[n]) return 0;
      const angle = turns * TURN;
      return re[n] * Math.cos(angle) + im[n] * Math.sin(angle);
    },
  };
}

/** Screen on which light falls. `paint` gets the brightness from 0 to 1. */
export function screen(
  kit: Kit,
  [width, height]: [number, number],
  at: V3,
  {
    tone = RAY.sun as string,
    cols = 240,
    rows = 5,
    dark = "#0B1222",
    frame = "#3A4B70",
    parent = undefined as THREE.Object3D | undefined,
  } = {},
) {
  const group = kit.group(at, parent);
  if (frame)
    kit.box(
      [width + 0.16, height + 0.16, 0.07],
      kit.material(frame, { roughness: 0.4 }),
      [0, 0, -0.05],
      group,
    ).userData.lift = -9;
  const skin = sheet(kit, width, height, cols, rows, [3, 1], group, -8);
  let colors = new Uint32Array(256);
  let shown = "";
  let drawn = "";
  const tint = (next: string) => {
    if (next === shown) return;
    shown = next;
    drawn = "";
    colors = palette([
      [0, dark],
      [0.75, next],
      [1, new THREE.Color(next).lerp(new THREE.Color("#ffffff"), 0.6)],
    ]);
  };
  tint(tone);
  return {
    group,
    tint,
    /** x is measured from the middle of the screen, v runs from 0 to 1. */
    paint(light: (x: number, v: number) => number, key?: string) {
      if (key && key === drawn) return;
      drawn = key ?? "";
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++)
          skin.pixels[j * cols + i] =
            colors[
              Math.round(
                255 *
                  clamp(
                    light(((i + 0.5) / cols - 0.5) * width, (j + 0.5) / rows),
                  ) **
                    0.7,
              )
            ];
      skin.show();
    },
  };
}

/**
 * Curved wavefront with depth: a bright arc in the picture plane, a second one
 * across and a rim. `place` gives the point for each height h of the beam.
 */
export function dome(kit: Kit, color: string, half: number, thickness = 0.026) {
  const upright = string(kit, color, thickness);
  const across = string(kit, color, thickness * 0.5);
  const rim = string(kit, color, thickness * 0.5);
  const lines = [upright, across, rim];
  for (const { mesh } of lines)
    mesh.material = new THREE.MeshBasicMaterial({ color, toneMapped: false });
  return (
    place: (h: number) => [number, number],
    y: number,
    visible = true,
    round = true,
  ) => {
    const steps = 18;
    const row = Array.from({ length: steps + 1 }, (_, i) =>
      place(half * ((2 * i) / steps - 1)),
    );
    upright.draw(
      row.map(([x, h]): V3 => [x, y + h, 0]),
      visible,
    );
    across.draw(
      row.map(([x, h]): V3 => [x, y, h]),
      visible && round,
    );
    const [x, r] = row[steps];
    rim.draw(
      Array.from({ length: 33 }, (_, i): V3 => {
        const a = (i / 32) * TURN;
        return [x, y + Math.sin(a) * r, Math.cos(a) * r];
      }),
      visible && round && Math.abs(r) > 0.04,
    );
  };
}

/** Upright plate with openings, for slits across the way of the light. */
export function plate(
  kit: Kit,
  width: number,
  height: number,
  z: number,
  color = "#52648C",
) {
  const material = kit.material(color, { roughness: 0.4 });
  const parts = Array.from({ length: 3 }, () => {
    const part = kit.box([1, height, 0.07], material, [0, height / 2, z]);
    part.visible = false;
    return part;
  });
  /** Openings as pairs of left and right edge, from left to right. */
  return (openings: [number, number][], at = z, visible = true) => {
    const edges = [-width / 2, ...openings.flat(), width / 2];
    parts.forEach((part, i) => {
      const from = edges[2 * i];
      const to = edges[2 * i + 1];
      part.visible = visible && to !== undefined && to - from > 0.002;
      if (!part.visible) return;
      part.position.set((from + to) / 2, height / 2, at);
      part.scale.x = to - from;
    });
  };
}
